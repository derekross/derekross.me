import { useSeoMeta } from '@unhead/react';
import { Services } from "@/components/sections/Services";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const ServicesPage = () => {
  useSeoMeta({
    title: 'Services - Derek Ross | Speaking, Workshops, Consulting',
    description: 'Book Derek Ross to speak, run an AI/Nostr workshop, or consult on decentralized tech — plus the Nostr products he has built and championed.',
    ogImage: 'https://derekross.me/og/services.jpg',
    twitterImage: 'https://derekross.me/og/services.jpg',
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <Services />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;