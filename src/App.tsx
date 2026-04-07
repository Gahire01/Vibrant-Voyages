/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Star, 
  ChevronDown, 
  ArrowRight, 
  Plane, 
  Hotel, 
  Camera, 
  Menu, 
  X,
  CheckCircle2,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';

// --- Types ---
interface Destination {
  id: number;
  name: string;
  location: string;
  price: string;
  image: string;
  rating: number;
}

interface Package {
  id: number;
  duration: string;
  title: string;
  description: string;
  price: string;
  features: string[];
}

interface Review {
  id: number;
  name: string;
  location: string;
  text: string;
  avatar: string;
}

interface Tip {
  id: number;
  question: string;
  answer: string;
}

// --- Mock Data ---
const DESTINATIONS: Destination[] = [
  { id: 1, name: "Santorini", location: "Greece", price: "$1,200", image: "https://picsum.photos/seed/santorini/600/800", rating: 4.9 },
  { id: 2, name: "Bali", location: "Indonesia", price: "$850", image: "https://picsum.photos/seed/bali/600/800", rating: 4.8 },
  { id: 3, name: "Kyoto", location: "Japan", price: "$1,500", image: "https://picsum.photos/seed/kyoto/600/800", rating: 4.7 },
  { id: 4, name: "Amalfi Coast", location: "Italy", price: "$1,800", image: "https://picsum.photos/seed/amalfi/600/800", rating: 4.9 },
];

const PACKAGES: Package[] = [
  { 
    id: 1, 
    duration: "3 Days", 
    title: "Weekend Escape", 
    description: "Perfect for a quick reset. Includes luxury hotel and guided city tour.",
    price: "$499",
    features: ["4-Star Hotel", "Daily Breakfast", "City Tour", "Airport Transfer"]
  },
  { 
    id: 2, 
    duration: "5 Days", 
    title: "Adventure Quest", 
    description: "For the thrill-seekers. Includes hiking, water sports, and local dining.",
    price: "$899",
    features: ["Boutique Stay", "All Meals", "Adventure Gear", "Private Guide", "Photography Session"]
  },
];

const REVIEWS: Review[] = [
  { id: 1, name: "Sarah Jenkins", location: "London, UK", text: "The most seamless travel experience I've ever had. Santorini was a dream!", avatar: "https://i.pravatar.cc/150?u=sarah" },
  { id: 2, name: "Mark Thompson", location: "New York, USA", text: "Vibrant Voyages handled everything. The 5-day Bali package was incredible value.", avatar: "https://i.pravatar.cc/150?u=mark" },
  { id: 3, name: "Elena Rodriguez", location: "Madrid, Spain", text: "Expert guides and beautiful accommodations. Highly recommend the Kyoto tour.", avatar: "https://i.pravatar.cc/150?u=elena" },
];

const TIPS: Tip[] = [
  { id: 1, question: "When is the best time to book?", answer: "We recommend booking at least 3-4 months in advance for peak seasons like summer in Europe or cherry blossom season in Japan." },
  { id: 2, question: "Do you offer travel insurance?", answer: "Yes, all our premium packages include comprehensive travel insurance. For basic packages, it can be added as an optional extra." },
  { id: 3, question: "Can I customize my itinerary?", answer: "Absolutely! Our travel experts can tailor any package to suit your specific interests and budget." },
  { id: 4, question: "What is your cancellation policy?", answer: "We offer free cancellation up to 30 days before departure for most of our standard packages." },
];

// --- Components ---

