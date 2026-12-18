"use client";

import { ChevronDown } from "lucide-react";

export function FAQQuestions({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mt-2 -mb-4 divide-y divide-slate-200">
      {items.map(({ q, a }) => (
        <details
          key={q}
          name="faq"
          className="group"
          onToggle={({ currentTarget }) => {
            if (!currentTarget.open) return;
            // Closing an earlier answer can move this question behind the fixed header.
            currentTarget.querySelector("summary")?.scrollIntoView({
              block: "nearest",
              behavior: "instant",
            });
          }}
        >
          <summary className="flex min-h-12 scroll-mt-20 scroll-mb-24 list-none items-center justify-between gap-4 py-4 text-[15px] leading-6 font-semibold text-slate-800 group-open:text-[#087038] hover:text-[#087038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a8744] sm:scroll-mt-24 [&::-webkit-details-marker]:hidden">
            {q}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-slate-500 group-open:rotate-180 group-open:text-[#087038] motion-safe:transition-transform"
            />
          </summary>
          <p className="pb-4 text-[15px] leading-[1.7] wrap-anywhere whitespace-pre-line text-slate-700">
            {a}
          </p>
        </details>
      ))}
    </div>
  );
}
