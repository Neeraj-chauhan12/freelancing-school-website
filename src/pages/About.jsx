import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-16"
    >
      <h1 className="text-4xl font-bold text-center mb-12">About Our School</h1>

      {/* Mission and Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white p-8 rounded-lg shadow-lg"
        >
          <img src="https://picsum.photos/400/250?random=9" alt="Mission" className="w-full h-48 object-cover rounded mb-4" />
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-lg">
            To provide a nurturing environment that fosters academic excellence, creativity, and personal growth for every student.
          </p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white p-8 rounded-lg shadow-lg"
        >
          <img src="https://picsum.photos/400/250?random=10" alt="Vision" className="w-full h-48 object-cover rounded mb-4" />
          <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
          <p className="text-lg">
            To be a leading educational institution that prepares students to become responsible global citizens and lifelong learners.
          </p>
        </motion.div>
      </div>

      {/* History */}
      <motion.section
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-8">Our History</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-lg mb-4">
              Founded in 1990, our school has been at the forefront of educational innovation for over three decades.
            </p>
            <p className="text-lg mb-4">
              We started as a small community school and have grown into a comprehensive institution serving thousands of students.
            </p>
            <p className="text-lg">
              Our commitment to excellence has earned us numerous accolades and a reputation for producing outstanding graduates.
            </p>
          </div>
          <img src="https://picsum.photos/500/300?random=11" alt="School History" className="rounded-lg shadow-lg" />
        </div>
      </motion.section>

      {/* Staff */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h2 className="text-3xl font-bold text-center mb-8">Meet Our Staff</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-lg shadow-lg text-center"
          >
            <img src="https://picsum.photos/200/200?random=12" alt="Principal" className="w-32 h-32 object-cover rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Dr. John Smith</h3>
            <p className="text-gray-600">Principal</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-lg shadow-lg text-center"
          >
            <img src="https://picsum.photos/200/200?random=13" alt="Vice Principal" className="w-32 h-32 object-cover rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Ms. Sarah Johnson</h3>
            <p className="text-gray-600">Vice Principal</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-lg shadow-lg text-center"
          >
            <img src="https://picsum.photos/200/200?random=14" alt="Head Teacher" className="w-32 h-32 object-cover rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Mr. Michael Brown</h3>
            <p className="text-gray-600">Head of Science</p>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default About;