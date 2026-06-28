"use client";

import Link from "next/link";
import * as React from "react";
import { siteConfig } from "@/config/site";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Layers,
  Compass,
  Database,
  Activity,
  CheckCircle2,
  Workflow,
  FileSpreadsheet,
  BookOpen,
  MessageSquare,
  Search,
  Award
} from "lucide-react";

// --- Sub-components for custom B&W SVGs and Mockups ---

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M14.5 8.5V6.75c0-.86.45-1.25 1.35-1.25h1.65V2.75A22.8 22.8 0 0 0 15.1 2.62c-2.38 0-4 1.45-4 4.07V8.5H8.5v3.1h2.6V21h3.2v-9.4h2.65l.42-3.1H14.5Z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function ThreadsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M17.8 10.7c-.35-4.2-2.75-6.7-6.25-6.7-3.75 0-6.45 2.95-6.45 8s2.82 8 7.12 8c3.18 0 5.58-1.7 5.58-4.42 0-2.38-1.75-3.75-5.1-3.95-1.78-.1-2.75.6-2.75 1.75 0 1.02.78 1.67 1.95 1.67 1.5 0 2.45-.9 2.45-2.4 0-2.12-1.58-3.48-3.98-3.48" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.1 8.45c1.82.45 3.05 1.48 3.58 3.08" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M15.2 2.75c.35 2.5 1.75 4.1 4.05 4.35v3.15a7.25 7.25 0 0 1-4-1.25v5.85c0 3.55-2.35 6.4-5.9 6.4-3.15 0-5.6-2.12-5.6-5.12 0-3.25 2.62-5.35 6.15-5.1v3.18c-1.45-.28-2.75.48-2.75 1.8 0 1.12.9 1.88 2.1 1.88 1.55 0 2.45-1.05 2.45-3.05V2.75h3.5Z" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.45 8.75H3.2V21h3.25V8.75ZM4.82 3A1.88 1.88 0 1 0 4.8 6.75 1.88 1.88 0 0 0 4.82 3Zm16 10.98c0-3.28-1.75-5.5-4.6-5.5-1.9 0-3.08 1.05-3.55 2.05V8.75H9.55V21h3.25v-6.45c0-1.7.9-2.72 2.25-2.72 1.28 0 2 .9 2 2.65V21h3.25v-7.02Z" />
    </svg>
  );
}

