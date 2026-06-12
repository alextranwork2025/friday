"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90 text-zinc-900 dark:text-zinc-100">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-8 md:gap-12">
          {/* Logo Section */}
          <Link href="/" className="flex flex-col justify-center leading-none group">
            <span className="font-sans text-lg font-extrabold tracking-tight text-black dark:text-white transition-colors">
              Friday BA
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 dark:text-zinc-400 mt-0.5">
              Business Analyst
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {siteConfig.mainNav.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className={cn(
                  "text-sm font-medium tracking-tight transition-colors hover:text-black dark:hover:text-white relative py-1",
                  pathname === item.href || (item.href.startsWith("/#") && pathname === "/")
                    ? "text-black font-semibold dark:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-black dark:after:bg-white"
                    : "text-zinc-550 dark:text-zinc-400"
                )}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        {/* Action Button & Mobile Nav */}
        <div className="flex items-center space-x-4">
          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-none border border-black dark:border-white bg-black dark:bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-white dark:text-black transition-all hover:bg-zinc-800 dark:hover:bg-zinc-200 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.2)] dark:hover:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.2)]"
          >
            Let’s Connect
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}

