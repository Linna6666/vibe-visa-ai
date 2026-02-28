"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

function SGLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Red top half */}
      <path d="M0 6 Q0 0 6 0 L30 0 Q36 0 36 6 L36 18 L0 18 Z" fill="#EF3340" />
      {/* White bottom half */}
      <path d="M0 18 L36 18 L36 30 Q36 36 30 36 L6 36 Q0 36 0 30 Z" fill="#ffffff" />
      {/* Crescent moon (white on red half) */}
      <circle cx="13" cy="10" r="4.5" fill="white" />
      <circle cx="15.2" cy="10" r="3.6" fill="#EF3340" />
      {/* 5 stars in arc */}
      <g fill="white" transform="translate(19.5, 9.5)">
        {/* Star 1 - top center */}
        <polygon points="0,-2.2 0.52,-0.72 2.09,-0.72 0.87,0.27 1.29,1.72 0,0.88 -1.29,1.72 -0.87,0.27 -2.09,-0.72 -0.52,-0.72" transform="translate(0,-2.5) scale(0.8)" />
        {/* Star 2 - top right */}
        <polygon points="0,-2.2 0.52,-0.72 2.09,-0.72 0.87,0.27 1.29,1.72 0,0.88 -1.29,1.72 -0.87,0.27 -2.09,-0.72 -0.52,-0.72" transform="translate(2.2,-0.8) scale(0.8)" />
        {/* Star 3 - right */}
        <polygon points="0,-2.2 0.52,-0.72 2.09,-0.72 0.87,0.27 1.29,1.72 0,0.88 -1.29,1.72 -0.87,0.27 -2.09,-0.72 -0.52,-0.72" transform="translate(1.4,1.9) scale(0.8)" />
        {/* Star 4 - left */}
        <polygon points="0,-2.2 0.52,-0.72 2.09,-0.72 0.87,0.27 1.29,1.72 0,0.88 -1.29,1.72 -0.87,0.27 -2.09,-0.72 -0.52,-0.72" transform="translate(-1.4,1.9) scale(0.8)" />
        {/* Star 5 - top left */}
        <polygon points="0,-2.2 0.52,-0.72 2.09,-0.72 0.87,0.27 1.29,1.72 0,0.88 -1.29,1.72 -0.87,0.27 -2.09,-0.72 -0.52,-0.72" transform="translate(-2.2,-0.8) scale(0.8)" />
      </g>
    </svg>
  );
}

export function Navbar() {
  const [lang, setLang] = useState<"zh" | "en">("zh");

  const navItems = [
    { href: "/chat", label: lang === "zh" ? "AI 问答" : "AI Chat" },
    { href: "/pricing", label: lang === "zh" ? "定价" : "Pricing" },
    { href: "/consult", label: lang === "zh" ? "预约顾问" : "Book Advisor" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/8 backdrop-blur-xl bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <SGLogo />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-white text-sm tracking-wide">
                {lang === "zh" ? "新西兰签证助手" : "NZVisa.ai"}
              </span>
              <span className="text-[10px] text-white/35 tracking-wider">
                SINGAPORE → NEW ZEALAND
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "zh" ? "en" : "zh")}
              className="text-xs text-white/50 hover:text-white/80 transition-colors border border-white/10 rounded-md px-2 py-1"
            >
              {lang === "zh" ? "EN" : "中文"}
            </button>
            <Button variant="ghost" size="sm" className="text-white/70 hover:text-white hidden md:flex">
              {lang === "zh" ? "登录" : "Login"}
            </Button>
            <Button size="sm" className="bg-red-600 hover:bg-red-500 text-white hidden md:flex">
              {lang === "zh" ? "免费试用" : "Try Free"}
            </Button>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="sm" className="text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background border-white/10">
                <div className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href} className="text-white/70 hover:text-white text-lg">
                      {item.label}
                    </Link>
                  ))}
                  <Button className="bg-red-600 hover:bg-red-500 text-white mt-4">
                    {lang === "zh" ? "免费试用" : "Try Free"}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
