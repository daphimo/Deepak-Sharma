// src/admin/ProjectEditor.tsx
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  FileEdit,
  Rocket,
  Save,
  XCircle,
} from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import { useRequireAuth } from "./useRequireAuth";
import { QuillEditor } from "../components/QuillEditor";
import { SupabaseImageUpload } from "../components/SupabaseImageUpload";
import { safeExternalWebUrl, safeImageUrl } from "../lib/portfolio-urls";
import { createDefaultProjectMetrics, projectMetricsSchema, readProjectMetrics, type ProjectMetric } from "../lib/project-metrics";

export default function ProjectEditor() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const projectId = params.get("id");

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [projectUrl, setProjectUrl] = useState("");
  const [image, setImage] = useState("");
  const [mobileImage, setMobileImage] = useState("");
  const [desktopImage, setDesktopImage] = useState("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [designer, setDesigner] = useState("");
  const [location, setLocation] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [socialImage, setSocialImage] = useState("");
  const [socialTitle, setSocialTitle] = useState("");
  const [socialDescription, setSocialDescription] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagsInput, setTagsInput] = useState("");
  const [problems, setProblems] = useState("");
  const [results, setResults] = useState("");
  const [solutions, setSolutions] = useState("");
  const [metrics, setMetrics] = useState<ProjectMetric[]>(createDefaultProjectMetrics);

  const checkingAuth = useRequireAuth();

  const [popup, setPopup] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showPopup = (type: "success" | "error", message: string) => {
    setPopup({ type, message });
    setTimeout(() => setPopup(null), 2500);
  };

  useEffect(() => {
    const container = document.getElementById("admin-scroll");
    if (container) {
      container.scrollTo({ top: 0, left: 0, behavior: "auto" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [projectId]);

  useEffect(() => {
    const fetchProject = async () => {
      if (!projectId) return;
      const { data, error } = await supabase
        .from("project")
        .select("*")
        .eq("id", projectId)
        .single();

      if (!error && data) {
        const fetchedTags = (data.tags || []) as string[];

        setName(data.name || "");
        setSlug(data.slug || "");
        setProjectUrl(data.project_url || "");
        setImage(data.image || "");
        setMobileImage(data.mobile_image || "");
        setDesktopImage(data.desktop_image || "");
        setCategory(data.category || "");
        setSubcategory(data.subcategory || "");
        setStatus(data.status || "");
        setType(data.type || "");
        setDate(data.date || "");
        setDesigner(data.designer || "");
        setLocation(data.location || "");
        setSeoTitle(data.seo_title || "");
        setSeoDescription(data.seo_description || "");
        setSocialImage(data.social_image || "");
        setSocialTitle(data.social_title || "");
        setSocialDescription(data.social_description || "");
        setTags(fetchedTags);
        setTagsInput(fetchedTags.join(", "));
        setProblems(data.problems || "");
        setResults(data.results || "");
        setSolutions(data.solutions || "");
        setMetrics(readProjectMetrics(data.metrics));
      }
    };
    if (!checkingAuth) fetchProject();
  }, [checkingAuth, projectId]);

  const handleSave = async () => {
    if (!name || !slug || !projectUrl) {
      showPopup("error", "Name, slug, and URL are required!");
      return;
    }
    if (!safeExternalWebUrl(projectUrl)) {
      showPopup("error", "Enter a valid HTTP or HTTPS project URL.");
      return;
    }
    if ([image, desktopImage, mobileImage, socialImage].some((url) => url.trim() && !safeImageUrl(url))) {
      showPopup("error", "Project images must use a valid HTTP, HTTPS, or same-site URL.");
      return;
    }

    const parsedMetrics = projectMetricsSchema.safeParse(metrics);
    if (!parsedMetrics.success) {
      showPopup("error", "Enter six metrics with titles up to 32 characters and descriptions up to 60 characters.");
      return;
    }

    const projectData = {
      name,
      slug,
      project_url: projectUrl,
      image: image || null,
      mobile_image: mobileImage || null,
      desktop_image: desktopImage || null,
      category,
      subcategory,
      status,
      type,
      date,
      designer,
      location,
      seo_title: seoTitle,
      seo_description: seoDescription,
      social_image: socialImage || null,
      social_title: socialTitle || null,
      social_description: socialDescription || null,
      tags: tags && tags.length ? tags : null,
      problems: problems || null,
      results: results || null,
      solutions: solutions || null,
      metrics: parsedMetrics.data,
    };

    if (projectId) {
      const { data, error } = await supabase
        .from("project")
        .update(projectData)
        .eq("id", projectId)
        .select("id")
        .maybeSingle();

      if (error) showPopup("error", error.message);
      else if (!data) showPopup("error", "Project was not found or your account cannot update it.");
      else showPopup("success", "Project updated successfully!");
    } else {
      const { error } = await supabase.from("project").insert([projectData]).select("id").single();
      if (error) showPopup("error", error.message);
      else showPopup("success", "Project added successfully!");
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="p-6 bg-[var(--card)] backdrop-blur-md border border-white/20 shadow-lg rounded-2xl w-full max-w-md text-center">
          Checking session...
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 relative min-h-screen bg-gray-100 [&_*::selection]:bg-black [&_*::selection]:text-white">
      {popup && <Popup type={popup.type} message={popup.message} />}

      <div className="bg-gray-50 shadow-lg rounded-2xl p-6 sm:p-10 border border-gray-200 text-black">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-semibold text-gray-800 flex items-center gap-2">
            {projectId ? (
              <>
                <FileEdit className="w-6 h-6 text-blue-600" /> Edit Project
              </>
            ) : (
              <>
                <Rocket className="w-6 h-6 text-blue-600" /> Add New Project
              </>
            )}
          </h1>
        </div>

        <label className="block  font-medium mb-1">Project Name</label>
        <input
          type="text"
          placeholder="Enter project name..."
          className="border border-gray-300 rounded-lg p-3 w-full mb-4 text-gray-800"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"));
          }}
        />

        <label className="block  font-medium mb-1">Slug</label>
        <input
          type="text"
          placeholder="project-slug"
          className="border border-gray-300 rounded-lg p-3 w-full mb-4 text-gray-800"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />

        <label className="block  font-medium mb-1">Project URL</label>
        <input
          type="text"
          placeholder="Enter live/demo/project URL..."
          className="border border-gray-300 rounded-lg p-3 w-full mb-4 text-gray-800"
          value={projectUrl}
          onChange={(e) => setProjectUrl(e.target.value)}
        />

        <SupabaseImageUpload
          label="Image"
          value={image}
          onChange={setImage}
          helperText="Primary cover image for project detail and cards."
          className="mb-4"
        />
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <SupabaseImageUpload
            label="Full-Page Mobile Preview"
            value={mobileImage}
            onChange={setMobileImage}
            helperText="Upload or paste this project's long homepage screenshot (PNG, JPG, or WebP). It appears inside the project detail phone showcase."
          />
          <SupabaseImageUpload
            label="Desktop Image"
            value={desktopImage}
            onChange={setDesktopImage}
            helperText="Used for wide/desktop layouts."
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block  font-medium mb-1">Category</label>
            <input
              type="text"
              placeholder="Category"
              className="border border-gray-300 rounded-lg p-3 w-full text-gray-800"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>
          <div>
            <label className="block  font-medium mb-1">Subcategory</label>
            <input
              type="text"
              placeholder="Subcategory"
              className="border border-gray-300 rounded-lg p-3 w-full text-gray-800"
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block  font-medium mb-1">Status</label>
            <input
              type="text"
              placeholder="Status"
              className="border border-gray-300 rounded-lg p-3 w-full text-gray-800"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />
          </div>
          <div>
            <label className="block  font-medium mb-1">Type</label>
            <input
              type="text"
              placeholder="Type"
              className="border border-gray-300 rounded-lg p-3 w-full text-gray-800"
              value={type}
              onChange={(e) => setType(e.target.value)}
            />
          </div>
          <div>
            <label className="block  font-medium mb-1">Date</label>
            <input
              type="date"
              className="border border-gray-300 rounded-lg p-3 w-full text-gray-800"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block  font-medium mb-1">Designer</label>
            <input
              type="text"
              placeholder="Designer"
              className="border border-gray-300 rounded-lg p-3 w-full text-gray-800"
              value={designer}
              onChange={(e) => setDesigner(e.target.value)}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block  font-medium mb-1">Location</label>
            <input
              type="text"
              placeholder="Location"
              className="border border-gray-300 rounded-lg p-3 w-full text-gray-800"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div>
            <label className="block  font-medium mb-1">
              Tags (comma separated)
            </label>
            <input
              type="text"
              placeholder="tag1, tag2"
              className="border border-gray-300 rounded-lg p-3 w-full text-gray-800"
              value={tagsInput}
              onChange={(e) => {
                const value = e.target.value;
                setTagsInput(value);
                setTags(
                  value
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                );
              }}
            />
          </div>
        </div>

        <details className="mb-6 border-y border-gray-200 py-3">
          <summary className="cursor-pointer font-semibold text-gray-800">SEO &amp; Social Sharing</summary>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium">Meta Title <span className="float-right text-gray-500">{seoTitle.length}/70</span>
              <input type="text" maxLength={70} placeholder={name || "Meta title"} className="mt-1 w-full border border-gray-300 p-3 text-gray-800" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} />
            </label>
            <label className="text-sm font-medium">Meta Description <span className="float-right text-gray-500">{seoDescription.length}/160</span>
              <textarea maxLength={160} rows={3} placeholder="Uses the case study summary when empty" className="mt-1 w-full border border-gray-300 p-3 text-gray-800" value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} />
            </label>
            <label className="text-sm font-medium">Social Image Title
              <input type="text" className="mt-1 w-full border border-gray-300 p-3 text-gray-800" value={socialTitle} onChange={(e) => setSocialTitle(e.target.value)} />
            </label>
            <label className="text-sm font-medium">Social Image Description
              <textarea rows={3} className="mt-1 w-full border border-gray-300 p-3 text-gray-800" value={socialDescription} onChange={(e) => setSocialDescription(e.target.value)} />
            </label>
            <SupabaseImageUpload label="Social Sharing Image" value={socialImage} onChange={setSocialImage} className="md:col-span-2" />
          </div>
        </details>

        <div className="grid grid-cols-1 gap-6 mb-8">
          <QuillEditor
            label="Problems"
            value={problems}
            placeholder="Describe the challenge, constraints, and pain points..."
            onChange={setProblems}
          />
          <QuillEditor
            label="Solutions"
            value={solutions}
            placeholder="Highlight the approach, decisions, tools, and collaboration..."
            onChange={setSolutions}
          />
          <QuillEditor
            label="Results"
            value={results}
            placeholder="Summarize the measurable impact, learnings, and next steps..."
            onChange={setResults}
          />
        </div>

        <section aria-labelledby="project-metrics-heading" className="mb-10 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="mb-5">
            <h2 id="project-metrics-heading" className="text-xl font-semibold text-gray-800">Project Metrics</h2>
            <p className="mt-1 text-sm text-gray-500">Optional. Empty metric slots are hidden on the project page.</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {metrics.map((metric, index) => (
              <fieldset key={index} className="grid gap-3 rounded-lg border border-gray-200 p-4 sm:grid-cols-2">
                <legend className="px-1 text-sm font-medium text-gray-600">Metric {index + 1}</legend>
                <div>
                  <label htmlFor={`project-metric-${index}-title`} className="mb-1 block text-sm font-medium text-gray-700">Title</label>
                  <input
                    id={`project-metric-${index}-title`}
                    type="text"
                    maxLength={32}
                    placeholder="e.g. 90+"
                    className="w-full rounded-lg border border-gray-300 p-3 text-gray-800"
                    value={metric.title}
                    onChange={(event) => setMetrics((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, title: event.target.value } : item))}
                  />
                  <p className="mt-1 text-right text-xs text-gray-400">{metric.title.length}/32</p>
                </div>
                <div>
                  <label htmlFor={`project-metric-${index}-description`} className="mb-1 block text-sm font-medium text-gray-700">Description</label>
                  <input
                    id={`project-metric-${index}-description`}
                    type="text"
                    maxLength={60}
                    placeholder="e.g. Mobile Performance"
                    className="w-full rounded-lg border border-gray-300 p-3 text-gray-800"
                    value={metric.description}
                    onChange={(event) => setMetrics((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, description: event.target.value } : item))}
                  />
                  <p className="mt-1 text-right text-xs text-gray-400">{metric.description.length}/60</p>
                </div>
              </fieldset>
            ))}
          </div>
        </section>

        <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-md w-max gap-4 fixed bottom-0 right-10 mx-4 mb-4">
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-md cursor-pointer transition flex items-center gap-2"
          >
            {projectId ? (
              <>
                <Save className="w-5 h-5" /> Update Project
              </>
            ) : (
              <>
                <Rocket className="w-5 h-5" /> Add Project
              </>
            )}
          </button>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/admin/projects")}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium shadow-md cursor-pointer transition flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Popup({
  type,
  message,
}: {
  type: "success" | "error";
  message: string;
}) {
  const Icon = type === "success" ? CheckCircle2 : XCircle;
  return (
    <div
      className={`fixed top-6 right-6 flex items-center gap-2 px-4 py-3 rounded-xl text-white shadow-lg transition-all z-[9999] ${
        type === "success" ? "bg-green-600" : "bg-red-600"
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{message}</span>
    </div>
  );
}
