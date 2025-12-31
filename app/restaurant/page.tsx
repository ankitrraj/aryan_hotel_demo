'use client';

import { motion } from 'framer-motion';
import { QrCode, Clock, Phone, ArrowLeft, Leaf } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const menuCategories = [
  {
    name: 'Breakfast',
    items: [
      {
        name: 'Aloo Paratha',
        price: 80,
        image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&q=80',
        description: 'Stuffed potato flatbread with butter and curd',
        veg: true
      },
      {
        name: 'Poha',
        price: 60,
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80',
        description: 'Flattened rice with peanuts and spices',
        veg: true
      },
      {
        name: 'Masala Dosa',
        price: 100,
        image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&q=80',
        description: 'Crispy rice crepe with spiced potato filling',
        veg: true
      }
    ]
  },
  {
    name: 'Main Course',
    items: [
      {
        name: 'Paneer Butter Masala',
        price: 220,
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80',
        description: 'Cottage cheese in rich tomato gravy',
        veg: true
      },
      {
        name: 'Dal Makhani',
        price: 180,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80',
        description: 'Creamy black lentils slow-cooked overnight',
        veg: true
      },
      {
        name: 'Veg Biryani',
        price: 200,
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80',
        description: 'Fragrant basmati rice with mixed vegetables',
        veg: true
      },
      {
        name: 'Chole Bhature',
        price: 150,
        image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80',
        description: 'Spicy chickpeas with fluffy fried bread',
        veg: true
      },
      {
        name: 'Palak Paneer',
        price: 200,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
        description: 'Cottage cheese in creamy spinach gravy',
        veg: true
      },
      {
        name: 'Rajasthani Thali',
        price: 280,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80',
        description: 'Complete traditional meal with dal, sabzi, roti, rice',
        veg: true
      }
    ]
  },
  {
    name: 'Breads',
    items: [
      {
        name: 'Butter Naan',
        price: 40,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80',
        description: 'Soft leavened bread with butter',
        veg: true
      },
      {
        name: 'Garlic Naan',
        price: 50,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
        description: 'Naan topped with garlic and coriander',
        veg: true
      },
      {
        name: 'Tandoori Roti',
        price: 25,
        image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400&q=80',
        description: 'Whole wheat flatbread from tandoor',
        veg: true
      }
    ]
  },
  {
    name: 'Beverages',
    items: [
      {
        name: 'Masala Chai',
        price: 30,
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80',
        description: 'Traditional spiced Indian tea',
        veg: true
      },
      {
        name: 'Lassi',
        price: 60,
        image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80',
        description: 'Sweet or salted yogurt drink',
        veg: true
      },
      {
        name: 'Fresh Lime Soda',
        price: 50,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',
        description: 'Refreshing lime with soda',
        veg: true
      }
    ]
  }
];

export default function RestaurantPage() {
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
              Our <span className="text-[#d4af37]">Restaurant</span>
            </h1>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#d4af37] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#b8941f] transition flex items-center gap-2"
            >
              <QrCode className="w-4 h-4" />
              Scan QR
            </motion.button>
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
              Authentic <span className="text-[#d4af37]">Indian Cuisine</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Delicious vegetarian dishes prepared with love and traditional recipes
            </p>

            {/* QR Code Feature */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-3 bg-[#d4af37] text-white px-8 py-4 rounded-full shadow-lg"
            >
              <QrCode className="w-6 h-6" />
              <span className="font-semibold">Scan QR Code at Your Table to Order</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Info Bar */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <Clock className="w-6 h-6 text-[#d4af37]" />
              <div>
                <p className="font-semibold text-gray-900">Breakfast: 7 AM - 11 AM</p>
                <p className="text-sm text-gray-600">Lunch & Dinner: 12 PM - 11 PM</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Leaf className="w-6 h-6 text-[#d4af37]" />
              <div>
                <p className="font-semibold text-gray-900">100% Vegetarian</p>
                <p className="text-sm text-gray-600">Pure veg restaurant</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Phone className="w-6 h-6 text-[#d4af37]" />
              <div>
                <p className="font-semibold text-gray-900">Room Service Available</p>
                <p className="text-sm text-gray-600">Call extension 100</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Sections */}
      {menuCategories.map((category, catIndex) => (
        <section key={catIndex} className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center"
            >
              {category.name}
            </motion.h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="relative h-48">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                    {item.veg && (
                      <div className="absolute top-3 left-3 bg-white rounded-full p-1">
                        <div className="w-6 h-6 border-2 border-green-600 rounded-sm flex items-center justify-center">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        </div>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-[#d4af37] text-white px-4 py-2 rounded-full font-bold">
                      ₹{item.price}
                    </div>
                  </div>

                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h4>
                    <p className="text-gray-600 text-sm mb-4">{item.description}</p>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#d4af37] text-white py-2 rounded-lg font-semibold hover:bg-[#b8941f] transition"
                    >
                      Add to Order
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* QR Ordering CTA */}
      <section className="py-20 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <QrCode className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Order with QR Code</h2>
            <p className="text-xl mb-8 text-white/90">
              Simply scan the QR code at your table, browse the menu, and place your order directly from your phone!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#d4af37] px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition"
              >
                View Full Menu
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/30 transition border-2 border-white/50"
              >
                Call for Service
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
