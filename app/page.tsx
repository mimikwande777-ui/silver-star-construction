'use client';

import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import { Phone, Star, Clock, Hammer, ShieldCheck, MapPin, ChevronRight, Menu, X, HardHat, Drill, Quote } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const FADE_UP_ANIMATION_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
};

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-400 selection:text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent ${
          isScrolled ? 'bg-slate-900/95 backdrop-blur-md border-slate-800 shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="bg-amber-400 p-2 rounded-lg">
              <Hammer className="w-6 h-6 text-slate-900" />
            </div>
            <span className={`text-xl font-bold font-heading tracking-tight ${isScrolled ? 'text-white' : 'text-slate-900 drop-shadow-sm sm:text-white'}`}>
              Silver Star <span className="text-amber-400">Construction</span>
            </span>
          </div>

          <div className="hidden md:flex flex-1 items-center justify-end gap-6">
            <nav className={`hidden md:flex gap-6 font-medium text-sm ${isScrolled ? 'text-slate-300' : 'text-slate-100'}`}>
              <a href="#services" className="hover:text-amber-400 transition-colors">Services</a>
              <a href="#about" className="hover:text-amber-400 transition-colors">About Us</a>
              <a href="#reviews" className="hover:text-amber-400 transition-colors">Reviews</a>
            </nav>
            <a
              href="tel:+13104281348"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-5 py-2.5 rounded-full transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>(310) 428-1348</span>
            </a>
          </div>

          <button 
            className={`md:hidden p-2 rounded-md ${isScrolled ? 'text-white' : 'text-slate-900 bg-white/50 backdrop-blur-sm sm:text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-t border-slate-800 shadow-xl"
          >
            <nav className="flex flex-col p-4">
              <a href="#services" className="py-3 px-4 text-slate-300 hover:bg-slate-800 rounded-md font-medium" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
              <a href="#about" className="py-3 px-4 text-slate-300 hover:bg-slate-800 rounded-md font-medium" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
              <a href="#reviews" className="py-3 px-4 text-slate-300 hover:bg-slate-800 rounded-md font-medium" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
              <div className="pt-4 mt-2 border-t border-slate-800">
                <a
                  href="tel:+13104281348"
                  className="flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold w-full py-3 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Phone className="w-5 h-5" />
                  <span>Call (310) 428-1348</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 lg:pt-56 lg:pb-40 flex items-center justify-center min-h-[85vh]">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/hero-bg.jpg"
              alt="Wooden house roof frame under construction"
              fill
              className="object-cover"
              priority
              referrerPolicy="no-referrer"
            />
            {/* Gradient Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40"></div>
          </div>

          <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-7xl">
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.15 } },
              }}
              className="max-w-3xl text-left"
            >
              <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="flex items-center gap-2 mb-6">
                <div className="bg-amber-400/20 text-amber-400 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1.5 border border-amber-400/30 backdrop-blur-sm">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>5.0 Top Rated Construction Company</span>
                </div>
              </motion.div>
              
              <motion.title variants={FADE_UP_ANIMATION_VARIANTS} className="block text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white leading-[1.1] tracking-tight mb-6">
                Building Excellence, <br/>
                <span className="text-amber-400">Framing the Future.</span>
              </motion.title>
              
              <motion.p variants={FADE_UP_ANIMATION_VARIANTS} className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
                Expert construction services serving you since 2016. From structural framing to complete general construction, Silver Star Construction delivers superior quality and unmatched reliability.
              </motion.p>
              
              <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+13104281348"
                  className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-8 py-4 rounded-xl text-lg transition-transform hover:scale-105 active:scale-95"
                >
                  <Phone className="w-5 h-5" />
                  <span>Get a Free Quote</span>
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm font-medium px-8 py-4 rounded-xl text-lg transition-all"
                >
                  <span>Our Services</span>
                  <ChevronRight className="w-5 h-5" />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Feature Highlights / Stats Banner */}
        <section className="bg-amber-400 py-8 relative z-20">
          <div className="container mx-auto px-4 md:px-6 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-slate-900">
              <div className="flex flex-col items-center text-center">
                <Star className="w-10 h-10 mb-3 fill-slate-900" />
                <h3 className="text-3xl font-bold font-heading mb-1">5.0 / 5</h3>
                <p className="font-medium opacity-80">Google Review Rating</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <Clock className="w-10 h-10 mb-3" />
                <h3 className="text-3xl font-bold font-heading mb-1">7:00 AM</h3>
                <p className="font-medium opacity-80">We Open Early on Weekdays</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <ShieldCheck className="w-10 h-10 mb-3" />
                <h3 className="text-3xl font-bold font-heading mb-1">Quality Guaranteed</h3>
                <p className="font-medium opacity-80">Expert Craftsmanship</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-sm font-bold text-amber-500 uppercase tracking-wider mb-2">Our Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 mb-6 tracking-tight">Professional Services</h3>
              <p className="text-lg text-slate-600">
                At Silver Star Construction, we specialize in high-quality structural work and broad general contracting. Whether you&apos;re building from the ground up or remodeling.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <HardHat className="w-8 h-8 text-amber-500" />,
                  title: 'Structural Framing',
                  desc: 'Precision framing for residential and commercial properties. We build the sturdy skeleton that keeps your home safe and structurally sound for generations.'
                },
                {
                  icon: <Hammer className="w-8 h-8 text-amber-500" />,
                  title: 'General Construction',
                  desc: 'Full-service construction covering every phase of your project. We manage timelines, materials, and specialized tradesmen to deliver turnkey perfection.'
                },
                {
                  icon: <Drill className="w-8 h-8 text-amber-500" />,
                  title: 'Remodeling & Additions',
                  desc: 'Expand or update your existing spaces. From custom room additions to full interior tear-downs and rebuilds tailored to your lifestyle needs.'
                }
              ].map((service, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-100 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                  <div className="bg-amber-100/50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="reviews" className="py-24 bg-slate-900 text-white">
          <div className="container mx-auto px-4 md:px-6 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/3">
                <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">Testimonials</h2>
                <h3 className="text-4xl font-bold font-heading mb-6">What Our Clients Say</h3>
                <p className="text-slate-300 text-lg mb-8">
                  We take pride in delivering exceptional work that earns the trust and high praise of our customers.
                </p>
                <div className="flex items-center gap-4 bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <div className="flex text-amber-400">
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">5.0</div>
                    <div className="text-sm text-slate-400">Google Reviews</div>
                  </div>
                </div>
              </div>

              <div className="lg:w-2/3">
                <div className="bg-slate-800 p-8 md:p-12 rounded-3xl border border-slate-700 relative">
                  <Quote className="absolute top-8 right-8 w-16 h-16 text-slate-700 opacity-50" />
                  <div className="flex text-amber-400 mb-6">
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <p className="text-xl md:text-2xl font-medium text-slate-200 mb-8 leading-relaxed italic">
                  &quot;Great experience working with Silver Star Construction. Their attention to detail and efficiency on the job site is unmatched. Highly recommended for anyone looking for reliable builders.&quot;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-xl text-slate-300">
                      HM
                    </div>
                    <div>
                      <div className="font-bold text-lg text-white">Heriberto Martinez</div>
                      <div className="text-slate-400 text-sm">Past Client · Google Review</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <div className="bg-amber-400 rounded-3xl p-10 md:p-16 text-center shadow-xl shadow-amber-400/20">
              <h2 className="text-3xl md:text-5xl font-bold font-heading text-slate-900 mb-6 tracking-tight">Ready to start your next project?</h2>
              <p className="text-lg md:text-xl text-slate-800 mb-10 max-w-2xl mx-auto">
                Contact Silver Star Construction today to discuss your vision and get a comprehensive quote from our experts.
              </p>
              <a
                href="tel:+13104281348"
                className="inline-flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold px-10 py-5 rounded-2xl text-xl transition-transform hover:scale-105 active:scale-95"
              >
                <Phone className="w-6 h-6" />
                <span>Call (310) 428-1348</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-amber-400 p-1.5 rounded text-slate-900">
                  <Hammer className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold font-heading text-white">
                  Silver Star <span className="text-amber-400">Construction</span>
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6">
                Your trusted partner in structural framing, home additions, and complete general construction services. We build it right the first time.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-6">Contact Information</h4>
              <ul className="space-y-4">
                <li>
                  <a href="tel:+13104281348" className="flex items-center gap-3 text-slate-400 hover:text-amber-400 transition-colors">
                    <Phone className="w-5 h-5 text-slate-600" />
                    <span>+1 (310) 428-1348</span>
                  </a>
                </li>
                <li className="flex items-start gap-3 text-slate-400">
                  <Clock className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-slate-300">Business Hours</div>
                    <div>Mon - Fri: 7:00 AM - 5:00 PM</div>
                    <div>Sat - Sun: Closed</div>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-slate-400">
                  <MapPin className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-slate-300">Service Area</div>
                    <div>Los Angeles & Surrounding Areas</div>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#services" className="text-slate-400 hover:text-amber-400 transition-colors">Our Services</a></li>
                <li><a href="#about" className="text-slate-400 hover:text-amber-400 transition-colors">About the Company</a></li>
                <li><a href="#reviews" className="text-slate-400 hover:text-amber-400 transition-colors">Client Reviews</a></li>
                <li><a href="#contact" className="text-slate-400 hover:text-amber-400 transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Silver Star Construction. All rights reserved.</p>
            <p>Built with Next.js & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
