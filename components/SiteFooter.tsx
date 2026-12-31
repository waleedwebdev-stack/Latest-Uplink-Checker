"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// homeHref is "" on the home page and "/" on other pages, so in-page anchors resolve correctly.
export default function SiteFooter({ homeHref = "" }: { homeHref?: string }) {
  // The year is read after mount so the prerendered HTML does not depend on the build-time clock.
  const [year, setYear] = useState<number>(2026);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#0a0f1e] text-slate-300">
      <div className="grid w-full gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/assets/app_icon.svg" alt="" width={50} height={50} unoptimized className="h-10 w-10" />
            <span className="text-xl font-semibold tracking-tight text-white">UpLink Checker</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">Simple monitoring. Clear insights. Timely alerts.</p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Features</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {["Page 1", "Page 2", "Page 3", "Page 4", "Page 5"].map((p) => (
              <li key={p}>
                <a href={`${homeHref}#alerts`} className="hover:text-white">{p}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {["Page 1", "Page 2", "Page 3", "Page 4", "Page 5"].map((p) => (
              <li key={p}>
                <a href={`${homeHref}#overview`} className="hover:text-white">{p}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Legal</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="/privacy-policy" className="hover:text-white">Privacy Policy</a></li>
            <li><a href={`${homeHref}#contact`} className="hover:text-white">Terms and Conditions</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-slate-400">
        &copy; {year} Up Link Checker. All rights reserved.
      </div>
    </footer>
  );
}
