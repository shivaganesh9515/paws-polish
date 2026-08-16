"use client";

import { Star } from "lucide-react";

const row1Cards = [
  {
    text: "Finally found a groomer who understands poodles! The scissor work is impeccable and she looks like a show dog.",
    author: "Amanda T. & Luna",
    teal: true,
  },
  {
    text: "My cat is a nightmare to wash, but the team handles him with such grace. Truly stress-free for both of us.",
    author: "Robert S. & Oliver",
    teal: false,
  },
  {
    text: "The Puppy Spa was the perfect intro for our labradoodle. Chloe was so patient and gentle. Highly recommend!",
    author: "Chloe B. & Barnaby",
    teal: true,
  },
];

const row2Cards = [
  {
    text: "Professional, clean, and they actually listen to how you want the cut. Best in the city!",
    author: "Mark J. & Buster",
    teal: false,
  },
  {
    text: "The nail trimming is quick and stress-free. My dog doesn't even flinch anymore. Truly master groomers.",
    author: "Sarah K. & Winston",
    teal: true,
  },
  {
    text: "Excellent service. They found a skin irritation we hadn't noticed and recommended a gentle shampoo. They care.",
    author: "Jessica P. & Mochi",
    teal: false,
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-brand-primary text-brand-primary" />
      ))}
    </div>
  );
}

function TestimonialCard({
  text,
  author,
  teal,
  showStars = true,
}: {
  text: string;
  author: string;
  teal: boolean;
  showStars?: boolean;
}) {
  return (
    <div
      className={`inline-block w-[300px] md:w-[350px] border-2 border-brand-primary shadow-neo p-8 flex flex-col justify-between shrink-0 rounded-xl ${
        teal ? "bg-brand-secondary/20" : "bg-white"
      }`}
    >
      {showStars && <StarRating />}
      <p className="font-secondary text-lg font-bold leading-tight text-brand-primary whitespace-normal flex-1 mb-6 italic">
        &ldquo;{text}&rdquo;
      </p>
      <p className="druk-font text-sm uppercase font-bold text-brand-primary">
        {author}
      </p>
    </div>
  );
}

export default function Testimonials() {
  const allRow1 = [...row1Cards, ...row1Cards];
  const allRow2 = [...row2Cards, ...row2Cards];

  return (
    <section
      id="testimonials"
      className="py-24 overflow-hidden bg-neutral-background border-t-2 border-brand-primary"
    >
      <div className="max-w-[1440px] mx-auto px-6 mb-16 stagger-children" data-animation-on-scroll="">
        <h2 className="druk-font text-4xl md:text-7xl text-brand-primary uppercase leading-none">
          The Pack <span className="text-brand-secondary">Speaks</span>
        </h2>
        <p className="text-xl text-text-secondary mt-4 italic font-medium">
          Real reviews from our happy, furry clients (and their humans).
        </p>
      </div>

      <div className="testimonial-pause flex flex-col gap-8 md:gap-12">
        {/* Row 1: Moving Left */}
        <div className="flex whitespace-nowrap">
          <div className="flex gap-6 md:gap-8 animate-scroll-left">
            {allRow1.map((card, i) => (
              <TestimonialCard
                key={`r1-${i}`}
                text={card.text}
                author={card.author}
                teal={card.teal}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Moving Right */}
        <div className="flex whitespace-nowrap">
          <div className="flex gap-6 md:gap-8 animate-scroll-right">
            {allRow2.map((card, i) => (
              <TestimonialCard
                key={`r2-${i}`}
                text={card.text}
                author={card.author}
                teal={card.teal}
                showStars={false}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
