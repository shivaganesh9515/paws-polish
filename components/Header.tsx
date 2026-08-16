"use client";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-primary">
      <nav className="max-w-[1440px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <a href="#" className="druk-font text-3xl font-bold tracking-tighter text-brand-primary flex items-center gap-2">
          P&amp;P
        </a>
        <div className="flex items-center gap-4">
          <a
            href="#booking"
            className="bg-brand-primary text-white druk-font text-xs md:text-sm uppercase px-6 md:px-10 py-3 rounded-full hover:bg-brand-secondary transition-all shadow-sm"
          >
            Book Now
          </a>
        </div>
      </nav>
    </header>
  );
}
