/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  ChevronDown, 
  Wheat, 
  CookingPot, 
  HandHelping, 
  Star, 
  Facebook, 
  Instagram, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  bestSeller?: boolean;
}

interface Testimonial {
  id: string;
  name: string;
  location: string;
  initials: string;
  text: string;
  rating: number;
}

// --- Data ---
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Artisan Sourdough',
    description: 'Fermented for 24 hours using local wild yeast for a distinct village flavor.',
    price: 450,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHg6UZkeSAJtE1ZEdWIflnUyD3x04k6a-eAY38K8mCEn696lucaZf8oC0tpVsz3LVCgtlagfclEqG5HxRSZM4EQfXsQ1W-r0O0EYtm7cJn3sHsAaicRxfvDpIFa7gOiyGH-VgPDR3pAzb8RwOdymac6kQKRZHgGI9fBsF-CMTKMA8rdUrl0tYzAD1GvIvQbFc0S2VTc30HXzqLNynyKT9Pg-HxpHzM_2-4CE2xBZN3jfWAReYpEtrYMZG1djC_I6urBOPRERazXFs',
    bestSeller: true
  },
  {
    id: '2',
    name: 'Spiced Tea Cake',
    description: 'Infused with cardamom and village-pressed ghee for a nostalgic evening treat.',
    price: 850,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSUw-WioLqAW0WmdIj9Mot1rrBt3NY3H3s1YnUv9Q3P-uTaImb6E-Al0jbUOyCs53QRMVhxOA5waHQduu9n7QJ3qB1g0pUBXIUGzja35-Lv0D8MWJkwqamM1BB8yqWCSiCtPnT3qZ4qpOQ9LHALgvigdIhqd8DEHyZPi0aVXQ_EmRplv8sYJZUQuIq_XowNfI9cZftqAVc5ar3ZhYuHG_CbLaDgwISh1BnstLx5OgXkObm6jMoVwXXWCFLy0jYOEjWQ_1yqom3z1A'
  },
  {
    id: '3',
    name: 'Heritage Dark Forest',
    description: 'Luxurious layers of dark cocoa and wild mountain berries.',
    price: 1600,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe3c8cNMJTcV8Lq6unzNKV09XUHYjul10zfRsp5KlNsI-4lAa_GZBDVvYu-MbU8pawsUeuh0-J_CIhtlJV8ZDbJn9WAnFvFqEyjvAQQcgQzS_qX_6218YhwzEhd9jZgrl92OIfW3eN_evLArTDJhdMHLwCnG2e32T945OPNfUGtj9rUfl5YiQxlJ02izE1b_eA3PLazqEGak0JXMghD2o_lEe8fjwG-GPsXyDwPysCsslBmIeO2k7Zu0xhO9G52n66DG7QUjqLeyU'
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sunita Maharjan',
    location: 'Patan, Nepal',
    initials: 'SM',
    text: '"The sourdough here has a depth of flavor I haven\'t found anywhere else in the city. You can really taste the village air in it."',
    rating: 5
  },
  {
    id: '2',
    name: 'Rajesh Karki',
    location: 'Baneshwor, Nepal',
    initials: 'RK',
    text: '"The hygiene standards are visible and impressive. Finally, a place that values \'Shuddha\' as much as taste."',
    rating: 5
  },
  {
    id: '3',
    name: 'Priyanka Adhikari',
    location: 'Lazimpat, Nepal',
    initials: 'PA',
    text: '"The cardamom infusion is perfect. It\'s the highlight of our family gatherings now. Highly recommended!"',
    rating: 5
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-outline-variant/30 h-16' : 'bg-transparent h-24'}`}>
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingBag className="text-primary w-8 h-8" />
          <span className="font-headline text-2xl font-bold tracking-tight text-primary">Taja Bakery</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wider uppercase">
          <a href="#story" className="hover:text-primary transition-colors">Our Story</a>
          <a href="#products" className="hover:text-primary transition-colors">Signature Menu</a>
          <a href="#order" className="hover:text-primary transition-colors">Order Now</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#order" className="hidden sm:block px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-on-primary transition-all rounded-sm text-sm font-bold tracking-widest uppercase">
            Reserve
          </a>
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-surface-container-high border-b border-outline-variant/30 p-6 flex flex-col gap-4 uppercase font-bold tracking-widest text-sm"
          >
            <a href="#story" onClick={() => setIsMobileMenuOpen(false)}>Our Story</a>
            <a href="#products" onClick={() => setIsMobileMenuOpen(false)}>Signature Menu</a>
            <a href="#order" onClick={() => setIsMobileMenuOpen(false)}>Order Now</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden hero-bg">
    <div className="absolute inset-0 dhaka-pattern pointer-events-none"></div>
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-primary font-label tracking-[0.3em] uppercase mb-4"
      >
        Taza, Shuddha, Mitho
      </motion.p>
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="font-headline text-6xl md:text-8xl lg:text-9xl font-bold text-primary mb-8 text-glow leading-tight"
      >
        Taja Bakery
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-xl md:text-2xl text-on-surface-variant font-light mb-12 max-w-2xl mx-auto italic"
      >
        From the heart of the village to your dining table. Freshness that speaks of home.
      </motion.p>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-6"
      >
        <a href="#order" className="gold-gradient px-12 py-5 text-on-primary font-bold rounded-sm tracking-widest uppercase hover:scale-105 transition-transform shadow-xl">
          Order Now
        </a>
        <a href="#story" className="px-12 py-5 border border-outline-variant text-on-surface hover:border-primary transition-colors rounded-sm tracking-widest uppercase">
          Explore Our Story
        </a>
      </motion.div>
    </div>
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
      <ChevronDown className="text-outline-variant w-8 h-8" />
    </div>
  </section>
);

