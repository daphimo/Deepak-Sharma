import { useContactForm } from "@/hooks/use-contact-form";
import { Send, ChevronDown } from "lucide-react";

const PRIMARY_GOALS = [
  { label: "More sales", value: "Increase conversion rate / sales" },
  { label: "Faster website", value: "Improve page load speed" },
  { label: "Better mobile experience", value: "Fix mobile UX / layout issues" },
  { label: "Redesign / Migration", value: "Redesign or replatform (e.g. migrating to Shopify / headless)" },
  { label: "Custom features", value: "Custom feature or integration" },
] as const;

const PLATFORMS = [
  { label: "Shopify", value: "Shopify / Shopify Plus" },
  { label: "Shopify Plus", value: "Shopify / Shopify Plus" },
  { label: "Custom / Headless", value: "Custom / Headless (React, Next.js, etc.)" },
  { label: "WooCommerce / WordPress", value: "WooCommerce / WordPress" },
  { label: "Webflow / Framer", value: "Webflow / Framer" },
  { label: "Other", value: "Other" },
] as const;

type FreeAuditFormProps = {
  layout: "slide" | "page";
};

export default function FreeAuditForm({ layout }: FreeAuditFormProps) {
  const { formRef, loading, status, sendEmail } = useContactForm();
  const isError = status.startsWith("Something went wrong");
  const fieldGridClass = layout === "slide"
    ? "grid grid-cols-2 gap-x-3 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2"
    : "grid grid-cols-2 gap-x-3 sm:grid-cols-2";
  const wideFieldClass = layout === "slide"
    ? "col-span-2 sm:col-span-1 md:col-span-1 lg:col-span-1"
    : "col-span-2 sm:col-span-1";
  const messageFieldClass = layout === "slide"
    ? "col-span-2 sm:col-span-1 md:col-span-1 lg:col-span-2"
    : "col-span-2";
  const controlClass = "h-9 w-full min-w-0 rounded-sm border border-white/10 bg-[#090a09] px-3 text-xs leading-none text-white outline-none placeholder:text-zinc-400 transition-colors duration-200 hover:border-white/25 focus:border-[#C6FF3D]/80 focus:ring-2 focus:ring-[#C6FF3D]/15 sm:h-10";
  const labelClass = "mb-0.5 block text-[9px] font-medium leading-3 tracking-[0.08em] text-zinc-300 sm:mb-1 sm:text-[10px]";

  return (
    <form
      ref={formRef}
      onSubmit={sendEmail}
      className="w-full min-w-0 rounded-sm border border-white/10 bg-[#10110f]/95 p-2.5 [color-scheme:dark] sm:p-4 lg:p-5"
    >
      <input name="company_website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[10000px] h-px w-px opacity-0" />
      <div className="mb-2 sm:mb-3">
        <p className="text-[9px] font-medium uppercase leading-3 tracking-[0.18em] text-zinc-400">FREE WEBSITE AUDIT</p>
        <h2 className="mt-1 text-base font-semibold leading-tight tracking-[-0.025em] text-white sm:text-lg">Let&apos;s get your website growing.</h2>
      </div>

      <div className={`${fieldGridClass} gap-y-1 sm:gap-y-2`}>
        <label className="block min-w-0">
          <span className={labelClass}>Website URL</span>
          <input
            name="website_url"
            type="url"
            autoComplete="url"
            placeholder="yourwebsite.com"
            required
            onBlur={(event) => {
              const value = event.currentTarget.value.trim();
              if (value && !/^[a-z][a-z\d+.-]*:\/\//i.test(value)) {
                event.currentTarget.value = `https://${value}`;
              }
            }}
            className={controlClass}
          />
        </label>
        <label className="block min-w-0">
          <span className={labelClass}>Work Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" required className={controlClass} />
        </label>
        <label className={`block min-w-0 ${wideFieldClass}`}>
          <span className={labelClass}>What needs work?</span>
          <span className="relative block">
            <select name="primary_goal" required defaultValue="" className={`${controlClass} appearance-none pr-9`}>
              <option value="" disabled>Choose a goal</option>
              {PRIMARY_GOALS.map(({ label, value }) => <option key={value} value={value}>{label}</option>)}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-zinc-400" />
          </span>
        </label>
        <label className={`block min-w-0 ${wideFieldClass}`}>
          <span className={labelClass}>Platform</span>
          <span className="relative block">
            <select name="platform" required defaultValue="" className={`${controlClass} appearance-none pr-9`}>
              <option value="" disabled>Select platform</option>
              {PLATFORMS.map(({ label, value }, index) => <option key={`${label}-${index}`} value={value}>{label}</option>)}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-zinc-400" />
          </span>
        </label>
        <label className={`block min-w-0 ${messageFieldClass}`}>
          <span className={labelClass}>Anything else? (Optional)</span>
          <textarea
            name="message"
            rows={2}
            placeholder="Share a little more..."
            className="h-12 w-full resize-none rounded-sm border border-white/10 bg-[#090a09] px-3 py-2 text-xs leading-4 text-white outline-none placeholder:text-zinc-400 transition-colors duration-200 hover:border-white/25 focus:border-[#C6FF3D]/80 focus:ring-2 focus:ring-[#C6FF3D]/15 sm:h-14"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex min-h-9 items-center gap-2 rounded-sm border border-[#C6FF3D] bg-[#C6FF3D] px-4 text-xs font-semibold text-[#0b0c0b] transition-[filter,transform,opacity] duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 sm:mt-3 sm:min-h-10 sm:px-5 sm:text-sm"
      >
        {loading ? "Sending Request..." : "Get My Free Audit"}
        {!loading && <Send aria-hidden="true" className="size-3.5" />}
      </button>

      {(loading || status) && (
        <p role={isError ? "alert" : "status"} aria-live={isError ? "assertive" : "polite"} aria-atomic="true" className="mt-1.5 text-[11px] leading-4 text-zinc-200 sm:text-xs">
          {loading ? "Sending Request..." : status}
        </p>
      )}
    </form>
  );
}
