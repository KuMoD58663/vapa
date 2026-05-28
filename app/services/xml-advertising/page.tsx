import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "XML Advertising Solutions | Vapa Tech",
  description:
    "High-converting XML feed advertising — POP, Push, Native, Display, and In-Page Push across 240+ GEOs. Sub-50ms latency, 99.9% uptime, advanced fraud filtering.",
};

const feedTabs = ["POP", "Push", "In-Page Push", "Native", "Display"];

const popFeatures = [
  "Real-time bid and click optimization",
  "Bot and fraud filtration",
  "GEO, device, and OS targeting",
  "240+ GEOs supported",
];

const pipelineSteps = [
  { n: 1, title: "Request", desc: "Incoming XML/JSON feed request received" },
  { n: 2, title: "Validate", desc: "Traffic quality & fraud checks applied" },
  { n: 3, title: "Optimize", desc: "System selects the best-performing feed" },
  { n: 4, title: "Deliver", desc: "Optimized ads served in <50ms" },
];

const pipelineTags = ["XML FEEDS", "JSON API", "CPV XML", "RTB POP", "REAL-TIME REPORTING"];

const offerings = [
  { icon: "bolt", title: "Real-Time Optimization", desc: "Continuously optimize traffic delivery and bid management for maximum performance and ROI." },
  { icon: "groups", title: "Premium Demand", desc: "Access tier-1 advertiser demand across multiple verticals and geographies globally." },
  { icon: "router", title: "Smart Feed Routing", desc: "Intelligent traffic routing and filtering to match the right traffic with the right demand source." },
  { icon: "developer_board", title: "Advanced Technology", desc: "High-speed ad serving infrastructure with sub-50ms response times and 99.9% uptime." },
];

const advertiserBenefits = [
  "Real-time bid optimization across all formats",
  "Advanced fraud filtration and quality controls",
  "Granular targeting by GEO, device, OS, and browser",
  "Scalable campaign delivery across 240+ GEOs",
];

const verticals = ["GAMING", "DATING", "FINANCE", "TRAVEL", "E-COMMERCE"];

const stats = [
  { value: "240+",  label: "GEO Coverage",     color: "text-primary" },
  { value: "99.9%", label: "Uptime",           color: "text-tertiary" },
  { value: "10B+",  label: "Monthly Requests", color: "text-growth-green" },
  { value: "<1%",   label: "Timeout Rate",     color: "text-energy-orange" },
];

const infrastructure = [
  { icon: "speed",        title: "Sub-50ms Latency",     desc: "Ultra-fast response times ensuring every XML feed request is processed and delivered instantly.", metric: "<50ms",  metricLabel: "AVG RESPONSE",   color: "text-primary",      bg: "bg-primary-container/20" },
  { icon: "security",     title: "Traffic Validation",   desc: "Real-time fraud detection and traffic validation ensuring only genuine users reach advertisers.", metric: "99.8%",  metricLabel: "CLEAN TRAFFIC",  color: "text-tertiary",     bg: "bg-tertiary-container/20" },
  { icon: "api",          title: "RESTful API",          desc: "Modern API architecture supporting seamless integrations with comprehensive documentation.",      metric: "99.9%",  metricLabel: "UPTIME SLA",     color: "text-secondary",    bg: "bg-secondary-container/20" },
  { icon: "shield_lock",  title: "Fraud Filtering",      desc: "Multi-layer detection combining fingerprinting, behavioral analysis, and IP intelligence.",       metric: "5-Layer", metricLabel: "PROTECTION",     color: "text-impact-red",   bg: "bg-impact-red/20" },
  { icon: "rebase_edit",  title: "Dynamic Feed Routing", desc: "Intelligent traffic distribution engine matching queries to highest-performing feeds.",            metric: "Smart",  metricLabel: "ROUTING ENGINE", color: "text-energy-orange", bg: "bg-energy-orange/20" },
];

