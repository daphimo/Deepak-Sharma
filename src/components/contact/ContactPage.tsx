import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { feature } from "topojson-client";
import * as d3 from "d3";
import type { Topology, GeometryCollection, GeometryObject } from "topojson-specification";
import type { GeoPermissibleObjects } from "d3";
import { ArrowRight, Home, Linkedin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import type { Tables } from "@/types/database.types";
import { useContactForm } from "@/hooks/use-contact-form";
import { usePageSeo } from "@/lib/seo";
import { safeEmailHref, safePhoneHref } from "@/lib/portfolio-urls";

const smoothEase = [0.25, 0.1, 0.25, 1] as const;

type ContactInfo = Pick<Tables<"Contents">, "Email" | "Phone">;
const suratMarker: NonNullable<GlobeWireframeProps["locationMarker"]> = {
  coordinates: [72.83, 21.17],
  label: "SURAT, INDIA",
};

interface GlobeWireframeProps {
  width?: number;
  height?: number;
  className?: string;
  strokeColor?: string;
  strokeWidth?: number;
  graticuleColor?: string;
  graticuleOpacity?: number;
  sphereOutlineColor?: string;
  sphereOutlineWidth?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  rotateToLocation?: string | [number, number];
  rotateCities?: string[];
  rotationSpeed?: number;
  initialRotation?: [number, number];
  enableInteraction?: boolean;
  showGraticule?: boolean;
  animationDuration?: number;
  startAsGlobe?: boolean;
  countryFillColor?: string;
  countryHoverColor?: string;
  variant?: "wireframe" | "wireframesolid" | "solid";
  scale?: number;
  backgroundColor?: string;
  globeOpacity?: number;
  locationMarker?: { coordinates: [number, number]; label: string };
}

interface GeoFeature {
  type: string;
  geometry: GeometryObject;
  properties: Record<string, unknown>;
}

interface WorldAtlasTopology extends Topology {
  objects: {
    countries: GeometryCollection;
  };
}

interface CustomProjection extends d3.GeoProjection {
  alpha(value: number): CustomProjection;
  alpha(): number;
}

const cityCoordinates: Record<string, [number, number]> = {
  "san francisco": [37.7749, -122.4194],
  "new york": [40.7128, -74.006],
  london: [51.5074, -0.1278],
  tokyo: [35.6762, 139.6503],
  paris: [48.8566, 2.3522],
  moscow: [55.7558, 37.6176],
  dubai: [25.2048, 55.2708],
  singapore: [1.3521, 103.8198],
  sydney: [-33.8688, 151.2093],
  mumbai: [19.076, 72.8777],
  "los angeles": [34.0522, -118.2437],
  chicago: [41.8781, -87.6298],
};

function orthographicRaw(x: number, y: number): [number, number] {
  const cosy = Math.cos(y);
  return [cosy * Math.sin(x), Math.sin(y)];
}

function equirectangularRaw(lambda: number, phi: number): [number, number] {
  return [lambda, phi];
}

function interpolateProjection(
  raw0: (lambda: number, phi: number) => [number, number],
  raw1: (lambda: number, phi: number) => [number, number],
): CustomProjection {
  let t = 0;

  const createRawProjection = (
    alpha: number,
  ): ((lambda: number, phi: number) => [number, number]) => {
    return (lambda: number, phi: number): [number, number] => {
      const [x0, y0] = raw0(lambda, phi);
      const [x1, y1] = raw1(lambda, phi);
      return [x0 + alpha * (x1 - x0), y0 + alpha * (y1 - y0)];
    };
  };

  const projection = d3.geoProjection(
    createRawProjection(t),
  ) as unknown as CustomProjection;

  const alphaMethod = ((value?: number): CustomProjection | number => {
    if (value !== undefined) {
      t = +value;
      const newProjection = d3.geoProjection(
        createRawProjection(t),
      ) as unknown as CustomProjection;

      if (projection.scale()) newProjection.scale(projection.scale());
      if (projection.translate())
        newProjection.translate(projection.translate());
      if (projection.rotate()) newProjection.rotate(projection.rotate());
      if (projection.precision())
        newProjection.precision(projection.precision());

      newProjection.alpha = alphaMethod as CustomProjection["alpha"];

      return newProjection;
    }
    return t;
  }) as CustomProjection["alpha"];

  projection.alpha = alphaMethod;

  return projection;
}

function GlobeWireframe({
  width,
  height,
  className = "aspect-square w-full max-w-150",
  strokeColor = "currentColor",
  strokeWidth = 1.0,
  graticuleColor = "currentColor",
  graticuleOpacity = 0.2,
  sphereOutlineColor = "currentColor",
  sphereOutlineWidth = 1,
  autoRotate = true,
  autoRotateSpeed = 0.5,
  rotateToLocation,
  rotateCities = [],
  rotationSpeed = 3000,
  initialRotation = [0, 0],
  enableInteraction = true,
  showGraticule = true,
  startAsGlobe = true,
  countryFillColor,
  countryHoverColor,
  variant = "wireframe",
  scale = 1,
  backgroundColor,
  globeOpacity = 1,
  locationMarker,
}: GlobeWireframeProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const locationMarkerRef = useRef<HTMLSpanElement>(null);
  const [progress] = useState(startAsGlobe ? 0 : 100);
  const [worldData, setWorldData] = useState<GeoFeature[]>([]);
  const [rotation, setRotation] = useState<[number, number]>(initialRotation);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouse, setLastMouse] = useState([0, 0]);
  const [isVisible, setIsVisible] = useState(false);
  const rotationInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const rotationAnimFrame = useRef<number | null>(null);
  const rotationStartTime = useRef<number | null>(null);
  const rotationFrom = useRef<[number, number]>([0, 0]);
  const rotationTo = useRef<[number, number]>([0, 0]);
  const animationFrame = useRef<number | null>(null);
  const [currentCityIndex, setCurrentCityIndex] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const resizeObserver = useRef<ResizeObserver | null>(null);
  const rotationRef = useRef(rotation);

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  const useResponsive = !width && !height;
  const finalWidth = useResponsive ? dimensions.width : width || 800;
  const finalHeight = useResponsive ? dimensions.height : height || 500;

  const defaultStrokeColor = strokeColor || "currentColor";
  const defaultGraticuleColor = graticuleColor || "currentColor";
  const defaultSphereOutlineColor = sphereOutlineColor || "currentColor";
  const defaultCountryFillColor =
    countryFillColor || (variant === "solid" ? "currentColor" : "none");
  const defaultBackgroundColor = backgroundColor || "transparent";

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    const updateDimensions = () => {
      if (container && useResponsive) {
        const width = container.offsetWidth || 300;
        setDimensions({ width, height: width });
      }
    };

    updateDimensions();

    if (useResponsive) {
      resizeObserver.current = new ResizeObserver(updateDimensions);
      resizeObserver.current.observe(container);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(container);

    return () => {
      if (resizeObserver.current) {
        resizeObserver.current.disconnect();
      }
      observer.unobserve(container);
    };
  }, [useResponsive]);

  useEffect(() => {
    const loadWorldData = async () => {
      try {
        const response = await fetch(
          "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",
        );
        const world = (await response.json()) as WorldAtlasTopology;
        const countries = feature(world, world.objects.countries)
          .features as GeoFeature[];
        setWorldData(countries);
      } catch (error) {
        console.error("Error loading world data:", error);
        const fallbackData: GeoFeature[] = [
          {
            type: "Feature",
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [-180, -90],
                  [180, -90],
                  [180, 90],
                  [-180, 90],
                  [-180, -90],
                ],
              ],
            } as unknown as GeometryObject,
            properties: {},
          },
        ];
        setWorldData(fallbackData);
      }
    };
    loadWorldData();
  }, []);

  useEffect(() => {
    if (!autoRotate || !isVisible || isDragging || rotateCities.length > 0) {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
      return;
    }

    const rotate = () => {
      setRotation((prev) => [(prev[0] + autoRotateSpeed) % 360, prev[1]]);
      animationFrame.current = requestAnimationFrame(rotate);
    };

    animationFrame.current = requestAnimationFrame(rotate);

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [autoRotate, autoRotateSpeed, isVisible, isDragging, rotateCities.length]);

  const animateRotationTo = useCallback(
    (target: [number, number], duration = 1200) => {
      if (rotationAnimFrame.current) {
        cancelAnimationFrame(rotationAnimFrame.current);
      }

      rotationFrom.current = rotationRef.current;
      rotationTo.current = target;
      rotationStartTime.current = performance.now();

      const animate = (time: number) => {
        const elapsed = time - (rotationStartTime.current || 0);
        const t = Math.min(elapsed / duration, 1);

        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

        const lon =
          rotationFrom.current[0] +
          (rotationTo.current[0] - rotationFrom.current[0]) * eased;

        const lat =
          rotationFrom.current[1] +
          (rotationTo.current[1] - rotationFrom.current[1]) * eased;

        setRotation([lon, lat]);

        if (t < 1) {
          rotationAnimFrame.current = requestAnimationFrame(animate);
        }
      };

      rotationAnimFrame.current = requestAnimationFrame(animate);
    },
    [],
  );

  useEffect(() => {
    if (rotateCities.length === 0 || !isVisible) return;

    const rotateToNextCity = () => {
      const nextIndex = (currentCityIndex + 1) % rotateCities.length;
      const city = rotateCities[nextIndex].toLowerCase();
      const coordinates = cityCoordinates[city];

      if (coordinates) {
        animateRotationTo(
          [-coordinates[1], -coordinates[0]],
          rotationSpeed * 0.6,
        );
        setCurrentCityIndex(nextIndex);
      }
    };

    const city = rotateCities[currentCityIndex].toLowerCase();
    const coordinates = cityCoordinates[city];

    if (coordinates) {
      animateRotationTo(
        [-coordinates[1], -coordinates[0]],
        rotationSpeed * 0.6,
      );
    }

    rotationInterval.current = setInterval(rotateToNextCity, rotationSpeed);

    return () => {
      if (rotationInterval.current) clearInterval(rotationInterval.current);
    };
  }, [
    rotateCities,
    currentCityIndex,
    rotationSpeed,
    isVisible,
    animateRotationTo,
  ]);

  useEffect(() => {
    if (!rotateToLocation) return;

    let coordinates: [number, number];
    if (typeof rotateToLocation === "string") {
      const city = rotateToLocation.toLowerCase();
      coordinates = cityCoordinates[city] || [0, 0];
    } else {
      coordinates = rotateToLocation;
    }

    setRotation([-coordinates[1], -coordinates[0]]);
  }, [rotateToLocation]);

  const handleMouseDown = (event: React.MouseEvent) => {
    if (!enableInteraction) return;
    setIsDragging(true);
    const rect = svgRef.current?.getBoundingClientRect();
    if (rect) {
      setLastMouse([event.clientX - rect.left, event.clientY - rect.top]);
    }
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDragging || !enableInteraction) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const currentMouse = [event.clientX - rect.left, event.clientY - rect.top];
    const dx = currentMouse[0] - lastMouse[0];
    const dy = currentMouse[1] - lastMouse[1];

    const t = progress / 100;
    let sensitivity: number;

    if (variant === "wireframe") {
      sensitivity = t < 0.5 ? 0.5 : 0.25;
    } else {
      sensitivity = 0.5;
    }

    setRotation((prev) => [
      prev[0] + dx * sensitivity,
      Math.max(-90, Math.min(90, prev[1] - dy * sensitivity)),
    ]);

    setLastMouse(currentMouse);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (!svgRef.current || worldData.length === 0 || !isVisible) return;
    if (useResponsive && dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    let finalCountryFill = "none";
    let finalStrokeWidth = strokeWidth;
    let finalOpacity = 1.0;
    let renderGraticule = showGraticule;
    let finalGraticuleOpacity = graticuleOpacity;
    let finalSphereOutlineWidth = sphereOutlineWidth;

    if (variant === "wireframe") {
      finalCountryFill = "none";
      finalStrokeWidth = strokeWidth;
      finalOpacity = 1.0;
      renderGraticule = showGraticule;
      finalGraticuleOpacity = graticuleOpacity;
      finalSphereOutlineWidth = sphereOutlineWidth;
    } else if (variant === "wireframesolid") {
      finalCountryFill = "none";
      finalStrokeWidth = strokeWidth;
      finalOpacity = 1.0;
      renderGraticule = showGraticule;
      finalGraticuleOpacity = graticuleOpacity;
      finalSphereOutlineWidth = 1.5;
    } else if (variant === "solid") {
      finalCountryFill = defaultCountryFillColor;
      finalStrokeWidth = strokeWidth * 0.5;
      finalOpacity = 0.3;
      renderGraticule = false;
      finalGraticuleOpacity = 0;
      finalSphereOutlineWidth = 1.5;
    }

    if (defaultBackgroundColor !== "transparent") {
      const radius = (Math.min(finalWidth, finalHeight) / 2) * scale * 0.9;
      svg
        .append("circle")
        .attr("cx", finalWidth / 2)
        .attr("cy", finalHeight / 2)
        .attr("r", radius)
        .attr("fill", defaultBackgroundColor);
    }

    let projection: d3.GeoProjection | CustomProjection;
    const path = d3.geoPath();

    if (variant === "wireframe") {
      const t = progress / 100;
      const alpha = Math.pow(t, 0.5);

      const baseScale = Math.min(finalWidth, finalHeight) / 2;
      const scaleRange = d3
        .scaleLinear()
        .domain([0, 1])
        .range([baseScale * 0.9 * scale, baseScale * 0.54 * scale]);
      const baseRotate = d3.scaleLinear().domain([0, 1]).range([0, 0]);

      projection = interpolateProjection(orthographicRaw, equirectangularRaw)
        .scale(scaleRange(alpha))
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([baseRotate(alpha) + rotation[0], rotation[1]])
        .precision(0.1);

      (projection as CustomProjection).alpha(alpha);
      path.projection(projection);
    } else {
      projection = d3
        .geoOrthographic()
        .scale((Math.min(finalWidth, finalHeight) / 2) * scale * 0.9)
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([rotation[0], rotation[1]])
        .precision(0.1);

      path.projection(projection);
    }

    if (variant === "wireframesolid") {
      const globeRadius =
        (Math.min(finalWidth, finalHeight) / 2) * scale * 0.9;
      const defs = svg.append("defs");
      const ocean = defs
        .append("radialGradient")
        .attr("id", "contact-earth-ocean")
        .attr("cx", "36%")
        .attr("cy", "27%")
        .attr("r", "82%");
      ocean.append("stop").attr("offset", "0%").attr("stop-color", "#1b1b1b");
      ocean.append("stop").attr("offset", "58%").attr("stop-color", "#0d0d0d");
      ocean.append("stop").attr("offset", "100%").attr("stop-color", "#030303");
      svg
        .append("circle")
        .attr("cx", finalWidth / 2)
        .attr("cy", finalHeight / 2)
        .attr("r", globeRadius)
        .attr("fill", "url(#contact-earth-ocean)");
    }

    if (renderGraticule && finalGraticuleOpacity > 0) {
      try {
        const graticule = d3.geoGraticule();
        const graticulePath = path(graticule());
        if (graticulePath) {
          svg
            .append("path")
            .datum(graticule())
            .attr("d", graticulePath)
            .attr("fill", "none")
            .attr("stroke", defaultGraticuleColor)
            .attr("stroke-width", 1)
            .attr("opacity", finalGraticuleOpacity);
        }
      } catch (error) {
        console.error("Error creating graticule:", error);
      }
    }

    svg
      .selectAll(".country")
      .data(worldData)
      .enter()
      .append("path")
      .attr("class", "country")
      .attr("d", (d: GeoFeature) => {
        try {
          const pathString = path(d as unknown as GeoPermissibleObjects);
          if (!pathString) return "";
          if (
            typeof pathString === "string" &&
            (pathString.includes("NaN") || pathString.includes("Infinity"))
          ) {
            return "";
          }
          return pathString;
        } catch {
          return "";
        }
      })
      .attr("fill", finalCountryFill)
      .attr("stroke", defaultStrokeColor)
      .attr("stroke-width", finalStrokeWidth)
      .attr("opacity", finalOpacity)
      .style("visibility", function (this: SVGPathElement) {
        const pathData = d3.select(this).attr("d");
        return pathData && pathData.length > 0 && !pathData.includes("NaN")
          ? "visible"
          : "hidden";
      })
      .on("mouseenter", function (this: SVGPathElement) {
        if (countryHoverColor && variant === "solid") {
          d3.select(this).attr("fill", countryHoverColor);
        }
      })
      .on("mouseleave", function (this: SVGPathElement) {
        if (variant === "solid") {
          d3.select(this).attr("fill", finalCountryFill);
        }
      });

    try {
      const sphereOutline = path({ type: "Sphere" });
      if (sphereOutline) {
        svg
          .append("path")
          .datum({ type: "Sphere" })
          .attr("d", sphereOutline)
          .attr("fill", "none")
          .attr("stroke", defaultSphereOutlineColor)
          .attr("stroke-width", finalSphereOutlineWidth)
          .attr("opacity", variant === "wireframe" ? 1.0 : 0.8);
      }
    } catch (error) {
      console.error("Error creating sphere outline:", error);
    }

    if (locationMarker && locationMarkerRef.current) {
      const point = projection(locationMarker.coordinates);
      const rotated = d3.geoRotation([rotation[0], rotation[1]])(
        locationMarker.coordinates,
      );
      const isOnVisibleHemisphere =
        Math.cos((rotated[0] * Math.PI) / 180) *
          Math.cos((rotated[1] * Math.PI) / 180) >
        0;

      if (point && isOnVisibleHemisphere) {
        locationMarkerRef.current.style.left = `${point[0]}px`;
        locationMarkerRef.current.style.top = `${point[1]}px`;
        locationMarkerRef.current.style.visibility = "visible";
      } else {
        locationMarkerRef.current.style.visibility = "hidden";
      }
    }
  }, [
    worldData,
    progress,
    rotation,
    isVisible,
    finalWidth,
    finalHeight,
    defaultStrokeColor,
    strokeWidth,
    defaultGraticuleColor,
    graticuleOpacity,
    defaultSphereOutlineColor,
    sphereOutlineWidth,
    showGraticule,
    defaultCountryFillColor,
    countryHoverColor,
    variant,
    scale,
    defaultBackgroundColor,
    useResponsive,
    dimensions.width,
    locationMarker,
  ]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <svg
        ref={svgRef}
        width={finalWidth}
        height={finalHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        className={
          useResponsive
            ? "w-full h-full opacity-0 transition-opacity duration-1000"
            : ""
        }
        style={{
          cursor: enableInteraction
            ? isDragging
              ? "grabbing"
              : "grab"
            : "default",
          opacity: useResponsive && dimensions.width === 0 ? 0 : globeOpacity,
        }}
      />
      {locationMarker && (
        <span
          ref={locationMarkerRef}
          aria-label={locationMarker.label}
          className="contact-globe-location-marker"
          style={{ left: "50%", top: "50%" }}
        >
          <span className="contact-globe-location-pulse" />
          <span className="contact-globe-location-dot" />
          <span className="contact-globe-location-label">{locationMarker.label}</span>
        </span>
      )}
    </div>
  );
}

