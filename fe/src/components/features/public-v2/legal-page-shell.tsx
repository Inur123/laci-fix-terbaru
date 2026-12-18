import Link from "next/link";

import { InformationPage } from "@/components/features/public-v2/information-page";

const documents = {
  "/ketentuan-penggunaan": "Ketentuan Penggunaan",
  "/kebijakan-privasi": "Kebijakan Privasi",
};

interface LegalSection {
  title: string;
  content: string;
}

interface LegalPageShellProps {
  path: keyof typeof documents;
  description: string;
  updatedAt: string;
  sections: LegalSection[];
  isAuthenticated?: boolean;
}

function SectionContent({ content }: { content: string }) {
  return content.split("\n\n").map((block, index) => {
    if (block.startsWith("• ")) {
      return (
        <ul
          key={index}
          className="list-disc space-y-1 pl-5 marker:text-[#0a8744]"
        >
          {block.split("\n").map((line) => (
            <li key={line} className="pl-1">
              {line.slice(2)}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="whitespace-pre-line">
        {block}
      </p>
    );
  });
}

export function LegalPageShell({
  path,
  description,
  updatedAt,
  sections,
  isAuthenticated = false,
}: LegalPageShellProps) {
  return (
    <InformationPage
      title={documents[path]}
      description={description}
      updatedAt={updatedAt}
      isAuthenticated={isAuthenticated}
      navigation={
        <nav
          aria-label="Dokumen Laci Digital"
          className="flex flex-wrap gap-x-4 text-xs font-semibold min-[360px]:gap-x-6 min-[360px]:text-[13px] sm:text-sm"
        >
          {Object.entries(documents).map(([href, name]) => (
            <Link
              key={href}
              href={href}
              aria-current={href === path ? "page" : undefined}
              className="inline-flex min-h-11 items-center border-b-2 border-transparent text-slate-600 hover:text-[#087038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a8744] aria-[current=page]:border-[#0a8744] aria-[current=page]:text-[#087038]"
            >
              {name}
            </Link>
          ))}
        </nav>
      }
      sections={sections.map(({ title, content }) => ({
        title: title.replace(/^\d+\.\s*/, ""),
        content: (
          <div className="mt-3 space-y-3 text-[15px] leading-[1.7] wrap-anywhere text-slate-700">
            <SectionContent content={content} />
          </div>
        ),
      }))}
    />
  );
}
