import React from "react";
import { features as items } from "../data/content";
import { FiMic, FiEdit3, FiCpu, FiUsers } from "react-icons/fi";

const iconMap = {
  speaking: FiMic,
  mocks: FiEdit3,
  ai: FiCpu,
  mentors: FiUsers
};

export default function Features() {
  return (
    <section id="features" className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink">
            Everything you need to ace IELTS
          </h2>
          <p className="mt-3 text-slate-600">
            Structured curriculum, realistic mocks, and actionable feedback — designed to get you to Band 7+.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((f, idx) => {
            const Icon = iconMap[f.id];
            return (
              <div
                key={f.id}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  {Icon ? <Icon className="h-6 w-6" /> : <span>🎯</span>}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
                <div className="mt-4 text-xs text-slate-500">
                  Learn more →
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}