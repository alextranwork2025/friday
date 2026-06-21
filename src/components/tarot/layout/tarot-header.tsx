"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { TarotButton } from "../shared/tarot-button";
import { TarotMobileMenu } from "./tarot-mobile-menu";

export function TarotHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Trang chủ", href: "/tarot" },
    { label: "Hành trình 78 lá", href: "/tarot/hoc-78-la" },
    { label: "Kiến thức", href: "/tarot/kien-thuc" },
    { label: "Dịch vụ", href: "/tarot/dich-vu" },
    { label: "Giới thiệu", href: "/tarot/gioi-thieu" },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent bg-transparent text-[#f5f5f5]",
          isScrolled && "bg-[#050505]/85 backdrop-blur-md border-[#242424]/60 shadow-lg shadow-[#000]/30"
        )}
      >
        <Container className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/tarot" className="flex items-center gap-2.5 group">
            <Compass className="h-9 w-9 text-[#f5f5f5] transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} />
            <div className="flex flex-col">
              <span className="font-cormorant text-xl tracking-wider font-semibold text-[#f5f5f5]">
                FRIDAY TAROT
              </span>
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#f5f5f5] font-bold uppercase leading-none">
                Academic Practice
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-9">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/tarot"
                  ? pathname === "/tarot"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-xs font-semibold tracking-widest uppercase transition-colors hover:text-[#f5f5f5] relative py-1",
                    isActive ? "text-[#f5f5f5] font-bold" : "text-[#b3b3b3]"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white animate-fade-in" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Booking CTA Button (Desktop) */}
          <div className="hidden lg:flex items-center">
            <Link href="/tarot/dat-lich">
              <TarotButton variant="primary" className="text-xs py-2.5 px-5">
                Đặt lịch
              </TarotButton>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#f5f5f5] hover:text-[#f5f5f5] transition-colors focus:outline-none"
            aria-label={isMobileMenuOpen ? "Đóng menu" : "Mở menu"}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </Container>
      </header>

      {/* Mobile Drawer Menu */}
      <TarotMobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navLinks={navLinks}
        pathname={pathname}
      />
    </>
  );
}
