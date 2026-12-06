"use client";

import { useState } from "react";
import SectionTitle from "@/components/ui/SectionTitle";

type Props = {
  accountNumber: string;
};

export default function Cadeautip({ accountNumber }: Props) {
  const [copied, setCopied] = useState(false);

  async function copyAccountNumber() {
    await navigator.clipboard.writeText(accountNumber.replace(/\s+/g, ""));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <section
      id="cadeautip"
      className="relative isolate overflow-hidden bg-[#183328] px-6 py-28 text-white md:py-36"
    >
      <div className="pointer-events-none absolute right-[-10rem] top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#d4b06a]/[0.06] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <SectionTitle eyebrow="Een klein gebaar" title="Cadeautip" />

        <div className="mx-auto mt-16 max-w-2xl rounded-[2rem] border border-[#d4b06a]/25 bg-[#10261d]/80 p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.18)] md:p-12">
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-white/70 md:text-xl">
            Wie ons graag iets wil schenken, kan dit doen via ons rekeningnummer.
          </p>

          <p className="mt-10 break-words text-2xl font-medium tracking-[0.08em] text-[#f5d998] sm:text-3xl md:text-4xl">
            {accountNumber}
          </p>

          <button
            type="button"
            onClick={copyAccountNumber}
            className="mt-10 inline-flex min-h-12 items-center justify-center rounded-full border border-[#d4b06a] px-7 py-3.5 text-sm font-semibold text-[#d4b06a] transition duration-300 hover:-translate-y-0.5 hover:bg-[#d4b06a] hover:text-[#183328] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5d998] focus-visible:ring-offset-4 focus-visible:ring-offset-[#10261d]"
          >
            {copied ? "Gekopieerd" : "Kopieer rekeningnummer"}
          </button>
        </div>
      </div>
    </section>
  );
}
