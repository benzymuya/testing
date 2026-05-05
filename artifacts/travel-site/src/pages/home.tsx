import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  
  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference text-white">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tighter" data-testid="link-home">Wanderlust</Link>
        <div className="flex gap-8 text-sm font-medium uppercase tracking-widest">
          <Link href="/destinations" className="hover:opacity-70 transition-opacity" data-testid="link-destinations">Destinations</Link>
          <a href="#" className="hover:opacity-70 transition-opacity" data-testid="link-journal">Journal</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Coastal cliff at golden hour" 
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
        
        <div className="relative z-10 text-center text-white px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="block text-sm md:text-base uppercase tracking-[0.3em] mb-6 font-medium">A Premium Travel Magazine</span>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl mb-8 leading-tight tracking-tight">
              Beyond the <br/><span className="italic">obvious.</span>
            </h1>
            <Link href="/destinations">
              <Button size="lg" className="rounded-none bg-white text-black hover:bg-white/90 px-8 py-6 text-sm uppercase tracking-widest font-medium" data-testid="btn-explore">
                Explore Destinations
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro Statement */}
      <section className="py-32 px-6 md:px-12 max-w-5xl mx-auto text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-5xl leading-snug"
        >
          We believe travel should be transformative. Not just a change of scenery, but a profound shift in perspective. Welcome to a curated collection of the world's most evocative places.
        </motion.p>
      </section>

      {/* Featured Destination 1 */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full md:w-1/2 aspect-[4/5] overflow-hidden"
          >
            <img src="/images/dest-amalfi.png" alt="Amalfi Coast" className="w-full h-full object-cover" />
          </motion.div>
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-primary text-sm uppercase tracking-widest font-medium mb-4 block">Featured Escape</span>
              <h2 className="font-serif text-5xl md:text-6xl mb-6">The Amalfi <br/>Dream</h2>
              <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
                Sun-drenched cliffs plunging into the cerulean sea. Scent of lemons in the salty air. Discover hidden coves and cliffside villas away from the summer crowds.
              </p>
              <Link href="/destinations">
                <Button variant="outline" className="rounded-none border-foreground text-foreground hover:bg-foreground hover:text-background px-8 uppercase tracking-widest text-xs">
                  Read the story
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curated Itineraries */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-border">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 gap-8">
          <div>
            <span className="text-primary text-sm uppercase tracking-widest font-medium mb-4 block">Our Expertise</span>
            <h2 className="font-serif text-4xl md:text-5xl">Curated Itineraries</h2>
          </div>
          <p className="text-muted-foreground max-w-md font-light">
            Meticulously planned journeys designed to immerse you in the authentic pulse of each destination.
          </p>
        </div>

        <div className="flex flex-col border-t border-border">
          {[
            { title: "The Silk Road Journey", region: "Morocco to Egypt", days: "14 Days" },
            { title: "Echoes of Antiquity", region: "Cambodia & Vietnam", days: "10 Days" },
            { title: "Glaciers & Granite", region: "Patagonia", days: "12 Days" },
            { title: "Neon & Zen", region: "Japan", days: "16 Days" }
          ].map((itinerary, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group border-b border-border py-8 flex flex-col md:flex-row justify-between md:items-center hover:bg-secondary/50 transition-colors px-4 -mx-4 cursor-pointer"
            >
              <div>
                <h3 className="font-serif text-3xl mb-2 group-hover:text-primary transition-colors">{itinerary.title}</h3>
                <span className="text-muted-foreground uppercase tracking-wider text-sm">{itinerary.region}</span>
              </div>
              <div className="mt-4 md:mt-0 flex items-center gap-6">
                <span className="font-medium tracking-widest uppercase text-sm">{itinerary.days}</span>
                <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all">
                  &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Full Width Parallax Image */}
      <section className="h-[80vh] relative overflow-hidden my-24">
        <ParallaxImage src="/images/story.png" alt="Traveler overlooking valley" />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-white font-serif text-5xl md:text-7xl text-center max-w-4xl leading-tight px-6"
          >
            "To travel is to discover that everyone is wrong about other countries."
          </motion.h2>
        </div>
      </section>

      {/* Three Column Grid */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="font-serif text-4xl md:text-5xl">Recent Journals</h2>
          <Link href="/destinations" className="hidden md:block text-sm uppercase tracking-widest border-b border-foreground pb-1 hover:text-primary hover:border-primary transition-colors">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { id: 1, image: "/images/dest-tokyo.png", title: "Midnight in Tokyo", tag: "City Guide" },
            { id: 2, image: "/images/dest-sahara.png", title: "Silence of the Dunes", tag: "Expedition" },
            { id: 3, image: "/images/dest-serengeti.png", title: "The Great Migration", tag: "Safari" }
          ].map((item, i) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden mb-6">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
              <span className="text-primary text-xs uppercase tracking-widest font-medium mb-3 block">{item.tag}</span>
              <h3 className="font-serif text-2xl group-hover:text-primary transition-colors">{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-secondary text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-serif text-5xl mb-6">Ready to go?</h2>
          <p className="text-xl text-muted-foreground font-light mb-10">
            Let us craft a bespoke itinerary for your next adventure. No details overlooked.
          </p>
          <Button size="lg" className="rounded-none bg-foreground text-background hover:bg-foreground/90 px-10 py-7 text-sm uppercase tracking-widest font-medium">
            Plan your trip
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div className="max-w-md">
            <h2 className="font-serif text-4xl mb-6">Wanderlust</h2>
            <p className="text-white/60 font-light leading-relaxed">
              Curating the world's most extraordinary destinations for those who seek beauty, culture, and unforgettable experiences.
            </p>
          </div>
          <div className="flex gap-16">
            <div className="flex flex-col gap-4">
              <h4 className="font-medium uppercase tracking-widest text-xs text-white/40">Explore</h4>
              <Link href="/destinations" className="hover:text-primary transition-colors">Destinations</Link>
              <a href="#" className="hover:text-primary transition-colors">Itineraries</a>
              <a href="#" className="hover:text-primary transition-colors">Hotels</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-medium uppercase tracking-widest text-xs text-white/40">About</h4>
              <a href="#" className="hover:text-primary transition-colors">Our Story</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
              <a href="#" className="hover:text-primary transition-colors">Press</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ParallaxImage({ src, alt }: { src: string, alt: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <div ref={ref} className="absolute inset-0 w-full h-full overflow-hidden">
      <motion.img 
        style={{ y, scale: 1.2 }}
        src={src} 
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}
