import React, { useState } from "react";

const NavLink = ({ href, children }) => (
  <a
    href={href}
    className="text-sm text-slate-600 hover:text-ink transition-colors"
  >
    {children}
  </a>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="rounded-2xl bg-white/80 backdrop-blur-md shadow-soft border border-white/50">
          <div className="flex items-center justify-between px-5 py-3">
            <a
              href="#"
              className="text-xl font-extrabold tracking-tight text-ink"
            >
              AceIELTS
            </a>

            <div className="hidden md:flex items-center gap-8">
              <NavLink href="#features">Features</NavLink>
              <NavLink href="#testimonials">Testimonials</NavLink>
              <NavLink href="#contact">Contact</NavLink>
              <a
                href="#contact"
                className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium shadow hover:bg-primary-700 transition-colors"
              >
                Book a Demo
              </a>
            </div>

            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:text-ink"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={
                    open
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>

          {open && (
            <div className="md:hidden border-t border-slate-100 px-5 pb-4">
              <div className="flex flex-col gap-3 py-3">
                <NavLink href="#features">Features</NavLink>
                <NavLink href="#testimonials">Testimonials</NavLink>
                <NavLink href="#contact">Contact</NavLink>
                <a
                  href="#contact"
                  className="mt-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium text-center"
                  onClick={() => setOpen(false)}
                >
                  Book a Demo
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}