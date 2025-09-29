import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaPhone } from "react-icons/fa";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fffdf8] text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-[#6b4226] text-white shadow-md">
        <h1 className="text-2xl font-bold">Raispure</h1>
        <div className="flex gap-6 text-lg">
          <a href="#about" className="hover:text-yellow-300">About</a>
          <a href="#products" className="hover:text-yellow-300">Products</a>
          <a href="#contact" className="hover:text-yellow-300">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center py-16 px-4 bg-[#fff8f0]">
        <motion.img
          src="https://i.imgur.com/tYf7k4j.jpg" // Replace with your raisin image
          alt="Raispure Raisins"
          className="w-72 rounded-2xl shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        />
        <h2 className="mt-6 text-4xl font-bold text-[#6b4226]">
          Premium Dry Grapes
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          At <b>Raispure</b>, we bring you the finest handpicked raisins – rich in
          taste, naturally sweet, and full of health benefits. Experience the
          goodness of nature in every bite.
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 max-w-4xl mx-auto text-center">
        <h3 className="text-3xl font-bold text-[#6b4226] mb-4">About Us</h3>
        <p className="text-lg leading-relaxed">
          Raispure is committed to delivering top-quality dry grapes (raisins) directly 
          from farms. Our products are naturally sun-dried, chemical-free, and packed with 
          nutrients. We aim to make healthy snacking simple and delightful for everyone.
        </p>
      </section>

      {/* Product Showcase */}
      <section id="products" className="py-16 bg-[#fdf6ee]">
        <h3 className="text-3xl font-bold text-[#6b4226] text-center mb-8">Our Product</h3>
        <div className="flex justify-center">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-80">
            <img
              src="https://i.imgur.com/tYf7k4j.jpg" // Replace with your raisin image
              alt="Premium Raisins"
              className="rounded-xl mb-4"
            />
            <h4 className="text-xl font-bold">Premium Quality Raisins</h4>
            <p className="mt-2 text-gray-600">
              Naturally sweet, sun-dried, and full of energy. Perfect for snacking,
              cooking, or gifting.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 text-center">
        <h3 className="text-3xl font-bold text-[#6b4226] mb-4">Contact Us</h3>
        <p className="text-lg">We’d love to connect with you.</p>
        <div className="flex justify-center gap-6 mt-6">
          <a
            href="https://www.instagram.com/raispure?utm_source=qr&igsh=enBhdjJxOGNxNHcy"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-[#6b4226] text-white rounded-xl font-semibold hover:bg-[#8b5e3c] transition"
          >
            <FaInstagram /> Instagram
          </a>
          <a
            href="tel:+916361591820"
            className="flex items-center gap-2 px-6 py-3 bg-[#6b4226] text-white rounded-xl font-semibold hover:bg-[#8b5e3c] transition"
          >
            <FaPhone /> Call Us
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 text-center py-4 text-base">
        📞 +91 6361591820 <br />
        © 2025 Raispure Company. All Rights Reserved.
      </footer>
    </div>
  );
}