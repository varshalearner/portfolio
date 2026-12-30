import { ArrowUpRight, FileText } from "lucide-react";

/** An attached PDF or notes file. Built from spans because Markdown puts links inside a paragraph. */
export function FileLink({ href, type, children }: { href: string; type: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="not-prose card card-hover group my-2 flex w-full items-center gap-4 p-4 text-text no-underline"
    >
      <span className="icon-box shrink-0">
        <FileText size={20} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block break-words text-[15.5px] font-semibold leading-snug">{children}</span>
        <span className="mt-0.5 block font-mono text-[12px] uppercase tracking-wide text-muted">
          {type === "pdf" ? "PDF" : "Notes"} · opens in a new tab
        </span>
      </span>
      <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-muted transition-colors group-hover:text-accent-ink" />
    </a>
  );
}
