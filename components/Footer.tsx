import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest py-20 border-t border-white/5 relative">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          <div className="md:col-span-5 space-y-8">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="Vapa Tech Logo" width={40} height={40} className="h-10 w-auto" />
              <span className="font-sora text-2xl font-extrabold tracking-tighter text-on-surface">Vapa Tech</span>
            </div>
            <p className="text-on-surface-variant text-base leading-relaxed max-w-sm opacity-70">
              Empowering global brands with intelligent digital solutions and high-performance marketing strategies.
            </p>
            <div className="flex gap-4">
              <Link
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-300"
                href="#"
                aria-label="Share"
              >
                <Icon name="share" />
              </Link>
              <Link
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-300"
                href="mailto:ops@vapa.co.in"
                aria-label="Email"
              >
                <Icon name="mail" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12 md:gap-8 justify-items-start md:justify-items-end w-full">
            <div className="space-y-6">
              <h5 className="text-on-surface font-bold text-sm tracking-widest uppercase opacity-40">Navigation</h5>
              <ul className="space-y-4 text-on-surface-variant font-medium">
                <li>
                  <Link className="hover:text-primary transition-colors block" href="#services">
                    Services
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors block" href="#">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors block" href="#about">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <h5 className="text-on-surface font-bold text-sm tracking-widest uppercase opacity-40">Company</h5>
              <ul className="space-y-4 text-on-surface-variant font-medium">
                <li>
                  <Link className="hover:text-primary transition-colors block" href="#">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors block" href="#">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors block" href="#contact">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-6 col-span-2 sm:col-span-1">
              <h5 className="text-on-surface font-bold text-sm tracking-widest uppercase opacity-40">Legal</h5>
              <ul className="space-y-4 text-on-surface-variant font-medium">
                <li>
                  <Link className="hover:text-primary transition-colors block" href="#">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors block" href="#">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-on-surface-variant opacity-40 font-medium">
            © 2026 Vapa Tech Private Limited. All rights reserved.
          </p>
          <p className="text-[10px] font-mono text-on-surface-variant opacity-30">
            DRIVEN BY DATA • POWERED BY PERFORMANCE
          </p>
        </div>
      </div>
    </footer>
  );
}
