import { Icon } from "./Icon";

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-section-gap-lg max-w-container-max mx-auto px-margin-mobile md:px-gutter bg-background"
    >
      <div className="text-center mb-20">
        <span className="font-mono text-label-caps text-tertiary tracking-[0.2em]">OUR ADVANTAGE</span>
        <h2 className="font-sora text-4xl md:text-headline-lg mt-4">
          Why Choose <span className="gradient-text font-black">Vapa Tech</span>?
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="glass-card p-8 rounded-2xl text-center hover:-translate-y-3 transition-all duration-500">
          <div className="text-5xl font-sora font-extrabold text-primary mb-6">360°</div>
          <h4 className="font-sora text-xl font-bold mb-3">Digital Exchange</h4>
          <p className="text-on-surface-variant text-sm leading-relaxed opacity-70">
            Comprehensive multi-channel strategy for maximum brand impact.
          </p>
        </div>
        <div className="glass-card p-8 rounded-2xl text-center hover:-translate-y-3 transition-all duration-500">
          <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="palette" className="scale-125" />
          </div>
          <h4 className="font-sora text-xl font-bold mb-3">Creative Approach</h4>
          <p className="text-on-surface-variant text-sm leading-relaxed opacity-70">
            Visually stunning content that resonates with your core audience.
          </p>
        </div>
        <div className="glass-card p-8 rounded-2xl text-center hover:-translate-y-3 transition-all duration-500">
          <div className="w-16 h-16 bg-tertiary/10 text-tertiary rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="payments" className="scale-125" />
          </div>
          <h4 className="font-sora text-xl font-bold mb-3">Budget Friendly</h4>
          <p className="text-on-surface-variant text-sm leading-relaxed opacity-70">
            High-performance results tailored to your specific investment goals.
          </p>
        </div>
        <div className="glass-card p-8 rounded-2xl text-center hover:-translate-y-3 transition-all duration-500">
          <div className="text-5xl font-sora font-extrabold text-growth-green mb-6">ROI</div>
          <h4 className="font-sora text-xl font-bold mb-3">Higher Growth</h4>
          <p className="text-on-surface-variant text-sm leading-relaxed opacity-70">
            Proven track record of converting leads into loyal customers.
          </p>
        </div>
      </div>
    </section>
  );
}
