import React, { useState } from "react";
import { Menu, X, Popcorn } from "lucide-react"; // using lucide-react icons
import { useNavigate, Link } from "react-router-dom";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="w-full bg-black/80 text-white fixed top-0 left-0 z-20 backdrop-blur-sm border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Popcorn className="mr-2" />
            <h1 className="text-2xl sm:text-3xl font-bold text-yellow-500">
              Move E
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link to="/" className="hover:text-blue-400 transition">
              Home
            </Link>
            <Link to="/app" className="hover:text-blue-400 transition">
              Movies
            </Link>
            <Link to="/watchlater" className="hover:text-blue-400 transition">
              Watchlater
            </Link>
            <Link to="/login" className="hover:text-blue-400 transition">
              Sign In
            </Link>
            <Link to="/signup" className="hover:text-blue-400 transition">
              Sign Up
            </Link>
            <Link to="/" className="hover:text-blue-400 transition">
              <button onClick={handleLogout}>Logout</button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/95 border-t border-blue-500/20">
          <div className="flex flex-col items-center py-4 gap-4">
            <a
              href="/"
              className="hover:text-blue-400 transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </a>
            <a
              href="/login"
              className="hover:text-blue-400 transition"
              onClick={() => setIsOpen(false)}
            >
              Sign In
            </a>
            <a
              href="/app"
              className="hover:text-blue-400 transition"
              onClick={() => setIsOpen(false)}
            >
              Movies
            </a>
            <a
              href="/watchlater"
              className="hover:text-blue-400 transition"
              onClick={() => setIsOpen(false)}
            >
              Watchlater
            </a>
            <a
              href="/signup"
              className="hover:text-blue-400 transition"
              onClick={() => setIsOpen(false)}
            >
              Sign Up
            </a>
            <a href="/" className="hover:text-blue-400 transition">
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
              >
                Logout
              </button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