const AccordionItem = ({ tip, isOpen, onToggle }: { tip: Tip; isOpen: boolean; onToggle: () => void; key?: number }) => {
  return (
    <div className="border-b border-brand-secondary/10">
      <button 
        onClick={onToggle}
        className="w-full py-6 flex justify-between items-center text-left hover:text-brand-primary transition-colors"
      >
        <span className="text-lg font-medium">{tip.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-brand-secondary/70 leading-relaxed">
              {tip.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showStickyBtn, setShowStickyBtn] = useState(false);
  const [openTipId, setOpenTipId] = useState<number | null>(1);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBtn(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen selection:bg-brand-primary selection:text-white">
      {/* --- Navbar --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white">
              <Plane className="w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">Vibrant Voyages</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#destinations" className="hover:text-brand-primary transition-colors">Destinations</a>
            <a href="#packages" className="hover:text-brand-primary transition-colors">Packages</a>
            <a href="#reviews" className="hover:text-brand-primary transition-colors">Reviews</a>
            <a href="#tips" className="hover:text-brand-primary transition-colors">Tips</a>
            <button 
              onClick={scrollToForm}
              className="bg-brand-secondary text-white px-6 py-2 rounded-full hover:bg-brand-primary transition-all duration-300 transform hover:scale-105"
            >
              Book Now
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-t p-6 flex flex-col gap-4 md:hidden shadow-xl"
            >
              <a href="#destinations" onClick={() => setIsMenuOpen(false)}>Destinations</a>
              <a href="#packages" onClick={() => setIsMenuOpen(false)}>Packages</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <a href="#tips" onClick={() => setIsMenuOpen(false)}>Tips</a>
              <button 
                onClick={() => { scrollToForm(); setIsMenuOpen(false); }}
                className="bg-brand-primary text-white py-3 rounded-xl"
              >
                Book Now
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/travel-hero/1920/1080" 
            alt="Hero" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-display font-bold mb-6 leading-tight"
          >
            Escape the Ordinary, <br />
            <span className="text-brand-accent italic">Explore the World.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl mb-12 text-white/80 max-w-2xl mx-auto"
          >
            Discover curated travel experiences designed for the modern explorer. 
            From hidden gems to iconic landmarks, your journey starts here.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-morphism p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row gap-2 max-w-3xl mx-auto shadow-2xl"
          >
            <div className="flex-1 flex items-center gap-3 px-6 py-3 border-b md:border-b-0 md:border-r border-white/20">
              <MapPin className="text-brand-primary w-5 h-5 shrink-0" />
              <input 
                type="text" 
                placeholder="Where to?" 
                className="bg-transparent border-none focus:ring-0 text-white placeholder:text-white/60 w-full outline-none"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-6 py-3 border-b md:border-b-0 md:border-r border-white/20">
              <Calendar className="text-brand-primary w-5 h-5 shrink-0" />
              <input 
                type="text" 
                placeholder="When?" 
                className="bg-transparent border-none focus:ring-0 text-white placeholder:text-white/60 w-full outline-none"
              />
            </div>
            <button className="bg-brand-primary text-white px-8 py-3 rounded-xl md:rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-brand-primary transition-all">
              <Search className="w-5 h-5" />
              Search
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-white w-8 h-8" />
        </div>
      </section>

      {/* --- Popular Destinations --- */}
      <section id="destinations" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-2 block">Top Picks</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold">Popular Destinations</h2>
          </div>
          <p className="text-brand-secondary/60 max-w-md">
            Handpicked locations that offer unique cultures, breathtaking views, and unforgettable memories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DESTINATIONS.map((dest, idx) => (
            <motion.div 
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-3xl cursor-pointer aspect-[3/4]"
            >
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary/90 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-brand-accent text-brand-accent" />
                  <span className="text-sm font-bold">{dest.rating}</span>
                </div>
                <h3 className="text-2xl font-bold mb-1">{dest.name}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-white/80 text-sm">
                    <MapPin className="w-4 h-4" />
                    {dest.location}
                  </div>
                  <span className="text-xl font-display font-bold text-brand-accent">{dest.price}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- Tour Packages --- */}
      <section id="packages" className="bg-brand-secondary py-24 px-6 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-2 block">Our Offers</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Curated Tour Packages</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Choose the perfect duration for your next adventure. Our packages are designed to provide the best balance of exploration and relaxation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {PACKAGES.map((pkg, idx) => (
              <motion.div 
                key={pkg.id}
                initial={{ opacity: 0, x: idx === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-[2rem] p-8 md:p-12 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  {idx === 0 ? <Hotel className="w-32 h-32" /> : <Camera className="w-32 h-32" />}
                </div>
                
                <span className="bg-brand-primary text-white px-4 py-1 rounded-full text-sm font-bold mb-6 inline-block">
                  {pkg.duration}
                </span>
                <h3 className="text-3xl font-bold mb-4">{pkg.title}</h3>
                <p className="text-white/60 mb-8 leading-relaxed">
                  {pkg.description}
                </p>
                
                <div className="space-y-4 mb-10">
                  {pkg.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3">
                      <CheckCircle2 className="text-brand-accent w-5 h-5" />
                      <span className="text-white/80">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-white/10">
                  <div>
                    <span className="text-sm text-white/40 block">Starting from</span>
                    <span className="text-4xl font-display font-bold text-brand-accent">{pkg.price}</span>
                  </div>
                  <button 
                    onClick={scrollToForm}
                    className="bg-white text-brand-secondary p-4 rounded-full hover:bg-brand-primary hover:text-white transition-all group"
                  >
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Customer Reviews --- */}
      <section id="reviews" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">What Our Explorers Say</h2>
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-brand-primary text-brand-primary" />)}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-brand-bg p-8 rounded-3xl border border-brand-secondary/5 hover:shadow-xl transition-shadow"
              >
                <p className="text-lg italic mb-8 text-brand-secondary/80 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold">{review.name}</h4>
                    <span className="text-sm text-brand-secondary/50">{review.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Travel Tips Accordion --- */}
      <section id="tips" className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-2 block">FAQ</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold">Travel Tips & Advice</h2>
        </div>

        <div className="space-y-2">
          {TIPS.map((tip) => (
            <AccordionItem 
              key={tip.id} 
              tip={tip} 
              isOpen={openTipId === tip.id} 
              onToggle={() => setOpenTipId(openTipId === tip.id ? null : tip.id)}
            />
          ))}
        </div>
      </section>

      {/* --- Booking Inquiry Form --- */}
      <section ref={formRef} className="py-24 px-6 bg-brand-secondary text-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Ready for your <br /><span className="text-brand-accent">next adventure?</span></h2>
            <p className="text-white/60 mb-12 text-lg leading-relaxed">
              Fill out the form and our travel experts will get back to you within 24 hours with a personalized itinerary and quote.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <span className="text-white/40 text-sm block">Call Us</span>
                  <span className="text-lg font-bold">+1 (555) 123-4567</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <span className="text-white/40 text-sm block">Email Us</span>
                  <span className="text-lg font-bold">hello@vibrantvoyages.com</span>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2.5rem] p-8 md:p-12 text-brand-secondary shadow-2xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-brand-secondary/60">Full Name</label>
                  <input type="text" className="w-full bg-brand-bg border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-primary outline-none" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-brand-secondary/60">Email Address</label>
                  <input type="email" className="w-full bg-brand-bg border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-primary outline-none" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-brand-secondary/60">Destination</label>
                  <select className="w-full bg-brand-bg border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-primary outline-none appearance-none">
                    <option>Select Destination</option>
                    <option>Santorini, Greece</option>
                    <option>Bali, Indonesia</option>
                    <option>Kyoto, Japan</option>
                    <option>Amalfi Coast, Italy</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-brand-secondary/60">Travelers</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-secondary/30" />
                    <input type="number" min="1" className="w-full bg-brand-bg border-none rounded-xl p-4 pl-12 focus:ring-2 focus:ring-brand-primary outline-none" placeholder="2" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-brand-secondary/60">Message</label>
                <textarea rows={4} className="w-full bg-brand-bg border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-primary outline-none resize-none" placeholder="Tell us about your dream trip..."></textarea>
              </div>

              <button className="w-full bg-brand-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-brand-secondary transition-all shadow-lg shadow-brand-primary/20">
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-brand-bg py-16 px-6 border-t border-brand-secondary/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white">
              <Plane className="w-5 h-5" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight">Vibrant Voyages</span>
          </div>

          <div className="flex gap-8 text-sm font-medium text-brand-secondary/60">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Cookie Policy</a>
          </div>

          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-brand-secondary/5 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-brand-secondary/5 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-brand-secondary/5 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="text-center mt-12 text-sm text-brand-secondary/30">
          © 2026 Vibrant Voyages. All rights reserved.
        </div>
      </footer>

      {/* --- Sticky Book Now Button --- */}
      <AnimatePresence>
        {showStickyBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            onClick={scrollToForm}
            className="fixed bottom-8 right-8 z-50 bg-brand-primary text-white px-8 py-4 rounded-full font-bold shadow-2xl flex items-center gap-2 hover:bg-brand-secondary transition-all group"
          >
            Book Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
