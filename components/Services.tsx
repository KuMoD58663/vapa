import { Icon } from "./Icon";

const paidChannels = [
  { label: "GOOGLE ADS", pct: 85 },
  { label: "SOCIAL ADS", pct: 92 },
  { label: "VIDEO ADS", pct: 78 },
  { label: "REMARKETING", pct: 88 },
];

const creativeChips = ["Ad Creatives", "App Visuals", "Motion Graphics"];

export function Services() {
  return (
    <section id="services" className="py-section-gap-lg bg-surface-container-lowest border-y border-white/5">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="text-center mb-20 space-y-4">
          <h2 className="font-sora text-4xl md:text-headline-lg">
            Our <span className="gradient-text font-black">Services</span>
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto font-hanken text-body-lg opacity-80">
            Tailored strategies and solutions to grow your brand in the digital world through data-backed performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Strategy */}
          <div className="glass-card p-8 md:p-10 rounded-2xl hover:border-primary/50 hover:bg-white/[0.05] transition-all group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-on-primary transition-all duration-500">
                <Icon name="campaign" className="scale-125" />
              </div>
              <h3 className="font-sora text-headline-md mb-5 text-primary">Brand Strategy</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                Innovative brand positioning and awareness campaigns designed to save you time and money.
              </p>
              <ul className="space-y-3 text-sm text-on-surface-variant/70 font-hanken">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary/60" /> Brand Positioning
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary/60" /> Awareness Campaigns
                </li>
              </ul>
            </div>
          </div>

          {/* Paid Marketing (wide) */}
          <div className="glass-card p-8 md:p-10 rounded-2xl hover:border-tertiary/50 hover:bg-white/[0.05] transition-all group flex flex-col justify-between md:col-span-2">
            <div className="flex flex-col md:flex-row gap-12 h-full">
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary mb-8 group-hover:bg-tertiary group-hover:text-on-tertiary transition-all duration-500">
                    <Icon name="monitoring" className="scale-125" />
                  </div>
                  <h3 className="font-sora text-headline-md mb-5 text-tertiary">Paid Marketing</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    We ensure high ROI against every marketing spend by using advanced metrics and fraud-prevention
                    tools.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5 flex-1 content-center">
                {paidChannels.map((ch) => (
                  <div
                    key={ch.label}
                    className="p-5 bg-white/5 rounded-xl border border-white/5 hover:border-tertiary/20 transition-colors"
                  >
                    <span className="text-[10px] font-mono text-on-surface-variant/60">{ch.label}</span>
                    <div className="w-full h-1 bg-white/5 mt-3 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-tertiary shadow-[0_0_10px_rgba(0,218,243,0.5)]"
                        style={{ width: `${ch.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Creative (wide) */}
          <div className="glass-card p-8 md:p-10 rounded-2xl hover:border-secondary/50 hover:bg-white/[0.05] transition-all group md:col-span-2">
            <div className="flex items-center justify-between mb-10">
              <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-all duration-500">
                <Icon name="brush" className="scale-125" />
              </div>
              <span className="font-mono text-[10px] px-4 py-1.5 bg-secondary/10 text-secondary rounded-full border border-secondary/20">
                Creative Suite
              </span>
            </div>
            <h3 className="font-sora text-headline-md mb-5">Creative Design &amp; Videos</h3>
            <p className="text-on-surface-variant leading-relaxed mb-10 max-w-2xl">
              Our top creative minds embrace your brand&apos;s vision to help your message reach the audience clearly
              and meaningfully through stunning visuals and motion content.
            </p>
            <div className="flex flex-wrap gap-4">
              {creativeChips.map((chip) => (
                <div
                  key={chip}
                  className="px-6 py-3 bg-white/5 rounded-full border border-white/5 whitespace-nowrap text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  {chip}
                </div>
              ))}
            </div>
          </div>

          {/* SEO */}
          <div className="glass-card p-8 md:p-10 rounded-2xl hover:border-growth-green/50 hover:bg-white/[0.05] transition-all group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-xl bg-growth-green/10 flex items-center justify-center text-growth-green mb-8 group-hover:bg-growth-green group-hover:text-black transition-all duration-500">
                <Icon name="search" className="scale-125" />
              </div>
              <h3 className="font-sora text-headline-md mb-5 text-growth-green">SEO Performance</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Boosting Google rankings with deep keyword research, technical audits, and high-quality content
                optimization to capture organic demand.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
