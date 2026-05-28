"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ${
          scrolled ? "h-16 bg-surface/95 shadow-2xl" : "h-20 bg-surface/80"
        }`}
      >
        <nav className="flex justify-between items-center w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto h-full">
          <Link href="#" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Vapa Tech Logo"
              width={40}
              height={40}
              className="h-10 w-auto"
              priority
            />
            <span className="font-sora text-2xl font-extrabold tracking-tighter text-on-surface">
              Vapa Tech
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-300" href="/">
              Home
            </Link>
            <Link className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-300" href="/#about">
              About
            </Link>

            <div className="relative group">
              <button className="flex items-center gap-1 text-primary font-bold transition-colors duration-300">
                Services
                <Icon name="expand_more" className="text-[18px] group-hover:rotate-180 transition-transform duration-300" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-52 glass-card shadow-2xl rounded-xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[60] overflow-hidden translate-y-2 group-hover:translate-y-0">
                <div className="p-2 flex flex-col">
                  <Link className="px-4 py-3 text-sm font-semibold hover:bg-white/5 text-on-surface-variant hover:text-primary rounded-lg transition-colors" href="/services/xml-advertising">
                    XML Advertising
                  </Link>
                  <Link className="px-4 py-3 text-sm font-semibold hover:bg-white/5 text-on-surface-variant hover:text-primary rounded-lg transition-colors" href="/#services">
                    Media Buying
                  </Link>
                </div>
              </div>
            </div>

            <Link className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-300" href="/#why-us">
              Why Us
            </Link>
            <Link className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-300" href="/#contact">
              Contact
            </Link>
            <Link className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-300" href="#">
              Influencer
            </Link>
          </div>

          <Link
            href="/#contact"
            className="hidden md:inline-block gradient-button px-7 py-2.5 rounded-full text-on-primary font-bold hover:brightness-110 transition-all"
          >
            Get Started
          </Link>

          <button
            className="md:hidden p-2 text-primary focus:outline-none"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" className="text-3xl" />
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu-overlay fixed inset-0 z-[70] bg-surface-container-lowest flex flex-col p-8 md:hidden ${
          menuOpen ? "open" : ""
        }`}
      >
        <div className="flex justify-between items-center mb-12">
          <span className="font-sora text-2xl font-extrabold tracking-tighter text-primary">Vapa Tech</span>
          <button
            className="text-on-surface-variant"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <Icon name="close" className="text-4xl" />
          </button>
        </div>
        <nav className="flex flex-col space-y-7 font-sora text-2xl" onClick={() => setMenuOpen(false)}>
          <Link className="text-primary font-bold border-b-2 border-primary pb-1 w-fit" href="#">
            Home
          </Link>
          <Link className="text-on-surface-variant font-medium" href="/#about">
            About
          </Link>
          <Link className="text-on-surface-variant font-medium" href="/services/xml-advertising">
            XML Advertising
          </Link>
          <Link className="text-on-surface-variant font-medium" href="/#services">
            Services
          </Link>
          <Link className="text-on-surface-variant font-medium" href="/#why-us">
            Why Us
          </Link>
          <Link className="text-on-surface-variant font-medium" href="/#contact">
            Contact
          </Link>
          <Link className="text-on-surface-variant font-medium" href="#">
            Influencer
          </Link>
        </nav>
        <div className="mt-auto space-y-4" onClick={() => setMenuOpen(false)}>
          <Link
            href="/#contact"
            className="block text-center w-full py-4 rounded-full gradient-button hero-glow-btn text-on-primary font-bold uppercase tracking-widest text-sm"
          >
            Free Audit
          </Link>
          <Link
            href="/#contact"
            className="block text-center w-full py-4 rounded-full border border-primary/30 text-primary font-semibold uppercase tracking-widest text-sm"
          >
            Contact
          </Link>
        </div>
      </div>
    </>
  );
}
