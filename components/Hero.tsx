"use client";

export default function Hero() {
  return (
    <section className="w-full min-h-[80vh] flex flex-col items-center justify-center p-6 md:p-12 bg-neutral-background">
      <div className="w-full flex flex-col lg:flex-row max-w-[1440px] mx-auto border-[1.6px] border-brand-primary overflow-hidden bg-white shadow-neo">
        {/* Left Column: Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center text-center px-8 py-20 lg:p-24 stagger-children" data-animation-on-scroll="">
          <div className="mb-10 inline-block bg-brand-secondary text-brand-primary px-6 py-2 rounded-full text-xs font-bold druk-font uppercase tracking-widest border border-brand-primary/10">
            Professional Pet Styling
          </div>

          <div className="mb-10 max-w-[520px]">
            <h1 className="druk-font text-[42px] lg:text-[64px] font-bold text-brand-primary uppercase mb-6 leading-[0.9]">
              The Sharpest{" "}
              <span className="text-brand-secondary">Cuts</span> for the Best
              Pets.
            </h1>
            <p className="text-[18px] leading-[28px] text-text-secondary">
              From breed-standard clips to creative styling, our master groomers
              ensure your furry friends look and feel their absolute best.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#booking"
              className="group relative flex items-center justify-center w-[240px] h-[54px]"
            >
              <div className="absolute inset-0 border-[2px] border-brand-primary rounded-full bg-brand-primary transition-all group-hover:bg-brand-secondary group-hover:border-brand-secondary" />
              <span className="relative druk-font text-[18px] font-bold text-white uppercase tracking-[0.32px] leading-none pt-1">
                Book Appointment
              </span>
            </a>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="w-full lg:w-1/2 relative bg-brand-primary lg:rounded-bl-hero-corner overflow-hidden border-l-[1.6px] min-h-[600px] flex items-center justify-center">
          <img
            src="https://images.pexels.com/photos/19145893/pexels-photo-19145893.jpeg?w=1200&h=1000&fit=crop"
            alt="Professional grooming session"
            className="absolute w-full h-full object-cover scale-105 transition-transform duration-700 hover:scale-110"
          />
        </div>
      </div>
    </section>
  );
}