// Hero Illustration: Renders a central B&W avatar and floating connected BA concept cards.
function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[480px] aspect-square mx-auto flex items-center justify-center">
      {/* Background grid representing system design paper */}
      <div className="absolute inset-0 border border-black/10 dark:border-white/10 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:30px_30px] opacity-[0.25] dark:opacity-[0.15]"></div>

      {/* SVG Connecting lines in B&W */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400" fill="none">
        <path d="M200 200 L60 80" stroke="black" strokeWidth="1.5" strokeDasharray="4 4" className="dark:stroke-white opacity-40" />
        <path d="M200 200 L340 90" stroke="black" strokeWidth="1.5" strokeDasharray="4 4" className="dark:stroke-white opacity-40" />
        <path d="M200 200 L70 320" stroke="black" strokeWidth="1.5" strokeDasharray="4 4" className="dark:stroke-white opacity-40" />
        <path d="M200 200 L330 310" stroke="black" strokeWidth="1.5" strokeDasharray="4 4" className="dark:stroke-white opacity-40" />
        <circle cx="60" cy="80" r="4" fill="black" className="dark:fill-white" />
        <circle cx="340" cy="90" r="4" fill="black" className="dark:fill-white" />
        <circle cx="70" cy="320" r="4" fill="black" className="dark:fill-white" />
        <circle cx="330" cy="310" r="4" fill="black" className="dark:fill-white" />
      </svg>

      {/* Center Avatar Block */}
      <div className="relative z-10 w-44 h-44 rounded-full bg-white dark:bg-zinc-900 border-2 border-black dark:border-white flex items-center justify-center overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)]">
        {/* Geometric Stylized Person Illustration */}
        <svg viewBox="0 0 100 100" className="w-32 h-32 text-black dark:text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
          {/* Head & Hair */}
          <path d="M30 40 C30 25, 70 25, 70 40 C70 50, 30 50, 30 40 Z" fill="black" className="dark:fill-zinc-800" />
          <circle cx="50" cy="45" r="16" fill="white" className="dark:fill-zinc-900" />
          {/* Eyeglasses */}
          <rect x="39" y="40" width="10" height="7" rx="1" stroke="currentColor" fill="none" />
          <rect x="51" y="40" width="10" height="7" rx="1" stroke="currentColor" fill="none" />
          <line x1="49" y1="43" x2="51" y2="43" stroke="currentColor" />
          {/* Face Details */}
          <path d="M47 54 C47 54, 50 56, 53 54" stroke="currentColor" strokeLinecap="round" />
          {/* Body & Collar */}
          <path d="M25 85 C25 70, 35 68, 50 68 C65 68, 75 70, 75 85" fill="none" stroke="currentColor" />
          <path d="M40 68 L50 78 L60 68" stroke="currentColor" fill="none" />
        </svg>
      </div>

      {/* Floating Card: Workflow (Top-Left) */}
      <div className="absolute top-4 left-0 z-20 bg-white dark:bg-zinc-900 border border-black dark:border-white p-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] flex flex-col gap-1.5 w-36 animate-bounce" style={{ animationDuration: '4s' }}>
        <div className="flex items-center gap-1.5">
          <Workflow className="w-3.5 h-3.5 text-black dark:text-white" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-black dark:text-white">Quy trình</span>
        </div>
        {/* Mini Diagram representation */}
        <div className="flex items-center gap-1 mt-0.5">
          <div className="w-3 h-3 rounded-full border border-black dark:border-white"></div>
          <div className="w-3 h-[1px] bg-black dark:bg-white"></div>
          <div className="w-6 h-4 border border-black dark:border-white flex items-center justify-center text-[7px] font-bold">Tasks</div>
          <div className="w-3 h-[1px] bg-black dark:bg-white"></div>
          <div className="w-3 h-3 rotate-45 border border-black dark:border-white"></div>
        </div>
      </div>

      {/* Floating Card: Requirement (Top-Right) */}
      <div className="absolute top-10 right-0 z-20 bg-white dark:bg-zinc-900 border border-black dark:border-white p-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] flex flex-col gap-1 w-40 animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
        <div className="flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-black dark:text-white" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-black dark:text-white">Yêu cầu</span>
        </div>
        <div className="space-y-1 mt-1 text-[8px] font-semibold text-zinc-600 dark:text-zinc-400">
          <div className="flex items-center gap-1">
            <div className="w-2.5 h-2.5 border border-black dark:border-white flex items-center justify-center"><Check className="w-2 h-2 stroke-[3]" /></div>
            <span>Đã định nghĩa Quy tắc nghiệp vụ</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2.5 h-2.5 border border-black dark:border-white flex items-center justify-center"><Check className="w-2 h-2 stroke-[3]" /></div>
            <span>Đã chốt phạm vi MVP</span>
          </div>
        </div>
      </div>

      {/* Floating Card: Diagram (Bottom-Left) */}
      <div className="absolute bottom-6 left-2 z-20 bg-white dark:bg-zinc-900 border border-black dark:border-white p-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] flex flex-col gap-1 w-36 animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '0.5s' }}>
        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-black dark:text-white" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-black dark:text-white">Sơ đồ (ERD)</span>
        </div>
        {/* Simple visual database box schema */}
        <div className="border border-black dark:border-white text-[7px] font-mono p-1 bg-zinc-50 dark:bg-zinc-800 space-y-0.5 mt-1">
          <div className="border-b border-black dark:border-white font-bold pb-0.5">USER_TABLE</div>
          <div>PK | user_id</div>
          <div>FK | org_id</div>
        </div>
      </div>

      {/* Floating Card: UAT (Bottom-Right) */}
      <div className="absolute bottom-10 right-4 z-20 bg-white dark:bg-zinc-900 border border-black dark:border-white p-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] flex flex-col gap-1.5 w-32 animate-bounce" style={{ animationDuration: '3.8s', animationDelay: '1.5s' }}>
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-black dark:text-white" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-black dark:text-white">Trạng thái UAT</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[14px] font-black tracking-tight text-black dark:text-white">94% ĐẠT</span>
        </div>
        <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 border border-black dark:border-white">
          <div className="bg-black dark:bg-white h-full" style={{ width: '94%' }}></div>
        </div>
      </div>
    </div>
  );
}

