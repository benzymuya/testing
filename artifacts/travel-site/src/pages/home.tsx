import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Award, Clock, CheckCircle2, MessageCircle, MapPin, Star, Plane, Users } from "lucide-react";
import { Card, CardFooter } from "@/components/ui/card";
import paket16Hari from "@assets/image_1778004684230.png";
import paket9Hari from "@assets/image_1778004693113.png";
import paket12Hari from "@assets/image_1778004700930.png";
import dalwaLogo from "@assets/dalwa_1778004125175.jpg";
import izinResmi from "@assets/image_1778038566146.png";
import testimoniVideo from "@assets/Testimoni_dalwa_travel_1778039508016.mp4";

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
      icon: <Award className="w-10 h-10 text-primary" />,
      title: "Pengalaman 10+ Tahun",
      description: "Telah melayani jamaah sejak 2014 dengan standar pelayanan bintang 5.",
    },
    {
      icon: <Clock className="w-10 h-10 text-primary" />,
      title: "Dukungan 24/7",
      description: "Tim support dan muthawwif stand-by 24 jam selama di Tanah Suci.",
    },
    {
      icon: <Star className="w-10 h-10 text-primary" />,
      title: "Dibimbing Asatidz Pondok Dalwa",
      description: "Pengurusan dan pelayanan jamaah langsung ditangani oleh para asatidz Pondok Pesantren Dalwa yang berpengalaman dan berilmu.",
    },
  ];

  const fasilitas = [
    "Harga All In",
    "Hotel Akses Jalan Kaki",
    "Maskapai Indigo",
    "Perlengkapan (sesuai paket)",
  ];

  const packages = [
    {
      title: "Umroh Hebat 16 Hari",
      date: "10 Juli 2026",
      price: "Rp 27,5 JT",
      image: paket16Hari,
    },
    {
      title: "Umroh Hebat 9 Hari",
      date: "12 Juli 2026",
      price: "Rp 22,5 JT",
      image: paket9Hari,
    },
    {
      title: "Umroh Hebat 12 Hari",
      date: "11 - 22 Juli 2026",
      price: "Mulai 24 JT-an",
      image: paket12Hari,
    },
  ];

  const destinations = [
    { name: "Masjidil Haram", location: "Makkah", image: "/images/makkah-aerial.png" },
    { name: "Masjid Nabawi", location: "Madinah", image: "/images/nabawi-dusk.png" },
    { name: "Jabal Nur", location: "Makkah", image: "/images/jabal-nur.png" },
    { name: "Raudhah", location: "Madinah", image: "/images/raudhah.png" },
    { name: "Jabal Rahmah", location: "Arafat", image: "/images/jabal-rahmah.png" },
  ];


  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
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
            className="max-w-3xl mx-auto text-center flex flex-col items-center pt-28"
          >
            <div className="bg-white rounded-2xl px-8 py-4 mb-8 shadow-2xl inline-flex items-center justify-center">
              <img
                src={dalwaLogo}
                alt="Dalwa Tours & Travel"
                className="h-20 md:h-28 w-auto object-contain"
              />
            </div>
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-white/90 border border-white/20 text-sm font-medium tracking-widest uppercase mb-6 backdrop-blur-sm">
              Biro Perjalanan Haji & Umroh Resmi | Umroh | Haji | Ticketing | Transport | Hotel | Holiday
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Perjalanan Suci, <br className="hidden md:block" />
              <span className="text-primary italic">Pelayanan Terbaik</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed drop-shadow-md">
              Kami berkomitmen memberikan pelayanan sepenuh hati untuk mengantarkan Anda menuju Baitullah dengan nyaman, aman, dan khusyuk.
            </p>
            <div className="flex justify-center">
              <Button size="lg" className="text-lg h-14 px-8 bg-green-600 hover:bg-green-700 text-white" asChild data-testid="button-hero-whatsapp">
                <a href="https://wa.me/6285162778681" target="_blank" rel="noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chat WhatsApp
                </a>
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
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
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
          <div className="mb-16 max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Paket Pilihan Kami</h2>
            <p className="text-muted-foreground text-lg">Pilih paket perjalanan ibadah yang sesuai dengan kebutuhan Anda. Tersedia jadwal keberangkatan setiap bulan.</p>
          </div>

          {/* DP Info Banner */}
          <div className="mb-10 flex items-center justify-center gap-3 bg-primary/10 border border-primary/30 rounded-2xl py-4 px-6">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
            <p className="text-base font-semibold text-foreground">
              Daftar sekarang cukup dengan <span className="text-primary">DP mulai Rp 3 - 5 Juta</span> — kursi terbatas!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="flex flex-col overflow-hidden border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group">
                  <div className="overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-4 pt-4 pb-2">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                      {fasilitas.map((f, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <CardFooter className="p-4 flex flex-col gap-3">
                    <div className="w-full flex items-center justify-between text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">{pkg.price}</span>
                      <span>{pkg.date}</span>
                    </div>
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white" asChild data-testid={`button-package-${index}`}>
                      <a
                        href={`https://wa.me/6285162778681?text=${encodeURIComponent(`Assalamu'alaikum Dalwa Tours & Travel, saya ingin mendaftar paket *${pkg.title}* (${pkg.date}). Mohon informasi lebih lanjut. Terima kasih.`)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Pesan via WhatsApp
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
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

      {/* Izin Resmi Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Legalitas & Izin Resmi</h2>
            <p className="text-muted-foreground">Dalwa Tours & Travel terdaftar dan beroperasi secara resmi sesuai regulasi pemerintah</p>
          </div>
          <div className="flex justify-center">
            <img
              src={izinResmi}
              alt="Izin Resmi Penyelenggara Umroh Dalwa Tours & Travel"
              className="w-full max-w-lg rounded-2xl shadow-lg border border-border"
            />
          </div>
        </div>
      </section>

      {/* Testimoni Video Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Testimoni Jamaah Dalwa</h2>
            <p className="text-muted-foreground">Pengalaman nyata para jamaah yang telah berangkat bersama Dalwa Tours & Travel</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
            <video
              src={testimoniVideo}
              controls
              className="w-full"
              preload="metadata"
            >
              Browser Anda tidak mendukung pemutaran video.
            </video>
          </div>
        </div>
      </section>

      {/* Bank Account Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Informasi Pembayaran</h2>
            <p className="text-muted-foreground">Lakukan pembayaran DP atau pelunasan ke rekening berikut</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* BSI */}
            <div className="border border-border rounded-2xl p-6 bg-card hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold text-sm">BSI</span>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Bank Syariah Indonesia</div>
                  <div className="font-bold text-lg tracking-widest text-foreground">714 505050 7</div>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">a.n. <span className="font-semibold text-foreground">Dalwa Barokah Hasaniyah</span></div>
            </div>

            {/* Mandiri */}
            <div className="border border-border rounded-2xl p-6 bg-card hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold text-xs">MND</span>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Bank Mandiri</div>
                  <div className="font-bold text-lg tracking-widest text-foreground">144 000 016 016 5</div>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">a.n. <span className="font-semibold text-foreground">Dalwa Barokah Hasaniyah</span></div>
            </div>
          </div>

          {/* Warning */}
          <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl p-5">
            <span className="text-red-500 text-xl shrink-0 mt-0.5">!</span>
            <p className="text-sm text-red-700 leading-relaxed">
              <span className="font-bold">Pastikan pembayaran hanya ditransfer ke rekening atas nama Dalwa Barokah Hasaniyah.</span>{" "}
              Pembayaran yang dilakukan ke rekening selain yang tertera di atas bukan tanggung jawab kami.
            </p>
          </div>
        </div>
      </section>

      {/* Departure Meeting Point */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Titik Kumpul Keberangkatan</h2>
            <p className="text-muted-foreground">Lokasi jamaah berkumpul sebelum keberangkatan bersama</p>
          </div>

          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
            {/* Header strip */}
            <div className="bg-primary px-6 py-4 flex items-center gap-3">
              <Plane className="w-6 h-6 text-primary-foreground" />
              <span className="text-primary-foreground font-bold text-lg tracking-wide">Bandara Soekarno-Hatta — CGK</span>
            </div>

            <div className="p-6 flex flex-col gap-5">
              {/* Location detail */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">Lokasi</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Bandara Internasional Soekarno-Hatta (CGK), Tangerang, Banten<br />
                    <span className="text-xs text-primary font-medium">(Terminal keberangkatan akan dikonfirmasi sesuai jadwal penerbangan)</span>
                  </p>
                </div>
              </div>

              {/* Team standby */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">Tim Dalwa Siap Menyambut</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Tim Dalwa Tours & Travel akan standby di lokasi untuk menyambut serta mengarahkan seluruh jamaah yang akan berangkat. Anda tidak perlu khawatir — kami akan memastikan keberangkatan berjalan lancar dan tertib.
                  </p>
                </div>
              </div>

              {/* CTA WhatsApp for info */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4 mt-2">
                <p className="text-sm text-muted-foreground flex-1">
                  Butuh informasi detail titik kumpul atau konfirmasi jadwal keberangkatan?
                </p>
                <a
                  href="https://wa.me/6285162778681"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Tanya via WhatsApp
                </a>
              </div>
            </div>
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
              <a href="https://wa.me/6285162778681" className="flex items-center">
                <MessageCircle className="w-5 h-5 mr-2" />
                Hubungi via WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
