import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const DESTINATIONS = [
  { id: "tokyo", name: "Tokyo", country: "Japan", image: "/images/dest-tokyo.png", description: "Neon streets and quiet temples." },
  { id: "amalfi", name: "Amalfi Coast", country: "Italy", image: "/images/dest-amalfi.png", description: "Sun-drenched cliffs and cerulean waters." },
  { id: "patagonia", name: "Patagonia", country: "Argentina", image: "/images/dest-patagonia.png", description: "Untamed wilderness at the end of the world." },
  { id: "sahara", name: "Sahara Desert", country: "Morocco", image: "/images/dest-sahara.png", description: "Endless dunes and starry nights." },
  { id: "angkor", name: "Angkor Wat", country: "Cambodia", image: "/images/dest-angkor.png", description: "Ancient ruins swallowed by jungle." },
  { id: "swiss", name: "Swiss Alps", country: "Switzerland", image: "/images/dest-swiss.png", description: "Snow-capped peaks and cozy chalets." },
  { id: "marrakech", name: "Marrakech", country: "Morocco", image: "/images/dest-marrakech.png", description: "Vibrant souks and hidden riads." },
  { id: "serengeti", name: "Serengeti", country: "Tanzania", image: "/images/dest-serengeti.png", description: "Vast savannas and untamed wildlife." }
];

export default function Destinations() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference text-white">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tighter" data-testid="link-home">Wanderlust</Link>
        <div className="flex gap-8 text-sm font-medium uppercase tracking-widest">
          <Link href="/destinations" className="hover:opacity-70 transition-opacity" data-testid="link-destinations">Destinations</Link>
          <a href="#" className="hover:opacity-70 transition-opacity" data-testid="link-journal">Journal</a>
        </div>
      </nav>

      <section className="pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16"
        >
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Explore the World</h1>
          <p className="text-xl text-muted-foreground max-w-2xl font-light">
            Curated destinations for the modern explorer. Find your next unforgettable journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              className="group cursor-pointer"
              data-testid={`card-destination-${dest.id}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-4">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black">
                    Discover More
                  </Button>
                </div>
              </div>
              <h3 className="font-serif text-2xl mb-1">{dest.name}</h3>
              <p className="text-sm font-medium text-primary uppercase tracking-wider mb-2">{dest.country}</p>
              <p className="text-muted-foreground text-sm">{dest.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="bg-foreground text-background py-24 px-6 md:px-12 mt-20">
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
