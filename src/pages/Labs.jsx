import React from 'react';
import { motion } from 'framer-motion';

const Labs = () => {
  const labs = [
    {
      name: 'Physics Lab',
      description: 'Equipped with modern apparatus for conducting experiments in mechanics, optics, and electricity.',
      image: 'https://picsum.photos/400/250?random=15'
    },
    {
      name: 'Chemistry Lab',
      description: 'State-of-the-art facilities for organic and inorganic chemistry experiments.',
      image: 'https://picsum.photos/400/250?random=16'
    },
    {
      name: 'Biology Lab',
      description: 'Advanced microscopes and equipment for studying life sciences and microbiology.',
      image: 'https://picsum.photos/400/250?random=17'
    },
    {
      name: 'Computer Lab',
      description: 'Latest computers and software for programming, design, and digital literacy.',
      image: 'https://picsum.photos/400/250?random=18'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-16"
    >
      <h1 className="text-4xl font-bold text-center mb-12">Our Laboratories</h1>
      <p className="text-lg text-center mb-12 max-w-2xl mx-auto">
        Our well-equipped laboratories provide hands-on learning experiences that complement classroom instruction and foster scientific inquiry.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {labs.map((lab, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-lg shadow-lg overflow-hidden"
          >
            <img src={lab.image} alt={lab.name} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-4">{lab.name}</h2>
              <p className="text-gray-700">{lab.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-16 bg-gray-100 p-8 rounded-lg"
      >
        <h2 className="text-3xl font-bold text-center mb-8">Lab Facilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <img src="https://picsum.photos/200/150?random=19" alt="Safety Equipment" className="mx-auto mb-4 rounded" />
            <h3 className="text-xl font-semibold mb-2">Safety First</h3>
            <p>All labs are equipped with safety gear and emergency protocols.</p>
          </div>
          <div className="text-center">
            <img src="https://picsum.photos/200/150?random=20" alt="Modern Equipment" className="mx-auto mb-4 rounded" />
            <h3 className="text-xl font-semibold mb-2">Modern Equipment</h3>
            <p>Latest technology and tools for comprehensive learning.</p>
          </div>
          <div className="text-center">
            <img src="https://picsum.photos/200/150?random=21" alt="Expert Supervision" className="mx-auto mb-4 rounded" />
            <h3 className="text-xl font-semibold mb-2">Expert Guidance</h3>
            <p>Qualified instructors provide hands-on supervision.</p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Labs;