"use client";

import { useState } from "react";

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="w-full bg-neutral-background text-brand-primary py-20 border-t-2 border-brand-primary overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 items-start stagger-children" data-animation-on-scroll="">
        {/* Left Column: Newsletter & Logo */}
        <div className="flex flex-col gap-10 stagger-children" data-animation-on-scroll="">
          <div className="space-y-6 stagger-children" data-animation-on-scroll="">
            <div className="druk-font text-3xl font-bold tracking-tighter text-brand-primary">
              PAWS &amp; POLISH
            </div>
            <h2 className="text-[16px] font-secondary leading-relaxed text-text-secondary max-w-[280px]">
              Join the pack for grooming tips, seasonal styles, and exclusive
              member offers. Delivered monthly.
            </h2>

            <form
              onSubmit={handleNewsletter}
              className="space-y-4 max-w-[300px]"
            >
              <input
                type="email"
                placeholder="Treat your inbox (Email)"
                className="w-full h-[58px] px-5 border-2 border-brand-primary rounded-xl bg-white text-[16px] focus:outline-none focus:border-brand-secondary transition-colors"
                required
              />
              <button
                type="submit"
                className={`w-full h-[58px] flex items-center justify-center border-2 border-brand-primary rounded-xl druk-font font-bold text-[16px] shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all uppercase tracking-wider ${
                  subscribed
                    ? "bg-white text-brand-primary"
                    : "bg-brand-secondary text-brand-primary"
                }`}
              >
                {subscribed ? "YOU'RE IN!" : "Subscribe"}
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-2">
            <small className="text-[14px] text-text-secondary font-secondary font-bold uppercase tracking-widest">
              &copy; 2024 Paws &amp; Polish Studio
            </small>
            <div className="text-[12px] text-text-secondary/60">
              Designed for the world&apos;s best friends.
            </div>
          </div>
        </div>

        {/* Right Column: Main Content & Navigation */}
        <div className="flex flex-col stagger-children" data-animation-on-scroll="">
          {/* Text & CTA Block */}
          <div className="mb-16 stagger-children" data-animation-on-scroll="">
            <div className="druk-font text-[36px] md:text-[52px] leading-[1.05] text-brand-primary font-bold uppercase max-w-[700px] mb-10 tracking-tighter">
              Exceptional <span className="text-brand-secondary">Care</span>{" "}
              for exceptional companions.
            </div>
            <div className="flex flex-wrap gap-5">
              <a
                href="#booking"
                className="h-[64px] px-10 flex items-center justify-center bg-brand-primary border-2 border-brand-primary rounded-full text-white druk-font font-bold text-[16px] shadow-neo hover:shadow-none transition-all uppercase"
              >
                Book Visit
              </a>
              <a
                href="tel:+1234567890"
                className="h-[64px] px-10 flex items-center justify-center bg-white border-2 border-brand-primary rounded-full text-brand-primary druk-font font-bold text-[16px] shadow-neo hover:shadow-none transition-all uppercase"
              >
                Call Studio
              </a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="flex flex-col gap-5">
              <h3 className="druk-font text-[14px] font-bold text-brand-primary uppercase tracking-[0.2em]">
                Services
              </h3>
              <ul className="flex flex-col gap-4 text-[15px] font-secondary font-semibold text-text-secondary">
                <li className="flex items-center gap-2">
                  <a href="#" className="hover:text-brand-secondary transition-colors">
                    Full Groom
                  </a>
                  <span className="bg-brand-secondary/20 px-2 py-0.5 rounded-full text-[10px] font-black text-brand-primary">
                    HOT!
                  </span>
                </li>
                <li>
                  <a href="#" className="hover:text-brand-secondary transition-colors">
                    Puppy Spa
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand-secondary transition-colors">
                    Cat Grooming
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <h3 className="druk-font text-[14px] font-bold text-brand-primary uppercase tracking-[0.2em]">
                Studio
              </h3>
              <ul className="flex flex-col gap-4 text-[15px] font-secondary font-semibold text-text-secondary">
                <li>
                  <a href="#" className="hover:text-brand-secondary transition-colors">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand-secondary transition-colors">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand-secondary transition-colors">
                    Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <h3 className="druk-font text-[14px] font-bold text-brand-primary uppercase tracking-[0.2em]">
                Help
              </h3>
              <ul className="flex flex-col gap-4 text-[15px] font-secondary font-semibold text-text-secondary">
                <li>
                  <a href="#" className="hover:text-brand-secondary transition-colors">
                    Grooming FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand-secondary transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand-secondary transition-colors">
                    Policies
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <h3 className="druk-font text-[14px] font-bold text-brand-primary uppercase tracking-[0.2em]">
                Social
              </h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 border-2 border-brand-primary rounded-full flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 border-2 border-brand-primary rounded-full flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
