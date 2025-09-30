import React from "react";
import { footer as data } from "../data/content";

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-xl font-extrabold text-ink">AceIELTS</h3>
            <p className="mt-3 text-sm text-slate-600 max-w-sm">
              Transforming IELTS prep with modern tools and caring mentors.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">Contact</h4>
            <ul className="mt-3 text-sm text-slate-600 space-y-1">
              <li>{data.address}</li>
              <li>Phone: <a className="hover:underline" href="tel:+919876543210">{data.phone}</a></li>
              <li>Email: <a className="hover:underline" href="mailto:hello@aceielts.com">{data.email}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">Links</h4>
            <ul className="mt-3 text-sm text-slate-600 space-y-1">
              {data.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-ink hover:underline">{l.label}</a>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <a
                href="#home"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white text-sm shadow hover:bg-primary-700"
              >
                Back to top
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 15l7-7 7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 text-xs text-slate-500">
          © {new Date().getFullYear()} {data.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}