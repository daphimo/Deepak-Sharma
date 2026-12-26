import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { certificates as certificatesInOrder, type Certificate } from "@/data/certificates";

type IncomingPreview = { certificate: Certificate; direction: 1 | -1 };

export default function CertificatePreview({ certificate, onOpen }: { certificate: Certificate; onOpen: () => void }) {
  const reduceMotion = useReducedMotion();
  const [displayedCertificate, setDisplayedCertificate] = useState(certificate);
  const [incomingPreview, setIncomingPreview] = useState<IncomingPreview | null>(null);
  const displayedRef = useRef(certificate);
  const incomingRef = useRef<IncomingPreview | null>(null);
  const requestRef = useRef(0);
  const previousIndexRef = useRef(0);

  useEffect(() => {
    if (certificate.id === displayedRef.current.id || certificate.id === incomingRef.current?.certificate.id) return;

    const request = ++requestRef.current;
    const nextIndex = Math.max(0, certificatesInOrder.findIndex((item) => item.id === certificate.id));
    const direction: 1 | -1 = nextIndex >= previousIndexRef.current ? 1 : -1;
    previousIndexRef.current = nextIndex;

    const image = new Image();
    image.src = certificate.previewUrl;
    const decodeImage = async () => {
      try {
        await image.decode();
      } catch {
        if (!image.complete) {
          await new Promise<void>((resolve) => {
            image.onload = () => resolve();
            image.onerror = () => resolve();
          });
        }
      }
      if (request !== requestRef.current || image.naturalWidth === 0) return;
      const next = { certificate, direction };
      incomingRef.current = next;
      setIncomingPreview(next);
    };
    void decodeImage();
  }, [certificate]);

  const finishReveal = (id: string) => {
    const current = incomingRef.current;
    if (!current || current.certificate.id !== id) return;
    displayedRef.current = current.certificate;
    setDisplayedCertificate(current.certificate);
    incomingRef.current = null;
    setIncomingPreview(null);
  };

  const revealDuration = reduceMotion ? 0 : 0.65;
  const revealEase = [0.22, 1, 0.36, 1] as const;
  return (
    <section aria-live="polite" aria-label="Selected certificate" className="min-w-0">
      <motion.div layout layoutId="certificate-preview-exhibition-frame" transition={{ layout: { duration: revealDuration, ease: revealEase } }} className="relative grid aspect-[841.9/595] w-full place-items-center overflow-hidden border border-white/15 bg-[#171815] p-2 shadow-[0_22px_60px_#0007] sm:p-4 lg:p-5">
        <img src={displayedCertificate.previewUrl} alt={`${displayedCertificate.title}, Microsoft Learn achievement awarded to Deepak Sharma`} className="absolute inset-0 h-full w-full object-contain p-2 sm:p-4 lg:p-5" />
        {incomingPreview && <motion.img
          key={incomingPreview.certificate.id}
          src={incomingPreview.certificate.previewUrl}
          alt={`${incomingPreview.certificate.title}, Microsoft Learn achievement awarded to Deepak Sharma`}
          initial={reduceMotion ? false : {
            clipPath: incomingPreview.direction > 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
            scale: 0.992,
          }}
          animate={{ clipPath: "inset(0 0% 0 0%)", scale: 1 }}
          transition={{ duration: revealDuration, ease: revealEase }}
          onAnimationComplete={() => finishReveal(incomingPreview.certificate.id)}
          className="absolute inset-0 h-full w-full object-contain p-2 sm:p-4 lg:p-5"
        />}
      </motion.div>
      <div className="mt-5 flex flex-col gap-4 sm:mt-7 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0"><p className="text-[9px] tracking-[.18em] text-[#c6ff3d]">{certificate.category?.toUpperCase()}</p><h2 className="mt-2 min-h-[2.16em] max-w-[28ch] text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.08] tracking-[-.04em] text-[#f1efe8]">{certificate.title}</h2><p className="mt-2 text-xs text-[#a6a7a0]">{certificate.issuer}</p></div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button type="button" onClick={onOpen} className="inline-flex min-h-11 items-center gap-2 bg-[#c6ff3d] px-4 text-xs font-semibold text-[#10110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c6ff3d]"><ExternalLink size={14} aria-hidden="true" />View Full Certificate</button>
          <a href={certificate.pdfUrl} download className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-3 text-xs text-[#f1efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]" aria-label={`Download ${certificate.title} PDF`}><ArrowDownToLine size={14} aria-hidden="true" />PDF</a>
        </div>
      </div>
      {certificate.verificationUrl && <a href={certificate.verificationUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-[10px] text-white/55 underline decoration-white/20 underline-offset-4 hover:text-[#c6ff3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]">View achievement on Microsoft Learn <ExternalLink className="ml-1.5" size={11} aria-hidden="true" /></a>}
    </section>
  );
}
