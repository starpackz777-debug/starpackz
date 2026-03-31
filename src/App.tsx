import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Ship, 
  Anchor, 
  Globe, 
  ShieldCheck, 
  Menu, 
  X, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin,
  ArrowRight,
  Compass,
  Waves,
  Wind,
  Navigation
} from 'lucide-react';

const SeaOrnament = ({ className }: { className?: string }) => (
  <div className={`pointer-events-none opacity-10 ${className}`}>
    <svg width="200" height="200" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
      <path d="M50 2L55 45L98 50L55 55L50 98L45 55L2 50L45 45L50 2Z" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-ocean/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <Ship className="w-8 h-8 text-gold group-hover:rotate-12 transition-transform duration-500" />
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-gold/20 rounded-full blur-xl"
            />
          </div>
          <span className="text-2xl font-display tracking-tight text-white">
            PT. <span className="text-gold">SENGKUNI</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] font-bold text-white/60 hover:text-gold transition-all uppercase tracking-[0.3em]"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-white text-ocean px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-gold hover:text-ocean transition-all duration-500">
            Get in Touch
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);
  const yText = useTransform(scrollY, [0, 1000], [0, -100]);
  const scaleBg = useTransform(scrollY, [0, 1000], [1.1, 1.2]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-[110vh] flex items-center justify-center overflow-hidden grain">
      <motion.div style={{ y: yBg, scale: scaleBg }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1524522173746-f628baad3644?q=80&w=2070&auto=format&fit=crop"
          alt="Ocean"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean/40 via-ocean/20 to-ocean"></div>
        <div className="absolute inset-0 sea-gradient opacity-60"></div>
      </motion.div>

      <motion.div style={{ y: yText, opacity }} className="relative z-10 w-full px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-gold/50"></div>
            <span className="text-gold font-bold text-[10px] uppercase tracking-[0.5em]">Est. 1998 • Yogyakarta</span>
            <div className="h-[1px] w-12 bg-gold/50"></div>
          </div>
          
          <h1 className="text-massive mb-8">
            MARITIME<br/>
            <span className="text-gold italic font-serif normal-case text-[0.8em] tracking-normal">Excellence</span>
          </h1>

          <p className="max-w-xl text-white/60 text-lg font-light leading-relaxed mb-12 tracking-wide">
            Connecting global trade from the heart of Java. We navigate the complexities of maritime logistics with precision and heritage.
          </p>

          <div className="flex flex-col md:flex-row gap-6">
            <button className="group relative px-12 py-5 bg-gold text-ocean font-black text-[11px] uppercase tracking-[0.3em] overflow-hidden rounded-sm transition-all">
              <span className="relative z-10">Start Expedition</span>
              <motion.div 
                className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500"
              />
            </button>
            <button className="px-12 py-5 border border-white/20 text-white font-black text-[11px] uppercase tracking-[0.3em] hover:bg-white/5 transition-all rounded-sm">
              View Fleet
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Ornaments */}
      <SeaOrnament className="absolute top-1/4 left-10 ornament-float text-gold" />
      <SeaOrnament className="absolute bottom-1/4 right-10 ornament-float text-white" style={{ animationDelay: '2s' }} />
      
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <div className="w-[1px] h-20 bg-gradient-to-b from-gold to-transparent"></div>
        <span className="text-[9px] uppercase tracking-[0.4em] text-gold/50 rotate-90 origin-left translate-x-1 mt-4">Scroll</span>
      </div>
    </section>
  );
};

const ServiceCard = ({ title, icon, desc, index }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    className="group relative p-12 glass-panel hover:bg-white/5 transition-all duration-700"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
      {icon}
    </div>
    <div className="text-gold mb-8 group-hover:scale-110 transition-transform duration-500">
      {icon}
    </div>
    <h3 className="text-2xl font-display mb-4 tracking-tight">{title}</h3>
    <p className="text-white/40 text-sm leading-relaxed mb-8 group-hover:text-white/60 transition-colors">
      {desc}
    </p>
    <div className="flex items-center gap-2 text-gold text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
      Explore <ArrowRight className="w-3 h-3" />
    </div>
  </motion.div>
);