export default function XmlAdvertisingPage() {
  return (
    <>
      <Header />
      <main>
        {/* ============================== Hero ============================== */}
        <section className="relative pt-section-gap-sm pb-section-gap-lg px-margin-mobile md:px-gutter max-w-container-max mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/20 border border-primary/30 mb-6">
                <Icon name="terminal" className="text-[14px] text-primary" />
                <span className="font-mono text-label-caps text-primary uppercase">XML Advertising</span>
              </div>
              <h1 className="font-sora text-display-lg-mobile md:text-display-lg mb-6 leading-tight">
                High-Converting <br />
                <span className="gradient-text">Ad Formats</span>
              </h1>
              <p className="font-hanken text-body-lg text-on-surface-variant max-w-xl mb-10">
                Vapa Tech offers multiple advertising formats designed to maximize reach, engagement, and conversions
                through advanced XML feed technology.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/#contact"
                  className="gradient-button px-8 py-4 rounded-full font-mono text-label-caps text-on-primary flex items-center gap-2 group"
                >
                  <span className="relative z-10">Get Started</span>
                  <Icon name="arrow_forward" className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <button className="px-8 py-4 rounded-full border-2 border-outline/30 hover:border-primary hover:text-primary transition-all duration-300 font-mono text-label-caps text-on-surface flex items-center gap-2">
                  Publisher Solutions
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] -z-10 rounded-full" />
              <div className="code-block relative overflow-hidden group">
                <div className="flex gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-impact-red" />
                  <div className="w-3 h-3 rounded-full bg-energy-orange" />
                  <div className="w-3 h-3 rounded-full bg-growth-green" />
                </div>
                <pre className="text-on-surface-variant text-sm overflow-x-auto leading-6">
{`<?xml version="1.0" encoding="UTF-8"?>
<feed>
  <ad type="pop" id="12345">
    <title>Premium Offer</title>
    <url>https://vapatech.com/offer</url>
    <bid currency="USD">0.05</bid>
    <targeting>
      <geo>IN,US,UK</geo>
      <device>mobile,desktop</device>
    </targeting>
  </ad>
</feed>`}
                </pre>
              </div>
              <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl border-primary/20 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-growth-green/20 flex items-center justify-center">
                    <Icon name="trending_up" className="text-growth-green" />
                  </div>
                  <div>
                    <p className="text-[24px] font-bold text-growth-green">+340%</p>
                    <p className="font-mono text-[10px] text-on-surface-variant">ROI IMPROVEMENT</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================== Feed Types ============================== */}
        <section className="bg-surface-container-lowest/50 py-section-gap-lg">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
            <div className="text-center mb-16">
              <span className="font-mono text-label-caps text-primary tracking-widest mb-4 block uppercase">XML Feed Solutions</span>
              <h2 className="font-sora text-4xl md:text-headline-lg mb-6">
                Explore Our <span className="gradient-text">XML Feed Types</span>
              </h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">
                Vapa Tech supports multiple XML feed formats tailored for different campaign objectives and traffic sources.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {feedTabs.map((tab, i) => (
                <button
                  key={tab}
                  className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                    i === 0
                      ? "gradient-button text-on-primary"
                      : "bg-surface-variant hover:bg-surface-bright text-on-surface"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="glass-card rounded-[32px] overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="p-10 md:p-16 border-r border-white/5">
                  <Icon name="rocket_launch" className="text-primary text-4xl mb-6" />
                  <span className="font-mono text-label-caps text-secondary mb-4 block uppercase">
                    CPI, CPL, CPS, and sweepstakes campaigns
                  </span>
                  <h3 className="font-sora text-headline-md mb-6">Pop Traffic</h3>
                  <p className="text-on-surface-variant mb-10 leading-relaxed">
                    Drive massive traffic volumes quickly through pop ads that open in new browser windows or tabs.
                    Perfect for scaling campaigns and maximizing visibility.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {popFeatures.map((f) => (
                      <div key={f} className="flex items-center gap-3 text-sm text-on-surface">
                        <Icon name="check_circle" className="text-growth-green text-lg" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-primary-container/10 to-transparent p-10 flex items-center justify-center">
                  <div className="relative w-full max-w-sm aspect-square">
                    <div className="absolute inset-0 bg-primary/30 blur-[80px] rounded-full opacity-50" />
                    <div className="relative z-10 glass-card p-12 rounded-3xl border-primary/40 flex flex-col items-center text-center h-full justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
                        <Icon name="ads_click" className="text-primary text-3xl" />
                      </div>
                      <p className="font-mono text-label-caps text-on-surface-variant mb-2">Pop Traffic</p>
                      <p className="text-sm font-medium text-on-surface mb-4">Premium XML Feed</p>
                      <p className="font-sora text-headline-md gradient-text font-bold uppercase tracking-tight">
                        High Engagement
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================== Pipeline ============================== */}
        <section className="py-section-gap-lg px-margin-mobile md:px-gutter">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-20">
              <h2 className="font-sora text-headline-md font-bold mb-4">How Our XML Pipeline Works</h2>
              <p className="text-on-surface-variant">Precision engineering behind every single request.</p>
            </div>

            <div className="relative grid md:grid-cols-4 gap-8">
              {pipelineSteps.map((step) => (
                <div key={step.n} className="flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center font-bold text-xl mb-6 relative z-10 text-on-primary">
                    {step.n}
                  </div>
                  <h4 className="font-bold text-lg mb-2">{step.title}</h4>
                  <p className="text-sm text-on-surface-variant">{step.desc}</p>
                </div>
              ))}
              <div className="hidden md:block absolute top-8 left-[12.5%] w-[75%] h-0.5 bg-outline/20 z-0 overflow-hidden">
                <div className="animate-pipeline-progress" />
              </div>
            </div>

            <div className="mt-16 flex flex-wrap justify-center gap-4">
              {pipelineTags.map((tag) => (
                <span key={tag} className="text-[10px] font-mono text-on-surface-variant/60 px-4 py-1.5 border border-white/5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== Offerings ============================== */}
        <section className="bg-surface-dark py-section-gap-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter relative">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1 bg-secondary/10 border border-secondary/20 rounded-full mb-4">
                <span className="font-mono text-label-caps text-secondary uppercase">Key Benefits</span>
              </div>
              <h2 className="font-sora text-4xl md:text-headline-lg">
                Our XML Advertising <span className="gradient-text">Offerings</span>
              </h2>
              <p className="text-on-surface-variant mt-4 max-w-2xl mx-auto">
                Real-time traffic exchange with premium advertiser demand through advanced XML feed technology.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {offerings.map((o) => (
                <div key={o.title} className="glass-card p-8 rounded-2xl group">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon name={o.icon} className="text-primary" />
                  </div>
                  <h4 className="font-bold mb-3">{o.title}</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{o.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== Advertiser Reach ============================== */}
        <section className="py-section-gap-lg">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="font-mono text-label-caps text-primary tracking-widest block mb-4 uppercase">
                  For Advertisers
                </span>
                <h2 className="font-sora text-4xl md:text-headline-lg mb-8 leading-tight">
                  Access Global Traffic with <span className="gradient-text">Real-Time Control</span>
                </h2>
                <p className="text-on-surface-variant text-body-lg mb-8">
                  Vapa Tech&apos;s XML advertising platform connects advertisers with high-intent traffic across POP,
                  Push, and Native formats.
                </p>
                <div className="space-y-4 mb-10">
                  {advertiserBenefits.map((b) => (
                    <div key={b} className="flex items-center gap-3">
                      <Icon name="check" className="text-growth-green" />
                      <span className="text-on-surface font-medium">{b}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {verticals.map((v) => (
                    <span key={v} className="px-4 py-1 bg-surface-variant text-[11px] font-mono rounded-full">
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="stats-highlight p-10 rounded-[40px] border border-white/5 text-center flex flex-col justify-center min-h-[200px] md:min-h-[240px]"
                  >
                    <p className={`font-sora text-4xl md:text-headline-lg font-bold mb-2 ${s.color}`}>{s.value}</p>
                    <p className="font-mono text-label-caps text-on-surface-variant uppercase">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================== Infrastructure ============================== */}
        <section className="py-section-gap-lg bg-surface-container-low/30">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
            <div className="text-center mb-16">
              <span className="font-mono text-label-caps text-primary tracking-widest block mb-4 uppercase">
                Technology
              </span>
              <h2 className="font-sora text-4xl md:text-headline-lg">
                Vapa Tech Solutions &amp; <span className="gradient-text">Infrastructure</span>
              </h2>
              <p className="text-on-surface-variant mt-4">
                Performance, transparency, and scale at the core of every XML feed transaction.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {infrastructure.map((s) => (
                <div key={s.title} className="glass-card p-10 rounded-3xl">
                  <div className={`w-14 h-14 ${s.bg} rounded-xl flex items-center justify-center mb-8`}>
                    <Icon name={s.icon} className={`${s.color} text-3xl`} />
                  </div>
                  <h4 className="font-sora text-[24px] font-bold mb-4">{s.title}</h4>
                  <p className="text-on-surface-variant text-sm mb-8">{s.desc}</p>
                  <div className="pt-6 border-t border-white/5">
                    <p className={`font-bold ${s.color} text-2xl mb-1`}>{s.metric}</p>
                    <p className="text-[10px] font-mono text-on-surface-variant">{s.metricLabel}</p>
                  </div>
                </div>
              ))}

              <div className="relative rounded-3xl overflow-hidden min-h-[300px] flex items-center justify-center bg-primary/10">
                <Image
                  src="/hero-tech.png"
                  alt="Technical visualization of Vapa Tech's infrastructure"
                  fill
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="font-mono text-[12px] text-primary mb-2 uppercase">Engineered for Performance</p>
                  <h5 className="font-bold text-xl">Scalable Global Network</h5>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================== CTA ============================== */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 gradient-button opacity-90" />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-gutter text-center">
            <h2 className="font-sora text-display-lg-mobile md:text-display-lg text-white mb-8">
              Ready to <span className="italic underline decoration-tertiary">Connect</span>?
            </h2>
            <p className="text-white/80 text-body-lg max-w-2xl mx-auto mb-12">
              Join Vapa Tech&apos;s XML advertising network and unlock new growth channels for your business.
            </p>
            <Link
              href="/#contact"
              className="inline-flex bg-white text-primary-container px-10 py-5 rounded-full font-bold text-lg hover:bg-tertiary hover:text-on-tertiary transition-all duration-300 shadow-2xl items-center gap-3 mx-auto"
            >
              Contact Us <Icon name="arrow_right_alt" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
