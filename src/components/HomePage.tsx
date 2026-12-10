import React from "react";
import { dictionaries, Locale } from "@/lib/dictionary";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { AboutAndMetrics } from "./AboutAndMetrics";
import { Capacities } from "./Capacities";
import { ServicesSection } from "./ServicesSection";
import { WhyChooseUs } from "./WhyChooseUs";
import { LocationSection } from "./LocationSection";
import { ClientsMarquee } from "./ClientsMarquee";
import { GallerySection } from "./GallerySection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

interface HomePageProps {
  locale: Locale;
}

export function HomePage({ locale }: HomePageProps) {
  const dict = dictionaries[locale];

  return (
    <div className="min-h-screen bg-[#01233e] text-white selection:bg-[#fea01e] selection:text-[#01233e]">
      <Navbar dict={dict} locale={locale} />
      <main>
        <Hero dict={dict} />
        <AboutAndMetrics dict={dict} />
        <Capacities dict={dict} />
        <ServicesSection dict={dict} />
        <WhyChooseUs dict={dict} />
        <LocationSection dict={dict} />
        <ClientsMarquee dict={dict} />
        <GallerySection dict={dict} />
        <ContactSection dict={dict} />
      </main>
      <Footer dict={dict} locale={locale} />
    </div>
  );
}
