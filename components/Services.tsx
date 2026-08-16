"use client";

const services = [
  {
    title: "Full Grooming",
    description:
      "Includes a premium bath, blow dry, full-body haircut, nail trimming, and ear cleaning. The total package.",
    price: "From $75",
    image:
      "https://images.unsplash.com/photo-1586685983389-612a65517b38?w=400&h=300&fit=crop",
    rotation: "md:-rotate-3 md:translate-x-6",
    dark: false,
  },
  {
    title: "Bath & Brush",
    description:
      "For the in-between days. Thorough cleansing, deshedding treatment, and professional brushing for a shiny coat.",
    price: "From $45",
    image:
      "https://images.unsplash.com/photo-1646854281262-099ece841874?w=400&h=300&fit=crop",
    rotation: "md:rotate-1",
    dark: true,
  },
  {
    title: "Puppy's First Spa",
    description:
      "A gentle introduction to grooming for pups under 6 months. Focused on comfort and positive association.",
    price: "From $55",
    image:
      "https://images.pexels.com/photos/19145872/pexels-photo-19145872.jpeg?w=400&h=300&fit=crop",
    rotation: "md:rotate-6 md:-translate-x-6",
    dark: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl" data-animation-on-scroll="">
            <h2 className="druk-font text-4xl md:text-6xl text-brand-primary uppercase mb-6 leading-none">
              Our Core Services
            </h2>
            <p className="text-xl text-text-secondary font-medium italic">
              Tailored grooming solutions for every breed, size, and personality.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-24 h-1 bg-brand-secondary" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 perspective-1000 py-12">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group relative w-full md:w-1/3 p-8 border-2 border-brand-primary rounded-card transition-all duration-500 ease-out flex flex-col stagger-children ${
                service.dark
                  ? "bg-brand-primary text-white z-10"
                  : "bg-white hover:bg-neutral-background shadow-neo"
              } ${service.rotation} hover:rotate-0 hover:z-30 hover:-translate-y-12 md:hover:scale-105`}
              data-animation-on-scroll=""
            >
              <div className="mb-6">
                <img
                  src={service.image}
                  alt={service.title}
                  className={`w-full h-48 object-cover rounded-xl mb-4 border border-brand-primary transition-all ${
                    service.dark
                      ? "grayscale contrast-125 group-hover:grayscale-0"
                      : "group-hover:grayscale-0"
                  }`}
                />
                <h3
                  className={`druk-font text-2xl uppercase ${
                    service.dark ? "text-white" : "text-brand-primary"
                  }`}
                >
                  {service.title}
                </h3>
              </div>
              <p
                className={`mb-8 ${
                  service.dark ? "text-gray-400" : "text-text-secondary"
                }`}
              >
                {service.description}
              </p>
              <div className="mt-auto flex justify-between items-center">
                <span className="druk-font font-bold text-xl text-brand-secondary">
                  {service.price}
                </span>
                <a
                  href="#"
                  className={`font-bold uppercase text-xs border-b-2 pb-1 ${
                    service.dark
                      ? "text-white border-brand-secondary"
                      : "text-brand-primary border-brand-primary"
                  }`}
                >
                  Details
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
