"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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

  // Close mobile nav on transition
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Trang Chủ", href: "/tarot" },
    { label: "Giới Thiệu", href: "/tarot/gioi-thieu" },
    { label: "Dịch Vụ", href: "/tarot/dich-vu" },
    { label: "Kiến Thức", href: "/tarot/kien-thuc" },
    { label: "Chính Sách", href: "/tarot/chinh-sach" },
    { label: "Liên Hệ", href: "/tarot/lien-he" },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent bg-transparent text-[#f4f0fa]",
          isScrolled && "bg-[#08070d]/85 backdrop-blur-md border-tarot-border/60 shadow-lg shadow-[#000]/30"
        )}
      >
        <Container className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/tarot" className="flex items-center gap-2.5 group">
            {/* Elegant Celestial SVG Logo */}
            <svg
              viewBox="0 0 100 100"
              className="h-9 w-9 text-tarot-gold transition-transform duration-500 group-hover:rotate-[180deg]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              {/* Crescent Moon */}
              <path
                d="M50 20 C66.5 20, 80 33.5, 80 50 C80 66.5, 66.5 80, 50 80 C40 80, 31 75.5, 25 68.5 C38.5 68.5, 48.5 58.5, 48.5 45 C48.5 35, 42.5 26.5, 33.5 22.5 C38.5 21, 44 20, 50 20 Z"
                fill="currentColor"
                opacity="0.1"
              />
              <circle cx="50" cy="50" r="38" strokeDasharray="3 3" opacity="0.3" />
              {/* Central Star */}
              <polygon
                points="50,38 53,46 61,46 55,51 57,59 50,54 43,59 45,51 39,46 47,46"
                fill="currentColor"
              />
            </svg>
            <div className="flex flex-col">
              <span className="font-cormorant text-xl tracking-wider font-semibold text-tarot-text">
                FRIDAY TAROT
              </span>
              <span className="text-[8px] font-sans tracking-[0.25em] text-tarot-gold font-bold uppercase leading-none">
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
                    "text-xs font-semibold tracking-widest uppercase transition-colors hover:text-tarot-gold relative py-1",
                    isActive ? "text-tarot-gold font-bold" : "text-tarot-text-muted"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-tarot-gold animate-fade-in" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Booking CTA Button (Desktop) */}
          <div className="hidden lg:flex items-center">
            <Link href="/tarot/dat-lich">
              <TarotButton variant="gold" className="text-xs py-2.5 px-5">
                Đặt Lịch Trải Bài
              </TarotButton>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-tarot-text hover:text-tarot-gold transition-colors focus:outline-none"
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
