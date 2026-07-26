import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";
const resumeUrl = "/Jiya_Malviya_Resume.pdf";

export const Route = createFileRoute("/resume")({
  component: ResumePage,
  head: () => ({
    meta: [
      { title: "Resume — Jiya Malviya" },
      {
        name: "description",
        content:
          "Resume of Jiya Malviya — Investment Banking Operations, Capital Markets, and Financial Reporting.",
      },
      { property: "og:title", content: "Resume — Jiya Malviya" },
      {
        property: "og:description",
        content: "Full resume of Jiya Malviya, aspiring Investment Banking Operations professional.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function ResumePage() {
  return (
    <div className="relative min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-slate-soft transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
          <div className="flex items-center gap-2">
            <span className="hidden font-display text-sm font-semibold text-white sm:inline">
              Jiya Malviya — Resume
            </span>
            <a
              href={resumeUrl}
              download="Jiya_Malviya_Resume.pdf"
              className="btn-gold inline-flex items-center gap-2 text-sm"
            >
              <Download className="h-4 w-4" /> Download
            </a>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="overflow-hidden rounded-2xl border border-gold/25 bg-white shadow-[0_30px_80px_-30px_rgba(212,175,55,0.4)]">
          <object
            data={resumeUrl}
            type="application/pdf"
            className="h-[85vh] w-full"
            aria-label="Jiya Malviya Resume PDF"
          >
            <iframe
              src={resumeUrl}
              title="Jiya Malviya Resume"
              className="h-[85vh] w-full"
            />
          </object>
        </div>
        <p className="mt-4 text-center text-xs text-slate-soft">
          Having trouble viewing?{" "}
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="text-gold underline">
            Open the PDF in a new tab
          </a>
          .
        </p>
      </main>
    </div>
  );
}