const Services = () => {
  const services = [
    { title: "Ocean Freight", icon: <Waves className="w-10 h-10" />, desc: "High-capacity global shipping routes with real-time tracking and optimized logistics." },
    { title: "Vessel Agency", icon: <Anchor className="w-10 h-10" />, desc: "Comprehensive port services and ship husbandry across all major Indonesian ports." },
    { title: "Fleet Management", icon: <Navigation className="w-10 h-10" />, desc: "Technical and operational management ensuring peak performance and safety at sea." },
    { title: "Customs Clearance", icon: <ShieldCheck className="w-10 h-10" />, desc: "Seamless regulatory compliance and documentation for international trade." },
  ];

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24 items-end">
          <div className="lg:col-span-7">
            <span className="text-gold font-bold text-[10px] uppercase tracking-[0.5em] mb-6 block">Our Capabilities</span>
            <h2 className="text-6xl md:text-8xl font-display tracking-tighter leading-none">
              MASTERING THE <br/>
              <span className="text-gold">BLUE FRONTIER.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-white/40 text-lg font-light leading-relaxed">
              We provide a spectrum of maritime solutions engineered for the demands of modern global commerce, delivered with Indonesian hospitality.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {services.map((s, i) => <ServiceCard key={i} {...s} index={i} />)}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-deep-sea">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute inset-0 wave-pattern opacity-20"></div>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                src="https://images.unsplash.com/photo-1516216628859-9bccecab13ca?q=80&w=2069&auto=format&fit=crop" 
                alt="Maritime Heritage" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-12 -right-12 p-16 glass-panel border-gold/20 hidden xl:block">
              <Compass className="w-16 h-16 text-gold ornament-float" />
            </div>
          </div>

          <div>
            <span className="text-gold font-bold text-[10px] uppercase tracking-[0.5em] mb-6 block">Our Heritage</span>
            <h2 className="text-6xl font-display tracking-tighter leading-none mb-12">
              BORN IN JOGJA,<br/>
              <span className="text-gold italic font-serif normal-case text-[0.8em]">Sailing Globally.</span>
            </h2>
            
            <div className="space-y-8 text-white/60 text-lg font-light leading-relaxed">
              <p>
                Founded in the cultural heart of Indonesia, PT. SENGKUNI has evolved into a cornerstone of national maritime industry. We blend local integrity with world-class operational standards.
              </p>
              <p>
                Our mission is to provide safe, efficient, and sustainable maritime transport while pioneering innovation in maritime supply chain management.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-12 mt-16">
              <div>
                <h4 className="text-gold font-display text-4xl mb-2">25+</h4>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Years of Trust</p>
              </div>
              <div>
                <h4 className="text-gold font-display text-4xl mb-2">150+</h4>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Global Ports</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative grain">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          <div>
            <h2 className="text-8xl font-display tracking-tighter leading-none mb-12">
              READY TO<br/>
              <span className="text-gold">EMBARK?</span>
            </h2>
            
            <div className="space-y-12">
              <div className="flex gap-8 items-start">
                <MapPin className="w-6 h-6 text-gold mt-1" />
                <div>
                  <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40 mb-2">Headquarters</h4>
                  <p className="text-xl font-light">Jl. Malioboro No. 77, Yogyakarta<br/>Special Region of Yogyakarta, ID</p>
                </div>
              </div>
              <div className="flex gap-8 items-start">
                <Mail className="w-6 h-6 text-gold mt-1" />
                <div>
                  <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40 mb-2">Direct Inquiry</h4>
                  <p className="text-xl font-light">ops@sengkuni-shipping.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-16 rounded-sm">
            <form className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="relative group">
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-gold transition-colors text-lg font-light" placeholder="Name" />
                </div>
                <div className="relative group">
                  <input type="email" className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-gold transition-colors text-lg font-light" placeholder="Email" />
                </div>
              </div>
              <div className="relative group">
                <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-gold transition-colors text-lg font-light resize-none" placeholder="Message"></textarea>
              </div>
              <button className="w-full py-6 bg-white text-ocean font-black text-[11px] uppercase tracking-[0.4em] hover:bg-gold transition-all duration-500">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 border-t border-white/5">
    <div className="max-w-[1400px] mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-12">
      <div className="flex items-center gap-3">
        <Ship className="w-6 h-6 text-gold" />
        <span className="text-xl font-display tracking-tight text-white">
          PT. <span className="text-gold">SENGKUNI</span>
        </span>
      </div>
      
      <div className="flex gap-16">
        {['LinkedIn', 'Instagram', 'Twitter'].map(social => (
          <a key={social} href="#" className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/20 hover:text-gold transition-colors">
            {social}
          </a>
        ))}
      </div>

      <p className="text-[9px] uppercase tracking-[0.3em] text-white/20">
        © 2026 PT. SENGKUNI MARITIME. ALL RIGHTS RESERVED.
      </p>
    </div>
  </footer>
);

const LocationSection = () => {
  return (
    <section className="py-32 bg-ocean relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full wave-pattern"></div>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <span className="text-gold font-bold text-[10px] uppercase tracking-[0.5em] mb-6 block">Our Headquarters</span>
            <h2 className="text-7xl font-display tracking-tighter leading-none mb-8">
              JANTUNG <br/>
              <span className="text-gold">YOGYAKARTA.</span>
            </h2>
            <p className="text-white/60 text-lg font-light leading-relaxed mb-12">
              Berpusat di kota budaya yang strategis, kami mengelola seluruh jaringan pelayaran global kami dari Jl. Malioboro, titik nol kilometer yang ikonik di Yogyakarta.
            </p>
            
            <div className="glass-panel p-8 rounded-sm border-gold/10">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2">Alamat Lengkap</h4>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Gedung Sengkuni Maritime, Lt. 3-5<br/>
                    Jl. Malioboro No. 77, Sosromenduran, Gedong Tengen<br/>
                    Kota Yogyakarta, Daerah Istimewa Yogyakarta 55271
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 h-[500px] rounded-sm overflow-hidden border border-white/5 relative group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3952.973431610443!2d110.3638403758833!3d-7.792644977338776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5788d30e0f8f%3A0x280e5572e41c4f6!2sJl.%20Malioboro%2C%20Sosromenduran%2C%20Gedong%20Tengen%2C%20Kota%20Yogyakarta%2C%20Daerah%20Istimewa%20Yogyakarta!5e0!3m2!1sid!2sid!4v1711850000000!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) invert(1) contrast(1.2) opacity(0.8)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="PT Sengkuni Location"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-[20px] border-ocean/20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold selection:text-ocean">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <LocationSection />
      <Contact />
      <Footer />
    </div>
  );
}
