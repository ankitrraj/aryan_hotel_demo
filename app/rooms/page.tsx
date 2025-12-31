'use client';

import { motion } from 'framer-motion';
import { Wifi, Tv, Wind, Coffee, Users, Bed, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const rooms = [
  {
    id: 1,
    name: 'Deluxe Room',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    capacity: '2 Adults',
    size: '250 sq ft',
    amenities: ['Free WiFi', 'AC', 'TV', 'Hot Water'],
    description: 'Comfortable room with modern amenities and beautiful views'
  },
  {
    id: 2,
    name: 'Premium Room',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    capacity: '2-3 Adults',
    size: '300 sq ft',
    amenities: ['Free WiFi', 'AC', 'Smart TV', 'Mini Fridge'],
    description: 'Spacious room with premium furnishing and extra comfort'
  },
  {
    id: 3,
    name: 'Family Suite',
    price: 4000,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    capacity: '4 Adults',
    size: '400 sq ft',
    amenities: ['Free WiFi', 'AC', 'Smart TV', 'Sofa', 'Balcony'],
    description: 'Perfect for families with separate living area and balcony'
  },
  {
    id: 4,
    name: 'Luxury Suite',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
    capacity: '2 Adults',
    size: '450 sq ft',
    amenities: ['Free WiFi', 'AC', 'Smart TV', 'Jacuzzi', 'King Bed'],
    description: 'Ultimate luxury with premium amenities and stunning interiors'
  },
  {
    id: 5,
    name: 'Executive Room',
    price: 3800,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    capacity: '2 Adults',
    size: '320 sq ft',
    amenities: ['Free WiFi', 'AC', 'Work Desk', 'Coffee Maker'],
    description: 'Ideal for business travelers with work-friendly setup'
  },
  {
    id: 6,
    name: 'Garden View Room',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
    capacity: '2 Adults',
    size: '280 sq ft',
    amenities: ['Free WiFi', 'AC', 'TV', 'Garden View'],
    description: 'Peaceful room overlooking our beautiful garden'
  }
];

export default function RoomsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center space-x-2 text-gray-700 hover:text-[#d4af37] transition">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Our <span className="text-[#d4af37]">Rooms</span>
            </h1>

            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#d4af37] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#b8941f] transition"
              >
                Book Now
              </motion.button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Choose Your Perfect <span className="text-[#d4af37]">Room</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From cozy deluxe rooms to spacious luxury suites, find the perfect accommodation for your stay
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
              >
                <div className="relative h-64">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-[#d4af37] text-white px-4 py-2 rounded-full font-bold">
                    ₹{room.price}/night
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{room.name}</h3>
                  <p className="text-gray-600 mb-4">{room.description}</p>

                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{room.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bed className="w-4 h-4" />
                      <span>{room.size}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.amenities.map((amenity, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-[#d4af37] text-white py-3 rounded-lg font-semibold hover:bg-[#b8941f] transition"
                  >
                    Book This Room
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <Wifi className="w-8 h-8" />, text: 'Free WiFi' },
              { icon: <Wind className="w-8 h-8" />, text: 'Air Conditioning' },
              { icon: <Tv className="w-8 h-8" />, text: 'Smart TV' },
              { icon: <Coffee className="w-8 h-8" />, text: 'Complimentary Tea' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="text-[#d4af37] mb-3">{feature.icon}</div>
                <p className="text-gray-700 font-semibold">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
