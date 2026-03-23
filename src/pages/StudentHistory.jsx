import React from 'react';
import { motion } from 'framer-motion';

const StudentHistory = () => {
  const alumni = [
    { name: 'Dr. Emily Chen', achievement: 'Nobel Prize in Physics', image: 'https://picsum.photos/200/200?random=29' },
    { name: 'Prof. Michael Rodriguez', achievement: 'Leading Researcher in AI', image: 'https://picsum.photos/200/200?random=30' },
    { name: 'Sarah Johnson', achievement: 'Olympic Gold Medalist', image: 'https://picsum.photos/200/200?random=31' },
    { name: 'David Kim', achievement: 'CEO of Tech Startup', image: 'https://picsum.photos/200/200?random=32' }
  ];

  const achievements = [
    { title: 'National Science Olympiad Winners', description: 'Our students won gold medals in 2023.', image: 'https://picsum.photos/300/200?random=33' },
    { title: 'Debate Champions', description: 'First place in the International Debate Competition.', image: 'https://picsum.photos/300/200?random=34' },
    { title: 'Art Exhibition Success', description: 'Multiple awards at the State Art Fair.', image: 'https://picsum.photos/300/200?random=35' },
    { title: 'Sports Excellence', description: 'Champions in inter-school basketball tournament.', image: 'https://picsum.photos/300/200?random=36' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-16"
    >
      <h1 className="text-4xl font-bold text-center mb-12">Student History & Achievements</h1>

      {/* Alumni Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-8">Notable Alumni</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {alumni.map((person, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <img src={person.image} alt={person.name} className="w-32 h-32 object-cover rounded-full mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">{person.name}</h3>
              <p className="text-gray-600">{person.achievement}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Achievements Gallery */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-8">Recent Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <img src={achievement.image} alt={achievement.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
                <p className="text-gray-700">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Statistics */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-gray-100 p-8 rounded-lg"
      >
        <h2 className="text-3xl font-bold text-center mb-8">Our Legacy</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <img src="https://picsum.photos/150/100?random=37" alt="Graduates" className="mx-auto mb-4 rounded" />
            <h3 className="text-2xl font-bold text-blue-600">5000+</h3>
            <p className="text-gray-700">Successful Graduates</p>
          </div>
          <div>
            <img src="https://picsum.photos/150/100?random=38" alt="Awards" className="mx-auto mb-4 rounded" />
            <h3 className="text-2xl font-bold text-green-600">200+</h3>
            <p className="text-gray-700">Awards Won</p>
          </div>
          <div>
            <img src="https://picsum.photos/150/100?random=39" alt="Universities" className="mx-auto mb-4 rounded" />
            <h3 className="text-2xl font-bold text-purple-600">50+</h3>
            <p className="text-gray-700">Partner Universities</p>
          </div>
          <div>
            <img src="https://picsum.photos/150/100?random=40" alt="Years" className="mx-auto mb-4 rounded" />
            <h3 className="text-2xl font-bold text-red-600">35+</h3>
            <p className="text-gray-700">Years of Excellence</p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default StudentHistory;