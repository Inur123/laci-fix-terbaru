"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface TableOfContentsProps {
  items: { id: string; label: string }[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const navRef = useRef<HTMLElement>(null);
  const selectedPosition = useRef<number | null>(null);
  const [active, setActive] = useState(0);

  const goToSection = useCallback((index: number) => {
    const heading = document.getElementById(items[index].id);
    if (!heading) return;

    heading.scrollIntoView({ block: "start", behavior: "instant" });
    // Several headings near the end can share the same scroll position.
    selectedPosition.current = window.scrollY;
    setActive(index);
  }, [items]);

  useEffect(() => {
    function openLegacyLink() {
      const { hash, pathname, search } = window.location;
      const index = items.findIndex(({ id }) => id === hash.slice(1));
      if (index < 0) return;

      goToSection(index);
      window.history.replaceState(window.history.state, "", pathname + search);
    }

    openLegacyLink();
    window.addEventListener("hashchange", openLegacyLink);
    return () => window.removeEventListener("hashchange", openLegacyLink);
  }, [goToSection, items]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const headings = items.map(({ id }) => document.getElementById(id));
    let offsets: number[] = [];
    let pageHeight = 0;

    function update() {
      if (!offsets.length) return;

      const { scrollY, innerHeight } = window;
      if (scrollY === selectedPosition.current) return;
      selectedPosition.current = null;
      const readingLine = scrollY + Math.max(112, Math.min(200, innerHeight / 4));
      let index = offsets.length - 1;
      // The last heading may never reach the reading line on a tall screen.
      if (scrollY + innerHeight < pageHeight - 1) {
        while (index > 0 && offsets[index] > readingLine) index--;
      }

      setActive(index);
    }

    // Recalculate positions on layout changes, not on every scroll event.
    const observer = new ResizeObserver(() => {
      offsets = nav.clientWidth
        ? headings.map((heading) =>
            heading ? heading.getBoundingClientRect().top + window.scrollY : Infinity,
          )
        : [];
      pageHeight = document.documentElement.scrollHeight;
      update();
    });
    observer.observe(nav);
    observer.observe(document.body);
    // Switching answers can resize two sections without changing the page height.
    for (const heading of headings) {
      if (heading?.parentElement) observer.observe(heading.parentElement);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [items]);

  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!nav || !link) return;

    // Scroll only the index so the document keeps its reading position.
    const bottom = link.offsetTop + link.offsetHeight;
    if (link.offsetTop < nav.scrollTop) nav.scrollTop = link.offsetTop;
    else if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTop = bottom - nav.clientHeight;
  }, [active]);

  return (
    <nav
      ref={navRef}
      aria-label="Daftar isi"
      className="sticky top-20 mt-4 hidden max-h-[calc(100dvh-6rem)] self-start overflow-y-auto lg:block print:hidden"
    >
      <ol>
        {items.map(({ id, label }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                goToSection(index);
              }}
              aria-current={index === active ? "location" : undefined}
              className="flex min-h-11 items-baseline gap-3 rounded-r-lg border-l-2 border-transparent py-3 pr-2 pl-3 text-[13px] leading-5 font-medium text-slate-600 hover:text-[#087038] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0a8744] aria-[current=location]:border-[#0a8744] aria-[current=location]:bg-[#e6f7ed] aria-[current=location]:font-semibold aria-[current=location]:text-[#087038]"
            >
              <span className="font-mono text-xs font-semibold text-[#0a8744]">
                {String(index + 1).padStart(2, "0")}
              </span>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
