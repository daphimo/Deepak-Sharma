import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export function EditorialDetailFrame({ children }: { children: ReactNode }) {
  return (
    <div className="editorial-page relative min-h-dvh overflow-clip bg-[#0b0c0b] text-white [letter-spacing:normal] selection:bg-[#c6ff3d] selection:text-black">
      <div aria-hidden="true" className="editorial-grain pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function EditorialEyebrow({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.22em] text-[#c6ff3d] before:h-px before:w-5 before:bg-[#c6ff3d]/70">{children}</span>;
}

export function EditorialCta() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-8 sm:px-8 lg:px-10 lg:pb-24">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141614] px-6 py-10 sm:px-10 sm:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 size-80 rounded-full bg-[radial-gradient(circle,#c6ff3d0d,transparent_70%)]" />
        <EditorialEyebrow>Let’s work together</EditorialEyebrow>
        <div className="mt-5 flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
          <div><h2 className="max-w-2xl text-3xl font-medium tracking-[-.025em] sm:text-4xl">Have a project in mind?</h2><p className="mt-3 max-w-xl text-sm leading-7 text-white/80 sm:text-base">Let’s create something meaningful together.</p></div>
          <Link to="/contact" className="inline-flex shrink-0 items-center gap-3 rounded-sm bg-[#c6ff3d] px-5 py-3 text-sm font-semibold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] motion-reduce:transition-none">Let’s Talk <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}

export function EditorialBackLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className="inline-flex items-center gap-2 text-xs text-white/75 transition-colors hover:text-[#c6ff3d]">← <span>{children}</span></Link>;
}
