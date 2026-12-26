import { useEffect, useRef, useState } from "react";
import { ExternalLink, Minus, Plus, X } from "lucide-react";
import type { Certificate } from "@/data/certificates";

export default function CertificateViewer({ certificate, onClose }: { certificate: Certificate | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [documentUrl, setDocumentUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (!certificate) return;
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setDocumentUrl(null);
    setError(null);
    setZoom(100);
    closeRef.current?.focus();
    let active = true;
    let createdUrl: string | null = null;
    void fetch(certificate.pdfUrl).then(async (response) => {
      if (!response.ok) throw new Error(`The PDF returned a ${response.status} response.`);
      const blob = await response.blob();
      if (blob.size < 5) throw new Error("The PDF file appears to be empty or damaged.");
      const header = new Uint8Array(await blob.slice(0, 5).arrayBuffer());
      if (String.fromCharCode(...header) !== "%PDF-") throw new Error("This file is not a valid PDF document.");
      createdUrl = URL.createObjectURL(blob.type === "application/pdf" ? blob : new Blob([blob], { type: "application/pdf" }));
      if (active) setDocumentUrl(createdUrl);
    }).catch((cause: unknown) => {
      if (active) setError(cause instanceof Error ? cause.message : "The certificate could not be loaded.");
    });
    return () => {
      active = false;
      document.body.style.overflow = previousOverflow;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
      returnFocusRef.current?.focus();
    };
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), iframe[tabindex="0"]');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;
  const zoomedUrl = documentUrl ? `${documentUrl}#zoom=${zoom}&toolbar=1&navpanes=0` : undefined;
  return (
    <div className="fixed inset-0 z-[120] grid place-items-center bg-[#050605]/90 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="certificate-viewer-title" className="flex max-h-[min(94dvh,1100px)] w-full max-w-6xl flex-col overflow-hidden border border-white/15 bg-[#10110f] shadow-[0_28px_90px_#000b]">
        <div className="flex min-h-14 items-center gap-3 border-b border-white/10 px-3 sm:px-5">
          <div className="min-w-0 flex-1"><p className="text-[8px] tracking-[.2em] text-[#c6ff3d] sm:text-[9px]">MICROSOFT LEARN</p><h2 id="certificate-viewer-title" className="truncate text-xs font-medium text-[#f1efe8] sm:text-sm">{certificate.title}</h2></div>
          <button type="button" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(50, value - 10))} className="grid size-9 place-items-center text-[#f1efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d]"><Minus size={15} /></button>
          <span className="w-10 text-center font-mono text-[10px] text-[#a6a7a0]" aria-live="polite">{zoom}%</span>
          <button type="button" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(160, value + 10))} className="grid size-9 place-items-center text-[#f1efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d]"><Plus size={15} /></button>
          <a href={certificate.pdfUrl} target="_blank" rel="noreferrer" className="grid size-9 place-items-center text-[#f1efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d]" aria-label="Open original PDF in a new tab"><ExternalLink size={15} /></a>
          <a href={certificate.pdfUrl} download className="hidden border border-[#c6ff3d]/45 px-3 py-2 text-[10px] font-semibold text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d] sm:inline-flex">Download PDF</a>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close certificate viewer" className="grid size-9 place-items-center text-[#f1efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c6ff3d]"><X size={17} /></button>
        </div>
        <div className="min-h-0 flex-1 bg-[#171815]">
          {error ? <div role="alert" className="grid min-h-[50vh] place-content-center gap-4 px-6 text-center"><p className="text-sm text-[#f1efe8]">This certificate PDF could not be displayed.</p><p className="text-xs text-[#a6a7a0]">{error}</p><a className="mx-auto border border-[#c6ff3d]/45 px-4 py-2 text-xs text-[#c6ff3d]" href={certificate.pdfUrl} target="_blank" rel="noreferrer">Try opening the original PDF</a></div>
            : documentUrl ? <iframe key={zoom} title={`${certificate.title} PDF document`} src={zoomedUrl} className="h-[min(78dvh,900px)] min-h-[55vh] w-full border-0 bg-[#171815]" />
              : <div className="grid min-h-[55vh] place-content-center gap-3 text-center text-xs text-[#a6a7a0]" role="status"><span className="mx-auto size-5 animate-spin rounded-full border-2 border-white/20 border-t-[#c6ff3d] motion-reduce:animate-none" />Opening original certificate PDF…</div>}
        </div>
        <div className="flex justify-end border-t border-white/10 px-3 py-2 sm:hidden"><a href={certificate.pdfUrl} download className="px-3 py-2 text-xs font-semibold text-[#c6ff3d]">Download original PDF</a></div>
      </div>
    </div>
  );
}
