import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Award, ShieldCheck, Users, Clock, Star, MapPin, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const trustPillars = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      title: "Izin Resmi Kemenag",
      description: "Terdaftar resmi sebagai PPIU & PIHK di Kementerian Agama RI.",
    },
    {
      icon: <Award className="w-10 h-10 text-primary" />,
      title: "Pengalaman 15+ Tahun",
      description: "Telah melayani jamaah sejak 2008 dengan standar pelayanan bintang 5.",
    },
    {
      icon: <Users className="w-10 h-10 text-primary" />,
      title: "10.000+ Jamaah",
      description: "Alhamdulillah dipercaya mendampingi puluhan ribu tamu Allah.",
    },
    {
      icon: <Clock className="w-10 h-10 text-primary" />,
      title: "Dukungan 24/7",
      description: "Tim support dan muthawwif stand-by 24 jam selama di Tanah Suci.",
    },
  ];

  const packages = [
    {
      title: "Umroh Reguler",
      duration: "9 Hari",
      price: "Rp 28.500.000",
      hotelMakkah: "Swissôtel Al Maqam (5★)",
      hotelMadinah: "Pullman Zamzam (5★)",
      highlights: ["Penerbangan Direct", "Kereta Cepat Haramain", "City Tour Makkah/Madinah", "Muthawwif Berpengalaman"],
      popular: false,
    },
    {
      title: "Umroh Plus Madinah",
      duration: "12 Hari",
      price: "Rp 34.000.000",
      hotelMakkah: "Fairmont Makkah (5★)",
      hotelMadinah: "Anwar Al Madinah (5★)",
      highlights: ["Durasi Lebih Lama", "Kereta Cepat Haramain", "Ziarah Tambahan", "Kajian Eksklusif"],
      popular: true,
    },
    {
      title: "Haji Khusus",
      duration: "25 Hari",
      price: "Mulai $12,500",
      hotelMakkah: "Raffles Makkah (5★)",
      hotelMadinah: "Dar Al Taqwa (5★)",
      highlights: ["Maktab VIP", "Tenda AC Arafah & Mina", "Dokter Pendamping", "Konsumsi Menu Nusantara"],
      popular: false,
    },
  ];

  const destinations = [
    { name: "Masjidil Haram", location: "Makkah", image: "/images/makkah-aerial.png" },
    { name: "Masjid Nabawi", location: "Madinah", image: "/images/nabawi-dusk.png" },
    { name: "Jabal Nur", location: "Makkah", image: "/images/jabal-nur.png" },
    { name: "Raudhah", location: "Madinah", image: "/images/raudhah.png" },
    { name: "Jabal Rahmah", location: "Arafat", image: "/images/jabal-rahmah.png" },
  ];

  const testimonials = [
    {
      name: "Bpk. H. Ahmad Fauzi",
      role: "Jamaah Umroh Plus 2023",
      text: "Alhamdulillah pelayanan Dalwa Tours & Travel sangat memuaskan. Muthawwifnya sabar dan berilmu, hotelnya sangat dekat dengan masjid. Sangat direkomendasikan.",
    },
    {
      name: "Ibu Hj. Siti Aisyah",
      role: "Jamaah Haji Khusus 2022",
      text: "Perjalanan Haji yang nyaman dan khusyuk. Fasilitas tenda di Arafah dan Mina sangat baik. Pendampingan dokter juga membuat kami merasa aman.",
    },
    {
      name: "Bpk. Budi Santoso",
      role: "Jamaah Umroh Reguler 2023",
      text: "Pertama kali umroh bersama keluarga, Dalwa Tours & Travel mengurus semuanya dengan profesional. Mulai dari visa hingga kepulangan berjalan lancar.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-kaaba.png"
            alt="Kaaba at night"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-background/60 bg-gradient-to-t from-background via-background/40 to-transparent mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto text-center flex flex-col items-center"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-medium tracking-widest uppercase mb-6 backdrop-blur-sm">
              Biro Perjalanan Haji & Umroh Resmi | Umroh | Haji | Ticketing | Transport | Hotel | Holiday
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Perjalanan Suci, <br className="hidden md:block" />
              <span className="text-primary italic">Pelayanan Terbaik</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed drop-shadow-md">
              Kami berkomitmen memberikan pelayanan sepenuh hati untuk mengantarkan Anda menuju Baitullah dengan nyaman, aman, dan khusyuk.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button size="lg" className="text-lg h-14 px-8" asChild data-testid="button-hero-packages">
                <Link href="/paket">Lihat Paket Kami</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg h-14 px-8 bg-black/20 border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm" asChild data-testid="button-hero-consult">
                <a href="https://wa.me/6281122334455" target="_blank" rel="noreferrer">Konsultasi Gratis</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Mengapa Memilih Dalwa Tours & Travel?</h2>
            <p className="text-muted-foreground text-lg">Komitmen kami adalah menjadi pelayan tamu Allah yang amanah dan profesional.</p>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {trustPillars.map((pillar, index) => (
              <motion.div key={index} variants={itemVariants} className="flex flex-col items-center text-center p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors group">
                <div className="mb-6 p-4 bg-secondary/50 rounded-full group-hover:scale-110 transition-transform duration-300">
                  {pillar.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{pillar.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Paket Pilihan Kami</h2>
              <p className="text-muted-foreground text-lg">Pilih paket perjalanan ibadah yang sesuai dengan kebutuhan Anda. Tersedia jadwal keberangkatan setiap bulan.</p>
            </div>
            <Button variant="outline" asChild data-testid="button-view-all-packages">
              <Link href="/paket">Lihat Semua Paket</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card key={index} className={`flex flex-col overflow-hidden relative ${pkg.popular ? 'border-primary shadow-lg shadow-primary/10' : ''}`}>
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
                    PALING DIMINATI
                  </div>
                )}
                <div className="p-6 pb-0">
                  <h3 className="font-serif text-2xl font-bold mb-2">{pkg.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground mb-6">
                    <Clock className="w-4 h-4" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="mb-6">
                    <div className="text-sm text-muted-foreground mb-1">Mulai dari</div>
                    <div className="text-3xl font-bold text-primary">{pkg.price}</div>
                  </div>
                </div>
                
                <CardContent className="flex-1 border-t border-border/50 pt-6">
                  <div className="mb-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-muted-foreground">Hotel Makkah</div>
                        <div className="font-medium">{pkg.hotelMakkah}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-muted-foreground">Hotel Madinah</div>
                        <div className="font-medium">{pkg.hotelMadinah}</div>
                      </div>
                    </div>
                  </div>
                  
                  <ul className="space-y-3">
                    {pkg.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-sm">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pt-6">
                  <Button className="w-full" asChild data-testid={`button-package-${index}`}>
                    <Link href={`/paket?type=${pkg.title}`}>Detail Paket</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-24 bg-card overflow-hidden">
        <div className="container mx-auto px-4 mb-12 text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Destinasi Suci</h2>
          <p className="text-muted-foreground text-lg">Tempat-tempat bersejarah yang akan Anda kunjungi selama perjalanan ibadah di Tanah Suci.</p>
        </div>
        
        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0 px-4 container mx-auto">
          {destinations.map((dest, index) => (
            <div key={index} className="min-w-[280px] lg:min-w-0 w-[280px] lg:w-auto shrink-0 snap-center mr-4 lg:mr-0 group cursor-pointer relative overflow-hidden rounded-2xl aspect-[3/4]">
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-primary text-sm font-medium mb-1 tracking-wider uppercase">{dest.location}</div>
                <h3 className="font-serif text-xl font-bold text-white">{dest.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Image with text block */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2 relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden relative z-10">
                <img src="/images/happy-pilgrims.png" alt="Happy pilgrims" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-8 w-2/3 aspect-square rounded-2xl overflow-hidden z-0 border-8 border-background hidden md:block">
                <img src="/images/tawaf.png" alt="Tawaf" className="w-full h-full object-cover" />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl -z-10" />
              <div className="absolute top-12 -right-12 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10" />
            </div>
            
            <div className="w-full lg:w-1/2 lg:pl-8">
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 leading-tight">Bersama Meraih <br /><span className="text-primary italic">Mabrur</span></h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Dalwa Tours & Travel memahami bahwa ibadah ke Tanah Suci adalah perjalanan hati dan impian setiap Muslim. Oleh karena itu, kami memberikan perhatian khusus pada setiap detail perjalanan Anda.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Didampingi oleh pembimbing ibadah (muthawwif) yang berilmu dan berpengalaman, kami memastikan setiap rangkaian ibadah Anda sesuai dengan sunnah, sehingga memberikan ketenangan dan kekhusyukan dalam beribadah.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Pembimbing ibadah sesuai sunnah",
                  "Fasilitas hotel dekat dengan masjid",
                  "Menu makanan cita rasa Nusantara",
                  "Program bimbingan pra-keberangkatan (Manasik)"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" asChild data-testid="button-about-more">
                <Link href="/tentang">Pelajari Tentang Kami</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-card border-y border-border/50">
        <div className="container mx-auto px-4 text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Kisah Jamaah Kami</h2>
          <p className="text-muted-foreground text-lg">Mendengar langsung pengalaman berharga dari para tamu Allah yang telah mempercayakan perjalanannya bersama Dalwa Tours & Travel.</p>
        </div>
        
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testi, i) => (
              <div key={i} className="bg-background p-8 rounded-2xl border border-border relative">
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-lg italic text-foreground/90 mb-8 leading-relaxed">"{testi.text}"</p>
                <div>
                  <div className="font-bold text-lg">{testi.name}</div>
                  <div className="text-sm text-primary">{testi.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0" />
        <div className="absolute inset-0 bg-[url('/images/hero-kaaba.png')] opacity-10 mix-blend-overlay z-0 bg-cover bg-center" />
        
        <div className="container mx-auto px-4 relative z-10 text-center text-primary-foreground max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Daftarkan Diri Anda Sekarang</h2>
          <p className="text-xl opacity-90 mb-10 leading-relaxed">
            Wujudkan niat suci Anda untuk mengunjungi Baitullah. Tim konsultan kami siap membantu merencanakan perjalanan ibadah terbaik untuk Anda dan keluarga.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" variant="secondary" className="text-lg h-14 px-8 text-primary bg-white hover:bg-white/90" data-testid="button-cta-whatsapp">
              <a href="https://wa.me/6281122334455" className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Hubungi via WhatsApp
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-lg h-14 px-8 border-white text-white hover:bg-white/10 hover:text-white" asChild data-testid="button-cta-packages">
              <Link href="/paket">Lihat Jadwal Terdekat</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
