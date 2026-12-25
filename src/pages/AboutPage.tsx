import { useSeoMeta } from '@unhead/react';
import { About } from "@/components/sections/About";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const AboutPage = () => {
  useSeoMeta({
    title: 'About Derek Ross - Head of Growth and Developer Relations at Nostr4',
    description: 'Meet Derek Ross — "The Nostr Evangelist" and Head of Growth and Developer Relations at Nostr4, turning AI, Bitcoin, and Nostr into ideas anyone can act on.',
    ogImage: 'https://derekross.me/og/about.jpg',
    twitterImage: 'https://derekross.me/og/about.jpg',
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <About />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;