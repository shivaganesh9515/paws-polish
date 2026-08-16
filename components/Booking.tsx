"use client";

import { useState } from "react";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section
      id="booking"
      className="py-24 px-6 md:px-12 bg-brand-primary text-white"
    >
      <div className="max-w-[1440px] mx-auto text-center">
        <div className="mb-12 stagger-children" data-animation-on-scroll="">
          <h2 className="druk-font text-5xl md:text-8xl mb-6 leading-none">
            Ready for a <span className="text-brand-secondary italic">Glow Up?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Appointments fill up fast! Secure your spot today for the premium
            grooming experience.
          </p>
        </div>

        <div
          className="bg-white p-8 md:p-12 rounded-card border-2 border-brand-secondary max-w-4xl mx-auto text-brand-primary"
          data-animation-on-scroll=""
        >
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left stagger-children"
            data-animation-on-scroll=""
          >
            <div className="space-y-2">
              <label className="druk-font text-xs uppercase font-bold">
                Owner Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full p-4 bg-neutral-background border-2 border-brand-primary rounded-xl focus:outline-none focus:border-brand-secondary"
              />
            </div>
            <div className="space-y-2">
              <label className="druk-font text-xs uppercase font-bold">
                Pet Breed
              </label>
              <input
                type="text"
                placeholder="Goldendoodle, Poodle, etc."
                className="w-full p-4 bg-neutral-background border-2 border-brand-primary rounded-xl focus:outline-none focus:border-brand-secondary"
              />
            </div>
            <div className="space-y-2">
              <label className="druk-font text-xs uppercase font-bold">
                Service Type
              </label>
              <select className="w-full p-4 bg-neutral-background border-2 border-brand-primary rounded-xl focus:outline-none focus:border-brand-secondary appearance-none">
                <option>Full Grooming</option>
                <option>Bath &amp; Brush</option>
                <option>Nail Trim Only</option>
                <option>Other / Custom</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="druk-font text-xs uppercase font-bold">
                Preferred Date
              </label>
              <input
                type="date"
                className="w-full p-4 bg-neutral-background border-2 border-brand-primary rounded-xl focus:outline-none focus:border-brand-secondary"
              />
            </div>
            <button
              type="submit"
              className={`md:col-span-2 w-full druk-font py-6 rounded-xl text-2xl transition-all shadow-neo mt-4 ${
                submitted
                  ? "bg-green-500 text-white"
                  : "bg-brand-primary text-white hover:bg-brand-secondary"
              }`}
            >
              {submitted ? "REQUEST SENT!" : "Request Appointment"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
