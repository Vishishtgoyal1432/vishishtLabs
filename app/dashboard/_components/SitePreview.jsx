
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";

export default function SitePreview() {
  return (
    <section className="rounded-xl border border-[#1B2733] bg-[#0A1118] p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">
          Site Preview
        </h2>

        <Link
          href="/"
          target="_blank"
          rel="noreferrer"
          aria-label="Open portfolio in a new tab"
          className="text-slate-300 transition hover:text-sky-400"
        >
          <ExternalLink size={19} />
        </Link>
      </div>

      <div className="relative flex h-[150px] flex-col items-center justify-center overflow-hidden rounded-xl border border-[#263342] bg-[#030914]">
        {/* Atmospheric glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#073B77_0%,#06101F_45%,#030914_80%)]" />

        {/* Blue horizon */}
        <div className="absolute -bottom-12 left-1/2 h-20 w-[125%] -translate-x-1/2 rounded-[50%] border-t-2 border-sky-400 shadow-[0_-5px_24px_rgba(37,147,255,0.65)]" />

        <div className="relative z-10 text-center">
          <h3 className="text-xl font-bold tracking-tight text-white">
            Vishisht<span className="text-blue-500">Labs</span>
          </h3>

          <p className="mt-2 text-[10px] tracking-wide text-slate-300">
            Build · Deploy · Scale
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-2 right-2 z-10 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-900 transition hover:bg-sky-100"
        >
          Open Website
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}