const CONTACT_LINKS = (info: ContactInfo | null) => {
  const emailAddress = safeEmailHref(info?.Email)
    ? info!.Email!
    : "deepakrajeshsharma987654321@gmail.com";
  const phoneNumber = safePhoneHref(info?.Phone)
    ? info!.Phone!
    : "+91 94270 11442";
  const email = safeEmailHref(emailAddress);
  const phone = safePhoneHref(phoneNumber);
  return [
    ...(email ? [{ icon: Mail, label: emailAddress, href: email }] : []),
    ...(phone ? [{ icon: Phone, label: phoneNumber, href: phone }] : []),
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/deepak-sharma-97954a211/" },
  ];
};

export default function ContactWithGlobe() {
  usePageSeo({
    title: "Hire Deepak Sharma | Get in Touch",
    description: "Ready to discuss a website or Shopify project? Contact Deepak Sharma to share your goals, timeline, and what you need built.",
    path: "/contact",
  });
  const { formRef, loading, status, sendEmail } = useContactForm();
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);

  useEffect(() => {
    let active = true;
    void supabase.from("Contents").select("Email, Phone").limit(1).maybeSingle().then(({ data }) => {
      if (active && data) setContactInfo({ Email: data.Email, Phone: data.Phone });
    });
    return () => { active = false; };
  }, []);

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#0b0c0b] text-white [color-scheme:dark]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.svg className="absolute left-[7%] top-[22%] size-8 text-white/20" viewBox="0 0 32 32" fill="none" animate={{ y: [0, -9, 0], rotate: [0, 8, 0], opacity: [0.24, 0.48, 0.24] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}><circle cx="16" cy="16" r="9" stroke="currentColor" /></motion.svg>
        <motion.svg className="absolute right-[10%] top-[16%] size-7 text-[#C6FF3D]/50" viewBox="0 0 28 28" fill="none" animate={{ y: [0, 8, 0], rotate: [0, -12, 0], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}><path d="M14 4v20M4 14h20" stroke="currentColor" strokeWidth=".8" /></motion.svg>
        <motion.svg className="absolute bottom-[18%] left-[16%] size-9 text-white/15" viewBox="0 0 36 36" fill="none" animate={{ y: [0, 10, 0], rotate: [0, 20, 0], opacity: [0.16, 0.38, 0.16] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}><path d="m18 5 12 22H6L18 5Z" stroke="currentColor" /></motion.svg>
        <motion.span className="absolute right-[8%] top-[57%] size-1.5 rounded-full bg-[#C6FF3D]/60" animate={{ y: [0, -7, 0], opacity: [0.25, 0.7, 0.25] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }} />
        <motion.span className="absolute bottom-[14%] right-[23%] size-1 rounded-full bg-white/40" animate={{ y: [0, 6, 0], opacity: [0.2, 0.55, 0.2] }} transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      <Link to="/" aria-label="Go Home" title="Go Home" className="fixed left-5 top-5 z-30 grid size-10 place-items-center rounded-sm border border-[#C6FF3D]/70 bg-[#C6FF3D] text-black shadow-[0_0_24px_#C6FF3D28] transition hover:scale-105 hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C6FF3D]/40 sm:left-7 sm:top-7"><Home className="size-[17px]" aria-hidden="true" /><span className="sr-only">Go Home</span></Link>

      <section className="relative z-10 mx-auto grid min-h-dvh w-full max-w-6xl grid-cols-1 items-center gap-5 px-5 pb-8 pt-20 sm:gap-7 sm:px-8 sm:pb-10 sm:pt-20 lg:grid-cols-[45fr_55fr] lg:gap-10 lg:py-8">
          <motion.div initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85, delay: 0.1, ease: smoothEase }} className="relative flex min-h-[420px] min-w-0 flex-col justify-start gap-4 sm:min-h-[450px] lg:min-h-[456px]">
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 h-[42%] overflow-hidden">
              <GlobeWireframe className="absolute left-1/2 top-0 aspect-square w-[min(32rem,110vw)] max-w-none -translate-x-1/2" variant="wireframesolid" autoRotate autoRotateSpeed={0.45} initialRotation={[-72.83, 0]} strokeColor="rgba(238,238,238,.88)" graticuleColor="rgba(230,230,230,.24)" sphereOutlineColor="rgba(235,235,235,.9)" strokeWidth={0.68} graticuleOpacity={0.08} showGraticule={false} globeOpacity={0.82} locationMarker={suratMarker} />
            </div>

            <div className="contact-globe-copy relative z-10">
              <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: smoothEase }} className="max-w-[11ch] text-[clamp(2rem,3.8vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.055em] lg:max-w-none">Let's make something great.</motion.h1>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12, ease: smoothEase }} className="mt-3 max-w-[38ch] text-sm leading-relaxed text-white/80 sm:text-base">Have an idea, a project, or just a question? I'd love to hear about it.</motion.p>
            </div>

            <div className="contact-globe-copy relative z-10 flex flex-col gap-3">
            <div className="grid gap-2 sm:gap-2.5">
              {CONTACT_LINKS(contactInfo).map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined} className="group flex min-w-0 w-fit items-center gap-2.5 text-sm text-white/85 transition-colors hover:text-[#C6FF3D]">
                  <Icon className="size-4 shrink-0 text-white/55 transition-colors group-hover:text-[#C6FF3D]" aria-hidden="true" />
                  <span className="break-all">{label}</span>
                </a>
              ))}
            </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.18, ease: smoothEase }} className="flex min-w-0 flex-col gap-3 rounded-sm border border-white/12 bg-[#111311]/95 p-4 shadow-[0_24px_70px_#0008] backdrop-blur sm:gap-3.5 sm:p-5 lg:p-6">
            <div><h2 className="text-lg font-semibold text-white">Send a message</h2><p className="mt-0.5 text-sm text-white/70">Share your goals, project scope, timeline, and a budget range if you have one. The form confirms when your message is sent.</p></div>
            <div role="presentation" className="h-3 w-full bg-repeat" style={{ backgroundImage: "radial-gradient(circle, #C6FF3D66 0.7px, transparent 0.7px)", backgroundSize: "6px 100%", maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }} />
            <form ref={formRef} onSubmit={sendEmail} className="flex flex-col gap-2.5 sm:gap-3">
              <label className="flex flex-col gap-1.5 text-[11px] font-semibold uppercase tracking-[.14em] text-white">Full name<input type="text" name="name" autoComplete="name" required placeholder="Your name" className="h-10 w-full rounded-sm border border-white/15 bg-[#0b0c0b] px-3.5 text-sm font-normal normal-case tracking-normal text-white placeholder:text-white/40 outline-none transition focus:border-[#C6FF3D] focus:ring-2 focus:ring-[#C6FF3D]/20" /></label>
              <label className="flex flex-col gap-1.5 text-[11px] font-semibold uppercase tracking-[.14em] text-white">Email address<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" className="h-10 w-full rounded-sm border border-white/15 bg-[#0b0c0b] px-3.5 text-sm font-normal normal-case tracking-normal text-white placeholder:text-white/40 outline-none transition focus:border-[#C6FF3D] focus:ring-2 focus:ring-[#C6FF3D]/20" /></label>
              <label className="flex flex-col gap-1.5 text-[11px] font-semibold uppercase tracking-[.14em] text-white">Message<textarea name="message" rows={3} required placeholder="Tell me about your goals, scope, and timeline" className="min-h-[92px] w-full resize-y rounded-sm border border-white/15 bg-[#0b0c0b] px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-white placeholder:text-white/40 outline-none transition focus:border-[#C6FF3D] focus:ring-2 focus:ring-[#C6FF3D]/20" /></label>
          <button type="submit" disabled={loading} className="group inline-flex h-10 w-fit items-center gap-2 rounded-sm border border-[#C6FF3D] bg-[#C6FF3D] px-5 text-sm font-semibold text-black shadow-[0_0_22px_#C6FF3D26] transition hover:brightness-110 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60">{loading ? "Sending..." : "Send message"}<ArrowRight className="size-4 text-black transition-transform group-hover:translate-x-1" aria-hidden="true" /></button>
              {(loading || status) && <p role={status.startsWith("Failed to send") ? "alert" : "status"} aria-live={status.startsWith("Failed to send") ? "assertive" : "polite"} className="text-sm text-white">{loading ? "Sending your message..." : status}</p>}
            </form>
          </motion.div>
      </section>
    </main>
  );
}
