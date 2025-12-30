
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Coffee, 
  MapPin, 
  Phone, 
  Instagram, 
  Clock, 
  MessageCircle, 
  Star, 
  ChevronRight,
  Pizza,
  Utensils,
  Menu as MenuIcon,
  X,
  ArrowRight
} from 'lucide-react';
import { MENU_ITEMS, REVIEWS, GALLERY_IMAGES } from './constants';
import { MenuItem } from './types';

// --- Components ---

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0f0f0f]/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <Coffee className="text-[#d4af37] w-8 h-8" />
          <span className="text-2xl font-serif font-bold tracking-tight text-[#f5f5dc]">BREW & BLOOM</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-[#d4af37] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-[#4b3621] text-[#f5f5dc] px-6 py-2 rounded-full text-sm font-semibold hover:bg-[#6b4e31] transition-all transform hover:scale-105 shadow-lg">
            Reserve Table
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#f5f5dc]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0f0f0f] border-b border-white/10"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-serif" 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 3D-like background elements */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-[#4b3621]/20 rounded-full blur-[100px] z-0" 
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-[100px] z-0" 
      />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="h-[1px] w-12 bg-[#d4af37]" />
            <span className="text-[#d4af37] font-semibold tracking-widest text-xs uppercase">Est. 2022 | Pune, Maharashtra</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif font-black mb-6 leading-tight">
            Where Coffee <br />
            <span className="text-[#d4af37]">Meets</span> <br />
            Conversations.
          </h1>
          <p className="text-lg text-gray-400 mb-10 max-w-md leading-relaxed">
            Experience Pune’s finest artisanal brews and gourmet bites in an artistic, urban sanctuary. 
            Crafted for thinkers, creators, and coffee lovers.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#d4af37] text-[#0f0f0f] px-8 py-4 rounded-full font-bold hover:bg-[#c4a030] transition-all flex items-center gap-2 group">
              Order Online <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="glass px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
              See Our Menu
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-[#0f0f0f]" alt="Reviewer" />
              ))}
            </div>
            <div>
              <div className="flex items-center text-[#d4af37]">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#d4af37" />)}
                <span className="ml-2 text-white font-bold">4.8/5</span>
              </div>
              <p className="text-xs text-gray-500">From 1,200+ Google Reviews</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative group perspective-1000"
        >
          {/* Main Floating Coffee Image */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 preserve-3d"
          >
            <img 
              src="https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=800" 
              className="rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700"
              alt="Artisan Coffee"
            />
            {/* Steam Animation */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-2">
               {[1, 2, 3].map(i => (
                 <motion.div
                  key={i}
                  animate={{ y: [0, -40], opacity: [0, 0.5, 0], scale: [0.5, 1.2] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.8 }}
                  className="w-1 h-12 bg-white/20 blur-md rounded-full"
                 />
               ))}
            </div>
          </motion.div>

          {/* Floating Card Elements */}
          <motion.div 
             animate={{ y: [0, 15, 0] }}
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -bottom-10 -left-10 glass p-4 rounded-2xl z-20 shadow-xl border border-white/20 max-w-[180px]"
          >
            <div className="flex items-center gap-2 mb-2">
               <div className="p-2 bg-[#d4af37] rounded-lg">
                 <Utensils className="text-black w-4 h-4" />
               </div>
               <span className="text-xs font-bold">Chef's Special</span>
            </div>
            <p className="text-[10px] text-gray-300">Try our Signature Pesto Pasta, a local favorite!</p>
          </motion.div>

          <motion.div 
             animate={{ y: [0, -10, 0] }}
             transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -top-10 -right-10 glass p-4 rounded-2xl z-20 shadow-xl border border-white/20"
          >
            <div className="flex items-center gap-2">
               <div className="p-2 bg-[#4b3621] rounded-lg">
                 <Coffee className="text-white w-4 h-4" />
               </div>
               <span className="text-xs font-bold">Arabica Roast</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Coffee');

  const categories = ['Coffee', 'Snacks', 'Pizza', 'Continental', 'Desserts'];

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#d4af37] uppercase tracking-widest text-sm font-bold"
          >
            The Menu
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif mt-2"
          >
            Crafted for your Cravings
          </motion.h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all ${activeCategory === cat ? 'bg-[#d4af37] text-[#0f0f0f]' : 'glass text-gray-400 hover:text-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.1 }}
                className="group perspective-1000"
              >
                <div className="glass p-6 rounded-3xl h-full transition-all duration-500 group-hover:bg-white/10 group-hover:-translate-y-2 preserve-3d border border-white/5 group-hover:border-[#d4af37]/30">
                  <div className="relative h-48 mb-6 overflow-hidden rounded-2xl">
                    <img 
                      src={item.image || `https://picsum.photos/seed/${item.id}/400/400`} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                      alt={item.name} 
                    />
                    {item.popular && (
                      <span className="absolute top-4 left-4 bg-[#d4af37] text-black text-[10px] font-black px-2 py-1 rounded-md uppercase">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif font-bold group-hover:text-[#d4af37] transition-colors">{item.name}</h3>
                    <span className="text-[#d4af37] font-bold">₹{item.price}</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                    {item.description}
                  </p>
                  <button className="w-full py-3 rounded-xl border border-white/10 text-sm font-bold group-hover:bg-white group-hover:text-black transition-all">
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-[#d4af37] uppercase tracking-widest text-sm font-bold">Snapshots</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-2">A Glimpse of the Vibe</h2>
          </div>
          <p className="text-gray-400 max-w-sm">
            Tag us in your photos at <span className="text-[#d4af37]">@brewandbloom_pune</span> for a chance to be featured.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative group overflow-hidden rounded-2xl ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''} ${idx === 3 ? 'md:row-span-2' : ''}`}
            >
              <img src={img.url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={img.title} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] uppercase text-[#d4af37] font-bold">{img.category}</span>
                <h4 className="text-white font-serif text-lg">{img.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#d4af37] uppercase tracking-widest text-sm font-bold">Guest Love</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-2">What Pune is Saying</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl border border-white/5 relative"
            >
              <div className="absolute top-8 right-8 text-white/5">
                <Star size={48} fill="currentColor" />
              </div>
              <div className="flex items-center gap-4 mb-6">
                <img src={review.avatar} className="w-12 h-12 rounded-full border border-[#d4af37]/30" alt={review.user} />
                <div>
                  <h4 className="font-bold text-white">{review.user}</h4>
                  <p className="text-xs text-gray-500">{review.date}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(review.rating) ? "#d4af37" : "none"} className={i < Math.floor(review.rating) ? "text-[#d4af37]" : "text-gray-600"} />
                ))}
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                "{review.comment}"
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="text-[#d4af37] font-bold flex items-center gap-2 mx-auto hover:gap-4 transition-all">
            Read all 1,200+ Google Reviews <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="pt-24 pb-12 bg-[#080808] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Coffee className="text-[#d4af37] w-8 h-8" />
              <span className="text-2xl font-serif font-bold tracking-tight text-[#f5f5dc]">BREW & BLOOM</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Pune's favorite urban escape. Specialty coffee, gourmet snacks, and endless conversations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all">
                <MapPin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#menu" className="hover:text-[#d4af37]">Our Menu</a></li>
              <li><a href="#about" className="hover:text-[#d4af37]">Our Story</a></li>
              <li><a href="#reservations" className="hover:text-[#d4af37]">Reservations</a></li>
              <li><a href="#catering" className="hover:text-[#d4af37]">Outdoor Catering</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Visit Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex gap-3">
                <MapPin className="text-[#d4af37] shrink-0" size={18} />
                <span>Shop No. 4, Lane 6, Koregaon Park, Pune - 411001</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-[#d4af37] shrink-0" size={18} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-3">
                <Clock className="text-[#d4af37] shrink-0" size={18} />
                <div>
                  <p>Mon - Sun</p>
                  <p>8:00 AM - 11:30 PM</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h4 className="text-white font-serif text-lg mb-4">Pune's Updates</h4>
            <p className="text-xs text-gray-400 mb-4">Join our newsletter for secret menu drops and weekend event alerts.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-[#d4af37]" />
              <button className="bg-[#d4af37] text-black px-4 py-2 rounded-lg font-bold hover:bg-[#c4a030] transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2024 Brew & Bloom Pune. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#d4af37]">Privacy Policy</a>
            <a href="#" className="hover:text-[#d4af37]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingActionButton: React.FC = () => {
  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="fixed bottom-8 right-8 z-40 flex flex-col gap-4 items-end"
    >
      <button className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform">
        <MessageCircle size={24} fill="currentColor" />
      </button>
      <button className="bg-[#d4af37] text-black px-6 py-4 rounded-full shadow-2xl font-bold flex items-center gap-2 hover:bg-[#c4a030] transition-all group">
        <span>Reserve a Table</span>
        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative selection:bg-[#d4af37] selection:text-black">
      <Navbar />
      <main>
        <Hero />
        
        {/* Features Row */}
        <section className="py-20 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Coffee />, title: 'Premium Roasts', desc: 'Sourced from the hills of Chikmagalur, roasted in-house.' },
            { icon: <Pizza />, title: 'Fresh Gourmet', desc: 'Handcrafted pizzas and continental delights made fresh daily.' },
            { icon: <Clock />, title: 'Social Hub', desc: 'The perfect space for your morning work or evening dates.' },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl flex items-start gap-4 border border-white/5"
            >
              <div className="p-3 bg-[#4b3621] rounded-2xl text-[#d4af37]">
                {feature.icon}
              </div>
              <div>
                <h4 className="text-xl font-serif font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-400">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </section>

        <section id="about" className="py-24 relative">
           <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
             <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="relative"
             >
               <img 
                 src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" 
                 className="rounded-3xl shadow-2xl relative z-10" 
                 alt="Pune Cafe Culture" 
               />
               <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl z-20 hidden md:block border border-[#d4af37]/30">
                 <h4 className="text-3xl font-serif font-bold text-[#d4af37] mb-1">10k+</h4>
                 <p className="text-xs text-gray-400 uppercase tracking-widest">Happy Punekars Served</p>
               </div>
             </motion.div>
             
             <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
             >
               <span className="text-[#d4af37] uppercase tracking-widest text-sm font-bold">The Story</span>
               <h2 className="text-4xl md:text-5xl font-serif mt-2 mb-8">Crafting Memories in the heart of Pune</h2>
               <p className="text-gray-400 leading-relaxed mb-6">
                 Born out of a passion for great coffee and Pune's rich artistic heritage, Brew & Bloom started as a small dream in the lanes of Koregaon Park. Today, it stands as a testament to the city's vibrant café culture.
               </p>
               <p className="text-gray-400 leading-relaxed mb-10">
                 Our space is designed to be more than just a café; it's a social canvas. Whether you're here to brainstorm your next startup or to catch up with old friends over a steaming cup of Arabica, you're home.
               </p>
               <div className="grid grid-cols-2 gap-6">
                 <div className="p-6 glass rounded-2xl border-l-4 border-[#d4af37]">
                    <h5 className="font-bold mb-1">Artisan Coffee</h5>
                    <p className="text-xs text-gray-500">100% Single Origin Arabica</p>
                 </div>
                 <div className="p-6 glass rounded-2xl border-l-4 border-[#d4af37]">
                    <h5 className="font-bold mb-1">Urban Vibe</h5>
                    <p className="text-xs text-gray-500">Award-winning Interiors</p>
                 </div>
               </div>
             </motion.div>
           </div>
        </section>

        <Menu />
        <Gallery />
        <Reviews />
      </main>
      <Footer />
      <FloatingActionButton />
    </div>
  );
}
