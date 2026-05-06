import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, CheckCircle2, Filter } from "lucide-react";

export default function Paket() {
  const [filter, setFilter] = useState<string>("Semua");

  const packages = [
    {
      id: "u-reguler-1",
      type: "Umroh Reguler",
      title: "Paket Umroh Reguler 9 Hari",
      duration: "9 Hari",
      price: "Rp 28.500.000",
      hotelMakkah: "Swissôtel Al Maqam (5★)",
      hotelMadinah: "Pullman Zamzam (5★)",
      flight: "Saudia Airlines (Direct)",
      highlights: ["Penerbangan Direct", "Kereta Cepat Haramain", "City Tour Makkah/Madinah", "Muthawwif Berpengalaman"],
      popular: false,
    },
    {
      id: "u-plus-1",
      type: "Umroh Plus",
      title: "Umroh Plus Madinah 12 Hari",
      duration: "12 Hari",
      price: "Rp 34.000.000",
      hotelMakkah: "Fairmont Makkah (5★)",
      hotelMadinah: "Anwar Al Madinah (5★)",
      flight: "Garuda Indonesia (Direct)",
      highlights: ["Durasi Lebih Lama", "Kereta Cepat Haramain", "Ziarah Tambahan", "Kajian Eksklusif"],
      popular: true,
    },
    {
      id: "u-plus-2",
      type: "Umroh Plus",
      title: "Umroh Plus Turki 14 Hari",
      duration: "14 Hari",
      price: "Rp 42.000.000",
      hotelMakkah: "Movenpick Makkah (5★)",
      hotelMadinah: "Dar Al Iman (5★)",
      flight: "Turkish Airlines",
      highlights: ["City Tour Istanbul", "Bosphorus Cruise", "Kereta Cepat Haramain", "Muthawwif & Tour Guide"],
      popular: false,
    },
    {
      id: "h-khusus-1",
      type: "Haji Khusus",
      title: "Paket Haji Khusus (ONH Plus)",
      duration: "25 Hari",
      price: "Mulai $12,500",
      hotelMakkah: "Raffles Makkah (5★)",
      hotelMadinah: "Dar Al Taqwa (5★)",
      flight: "Saudia Airlines (Direct)",
      highlights: ["Maktab VIP", "Tenda AC Arafah & Mina", "Dokter Pendamping", "Konsumsi Menu Nusantara"],
      popular: false,
    },
    {
      id: "h-furoda-1",
      type: "Haji Furoda",
      title: "Paket Haji Furoda (Tanpa Antri)",
      duration: "20 Hari",
      price: "Mulai $22,000",
      hotelMakkah: "Fairmont Makkah (5★)",
      hotelMadinah: "Anwar Al Madinah (5★)",
      flight: "Saudia Airlines (Direct)",
      highlights: ["Visa Haji Furoda Resmi", "Maktab VIP", "Tenda AC Arafah & Mina", "Dokter Pendamping"],
      popular: false,
    },
    {
      id: "u-reguler-2",
      type: "Umroh Reguler",
      title: "Paket Umroh Hemat 9 Hari",
      duration: "9 Hari",
      price: "Rp 24.500.000",
      hotelMakkah: "Rayyana Makkah (4★)",
      hotelMadinah: "Al Saha (4★)",
      flight: "Oman Air",
      highlights: ["Harga Terjangkau", "City Tour Makkah/Madinah", "Muthawwif Berpengalaman", "Makan 3x Sehari"],
      popular: false,
    },
  ];

  const filterOptions = ["Semua", "Umroh Reguler", "Umroh Plus", "Haji Khusus", "Haji Furoda"];
  
  const filteredPackages = filter === "Semua" 
    ? packages 
    : packages.filter(p => p.type === filter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 bg-card border-b border-border/50">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Pilihan Paket <span className="text-primary italic">Perjalanan</span></h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Kami menyediakan berbagai pilihan paket Umroh dan Haji yang dapat disesuaikan dengan kebutuhan ibadah Anda. Temukan paket yang tepat untuk perjalanan suci Anda.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filter Paket:</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {filterOptions.map((opt) => (
                <Button
                  key={opt}
                  variant={filter === opt ? "default" : "outline"}
                  onClick={() => setFilter(opt)}
                  className="rounded-full"
                  data-testid={`filter-${opt.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  {opt}
                </Button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredPackages.map((pkg, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={pkg.id}
              >
                <Card className={`h-full flex flex-col relative ${pkg.popular ? 'border-primary shadow-lg shadow-primary/10' : ''}`}>
                  {pkg.popular && (
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
                      PALING DIMINATI
                    </div>
                  )}
                  <div className="p-6 pb-0">
                    <Badge variant="secondary" className="mb-4">{pkg.type}</Badge>
                    <h3 className="font-serif text-2xl font-bold mb-2">{pkg.title}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-6">
                      <Clock className="w-4 h-4" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="mb-6 border-b border-border/50 pb-6">
                      <div className="text-sm text-muted-foreground mb-1">Mulai dari</div>
                      <div className="text-3xl font-bold text-primary">{pkg.price}</div>
                    </div>
                  </div>
                  
                  <CardContent className="flex-1 space-y-6 pt-0">
                    <div className="space-y-3 bg-secondary/20 p-4 rounded-xl">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                        <div>
                          <div className="text-xs text-muted-foreground">Makkah</div>
                          <div className="font-medium text-sm">{pkg.hotelMakkah}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                        <div>
                          <div className="text-xs text-muted-foreground">Madinah</div>
                          <div className="font-medium text-sm">{pkg.hotelMadinah}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                        <div>
                          <div className="text-xs text-muted-foreground">Penerbangan</div>
                          <div className="font-medium text-sm">{pkg.flight}</div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-sm mb-3">Fasilitas Termasuk:</h4>
                      <ul className="space-y-2">
                        {pkg.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-6 mt-auto">
                    <Button className="w-full" asChild data-testid={`button-detail-${pkg.id}`}>
                      <a
                        href={`https://wa.me/6285162778681?text=${encodeURIComponent(`Assalamu'alaikum Dalwa Tours & Travel, saya ingin mendaftar *${pkg.title}* (${pkg.duration}). Mohon informasi lebih lanjut. Terima kasih.`)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Pesan Sekarang
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground text-center px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Butuh Bantuan Memilih Paket?</h2>
          <p className="text-lg opacity-90 mb-10">
            Tim konsultan kami siap membantu Anda memilih paket yang paling sesuai dengan kebutuhan dan anggaran Anda. Konsultasi gratis tanpa biaya.
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90" asChild>
            <a href="https://wa.me/6285162778681" target="_blank" rel="noreferrer">Hubungi Konsultan Kami</a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
