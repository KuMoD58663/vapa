"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    (e.currentTarget as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 2500);
  }

  return (
    <section
      id="contact"
      className="py-section-gap-lg bg-surface-container-low border-t border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[150px] rounded-full -translate-y-1/2 pointer-events-none" />

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          <div>
            <h2 className="font-sora text-4xl md:text-headline-lg mb-6">
              Ready to <span className="text-primary font-bold">Scale?</span>
            </h2>
            <p className="font-hanken text-body-lg text-on-surface-variant mb-12 max-w-lg opacity-80">
              Get in touch for a personalized marketing audit and discover how we can drive your growth through
              precision-engineered digital campaigns.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                  <Icon name="location_on" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-lg">Address</h4>
                  <p className="text-on-surface-variant text-sm mt-1 opacity-70">
                    Manisha Corporate Park, 12th floor, Mulund West, Mumbai, 400080
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0 border border-secondary/20">
                  <Icon name="mail" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-lg">Email</h4>
                  <p className="text-on-surface-variant text-sm mt-1 opacity-70">ops@vapa.co.in</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 md:p-10 rounded-3xl">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-on-surface-variant/60">FIRST NAME</label>
                  <input
                    className="w-full bg-background/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary text-on-surface px-5 py-4 transition-all outline-none"
                    placeholder="John"
                    type="text"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-on-surface-variant/60">LAST NAME</label>
                  <input
                    className="w-full bg-background/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary text-on-surface px-5 py-4 transition-all outline-none"
                    placeholder="Doe"
                    type="text"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-on-surface-variant/60">EMAIL ADDRESS</label>
                <input
                  className="w-full bg-background/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary text-on-surface px-5 py-4 transition-all outline-none"
                  placeholder="john@company.com"
                  type="email"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-on-surface-variant/60">YOUR MESSAGE</label>
                <textarea
                  className="w-full bg-background/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary text-on-surface px-5 py-4 transition-all resize-none outline-none"
                  placeholder="How can we help you grow?"
                  rows={5}
                  required
                />
              </div>
              <button
                className="w-full gradient-button py-5 rounded-2xl font-bold text-on-primary flex items-center justify-center gap-3 group shadow-xl hover:shadow-primary/20 transition-all"
                type="submit"
              >
                <span className="text-lg">{sent ? "Message Sent ✓" : "Send Proposal"}</span>
                <Icon name="send" className="text-lg group-hover:translate-x-1.5 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
