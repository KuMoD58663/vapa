import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-earth.jpg"
          alt="Global digital connectivity"
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background" />
      </div>

      <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-gutter grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-24 w-full">
        <div className="space-y-10">
          <div className="inline-block px-4 py-1 rounded-full border border-primary/40 bg-primary/5 text-primary font-mono text-xs tracking-widest">
            PERFORMANCE DRIVEN MARKETING
          </div>
          <h1 className="font-sora text-display-lg-mobile md:text-display-lg leading-[1.05] tracking-tight">
            Go <span className="gradient-text font-black">Digital</span> With Precision.
          </h1>
          <p className="font-hanken text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
            We combine creative content mastery with data analytics to make your site more readable, your brand more
            visible, and your ROI significantly higher.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link
              href="#contact"
              className="gradient-button hero-glow-btn px-10 py-4 rounded-full text-on-primary font-bold hover:scale-[1.02] transition-transform active:scale-[0.98]"
            >
              Launch Project
            </Link>
            <Link
              href="#services"
              className="px-10 py-4 rounded-full border border-outline/30 text-on-surface hover:bg-white/5 transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>

        <div className="hidden lg:block relative">
          <div className="absolute -inset-10 bg-primary/20 blur-[100px] rounded-full opacity-50" />
          <Image
            src="/hero-tech.png"
            alt="Abstract technological interface"
            width={800}
            height={800}
            priority
            className="relative z-10 w-full h-auto animate-float drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
