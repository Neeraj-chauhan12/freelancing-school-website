import React from 'react';
import { motion } from 'framer-motion';

const ContactUs = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-16"
    >
      <h1 className="text-4xl font-bold text-center mb-12">Contact Us</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white p-8 rounded-lg shadow-lg"
        >
          <h2 className="text-2xl font-semibold mb-6">Get In Touch</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">First Name</label>
                <input type="text" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Last Name</label>
                <input type="text" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Email</label>
              <input type="email" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Subject</label>
              <input type="text" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea rows="5" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
            </div>
            <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition duration-300">
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <img src="https://picsum.photos/50/50?random=22" alt="Location" className="w-12 h-12 rounded mr-4" />
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p>123 School Street, Education City, EC 12345</p>
                </div>
              </div>
              <div className="flex items-center">
                <img src="https://picsum.photos/50/50?random=23" alt="Phone" className="w-12 h-12 rounded mr-4" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center">
                <img src="https://picsum.photos/50/50?random=24" alt="Email" className="w-12 h-12 rounded mr-4" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p>info@ourschool.edu</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Find Us</h3>
            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
              <img src="https://picsum.photos/400/250?random=25" alt="School Location" className="w-full h-full object-cover rounded-lg" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Additional Contact Options */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-16 bg-gray-100 p-8 rounded-lg"
      >
        <h2 className="text-3xl font-bold text-center mb-8">Other Ways to Reach Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <img src="https://picsum.photos/150/100?random=26" alt="Office Hours" className="mx-auto mb-4 rounded" />
            <h3 className="text-xl font-semibold mb-2">Office Hours</h3>
            <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
            <p>Saturday: 9:00 AM - 1:00 PM</p>
          </div>
          <div className="text-center">
            <img src="https://picsum.photos/150/100?random=27" alt="Admissions" className="mx-auto mb-4 rounded" />
            <h3 className="text-xl font-semibold mb-2">Admissions</h3>
            <p>Contact our admissions office for enrollment information.</p>
          </div>
          <div className="text-center">
            <img src="https://picsum.photos/150/100?random=28" alt="Support" className="mx-auto mb-4 rounded" />
            <h3 className="text-xl font-semibold mb-2">Student Support</h3>
            <p>We're here to help with any questions or concerns.</p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default ContactUs;