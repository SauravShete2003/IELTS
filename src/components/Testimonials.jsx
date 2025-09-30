import React from "react";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink">
            What our students say
          </h2>
          <p className="mt-3 text-slate-600">
            Real outcomes from real learners across the globe.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
            >
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={`${t.name} avatar`}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white shadow"
                />
                <figcaption>
                  <div className="font-semibold text-ink">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.band}</div>
                </figcaption>
              </div>
              <blockquote className="mt-4 text-slate-700">
                “{t.text}”
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}