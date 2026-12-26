import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import type { Certificate } from "@/data/certificates";

const activationOffset = 96;

export default function CertificateIndex({ certificates, selectedId, onSelect, onOpen }: {
  certificates: Certificate[];
  selectedId: string;
  onSelect: (certificate: Certificate) => void;
  onOpen: (certificate: Certificate) => void;
}) {
  const indexRef = useRef<HTMLElement>(null);
  const selectedIdRef = useRef(selectedId);
  const onSelectRef = useRef(onSelect);
  const pendingScrollIdRef = useRef<string | null>(null);
  const reduceMotion = useReducedMotion();
  selectedIdRef.current = selectedId;
  onSelectRef.current = onSelect;

  useEffect(() => {
    let frame = 0;
    const updateFromScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rows = indexRef.current?.querySelectorAll<HTMLElement>("[data-certificate-row]");
        if (!rows?.length) return;
        if (pendingScrollIdRef.current) {
          const pendingRow = [...rows].find((row) => row.dataset.certificateRow === pendingScrollIdRef.current);
          if (pendingRow && pendingRow.getBoundingClientRect().top > activationOffset + 8) return;
          pendingScrollIdRef.current = null;
        }
        let activeRow: HTMLElement | undefined;
        for (const row of rows) {
          if (row.getBoundingClientRect().top <= activationOffset + 8) activeRow = row;
          else break;
        }
        const nextId = activeRow?.dataset.certificateRow;
        if (!nextId || nextId === selectedIdRef.current) return;
        const nextCertificate = certificates.find((certificate) => certificate.id === nextId);
        if (nextCertificate) onSelectRef.current(nextCertificate);
      });
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    const cancelPendingScroll = () => { pendingScrollIdRef.current = null; };
    window.addEventListener("wheel", cancelPendingScroll, { passive: true });
    window.addEventListener("touchstart", cancelPendingScroll, { passive: true });
    updateFromScroll();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
      window.removeEventListener("wheel", cancelPendingScroll);
      window.removeEventListener("touchstart", cancelPendingScroll);
    };
  }, [certificates]);

  const selectAtReadingLine = (certificate: Certificate, row: HTMLLIElement) => {
    selectedIdRef.current = certificate.id;
    pendingScrollIdRef.current = certificate.id;
    onSelect(certificate);
    const target = Math.max(0, window.scrollY + row.getBoundingClientRect().top - activationOffset);
    window.scrollTo(reduceMotion ? { top: target } : { top: target, behavior: "smooth" });
  };

  return (
    <section ref={indexRef} aria-label="Certificate archive index" className="min-w-0">
      <ul className="m-0 list-none border-t border-white/10 p-0">
        {certificates.map((certificate, index) => {
          const selected = selectedId === certificate.id;
          return <li key={certificate.id} data-certificate-row={certificate.id} className="scroll-mt-24 border-b border-white/10">
            <button type="button" aria-current={selected ? "true" : undefined} aria-pressed={selected} onClick={(event) => selectAtReadingLine(certificate, event.currentTarget.closest("li") as HTMLLIElement)} className={`group relative flex min-h-[88px] w-full items-center gap-3 py-3 pl-3 pr-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c6ff3d] sm:gap-4 sm:py-4 ${selected ? "text-[#f1efe8]" : "text-white/70"}`}>
              <span aria-hidden="true" className={`absolute inset-y-3 left-0 w-[2px] ${selected ? "bg-[#c6ff3d]" : "bg-transparent"}`} />
              <img src={certificate.previewUrl} alt="" loading={index < 3 ? "eager" : "lazy"} className="h-12 w-[68px] shrink-0 border border-white/10 bg-white object-contain sm:h-14 sm:w-[80px]" />
              <span className="min-w-0 flex-1"><span className="block text-[12px] font-medium leading-[1.35] tracking-[-.015em] sm:text-[13px]">{certificate.title}</span><span className="mt-1.5 block text-[10px] text-[#a6a7a0]">{certificate.issuer}</span><span className="mt-1 block text-[9px] text-white/40">{certificate.category}</span></span>
              <span className={`hidden shrink-0 sm:block ${selected ? "text-[#c6ff3d]" : "text-white/30"}`} aria-hidden="true"><ArrowRight size={14} /></span>
              <span className="sr-only">Select {certificate.title}</span>
              <span className="sr-only">Archive item {index + 1} of {certificates.length}</span>
            </button>
            <div className="pb-3 pl-[calc(68px+1.5rem)] pr-2 sm:hidden"><button type="button" onClick={() => onOpen(certificate)} className="text-[10px] font-semibold uppercase tracking-[.1em] text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]">View full certificate <span aria-hidden="true">?</span></button></div>
          </li>;
        })}
      </ul>
    </section>
  );
}
