import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingIcons from './components/FloatingIcons';
import Home from './pages/Home';
import About from './pages/About';
import Labs from './pages/Labs';
import ContactUs from './pages/ContactUs';
import StudentHistory from './pages/StudentHistory';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/student-history" element={<StudentHistory />} />
          </Routes>
        </main>
        <Footer />
        <FloatingIcons />
      </div>
    </Router>
  );
};

export default App;
