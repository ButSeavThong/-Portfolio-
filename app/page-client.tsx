'use client';

import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import About from '@/components/about';
import TechStack from '@/components/tech-stack';
import Projects from '@/components/projects';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import { ThemeProvider } from '@/components/theme-provider';

export default function HomeClient() {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-background">
        <Navbar />
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
