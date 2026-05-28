import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-section-gap-lg max-w-container-max mx-auto px-margin-mobile md:px-gutter">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">
        <div className="relative rounded-2xl overflow-hidden group">
          <Image
            src="/about.jpg"
            alt="Professional business collaboration"
            width={1200}
            height={800}
            className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-background/60 to-transparent" />
        </div>
        <div className="space-y-8">
          <span className="font-mono text-label-caps text-primary uppercase tracking-[0.2em]">Our Story</span>
          <h2 className="font-sora text-4xl md:text-headline-lg">
            About <span className="text-primary">Vapa Tech</span>
          </h2>
          <div className="space-y-6">
            <p className="font-hanken text-body-lg text-on-surface-variant leading-relaxed">
              Vapa Tech is a result-driven digital marketing agency with a pan-India footprint that provides 360°
              comprehensive marketing solutions.
            </p>
            <p className="font-hanken text-body-md text-on-surface-variant/70 leading-relaxed">
              Our experienced &amp; specialized team helps marketers enhance their brand image via digital media, drive
              sales leads and attain conversions through an array of complete{" "}
              <span className="text-secondary font-semibold">digital solutions</span>. We understand your marketing
              funnel and our brands&apos; end goals.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 pt-6 border-t border-white/5">
            <div>
              <div className="text-5xl font-sora font-extrabold text-primary mb-1">120+</div>
              <div className="font-mono text-label-caps text-on-surface-variant opacity-60">Projects Done</div>
            </div>
            <div>
              <div className="text-5xl font-sora font-extrabold text-secondary mb-1">360°</div>
              <div className="font-mono text-label-caps text-on-surface-variant opacity-60">Client Strategy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
