"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface TOCItem {
  id: string;
  text: string;
}

export function ArticleTableOfContents() {
  const [items, setItems] = React.useState<TOCItem[]>([]);
  const [activeId, setActiveId] = React.useState("");

  React.useEffect(() => {
    // Find heading tags inside the article content
    const article = document.querySelector("article");
    if (!article) return;

    const headings = article.querySelectorAll("h2");
    const tocItems: TOCItem[] = [];

    headings.forEach((heading, idx) => {
      const text = heading.textContent || "";
      // Strip accents and spaces to make a clean ID slug
      const slug = text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
      
      const id = slug || `h2-${idx}`;
      heading.id = id;
      tocItems.push({ id, text });
    });

    queueMicrotask(() => setItems(tocItems));

    // Setup intersection observer to track currently viewable section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="space-y-4 sticky top-28 self-start">
      <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#f5f5f5] font-sans border-b border-[#242424]/40 pb-2">
        Mục Lục
      </h4>
      <nav className="flex flex-col gap-2.5 font-sans text-xs">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById(item.id);
              if (el) {
                const yOffset = -90; // account for sticky header
                const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({ top: y, behavior: "smooth" });
              }
            }}
            className={cn(
              "text-[#b3b3b3] hover:text-[#f5f5f5] transition-colors font-light leading-relaxed block pl-1.5 border-l border-transparent",
              activeId === item.id && "text-[#f5f5f5] font-semibold border-white"
            )}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </div>
  );
}
