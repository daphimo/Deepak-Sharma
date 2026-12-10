import { Link } from "react-router-dom";

export default function AdminNotFound() {
  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.03] p-8 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#c6ff3d]">404 · ADMIN PAGE NOT FOUND</p>
      <h2 className="mt-3 text-2xl font-semibold">This admin page doesn&apos;t exist.</h2>
      <p className="mt-2 text-sm text-white/60">Choose a page from the admin navigation or return to the dashboard.</p>
      <Link className="mt-6 inline-flex rounded-lg bg-[#c6ff3d] px-4 py-2 text-sm font-semibold text-[#10110f]" to="/admin/dashboard">Go to dashboard</Link>
    </section>
  );
}
