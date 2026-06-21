"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    queueMicrotask(() => setIsOpen(false));
  }, [pathname]);

  return (
    <div className="flex md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center p-2 rounded-none text-black hover:bg-zinc-100 dark:text-white dark:hover:bg-zinc-900 focus:outline-none border border-black dark:border-white"
        aria-expanded={isOpen}
      >
        <span className="sr-only">Bật/Tắt Menu</span>
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {isOpen && (
        <div className="fixed inset-0 top-16 z-50 grid h-[calc(100vh-4rem)] grid-flow-row auto-rows-max overflow-auto p-6 pb-32 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 duration-200 animate-in fade-in slide-in-from-top-4">
          <nav className="relative grid gap-4 rounded-none bg-white dark:bg-zinc-950 p-4">
            {siteConfig.mainNav.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className={cn(
                  "flex w-full items-center rounded-none p-3 text-sm font-bold uppercase tracking-wider transition-colors border-b border-zinc-100 dark:border-zinc-900",
                  pathname === item.href || (item.href.startsWith("/#") && pathname === "/")
                    ? "text-black dark:text-white border-black dark:border-white"
                    : "text-zinc-550 hover:text-black dark:text-zinc-450 dark:hover:text-white"
                )}
              >
                {item.title}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 flex w-full items-center justify-center rounded-none border border-black dark:border-white bg-black dark:bg-white p-3 text-xs font-bold uppercase tracking-widest text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200"
            >
              Kết nối ngay
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}

