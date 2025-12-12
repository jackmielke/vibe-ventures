import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { VibeGallery } from "@/components/VibeGallery";
import { Component as GlitterBackground } from "@/components/ui/animated-hero-with-web-gl-glitter";
import { useTheme } from "@/components/theme-provider";

const Thailand = () => {
  const { setTheme } = useTheme();
  
  useEffect(() => {
    // Default to light mode on first visit to Thailand page
    const hasVisitedThailand = localStorage.getItem("thailand-theme-set");
    if (!hasVisitedThailand) {
      setTheme("light");
      localStorage.setItem("thailand-theme-set", "true");
    }
  }, [setTheme]);

  return <div className="min-h-screen bg-background relative">
      <GlitterBackground speed={0.75} intensity={5.0} />
      <Navigation />
      
      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-32 pb-16 max-w-4xl relative z-10">
        <h1 className="font-instrument-serif text-5xl md:text-7xl mb-4 text-foreground dark:text-white leading-tight">
          Vibe Residency — Koh Phangan, Thailand
        </h1>
        <p className="font-instrument-serif text-xl md:text-2xl text-muted-foreground dark:text-gray-200 italic mb-8">
          Two months of building, living, and accelerating your creative life in paradise.
        </p>
      </section>

      {/* Sliding Gallery */}
      <VibeGallery images={['/lovable-uploads/thailand-1.png', '/lovable-uploads/thailand-2.png', '/lovable-uploads/thailand-3.png', '/lovable-uploads/thailand-4.png', '/lovable-uploads/thailand-5.png', '/lovable-uploads/thailand-6.png', '/lovable-uploads/thailand-7.png', '/lovable-uploads/thailand-8.png', '/lovable-uploads/thailand-9.png', '/lovable-uploads/thailand-10.png', '/lovable-uploads/thailand-11.png', '/lovable-uploads/thailand-12.png']} />

      {/* What is Section */}
      <section className="container mx-auto px-6 py-16 max-w-4xl relative z-10">
        <h2 className="font-instrument-serif text-3xl md:text-4xl mb-6 text-foreground dark:text-white">
          What is the Vibe Residency?
        </h2>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-6 leading-relaxed">
          A two-month living lab on one of the most beautiful islands on earth — a space for passionate builders at the intersections of ai, crypto, and frontier vibes to live in community and build at the speed of intuition ⚡                                                                 
        </p>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          It's simple:
        </p>
        <ul className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 space-y-3 mb-6 list-none">
          <li className="leading-relaxed">• join us for an epic 2-month sprint in community</li>
          <li className="leading-relaxed">• build your most ambitious ideas surrounded by sunshine, ocean, and coconuts</li>
          <li className="leading-relaxed">• tap into a supportive crew of founders, designers, devs, artists, and AI explorers</li>
          <li className="leading-relaxed">• co-create a community operating system for everyone here</li>
          <li className="leading-relaxed">• be as productive, healthy, and creatively alive as possible</li>
        </ul>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          It's like Edge City Patagonia meets Edge Esmeralda — but tropical.
        </p>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 leading-relaxed">
          This is a lifestyle residency for people who want flow, focus, and real human connection.
        </p>
      </section>

      {/* Vision Section */}
      <section className="container mx-auto px-6 py-16 max-w-4xl border-t border-border relative z-10">
        <h2 className="font-instrument-serif text-3xl md:text-4xl mb-6 text-foreground dark:text-white">
          The Vision
        </h2>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          The vibe residency is a place to:
        </p>
        <ul className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 space-y-3 mb-6 list-none">
          <li className="leading-relaxed">• code in deep flow states</li>
          <li className="leading-relaxed">• design a community AI agent that supports everyone</li>
          <li className="leading-relaxed">• explore wellness rituals that keep your body and mind sharp</li>
          <li className="leading-relaxed">• train Muay Thai and become a stronger version of yourself</li>
          <li className="leading-relaxed">• ride scooters through lush jungle roads</li>
          <li className="leading-relaxed">• dip in the ocean between builds</li>
          <li className="leading-relaxed">• prototype new software as a group</li>
          <li className="leading-relaxed">• live lightly, intentionally, and together</li>
        </ul>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          It's a living experiment at the intersection of:
        </p>
        <ul className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 space-y-3 mb-6 list-none">
          <li className="leading-relaxed">• ai</li>
          <li className="leading-relaxed">• crypto</li>
          <li className="leading-relaxed">• community</li>
        </ul>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          We're building tools, hosting co-working sessions, sharing workshops, and creating a shared stack that helps everyone move faster.
        </p>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 leading-relaxed">
          This is a two-month portal for accelerating your life.
        </p>
      </section>

      {/* When Section */}
      <section className="container mx-auto px-6 py-16 max-w-4xl border-t border-border relative z-10">
        <h2 className="font-instrument-serif text-3xl md:text-4xl mb-6 text-foreground dark:text-white">
          When
        </h2>
        <p className="font-instrument-serif text-2xl md:text-3xl text-foreground dark:text-white mb-4 font-semibold">
          January 10 → March 10, 2026
        </p>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 leading-relaxed">
          Two months of sunshine, momentum, and good people.
        </p>
      </section>

      {/* Where Section */}
      <section className="container mx-auto px-6 py-16 max-w-4xl border-t border-border relative z-10">
        <h2 className="font-instrument-serif text-3xl md:text-4xl mb-6 text-foreground dark:text-white">
          Where — Koh Phangan, Thailand
        </h2>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-8 leading-relaxed">
          Koh Phangan is one of the greatest builder islands in the world. A natural paradise with the perfect balance of peace, energy, and infrastructure.
        </p>
        
        <h3 className="font-instrument-serif text-2xl md:text-3xl mb-6 text-foreground dark:text-white">
          Why here?
        </h3>
        
        <h4 className="font-instrument-serif text-xl md:text-2xl mb-4 text-foreground dark:text-white font-semibold">
          Pros
        </h4>
        <ul className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 space-y-3 mb-8 list-none">
          <li className="leading-relaxed">• gorgeous beaches and warm weather at peak season</li>
          <li className="leading-relaxed">• thriving yoga and fitness culture</li>
          <li className="leading-relaxed">• world-class Muay Thai gyms</li>
          <li className="leading-relaxed">• cheap + delicious food</li>
          <li className="leading-relaxed">• scooters make every ride feel like a meditation</li>
          <li className="leading-relaxed">• kite surfing and ocean sports</li>
          <li className="leading-relaxed">• endless massage spots</li>
          <li className="leading-relaxed">• close-knit community vibes</li>
          <li className="leading-relaxed">• a natural successor to the todo.today culture from Edge City</li>
        </ul>

        <h4 className="font-instrument-serif text-xl md:text-2xl mb-4 text-foreground dark:text-white font-semibold">
          Cons
        </h4>
        <ul className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 space-y-3 mb-8 list-none">
          <li className="leading-relaxed">• timezone can be tricky if you work with the Americas — but with enough people, the community becomes your timezone</li>
          <li className="leading-relaxed">• fewer kids than in Patagonia or Esmeralda</li>
        </ul>

        <h3 className="font-instrument-serif text-2xl md:text-3xl mb-6 text-foreground dark:text-white">
          The Vibe Villa
        </h3>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          Our central villa is the heart of the residency:
        </p>
        <ul className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 space-y-3 mb-6 list-none">
          <li className="leading-relaxed">• open, spacious, and perfect for co-working</li>
          <li className="leading-relaxed">• fast wifi + spaces to sprawl</li>
          <li className="leading-relaxed">• room for workshops, dinners, and daily flow sessions</li>
          <li className="leading-relaxed">• a calm grounding point for the whole community</li>
        </ul>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 leading-relaxed">
          People staying in nearby villas can drop in anytime. The villa is our shared anchor.
        </p>
      </section>

      {/* Who Section */}
      <section className="container mx-auto px-6 py-16 max-w-4xl border-t border-border relative z-10">
        <h2 className="font-instrument-serif text-3xl md:text-4xl mb-6 text-foreground dark:text-white">
          Who is this for?
        </h2>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          People who:
        </p>
        <ul className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 space-y-3 mb-6 list-none">
          <li className="leading-relaxed">• build things</li>
          <li className="leading-relaxed">• explore ai, crypto, software, or design</li>
          <li className="leading-relaxed">• love community and collaboration</li>
          <li className="leading-relaxed">• want to uplevel physically, mentally, and creatively</li>
          <li className="leading-relaxed">• are excited to contribute to a shared operating system</li>
          <li className="leading-relaxed">• want two months of focus, play, and good humans</li>
        </ul>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 leading-relaxed">
          If you're a founder, engineer, designer, researcher, artist, or someone who thrives around builders — you'll fit right in.
        </p>
      </section>

      {/* How to Join Section */}
      <section className="container mx-auto px-6 py-16 max-w-4xl border-t border-border relative z-10">
        <h2 className="font-instrument-serif text-3xl md:text-4xl mb-6 text-foreground dark:text-white">
          How to Join
        </h2>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          We're keeping this lightweight and community-driven.
        </p>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          To get involved:
        </p>
        <ul className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 space-y-3 mb-6 list-none">
          <li className="leading-relaxed">• join the Telegram chat</li>
          <li className="leading-relaxed">• find a nearby villa or room for your stay</li>
          <li className="leading-relaxed">• show up to the vibe villa for co-working</li>
          <li className="leading-relaxed">• plug into the workshops, builds, and rituals</li>
          <li className="leading-relaxed">• contribute to the collective operating system we're building together</li>
        </ul>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 leading-relaxed">
          This residency thrives through participation. Bring your energy, your curiosity, and your projects.
        </p>
      </section>

      {/* Closing Section */}
      <section className="container mx-auto px-6 py-16 max-w-4xl border-t border-border relative z-10">
        <h2 className="font-instrument-serif text-3xl md:text-4xl mb-6 text-foreground dark:text-white">
          A Two-Month Portal
        </h2>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 mb-4 leading-relaxed">
          The vibe is a place to:
        </p>
        <ul className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 space-y-3 mb-6 list-none">
          <li className="leading-relaxed">• build fast</li>
          <li className="leading-relaxed">• rest deeply</li>
          <li className="leading-relaxed">• grow physically</li>
          <li className="leading-relaxed">• connect with brilliant humans</li>
          <li className="leading-relaxed">• and return home with new momentum, new friendships, and new systems running your life</li>
        </ul>
        <p className="font-instrument-serif text-lg md:text-xl text-foreground/80 dark:text-gray-100 leading-relaxed">
          It's a tropical accelerator for your soul and your software.
        </p>
      </section>

      <Footer />
    </div>;
};
export default Thailand;