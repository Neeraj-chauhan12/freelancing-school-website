import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-linear-to-r from-gray-100 to-gray-200 text-black py-20"
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Our Prestigious School</h1>
          <p className="text-xl mb-8">Nurturing minds, building futures</p>
          <img src="https://picsum.photos/800/400?random=1" alt="School Campus" className="mx-auto rounded-lg shadow-lg w-full max-w-4xl" />
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="py-16 bg-gray-100"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <img src="https://picsum.photos/200/150?random=2" alt="Students" className="mx-auto mb-4 rounded" />
              <h3 className="text-2xl font-semibold mb-4">Total Students</h3>
              <p className="text-4xl font-bold text-black">1200+</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <img src="https://picsum.photos/200/150?random=3" alt="Teachers" className="mx-auto mb-4 rounded" />
              <h3 className="text-2xl font-semibold mb-4">Expert Teachers</h3>
              <p className="text-4xl font-bold text-gray-800">80+</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <img src="https://picsum.photos/200/150?random=4" alt="Bus Service" className="mx-auto mb-4 rounded" />
              <h3 className="text-2xl font-semibold mb-4">Bus Service</h3>
              <p className="text-4xl font-bold text-gray-700">Available</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* About Preview */}
      <motion.section
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="py-16"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">About Our School</h2>
              <p className="text-lg mb-4">
                Our school is committed to providing a holistic education that fosters academic excellence, creativity, and personal growth.
              </p>
              <p className="text-lg">
                With state-of-the-art facilities and dedicated faculty, we prepare students for success in an ever-changing world.
              </p>
            </div>
            <img src="https://picsum.photos/500/300?random=5" alt="School Building" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </motion.section>

      {/* Events Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="py-16 bg-gray-100"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <img src="https://picsum.photos/300/200?random=6" alt="Science Fair" className="w-full h-48 object-cover rounded mb-4" />
              <h3 className="text-xl font-semibold mb-2">Annual Science Fair</h3>
              <p className="text-gray-600">Date: March 25, 2026</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <img src="https://picsum.photos/300/200?random=7" alt="Sports Day" className="w-full h-48 object-cover rounded mb-4" />
              <h3 className="text-xl font-semibold mb-2">Sports Day</h3>
              <p className="text-gray-600">Date: April 10, 2026</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <img src="https://picsum.photos/300/200?random=8" alt="Cultural Fest" className="w-full h-48 object-cover rounded mb-4" />
              <h3 className="text-xl font-semibold mb-2">Cultural Festival</h3>
              <p className="text-gray-600">Date: May 5, 2026</p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;