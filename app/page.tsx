import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="font-secondary bg-neutral-background text-text-primary overflow-x-hidden min-h-screen flex flex-col w-full relative">
      <Header />
      <main className="pt-20 flex-grow">
        <Hero />
        <Services />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
