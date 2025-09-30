import React from "react";
import { hero as data } from "../data/content";

export default function Hero() {
  return (
    <section id="home" className="relative">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 shadow-sm">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500"></span>
              {data.badge}
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink leading-tight">
              {data.headline}
            </h1>

            <p className="mt-4 text-lg text-slate-600">
              {data.sub}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={data.ctaHref}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-white font-medium shadow-soft hover:bg-primary-700 transition-colors"
              >
                {data.ctaText}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white text-ink font-medium hover:bg-slate-50 transition-colors"
              >
                Explore features
              </a>
            </div>

            <div className="mt-6 flex items-center gap-6 text-sm text-slate-500">
              <div className="flex -space-x-2">
                <img className="h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=64&h=64&fit=crop&auto=format" alt="Student avatar" />
                <img className="h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop&auto=format" alt="Student avatar" />
                <img className="h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=64&h=64&fit=crop&auto=format" alt="Student avatar" />
              </div>
              <span>Trusted by 3k+ learners</span>
            </div>
          </div>

          {/* Right */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-soft ring-1 ring-slate-200">
              <img
                src={data.image}
                alt="IELTS learning"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}