const Story = () => (
  <section id="story" className="py-24 px-6 bg-surface-container-low relative overflow-hidden">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary/40"></div>
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsPV-vnie8szalcgEQVeG85L9iEGw5dQO2u-2Qb2yoliH7L6kAXowQLtJ1MYhxjGvRik_ahIXPqXDbzD4A7d2Huf-ItuXPwZ-xa2IxGPEeTIYdTp2e2sohIde9MbrW09x9jYgw-NKYz2tlxuRYKS6Dad_1pSo_s3eMjf0EpPDUZoHt5KGHhOvsv1PduwJgpV2uO7QaBCh82Emf4IRhlP_F5Ls7efL9P2spOoyBt5CdXnzbo86B7UA7a64yqxD5sfsh3VbUkEtO5gE" 
          alt="Rustic Baking" 
          className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl rounded-sm"
        />
        <div className="absolute -bottom-10 -right-10 bg-surface-container-high p-8 hidden md:block border border-outline-variant/30">
          <p className="font-headline text-primary text-2xl italic">"Handcrafted with tradition."</p>
        </div>
      </div>
      <div className="space-y-8">
        <span className="text-primary tracking-[0.2em] font-semibold uppercase text-sm block">Inherited Legacy</span>
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface leading-snug">
          Sourced from the Village,<br />Perfected for the City.
        </h2>
        <div className="space-y-6 text-on-surface-variant leading-relaxed text-lg font-light">
          <p>
            Our journey began in the terraced hills, where the morning mist carries the scent of wild herbs and woodfire. We bring the pure, unadulterated essence of village-sourced ingredients to your modern lifestyle.
          </p>
          <p>
            Every loaf of bread and every delicate pastry we bake is a tribute to the "Taza" (Fresh) promise. No preservatives, no shortcuts—just the honest taste of nature, refined by master craftsmanship.
          </p>
        </div>
        <div className="pt-6">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4_xAxg373vpaJhOk4KyceXkt6S-QDStyexxWt_Ekmnk2PDIez4Od60V2WVtliCKx_No7YLnzMfQMdu1ZKoDCKdKT9GJBZTrSqkKP9osBXcwgJFDE7qBixBjJXVFQngsjG1Mz5WUygH6bdVdhIMQ8QCGjIjioeimgIpL5XYWKFGM2YNb-aZgOA6XMqgijMH6Gkm8dg9cZ72avr34Lw-0k98t_4uzfOlbLXSTB2gPqDsSCTO4UzGYyL39xVU260WvC7o6onEw7YEkY" 
            alt="Village Source" 
            className="w-full h-48 object-cover rounded-sm mb-4" 
          />
          <p className="text-sm font-label text-outline italic">Actual local community sourcing site in central Nepal.</p>
        </div>
      </div>
    </div>
  </section>
);

