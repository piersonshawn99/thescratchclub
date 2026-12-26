"use client";

import AnnouncementBar from "./AnnouncementBar";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LINKS } from "./links";
import { track } from "@/lib/analytics";
import { useState, useEffect, useRef } from "react";

/** ---------- Icons (inline, no external deps) ---------- */
function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7m5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10m6.5-.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"
      />
    </svg>
  );
}
function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M13 3h4a1 1 0 0 1 1 1v4h-3a2 2 0 0 0-2 2v3h5l-1 4h-4v6h-4v-6H6v-4h3V9a5 5 0 0 1 5-5Z" />
    </svg>
  );
}
function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M23 12s0-3.4-.4-4.9c-.2-.8-.8-1.5-1.6-1.7C19 4 12 4 12 4s-7 0-9 .4c-.8.2-1.4.9-1.6 1.7C1 8.6 1 12 1 12s0 3.4.4 4.9c.2.8.8 1.5 1.6 1.7C5 20 12 20 12 20s7 0 9-.4c.8-.2 1.4-.9 1.6-1.7.4-1.5.4-4.9.4-4.9ZM10 15.5v-7l6 3.5-6 3.5Z"
      />
    </svg>
  );
}
function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
    </svg>
  );
}

function cx(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const SOCIAL: {
  label: string;
  href: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}[] = [];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function updateSpacer() {
      const spacer = document.getElementById("header-spacer");
      if (headerRef.current && spacer) {
        spacer.style.height = headerRef.current.clientHeight + "px";
      }
    }
    updateSpacer();
    setTimeout(updateSpacer, 50);
    setTimeout(updateSpacer, 200);
    window.addEventListener("resize", updateSpacer);
    return () => window.removeEventListener("resize", updateSpacer);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (!menuRef.current) return;
      const target = e.target as Node;
      if (menuButtonRef.current && menuButtonRef.current.contains(target)) return;
      if (!menuRef.current.contains(target)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const nav = [
    { label: "How to Play", href: LINKS.howToPlay },
    { label: "Memberships", href: LINKS.memberships },
    { label: "Gift Cards", href: LINKS.giftCards },
    { label: "Coaching", href: LINKS.coaching },
    { label: "Golf + Life", href: LINKS.golfLife },
    { label: "Courses", href: LINKS.courses },
    { label: "Locations", href: "/locations" },
    { label: "About", href: LINKS.about },
    { label: "Contact", href: LINKS.contact },
  ];

  const ctaHref = LINKS.bookNow;

  return (
    <>
      <div ref={headerRef} className="fixed top-0 left-0 right-0 z-[100]">
        <AnnouncementBar />

        <header className="w-full border-b border-neutral-200 backdrop-blur bg-white/95">
          {/* Utility strip */}
          <div className="hidden md:block border-b border-neutral-200/70 bg-neutral-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-9 items-center justify-between text-xs text-neutral-600">
              <div className="flex items-center gap-6">
                <span className="hidden lg:inline">The Pursuit of Better Golf</span>
              </div>
              <div className="flex items-center gap-3">
                {SOCIAL.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-1 rounded hover:text-[#143029]"
                    onClick={() => track("social_click", { label, location: "header_top" })}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Main bar */}
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-12 md:h-16 items-center justify-between gap-3 lg:gap-4 xl:gap-7">
              <Link
                href="/"
                className="flex shrink-0 items-center"
                onClick={() => track("nav_logo_click")}
              >
                <Image
                  src="/images/brand/sc_logo_horizontal_green.png"
                  alt="The Scratch Club"
                  width={220}
                  height={48}
                  className="h-8 w-auto max-w-[180px] object-contain md:h-10 md:max-w-[180px] xl:max-w-[220px]"
                  priority
                />
              </Link>
              <nav aria-label="Main navigation" className="hidden lg:flex flex-1 items-center justify-center gap-3 whitespace-nowrap text-xs text-neutral-700 xl:gap-4 xl:text-sm 2xl:gap-6">
                {nav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cx("transition-colors hover:text-[#143029]", active && "text-[#143029] font-medium")}
                      onClick={() => track("nav_click", { label: item.label })}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden lg:flex shrink-0 items-center gap-3">
                <Link
                  href={ctaHref}
                  className="booking-cta inline-flex items-center rounded-xl border border-[#143029] px-4 py-2 text-sm font-semibold shadow-sm"
                  onClick={() => track("cta_click", { label: "Book a Bay", location: "header" })}
                >
                  Book a Bay
                </Link>
              </div>

              <button
                ref={menuButtonRef}
                className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-neutral-700 hover:bg-neutral-100"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                <MenuIcon className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Mobile menu (collapsible) */}
          <div
            ref={menuRef}
            aria-hidden={!open}
            className={cx(
              "lg:hidden border-top border-neutral-200 bg-white shadow-lg transition-[max-height,opacity] duration-300",
              open ? "max-h-[80vh] overflow-y-auto opacity-100" : "max-h-0 overflow-hidden opacity-0"
            )}
          >
            <div className={cx("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", open ? "py-4" : "py-0")}>
              <div className="flex items-center justify-between">
                <div className="flex gap-3">
                  {SOCIAL.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="p-2 rounded hover:bg-neutral-100"
                      onClick={() => track("social_click", { label, location: "header_mobile" })}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
                <Link
                  href={ctaHref}
                  className="booking-cta inline-flex items-center rounded-xl border border-[#143029] px-3 py-2 text-sm font-semibold"
                  onClick={() => track("cta_click", { label: "Book a Bay", location: "header_mobile" })}
                >
                  Book a Bay
                </Link>
              </div>
              <nav aria-label="Mobile navigation" className="mt-4 grid gap-2">
                {nav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cx("rounded-lg px-3 py-2 text-sm hover:bg-neutral-100", active && "bg-neutral-100 font-medium text-[#143029]")}
                      onClick={() => track("nav_click", { label: item.label, location: "header_mobile" })}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </header>
      </div>

      <div id="header-spacer" className="h-[112px] md:h-[173px]" />
    </>
  );
}