// B&W Mockup 1: HRM Workflow diagram layout representation.
function HrmMockup() {
  return (
    <div className="w-full aspect-[16/10] bg-white dark:bg-zinc-900 border border-black dark:border-zinc-800 p-4 flex flex-col gap-3 relative overflow-hidden font-mono text-[9px]">
      <div className="flex items-center justify-between border-b border-black dark:border-zinc-800 pb-2">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-black dark:bg-white"></div>
          <span className="font-bold tracking-tight uppercase">Quy trình Onboarding HRM</span>
        </div>
        <div className="px-1.5 py-0.5 border border-black/30 dark:border-zinc-700 text-[8px] uppercase font-bold">BPMN 2.0</div>
      </div>
      {/* Swimlane visual */}
      <div className="flex-1 flex flex-col gap-2 relative">
        <div className="grid grid-cols-[50px_1fr] border-b border-black/10 dark:border-zinc-850 pb-1">
          <span className="font-bold border-r border-black/15 pr-1 text-zinc-500">Tuyển dụng</span>
          <div className="pl-2 flex items-center gap-2">
            <span className="p-1 border border-black dark:border-white font-bold bg-zinc-50 dark:bg-zinc-800">1. Đăng ký NS</span>
            <span className="text-zinc-400">➔</span>
            <span className="p-1 border border-black dark:border-white opacity-40">2. Gửi HĐ thử việc</span>
          </div>
        </div>
        <div className="grid grid-cols-[50px_1fr] border-b border-black/10 dark:border-zinc-850 pb-1">
          <span className="font-bold border-r border-black/15 pr-1 text-zinc-500">Nhân viên</span>
          <div className="pl-2 flex items-center gap-2">
            <span className="text-zinc-300">......</span>
            <span className="p-1 border border-black dark:border-white font-bold bg-zinc-50 dark:bg-zinc-800">3. Điền Profile & Sign</span>
            <span className="text-zinc-400">➔</span>
            <span className="p-1 border border-black dark:border-white bg-black text-white font-bold dark:bg-white dark:text-black">4. Check-in</span>
          </div>
        </div>
        <div className="grid grid-cols-[50px_1fr]">
          <span className="font-bold border-r border-black/15 pr-1 text-zinc-500">Hệ thống</span>
          <div className="pl-2 flex items-center gap-2">
            <span className="text-zinc-300">............</span>
            <span className="p-1 border border-black dark:border-white font-bold bg-zinc-50 dark:bg-zinc-800">5. Kích hoạt tài khoản</span>
            <span className="text-zinc-400">➔</span>
            <span className="w-3 h-3 rounded-full border-2 border-black dark:border-white flex items-center justify-center font-black">✓</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// B&W Mockup 2: CRM Discovery wireframe representation.
function CrmMockup() {
  return (
    <div className="w-full aspect-[16/10] bg-white dark:bg-zinc-900 border border-black dark:border-zinc-800 p-4 flex flex-col gap-3 relative overflow-hidden font-mono text-[9px]">
      <div className="flex items-center justify-between border-b border-black dark:border-zinc-800 pb-2">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-zinc-400 dark:bg-zinc-650"></div>
          <span className="font-bold tracking-tight uppercase">Khảo sát Phễu Khách hàng CRM</span>
        </div>
        <span className="text-[8px] uppercase font-bold text-zinc-500">Ánh xạ yêu cầu</span>
      </div>
      {/* Wireframe metrics & diagram */}
      <div className="flex-1 grid grid-cols-3 gap-2">
        <div className="border border-black dark:border-zinc-850 p-2 flex flex-col justify-between">
          <span className="text-zinc-500 text-[8px] uppercase">1. Khách hàng tiềm năng</span>
          <span className="text-sm font-bold tracking-tight">12,400</span>
          <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1 border border-black/15"></div>
        </div>
        <div className="border border-black dark:border-zinc-850 p-2 flex flex-col justify-between">
          <span className="text-zinc-500 text-[8px] uppercase">2. Đã liên hệ</span>
          <span className="text-sm font-bold tracking-tight">4,850</span>
          <div className="w-full bg-zinc-150 dark:bg-zinc-850 h-1 border border-black/15">
            <div className="bg-black dark:bg-white h-full" style={{ width: '40%' }}></div>
          </div>
        </div>
        <div className="border border-black dark:border-zinc-850 p-2 flex flex-col justify-between">
          <span className="text-zinc-500 text-[8px] uppercase">3. Tỷ lệ chuyển đổi</span>
          <span className="text-sm font-bold tracking-tight">12.5%</span>
          <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1 border border-black/15">
            <div className="bg-black dark:bg-white h-full" style={{ width: '12.5%' }}></div>
          </div>
        </div>
      </div>
      {/* Entity diagram link details */}
      <div className="p-1 border border-black/15 dark:border-zinc-800 text-[8px] text-zinc-550 dark:text-zinc-400">
        📌 Business Rule: Yêu cầu chuyển đổi khách hàng tiềm năng phải ghi nhận UTM Source và Lịch sử tương tác.
      </div>
    </div>
  );
}

// B&W Mockup 3: Video MVP wireframe layout.
function VideoMockup() {
  return (
    <div className="w-full aspect-[16/10] bg-white dark:bg-zinc-900 border border-black dark:border-zinc-800 p-4 flex flex-col gap-3 relative overflow-hidden font-mono text-[9px]">
      <div className="flex items-center justify-between border-b border-black dark:border-zinc-800 pb-2">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 bg-black dark:bg-white flex items-center justify-center text-[7px] font-bold text-white dark:text-black">▶</div>
          <span className="font-bold tracking-tight uppercase">Sơ đồ luồng Video MVP</span>
        </div>
        <div className="px-1 py-0.5 border border-black dark:border-white font-extrabold text-[7px]">PHẠM VI MVP</div>
      </div>
      {/* Video editor wireframe */}
      <div className="flex-1 grid grid-cols-[70px_1fr] gap-2">
        <div className="border border-black/20 dark:border-zinc-800 p-1.5 flex flex-col gap-1 bg-zinc-50 dark:bg-zinc-850">
          <span className="font-bold border-b border-black/10 dark:border-zinc-750 pb-0.5 uppercase text-[7px]">Thư viện</span>
          <div className="h-2 border border-black/10"></div>
          <div className="h-2 border border-black/10 bg-zinc-200 dark:bg-zinc-700"></div>
          <div className="h-2 border border-black/10"></div>
        </div>
        <div className="border border-black/30 dark:border-zinc-750 p-2 flex flex-col justify-between">
          <div className="w-full aspect-[16/9] border border-black/15 flex items-center justify-center bg-zinc-50 dark:bg-zinc-800">
            <span className="text-[8px] text-zinc-400 font-bold uppercase">Giao diện Storyboard</span>
          </div>
          <div className="flex gap-1 mt-1.5">
            <div className="flex-1 h-3 border border-black flex items-center justify-center text-[7px] font-bold">Đường âm thanh</div>
            <div className="flex-1 h-3 border border-black flex items-center justify-center text-[7px] font-bold">Phụ đề</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const socialLinks = [
    { name: "Facebook", href: siteConfig.author.facebook, icon: FacebookIcon },
    { name: "Instagram", href: siteConfig.author.instagram, icon: InstagramIcon },
    { name: "Threads", href: "https://www.threads.net", icon: ThreadsIcon },
    { name: "TikTok", href: "https://www.tiktok.com", icon: TikTokIcon },
    { name: "LinkedIn", href: siteConfig.author.linkedin, icon: LinkedinIcon },
  ];

  return (
    <div className="w-full bg-[#F5F5F5] dark:bg-[#09090B] text-zinc-950 dark:text-zinc-50 transition-colors">

      {/* 1. HERO SECTION */}
      <section className="relative py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-850 overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              {/* Little Badge Label */}
              <span className="inline-block px-3 py-1 border border-black dark:border-white text-xs font-bold uppercase tracking-widest text-black dark:text-white bg-white dark:bg-zinc-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
                MIDDLE BA - JUNIOR FE DEV - FRESHER PM

              </span>

              {/* Title heading */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-black dark:text-white">
                Xin chào, mình là Alex Tran

              </h1>

              {/* Description Paragraph */}
              <p className="text-base sm:text-lg leading-relaxed text-zinc-650 dark:text-zinc-400 max-w-xl font-medium">
                Mình hiện là một Middle Business Analyst làm việc tại Hà Nội.<br />
                Mình thích chia sẻ các kiến thức về công việc, định hướng và hành trình về ngành nghề của mình.<br />
                Hãy liên hệ với mình khi bạn có quan tâm. Rất vui được làm quen với bạn.
              </p>

              {/* Call-to-actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <Link
                  href="#articles"
                  className="inline-flex items-center justify-center px-6 py-3 border border-black dark:border-white bg-black dark:bg-white text-sm font-bold uppercase tracking-widest text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.15)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] transition-all text-center"
                >
                  Đọc bài viết
                </Link>
                <Link
                  href="#case-study"
                  className="inline-flex items-center justify-center px-6 py-3 border border-black dark:border-white bg-transparent text-sm font-bold uppercase tracking-widest text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all text-center"
                >
                  Xem Case Study
                </Link>
              </div>

              {/* Social links */}
              <div className="flex flex-wrap gap-2 pt-2">
                {socialLinks.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Mở ${name}`}
                    title={name}
                    className="inline-flex h-9 items-center gap-2 border border-zinc-300 bg-white/60 px-3 text-xs font-mono font-bold tracking-tight text-zinc-700 transition-all hover:border-black hover:bg-black hover:text-white dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column (Vector Illustration) */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <HeroIllustration />
            </div>

          </div>
        </div>
      </section>

      {/* 2. SKILL / STATS SECTION */}
      <section className="py-12 border-b border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { title: "ERP", tag: "Thiết kế hệ thống", icon: <Database className="w-5 h-5" /> },
              { title: "EduTech", tag: "LMS & Quản trị", icon: <Layers className="w-5 h-5" /> },
              { title: "BPMN", tag: "Quy trình nghiệp vụ", icon: <Workflow className="w-5 h-5" /> },
              { title: "ERD", tag: "Cấu trúc CSDL", icon: <Activity className="w-5 h-5" /> },
              { title: "User Story", tag: "Phạm vi Agile", icon: <FileText className="w-5 h-5" /> },
              { title: "UAT", tag: "Xác minh & Nghiệm thu", icon: <CheckCircle2 className="w-5 h-5" /> }
            ].map((stat, i) => (
              <div
                key={stat.title}
                className="group p-5 border border-zinc-200 dark:border-zinc-800 bg-[#F9F9F9] dark:bg-zinc-900 hover:border-black dark:hover:border-white transition-all duration-300 flex flex-col justify-between items-start gap-4"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[10px] font-mono font-black text-zinc-400 dark:text-zinc-550">0{i + 1}</span>
                  <div className="text-zinc-700 dark:text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors">
                    {stat.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-extrabold tracking-tight text-black dark:text-white group-hover:underline">{stat.title}</h3>
                  <p className="text-[10px] font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider mt-0.5">{stat.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BLACK FEATURE SECTION */}
      <section className="py-20 md:py-28 border-b border-black bg-black text-white dark:bg-zinc-950 relative overflow-hidden">
        {/* Background Grid Accent */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0c_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0c_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mb-16">
            <span className="inline-block px-2 py-0.5 border border-zinc-750 text-[10px] uppercase font-bold tracking-widest text-zinc-400 mb-3">
              Năng lực cốt lõi
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase">
              Trung tâm kiến thức BA
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-semibold">
              Nơi tổng hợp các bài viết thực chiến về phân tích nghiệp vụ, quy trình, tài liệu BA và cách làm việc với stakeholder trong dự án phần mềm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Phân tích nghiệp vụ",
                desc: "Khảo sát, đặt câu hỏi, phân tích yêu cầu và chốt phạm vi.",
                icon: <Search className="w-8 h-8 text-zinc-300 stroke-[1.5]" />
              },
              {
                title: "Mô hình hóa quy trình",
                desc: "Biểu diễn quy trình bằng BPMN, activity diagram và sequence diagram.",
                icon: <Workflow className="w-8 h-8 text-zinc-300 stroke-[1.5]" />
              },
              {
                title: "Viết tài liệu",
                desc: "Viết BRD, SRS, User Story, UAT và biên bản chốt phạm vi MVP.",
                icon: <FileText className="w-8 h-8 text-zinc-300 stroke-[1.5]" />
              }
            ].map((card, i) => (
              <div
                key={card.title}
                className="p-8 bg-zinc-900/60 dark:bg-zinc-900 border border-zinc-800 hover:border-zinc-650 transition-all flex flex-col gap-6"
              >
                <div className="flex items-start justify-between">
                  <div className="p-3 border border-zinc-850 bg-black/40">
                    {card.icon}
                  </div>
                  <span className="text-2xl font-black font-mono text-zinc-700">0{i + 1}</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold tracking-tight text-white">{card.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-medium">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section id="about" className="py-20 md:py-28 border-b border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: Portrait Polaroid card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[360px] bg-[#F5F5F5] dark:bg-zinc-800 border border-black dark:border-zinc-700 p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.8)]">
                {/* Polaroid content: vector sketch outline */}
                <div className="w-full aspect-square border border-black/20 bg-white dark:bg-zinc-950 flex items-center justify-center p-6 overflow-hidden relative">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none"></div>

                  {/* Schematic sketch diagram for personal photo placeholder */}
                  <svg className="w-full h-full text-black dark:text-white" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="10" y="10" width="80" height="80" rx="3" strokeWidth="1" strokeDasharray="3 3" />
                    {/* User profile diagram nodes */}
                    <circle cx="50" cy="40" r="14" fill="none" strokeWidth="2" />
                    <path d="M25 78 C25 60, 35 58, 50 58 C65 58, 75 60, 75 78" strokeWidth="2" />
                    {/* Floating mini diagram markers */}
                    <circle cx="20" cy="25" r="4" fill="black" />
                    <line x1="20" y1="29" x2="20" y2="40" strokeWidth="1" />
                    <rect x="14" y="40" width="12" height="8" rx="1" fill="white" stroke="currentColor" strokeWidth="1" />

                    <circle cx="80" cy="25" r="4" fill="white" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="80" y1="29" x2="80" y2="45" strokeWidth="1" />
                    <path d="M74 45 L86 45 L80 54 Z" fill="white" stroke="currentColor" strokeWidth="1" />
                  </svg>
                </div>
                <div className="pt-4 pb-2 text-center font-mono">
                  <p className="text-xs font-black tracking-widest text-black dark:text-white">Alex Tran</p>
                  <p className="text-[9px] uppercase tracking-widest text-zinc-550 dark:text-zinc-400 mt-1 font-extrabold">TỪ NĂM 2020 • ERP / EDUTECH</p>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative & Specialties */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-550 dark:text-zinc-400 border-b border-black dark:border-white pb-1">
                Tiểu sử
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-black dark:text-white uppercase">
                Giới thiệu
              </h2>
              <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 font-medium">
                Tôi là Business Analyst tập trung vào các dự án ERP và Education. Tôi thích biến các vấn đề nghiệp vụ phức tạp thành tài liệu rõ ràng, dễ hiểu và có thể triển khai được cho đội phát triển.
              </p>

              {/* Highlights Block */}
              <div className="w-full space-y-4 pt-2">
                {[
                  { title: "ERP / HRM / CRM", desc: "Kinh nghiệm thực chiến khảo sát và thiết kế luồng quy trình vận hành phức tạp của doanh nghiệp." },
                  { title: "Quy trình nghiệp vụ", desc: "Chuẩn hóa và biểu diễn trực quan các quy trình nghiệp vụ thông qua BPMN & Sequence Diagrams." },
                  { title: "Tài liệu BA thực chiến", desc: "Viết tài liệu rõ ràng, thực tiễn (BRD, SRS, User Stories) làm cầu nối tối ưu cho Dev & Stakeholders." }
                ].map((item) => (
                  <div key={item.title} className="flex gap-3 items-start border-l-2 border-black dark:border-white pl-4">
                    <div className="space-y-0.5">
                      <h4 className="text-sm font-extrabold text-black dark:text-white">{item.title}</h4>
                      <p className="text-xs text-zinc-550 dark:text-zinc-400 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-2 group text-xs font-bold uppercase tracking-widest text-black dark:text-white border-b-2 border-black dark:border-white pb-1 hover:text-zinc-550 dark:hover:text-zinc-350 transition-all"
              >
                Xem thêm về tôi
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 5. CASE STUDY SECTION */}
      <section id="case-study" className="py-20 md:py-28 border-b border-black bg-black text-white dark:bg-zinc-950">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <span className="inline-block px-2 py-0.5 border border-zinc-750 text-[10px] uppercase font-bold tracking-widest text-zinc-400 mb-3">
              Hồ sơ năng lực
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase">
              Case Study tiêu biểu
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-semibold">
              Một số tình huống phân tích nghiệp vụ và thiết kế giải pháp từ các dự án thực tế.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "HRM Workflow Optimization",
                vietnameseTitle: "Tối ưu hóa quy trình HRM",
                desc: "Chuẩn hóa quy trình onboarding, chấm công, WFH và đánh giá thử việc.",
                tag: "ERP / Vận hành",
                mockup: <HrmMockup />
              },
              {
                title: "CRM Discovery & Lead Flow",
                vietnameseTitle: "Phân tích quy trình CRM",
                desc: "Phân tích nhu cầu quản lý khách hàng, liên hệ, trạng thái chăm sóc và lịch sử tương tác.",
                tag: "CRM / Yêu cầu",
                mockup: <CrmMockup />
              },
              {
                title: "Video Generation MVP Definition",
                vietnameseTitle: "Xác định MVP Tạo Video",
                desc: "Xác định phạm vi MVP cho hệ thống tạo video từ ý tưởng, storyboard, audio và MP4.",
                tag: "EduTech / Phạm vi MVP",
                mockup: <VideoMockup />
              }
            ].map((project) => (
              <div
                key={project.title}
                className="group flex flex-col border border-zinc-800 bg-zinc-900/40 dark:bg-zinc-900 hover:border-zinc-650 transition-all p-5"
              >
                {/* Mockup Top Image Box */}
                <div className="mb-6 border border-zinc-800 bg-black overflow-hidden group-hover:scale-[1.01] transition-transform duration-300">
                  {project.mockup}
                </div>

                {/* Case Info */}
                <div className="flex-1 flex flex-col justify-between items-start gap-4">
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase font-bold tracking-wider text-zinc-500 font-mono">
                      {project.tag}
                    </span>
                    <h3 className="text-lg font-extrabold tracking-tight text-white group-hover:underline">
                      {project.vietnameseTitle}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                      {project.desc}
                    </p>
                  </div>
                  <Link
                    href={`/portfolio`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                  >
                    Xem chi tiết
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ARTICLES SECTION */}
      <section id="articles" className="py-20 md:py-28 border-b border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <span className="inline-block px-2 py-0.5 border border-zinc-200 dark:border-zinc-800 text-[10px] uppercase font-bold tracking-widest text-zinc-500 mb-3">
                Cơ sở kiến thức
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-black dark:text-white uppercase">
                Bài viết mới nhất
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 group text-xs font-bold uppercase tracking-widest text-black dark:text-white border-b-2 border-black dark:border-white pb-1 hover:text-zinc-550 dark:hover:text-zinc-350 transition-all self-start md:self-auto"
            >
              Tất cả bài viết
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "BA cần hỏi gì khi khảo sát nghiệp vụ ERP?",
                desc: "Những nhóm câu hỏi giúp BA hiểu đúng vấn đề, vai trò và quy trình thực tế.",
                tag: "Phân tích nghiệp vụ",
                readTime: "8 phút đọc"
              },
              {
                title: "Cách viết User Story rõ ràng cho dự án MVP",
                desc: "Từ nhu cầu người dùng đến backlog có thể triển khai và kiểm thử.",
                tag: "User Story",
                readTime: "6 phút đọc"
              },
              {
                title: "Từ quy trình nghiệp vụ đến BPMN",
                desc: "Cách chuyển mô tả nghiệp vụ thành flow dễ hiểu cho team dự án.",
                tag: "Quy trình",
                readTime: "10 phút đọc"
              }
            ].map((art) => (
              <article
                key={art.title}
                className="group flex flex-col justify-between p-6 border border-zinc-200 dark:border-zinc-800 bg-[#FBFBFB] dark:bg-zinc-950 hover:border-black dark:hover:border-white transition-all shadow-[0px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[5px_5px_0px_0px_rgba(255,255,255,0.85)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[9px] font-mono font-bold text-zinc-500 uppercase">
                    <span>{art.tag}</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-black dark:text-white group-hover:underline leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed font-medium">
                    {art.desc}
                  </p>
                </div>
                <Link
                  href={`/blog`}
                  className="inline-flex items-center gap-1 group text-xs font-bold uppercase tracking-wider text-black dark:text-white mt-6 pt-4 border-t border-zinc-150 dark:border-zinc-850 hover:text-zinc-600 dark:hover:text-zinc-350 transition-colors"
                >
                  Đọc thêm
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RESOURCE SECTION */}
      <section id="resources" className="py-20 md:py-28 border-b border-zinc-200 dark:border-zinc-850 bg-zinc-100 dark:bg-zinc-950">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <span className="inline-block px-2 py-0.5 border border-zinc-300 dark:border-zinc-850 text-[10px] uppercase font-bold tracking-widest text-zinc-550 dark:text-zinc-400 mb-3">
              Tài nguyên BA
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-black dark:text-white uppercase">
              Tài nguyên cho BA mới vào nghề
            </h2>
            <p className="text-xs sm:text-sm text-zinc-550 dark:text-zinc-400 mt-2 font-semibold">
              Tài liệu chuyên môn, checklists và biểu mẫu thực chiến giúp BA mới bắt đầu tối ưu hóa công việc.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Checklist khảo sát nghiệp vụ",
                desc: "Bộ câu hỏi khảo sát cấu trúc quy trình, phòng ban, và hệ thống kế thừa.",
                icon: <Search className="w-5 h-5 text-black dark:text-white" />
              },
              {
                title: "Template User Story",
                desc: "Mẫu viết User Story chuẩn với Acceptance Criteria chi tiết cho đội ngũ DEV.",
                icon: <FileSpreadsheet className="w-5 h-5 text-black dark:text-white" />
              },
              {
                title: "Mẫu biên bản chốt phạm vi MVP",
                desc: "Biên bản thống nhất phạm vi phát triển giai đoạn đầu tiên cùng Product Owner.",
                icon: <Award className="w-5 h-5 text-black dark:text-white" />
              },
              {
                title: "Checklist UAT cơ bản",
                desc: "Kịch bản kiểm thử mẫu để nghiệm thu sản phẩm thực tế với stakeholder.",
                icon: <CheckCircle2 className="w-5 h-5 text-black dark:text-white" />
              }
            ].map((resource) => (
              <div
                key={resource.title}
                className="p-6 border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 hover:border-black dark:hover:border-white transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 border border-zinc-200 dark:border-zinc-850 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center">
                    {resource.icon}
                  </div>
                  <h3 className="text-sm font-extrabold tracking-tight text-black dark:text-white leading-tight">
                    {resource.title}
                  </h3>
                  <p className="text-[11px] text-zinc-550 dark:text-zinc-400 leading-relaxed font-semibold">
                    {resource.desc}
                  </p>
                </div>
                <button
                  onClick={() => alert(`Đang tải tài liệu: ${resource.title}`)}
                  className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-black dark:text-white border-b border-black dark:border-white pb-0.5 hover:opacity-70 transition-opacity self-start mt-2"
                >
                  Tải biểu mẫu
                  <ArrowDownIcon className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT CTA SECTION */}
      <section id="contact" className="py-20 md:py-28 bg-white dark:bg-zinc-900">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative border-2 border-black dark:border-white bg-black text-white dark:bg-zinc-950 p-8 md:p-16 flex flex-col items-center text-center gap-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.95)] overflow-hidden">
            {/* Background design accents */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

            <span className="relative z-10 inline-block px-3 py-1 border border-zinc-700 text-[10px] uppercase font-mono font-bold tracking-widest text-zinc-400">
              Kết nối
            </span>

            <h2 className="relative z-10 text-3xl md:text-5xl font-black tracking-tight leading-tight uppercase max-w-2xl">
              Hãy kết nối và thảo luận về Phân tích nghiệp vụ.
            </h2>

            <p className="relative z-10 text-sm md:text-base text-zinc-400 leading-relaxed font-medium max-w-xl">
              Bạn có thể kết nối với tôi để trao đổi về BA, ERP, Education, tài liệu nghiệp vụ hoặc cơ hội hợp tác.
            </p>

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
              <a
                href="mailto:friday.ba@gmail.com"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-white bg-white text-xs font-bold uppercase tracking-wider text-black hover:bg-zinc-200 transition-colors"
              >
                Liên hệ với tôi
              </a>
              <a
                href="https://linkedin.com/in/friday-ba"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-white bg-transparent text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

// Arrow Down SVG helper icon
function ArrowDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}