const Features = () => (
  <section className="py-24 px-6 bg-surface">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="font-headline text-4xl font-bold text-primary mb-4">The Taja Standard</h2>
        <div className="h-px w-24 bg-primary mx-auto"></div>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { icon: Wheat, title: 'Village-Sourced', desc: 'We partner directly with small-scale village farmers to bring you the finest grains and organic dairy.' },
          { icon: CookingPot, title: 'Made Fresh Daily', desc: 'Our ovens never stop. Every order is baked fresh to ensure you experience the "Taza" difference.' },
          { icon: HandHelping, title: 'Pure Hygiene', desc: '"Shuddha" is our middle name. We maintain world-class sanitation standards in our traditional bakery.' }
        ].map((feature, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="group bg-surface-container-high p-10 border border-outline-variant/30 hover:border-primary/50 transition-all duration-500"
          >
            <div className="mb-8">
              <feature.icon className="text-primary w-12 h-12 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="font-headline text-2xl font-bold mb-4 text-on-surface">{feature.title}</h3>
            <p className="text-on-surface-variant leading-relaxed font-light">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Products = () => (
  <section id="products" className="py-24 px-6 bg-surface-container-lowest relative">
    <div className="absolute inset-0 dhaka-pattern opacity-[0.03]"></div>
    <div className="max-w-7xl mx-auto relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-primary tracking-[0.2em] font-semibold uppercase text-sm mb-2 block">Our Collection</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface">Signature Creations</h2>
        </div>
        <div className="text-right">
          <p className="text-outline text-lg italic">"Mitho" sweetness in every bite.</p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="bg-surface-container border border-outline-variant/30 overflow-hidden group">
            <div className="h-80 overflow-hidden relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              {product.bestSeller && (
                <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 text-xs font-bold tracking-widest uppercase">Best Seller</div>
              )}
            </div>
            <div className="p-8">
              <h3 className="font-headline text-2xl font-bold mb-2">{product.name}</h3>
              <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">{product.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-primary font-bold text-xl font-headline">Rs. {product.price.toLocaleString()}</span>
                <button className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs hover:gap-4 transition-all">
                  Add to Order <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const OrderForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    selection: 'Artisan Sourdough',
    quantity: 1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Order received for ${formData.name}! We will contact you at ${formData.phone} shortly.`);
  };

  return (
    <section id="order" className="py-24 px-6 bg-surface relative">
      <div className="max-w-4xl mx-auto">
        <div className="bg-surface-container-high border border-outline-variant/30 p-8 md:p-16 shadow-2xl relative">
          <div className="absolute top-0 right-0 w-32 h-32 dhaka-pattern opacity-20 rotate-45 pointer-events-none"></div>
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold text-primary mb-4">Place Your Order</h2>
            <p className="text-on-surface-variant italic">Freshness delivered from our village heart to your doorstep.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-sm font-bold tracking-widest uppercase text-outline">Full Name</label>
                <input 
                  required
                  className="w-full bg-surface-container-low border-outline-variant text-on-surface focus:border-primary focus:ring-primary rounded-sm py-4" 
                  placeholder="Aayush Sharma" 
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold tracking-widest uppercase text-outline">Phone Number</label>
                <input 
                  required
                  className="w-full bg-surface-container-low border-outline-variant text-on-surface focus:border-primary focus:ring-primary rounded-sm py-4" 
                  placeholder="+977 98XXXXXXXX" 
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold tracking-widest uppercase text-outline">Delivery Address</label>
              <input 
                required
                className="w-full bg-surface-container-low border-outline-variant text-on-surface focus:border-primary focus:ring-primary rounded-sm py-4" 
                placeholder="Street, Ward No, City" 
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-sm font-bold tracking-widest uppercase text-outline">Selection</label>
                <select 
                  className="w-full bg-surface-container-low border-outline-variant text-on-surface focus:border-primary focus:ring-primary rounded-sm py-4"
                  value={formData.selection}
                  onChange={(e) => setFormData({...formData, selection: e.target.value})}
                >
                  <option>Artisan Sourdough</option>
                  <option>Spiced Tea Cake</option>
                  <option>Heritage Dark Forest</option>
                  <option>Village Grain Cookies</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold tracking-widest uppercase text-outline">Quantity</label>
                <input 
                  className="w-full bg-surface-container-low border-outline-variant text-on-surface focus:border-primary focus:ring-primary rounded-sm py-4" 
                  min="1" 
                  type="number" 
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
                />
              </div>
            </div>
            <div className="pt-4">
              <button className="w-full gold-gradient py-6 text-on-primary font-bold tracking-widest uppercase text-lg rounded-sm hover:opacity-90 transition-opacity" type="submit">
                Confirm Order
              </button>
              <p className="text-center mt-6 text-outline text-sm">Estimated delivery: 60 - 90 minutes across Kathmandu Valley.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => (
  <section className="py-24 px-6 bg-surface-container-low">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-primary tracking-[0.2em] font-semibold uppercase text-sm block mb-2">Voices of Joy</span>
        <h2 className="font-headline text-4xl font-bold">Community Love</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((testimonial) => (
          <div key={testimonial.id} className="bg-surface-container-high p-8 border-l-4 border-primary">
            <div className="flex gap-1 text-primary mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary" />
              ))}
            </div>
            <h4 className="font-headline text-xl font-bold mb-4">{testimonial.id === '1' ? '"Like a hug from Grandma."' : testimonial.id === '2' ? '"Pure and authentic."' : '"The Best Tea Cake!"'}</h4>
            <p className="text-on-surface-variant font-light italic leading-relaxed mb-6">
              {testimonial.text}
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">{testimonial.initials}</div>
              <div>
                <p className="font-bold text-sm">{testimonial.name}</p>
                <p className="text-xs text-outline">{testimonial.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-surface-container-lowest pt-20 pb-10 px-6 border-t border-outline-variant/30">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2 space-y-6">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-primary w-8 h-8" />
            <span className="font-headline text-3xl font-bold text-primary">Taja Bakery</span>
          </div>
          <p className="text-on-surface-variant max-w-sm font-light">
            Elevating the humble traditions of the village into a premium culinary experience. 
            Taza, Shuddha, Mitho—every day.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div>
          <h5 className="font-bold tracking-widest uppercase text-xs text-primary mb-6">Quick Links</h5>
          <ul className="space-y-4 text-on-surface-variant text-sm">
            <li><a href="#story" className="hover:text-primary transition-colors">Our Story</a></li>
            <li><a href="#products" className="hover:text-primary transition-colors">Menu</a></li>
            <li><a href="#order" className="hover:text-primary transition-colors">Order Online</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Bakery Near You</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold tracking-widest uppercase text-xs text-primary mb-6">Contact Us</h5>
          <ul className="space-y-4 text-on-surface-variant text-sm">
            <li className="flex items-center gap-2">
              <MapPin className="text-primary w-4 h-4" />
              Baluwatar, Kathmandu, Nepal
            </li>
            <li className="flex items-center gap-2">
              <Phone className="text-primary w-4 h-4" />
              +977-1-4XXXXXX
            </li>
            <li className="flex items-center gap-2">
              <Mail className="text-primary w-4 h-4" />
              hello@tajabakery.com.np
            </li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4 text-outline text-xs tracking-widest uppercase">
        <p>© 2024 Taja Bakery. All rights reserved.</p>
        <p>Rooted in Nepal. Baked with Heart.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-background font-body scroll-smooth">
      <Navbar />
      <Hero />
      <Story />
      <Features />
      <Products />
      <OrderForm />
      <Testimonials />
      <Footer />
    </div>
  );
}
