import { useEffect, useMemo, useState } from "react";
import { ArrowDownToLine, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { supabase } from "@/lib/supabaseClient";
import type { Tables } from "@/types/database.types";
import FreeAuditForm from "@/components/contact/FreeAuditForm";
import LunarGravityCard from "./LunarGravityCard";
import { safeEmailHref, safeExternalWebUrl, safePhoneHref, safeWebUrl } from "@/lib/portfolio-urls";

type ContentItem = { name: string; file: string; storagePath?: string; kind?: string };
type ContactInfo = Pick<Tables<"Contents">, "Email" | "Phone" | "Downloads">;

function isContentItem(value: unknown): value is ContentItem {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return typeof item.name === "string" && safeWebUrl(item.file) !== null;
}

function getDownloadName(name: string, url: string) {
  if (/\.[a-z0-9]+$/i.test(name)) return name;
  try {
    const filename = decodeURIComponent(new URL(url).pathname.split("/").pop() || "");
    const extension = filename.match(/(\.[a-z0-9]+)$/i)?.[1];
    return extension ? `${name}${extension}` : name;
  } catch {
    return name;
  }
}

function ContactSlide() {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [contactLoading, setContactLoading] = useState(true);
  const [contactError, setContactError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let timeoutId: ReturnType<typeof setTimeout>;
    const request = supabase.from("Contents").select("Email, Phone, Downloads").limit(1).maybeSingle();
    const timeout = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error("Contact details request timed out")), 12000);
    });
    void Promise.race([request, timeout]).then(({ data, error }) => {
      if (!mounted) return;
      if (data) setContactInfo({ Email: data.Email, Phone: data.Phone, Downloads: data.Downloads });
      if (error) setContactError("Contact details could not be loaded. Please use the form or social links below.");
    }).catch(() => {
      if (mounted) setContactError("Contact details could not be loaded. Please use the form or social links below.");
    }).finally(() => {
      clearTimeout(timeoutId);
      if (mounted) setContactLoading(false);
    });
    return () => { mounted = false; };
  }, []);

  const items = useMemo(() => Array.isArray(contactInfo?.Downloads) ? contactInfo.Downloads.filter(isContentItem) : [], [contactInfo]);
  const profiles = items.filter((item) => item.kind === "profile");
  const linkedIn = profiles.find((item) => /linkedin/i.test(item.name));
  const github = profiles.find((item) => /github/i.test(item.name));
  // Keep the original homepage social links visible until profile URLs are
  // configured in the backend-managed Downloads list.
  const linkedInUrl = safeExternalWebUrl(linkedIn?.file) || "https://www.linkedin.com/in/deepak-sharma-97954a211/";
  const githubUrl = safeExternalWebUrl(github?.file) || "https://github.com/daphimo";
  const resume = items.find((item) => item.kind !== "profile" && /resume|cv/i.test(item.name));
  const resumeUrl = safeWebUrl(resume?.file);
  const emailHref = safeEmailHref(contactInfo?.Email);
  const phoneHref = safePhoneHref(contactInfo?.Phone);

  const handleResume = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!resume || !resumeUrl) return;
    event.preventDefault();
    try {
      const response = await fetch(resumeUrl);
      if (!response.ok) throw new Error(`Download failed: ${response.status}`);
      const objectUrl = URL.createObjectURL(await response.blob());
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = getDownloadName(resume.name, resume.file);
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(objectUrl);
    } catch (error) {
      console.error("Unable to download the Supabase file:", error);
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="contact-slide relative h-full w-full overflow-hidden bg-[#080908] text-[#f4f3ee]">
      <LunarGravityCard className="absolute inset-0 z-0" sceneClassName="contact-moon-scene md:right-auto md:left-[-10%]" showCopy={false} />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#080908]/75 via-[#080908]/55 to-[#080908]/20" />
      <div className="contact-slide-content relative z-[2] mx-auto grid h-full w-full max-w-[1500px] grid-cols-1 content-center gap-4 overflow-hidden px-6 py-5 pr-20 sm:px-10 sm:py-6 sm:pr-24 md:grid-cols-[1fr_0.88fr] md:items-center md:gap-8 md:px-16 md:py-6 md:pr-28 lg:gap-12 lg:px-20">
        <div className="contact-slide-copy flex flex-col justify-center">
          <p className="mb-2 text-[10px] font-medium tracking-[0.24em] text-[#c4ff32] sm:mb-4">GET A FREE AUDIT</p>
          <h2 className="max-w-[650px] text-[1.7rem] font-semibold leading-[0.98] tracking-[-0.06em] sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl">Let&apos;s find what&apos;s holding your website back.</h2>
          <p className="contact-slide-intro mt-3 max-w-[570px] text-xs leading-5 text-zinc-300 sm:mt-4 sm:text-sm sm:leading-6">I build web applications and ecommerce experiences, and review sites for usability, speed, and mobile performance.</p>
          <div className="contact-role-tags mt-3 flex flex-wrap gap-1.5 sm:mt-4">
            {["Fullstack Development", "React + Node.js", "Ecommerce", "Shopify + Headless"].map((role) => <span key={role} className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-[9px] tracking-wide text-zinc-300 sm:text-[10px]">{role}</span>)}
          </div>
          <div className="contact-details mt-4 flex flex-col gap-2 text-xs text-zinc-200 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:text-sm" aria-busy={contactLoading}>
            {contactLoading && <p role="status" className="text-zinc-400">Loading contact details…</p>}
            {contactError && <p role="alert" className="basis-full text-amber-200">{contactError}</p>}
            {contactInfo?.Email && emailHref && <a className="inline-flex min-w-0 items-center gap-2 transition hover:text-[#c4ff32]" href={emailHref}><Mail size={14} className="shrink-0" /><span className="break-all">{contactInfo.Email}</span></a>}
            {contactInfo?.Phone && phoneHref && <a className="inline-flex items-center gap-2 transition hover:text-[#c4ff32]" href={phoneHref}><Phone size={14} />{contactInfo.Phone}</a>}
          </div>
          <div className="contact-socials relative z-10 mt-4 flex min-h-8 items-center gap-4">
            {resume && resumeUrl && <a href={resumeUrl} onClick={handleResume} className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c4ff32] transition hover:text-white"><ArrowDownToLine size={14} />Resume</a>}
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/30 bg-black/75 text-white transition-colors hover:border-[#c6ff3d] hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"><FaLinkedin aria-hidden="true" size={17} /></a>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/20 bg-black/75 text-white transition-colors hover:border-[#c6ff3d] hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"><FaGithub aria-hidden="true" size={17} /></a>
          </div>
        </div>

        <FreeAuditForm layout="slide" />
      </div>
    </section>
  );
}

export default ContactSlide;
