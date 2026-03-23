import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaSearch, FaUser, FaBell } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <nav className="bg-black text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold flex items-center">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-2">
              <span className="text-black font-bold text-xl">S</span>
            </div>
            School Name
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-2 px-4 pr-10 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300"
                />
                <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600">
                  <FaSearch />
                </button>
              </div>
            </form>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-gray-300 transition">Home</Link>
            <Link to="/about" className="hover:text-gray-300 transition">About</Link>
            <Link to="/labs" className="hover:text-gray-300 transition">Labs</Link>
            <Link to="/contact" className="hover:text-gray-300 transition">Contact</Link>
            <Link to="/student-history" className="hover:text-gray-300 transition">History</Link>
            <button className="hover:text-gray-300 transition">
              <FaBell size={20} />
            </button>
            <button className="hover:text-gray-300 transition">
              <FaUser size={20} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button className="hover:text-green-200 transition">
              <FaSearch size={20} />
            </button>
            <button onClick={toggleMenu} className="text-white focus:outline-none">
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="py-4 space-y-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="px-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-2 px-4 pr-10 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300"
                />
                <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600">
                  <FaSearch />
                </button>
              </div>
            </form>

            {/* Mobile Links */}
            <div className="space-y-2">
              <Link to="/" className="block px-4 py-2 hover:bg-gray-700 rounded transition" onClick={() => setIsOpen(false)}>Home</Link>
              <Link to="/about" className="block px-4 py-2 hover:bg-gray-700 rounded transition" onClick={() => setIsOpen(false)}>About</Link>
              <Link to="/labs" className="block px-4 py-2 hover:bg-gray-700 rounded transition" onClick={() => setIsOpen(false)}>Labs</Link>
              <Link to="/contact" className="block px-4 py-2 hover:bg-gray-700 rounded transition" onClick={() => setIsOpen(false)}>Contact</Link>
              <Link to="/student-history" className="block px-4 py-2 hover:bg-gray-700 rounded transition" onClick={() => setIsOpen(false)}>Student History</Link>
            </div>

            {/* Mobile User Actions */}
            <div className="flex justify-around px-4 pt-4 border-t border-gray-600">
              <button className="flex flex-col items-center hover:text-gray-300 transition">
                <FaBell size={20} />
                <span className="text-xs mt-1">Notifications</span>
              </button>
              <button className="flex flex-col items-center hover:text-gray-300 transition">
                <FaUser size={20} />
                <span className="text-xs mt-1">Profile</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;