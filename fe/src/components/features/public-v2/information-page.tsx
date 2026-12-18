import type { ReactNode } from "react";

import { SiteFooter } from "@/components/features/public-v2/site-footer";
import { SiteHeader } from "@/components/features/public-v2/site-header";
import { TableOfContents } from "@/components/features/public-v2/table-of-contents";

interface InformationPageProps {
  title: string;
  description: string;
  sections: { title: string; content: ReactNode }[];
  isAuthenticated?: boolean;
  navigation?: ReactNode;
  updatedAt?: string;
  children?: ReactNode;
}

export function InformationPage({
  title,
  description,
  sections,
  isAuthenticated = false,
  navigation,
  updatedAt,
  children,
}: InformationPageProps) {
  const topics = sections.map(({ title: label }) => ({
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    label,
  }));

  return (
    <div className="min-h-screen bg-[#fbfdfc] bg-linear-to-b from-[#e3f6eb] via-[#f3fbf6] to-[#fbfdfc] bg-[length:100%_24rem] bg-no-repeat text-[#091526]">
      <SiteHeader isAuthenticated={isAuthenticated} />
      <main className="mx-auto max-w-3xl px-5 pt-6 pb-12 sm:px-8 sm:pt-10 lg:max-w-[68rem] lg:pt-12 lg:pb-16">
        {navigation}
        <div className="border-b border-slate-200 pb-6 not-first:pt-6 sm:pb-8 sm:not-first:pt-8">
          <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-[44rem] text-[15px] leading-relaxed text-slate-600 sm:text-base sm:leading-7">
            {description}
          </p>
          {updatedAt && (
            <p className="mt-4 text-xs font-medium text-slate-500 sm:text-[13px]">
              Terakhir diperbarui {updatedAt}
            </p>
          )}
        </div>

        <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
          <TableOfContents items={topics} />
          <div className="divide-y divide-slate-200">
            {topics.map(({ id, label }, index) => (
              <section key={id} aria-labelledby={id} className="py-6 last:pb-0 sm:py-7">
                <h2
                  id={id}
                  className="scroll-mt-20 text-xl leading-snug font-bold tracking-tight sm:scroll-mt-24 sm:text-2xl"
                >
                  {label}
                </h2>
                {sections[index].content}
              </section>
            ))}
            {children}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
