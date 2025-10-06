import React from 'react';
import { Instagram, Linkedin, Github, Send } from "lucide-react";

const Footer = () => (
  <footer className="w-full bg-gradient-to-r from-blue-900 via-blue- to-blue-950 text-white py-6  min-h-[200px] border-t border-blue-500/20 flex flex-col justify-center">
    <div className="max-w-5xl mx-auto flex flex-col items-center justify-center px-6 gap-6">
      
      {/* Logo */}
      <div className="flex items-center gap-2 text-sm md:text-base lg:text-lg">
        <span className="text-2xl font-bold text-yellow-400">Move E</span>
        <span className="text-sm text-gray-300">AI Movie Finder</span>
      </div>

      {/* Navigation Links */}
      <div className="flex gap-6">
        <a href="/app" className="hover:text-yellow-400 transition">Home</a>
        <a href="/watch-later" className="hover:text-yellow-400 transition">Watch Later</a>
        <a href="/signin" className="hover:text-yellow-400 transition">Sign In</a>
        <a href="/signup" className="hover:text-yellow-400 transition">Sign Up</a>
      </div>

      {/* Social Icons */}
      <div className="flex items-center gap-4">
        <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-transform transform hover:scale-125">
          <Instagram size={22} />
        </a>
        <a href="https://t.me/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-transform transform hover:scale-125">
          <Send size={22} />
        </a>
        <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-transform transform hover:scale-125">
          <Linkedin size={22} />
        </a>
        <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-transform transform hover:scale-125">
          <Github size={22} />
        </a>
      </div>

      {/* Copyright */}
      <div className="text-sm text-gray-400 text-center">
        &copy; {new Date().getFullYear()} Move E. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
