'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Calendar, Users, Utensils, Bed, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <Sparkles className="w-8 h-8 text-[#d4af37]" />
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Aryan <span className="text-[#d4af37]">Hotel & Motel</span>
              </h1>
            </motion.div>
            
            <div className="hidden md:flex space-x-8">
              <Link href="/rooms" className="text-gray-700 hover:text-[#d4af37] transition">Rooms</Link>
              <Link href="/restaurant" className="text-gray-700 hover:text-[#d4af37] transition">Restaurant</Link>
              <Link href="#facilities" className="text-gray-700 hover:text-[#d4af37] transition">Facilities</Link>
              <Link href="#contact" className="text-gray-700 hover:text-[#d4af37] transition">Contact</Link>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/rooms'}
              className="bg-[#d4af37] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#b8941f] transition"
            >
              Book Now
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/motel.webp"
            alt="Aryan Hotel"
            fill
            className="object-cover brightness-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Experience Luxury &<br />
              <span className="text-[#d4af37]">Comfort</span>
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Your perfect stay awaits at Aryan Hotel & Motel
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/rooms">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#d4af37] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#b8941f] transition shadow-lg"
                >
                  Book Your Stay
                </motion.button>
              </Link>
              <Link href="/rooms">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/30 transition border-2 border-white/50"
                >
                  Explore Rooms
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto"
          >
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#d4af37] mb-2">50+</div>
              <div className="text-sm md:text-base text-gray-300">Luxury Rooms</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#d4af37] mb-2">4.6★</div>
              <div className="text-sm md:text-base text-gray-300">Guest Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#d4af37] mb-2">1000+</div>
              <div className="text-sm md:text-base text-gray-300">Happy Guests</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-[#d4af37]">Services</span>
            </h2>
            <p className="text-xl text-gray-600">Everything you need for a perfect stay</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Bed className="w-12 h-12" />,
                title: 'Luxury Rooms',
                description: 'Comfortable rooms with modern amenities and stunning views',
                link: '/rooms'
              },
              {
                icon: <Utensils className="w-12 h-12" />,
                title: 'Fine Dining',
                description: 'Delicious cuisine with QR code ordering system',
                link: '/restaurant'
              },
              {
                icon: <Sparkles className="w-12 h-12" />,
                title: 'Garden & Facilities',
                description: 'Beautiful garden and premium facilities for relaxation',
                link: '/#facilities'
              }
            ].map((feature, index) => (
              <Link key={index} href={feature.link}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="text-[#d4af37] mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Book Your Stay?</h2>
            <p className="text-xl mb-8 text-white/90">
              Experience the perfect blend of comfort, luxury, and hospitality
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/rooms'}
              className="bg-white text-[#d4af37] px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition shadow-xl"
            >
              Book Now - Special Rates Available
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Get in <span className="text-[#d4af37]">Touch</span>
              </h2>
              <p className="text-gray-600 mb-8">
                We're here to make your stay unforgettable. Contact us for bookings and inquiries.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-[#d4af37] mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <p className="text-gray-600">+91 XXXXX XXXXX</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-[#d4af37] mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600">info@aryanhotel.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-[#d4af37] mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Location</h3>
                    <p className="text-gray-600">Reengus, Sikar, Rajasthan</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-[#d4af37] text-white py-3 rounded-lg font-semibold hover:bg-[#b8941f] transition"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6 text-[#d4af37]" />
            <h3 className="text-2xl font-bold">Aryan Hotel & Motel</h3>
          </div>
          <p className="text-gray-400 mb-4">Your comfort is our priority</p>
          <p className="text-gray-500 text-sm">© 2025 Aryan Hotel & Motel. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
