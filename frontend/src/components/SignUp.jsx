import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, Mail, Lock } from "lucide-react";
import { motion } from "framer-motion";
import NavBar from "./NavBar";
import Footer from "./Footer";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";

const pageVariants = {
  initial: {
    opacity: 0,
    y: 40,
  },
  in: {
    opacity: 1,
    y: 0,
  },
  out: {
    opacity: 0,
    y: -30,
  },
};

const pageTransition = {
  type: "tween",
  ease: "easeInOut",
  duration: 0.6,
};

const SignUp = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/auth/register`, {
        username: form.username,
        email: form.email,
        password: form.password,
      });
      setMessage("Registered successfully!");
      setTimeout(() => navigate("/app"), 1000);
    } catch (err) {
      setError(err.response.data.error || "Registration failed");
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <NavBar />
      <div className="min-h-screen flex flex-col items-center justify-center bg-[url('https://mygaming.co.za/news/wp-content/uploads/2022/03/Actor-Spaces-showmax-background-1.jpg')] bg-cover bg-center px-4">
        <form
          onSubmit={handleSubmit}
          className="bg-black/70 rounded-xl shadow-2xl p-8 w-full max-w-md flex flex-col gap-6 mt-24"
        >
          <h2 className="text-3xl font-bold text-yellow-400 flex items-center gap-2 mb-2">
            <UserPlus /> Sign Up
          </h2>
          <div>
            <label className="block text-gray-200 mb-1" htmlFor="username">
              Username
            </label>
            <div className="flex items-center bg-gray-800 rounded px-3">
              <span className="text-gray-400">
                <UserPlus size={18} />
              </span>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={form.username}
                onChange={handleChange}
                className="bg-transparent outline-none border-none text-white px-2 py-2 w-full"
                placeholder="Your username"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-200 mb-1" htmlFor="email">
              Email
            </label>
            <div className="flex items-center bg-gray-800 rounded px-3">
              <span className="text-gray-400">
                <Mail size={18} />
              </span>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="bg-transparent outline-none border-none text-white px-2 py-2 w-full"
                placeholder="you@email.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-200 mb-1" htmlFor="password">
              Password
            </label>
            <div className="flex items-center bg-gray-800 rounded px-3">
              <span className="text-gray-400">
                <Lock size={18} />
              </span>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={form.password}
                onChange={handleChange}
                className="bg-transparent outline-none border-none text-white px-2 py-2 w-full"
                placeholder="Password"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-yellow-400 text-black font-semibold py-2 rounded hover:bg-yellow-300 transition"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
          {message && (
            <div className="text-green-400 text-center font-medium">
              {message}
            </div>
          )}
          {error && (
            <div className="text-red-400 text-center font-medium">{error}</div>
          )}
          <div className="text-gray-300 text-center mt-2">
            Already have an account?{" "}
            <Link to="/login" className="text-yellow-400 hover:underline">
              Sign In
            </Link>
          </div>
        </form>
      </div>
      <Footer />
    </motion.div>
  );
};

export default SignUp;