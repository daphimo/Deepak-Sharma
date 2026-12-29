import { useId, useState, type ReactNode } from "react";

type ResourceDisclosureProps = {
  title: ReactNode;
  children: ReactNode;
  className?: string;
  titleClassName?: string;
  panelClassName?: string;
  defaultOpen?: boolean;
  region?: boolean;
};

export function ResourceDisclosure({
  title,
  children,
  className = "",
  titleClassName = "",
  panelClassName = "",
  defaultOpen = false,
  region = true,
}: ResourceDisclosureProps) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={className}>
      <button
        id={`${id}-trigger`}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen((value) => !value)}
        className={`group flex min-h-10 w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6ff3d] ${titleClassName}`}
      >
        <span className="min-w-0">{title}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="size-5 shrink-0 text-[#c6ff3d]"
        >
          <path d="M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M12 5v14"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className={`origin-center transition-transform duration-200 motion-reduce:transition-none ${open ? "scale-y-0" : "scale-y-100"}`}
          />
        </svg>
      </button>
      <div
        id={`${id}-panel`}
        role={region ? "region" : undefined}
        aria-labelledby={`${id}-trigger`}
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className={panelClassName}>{children}</div>
        </div>
      </div>
    </div>
  );
}
