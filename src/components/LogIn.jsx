import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn as LogInIcon, Mail, Lock } from "lucide-react";
import NavBar from "./NavBar"; // Assuming you have a NavBar component
import Footer from "./Footer"; // Assuming you have a Footer component
import { useAuth } from "../hooks/useAuth"; // adjust path as needed

const LogIn = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    const result = await login(form);
    setLoading(false);
    if (result.success) {
      setMessage("Logged in successfully!");
      localStorage.setItem("token", result.token); // Save token if not already done in useAuth
      navigate("/app"); // Redirect to /app (movies section)
    } else {
      setError(result.error);
    }
  };

  return (
    <>
    <NavBar />
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 via-black to-gray-900 px-4 bg-[url('https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/13069073/mondocompv3.0.1406744974.jpg?quality=90&strip=all&crop=0%2C0%2C100%2C100&w=1920')] bg-cover bg-center"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-black/70 rounded-xl shadow-2xl p-8 w-full max-w-md flex flex-col gap-6 mt-24"
      >
        <h2 className="text-3xl font-bold text-yellow-400 flex items-center gap-2 mb-2">
          <LogInIcon /> Log In
        </h2>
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
          {loading ? "Logging In..." : "Log In"}
        </button>
        {message && (
          <div className="text-green-400 text-center font-medium">{message}</div>
        )}
        {error && <div className="text-red-400 text-center font-medium">{error}</div>}
        <div className="text-gray-300 text-center mt-2">
          Don't have an account?{" "}
          <Link to="/signup" className="text-yellow-400 hover:underline">
            Sign Up
          </Link>
        </div>
      </form>
    </div>
    <Footer />
    </>
  );
};

export default LogIn;

// src/hooks/useAuth.js
async function login({ email, password }) {
  try {
    const res = await axios.post(`${API_URL}/login`, { email, password });
    setUser(res.data.user);
    localStorage.setItem("token", res.data.token);
    return { success: true, user: res.data.user };
  } catch (err) {
    // Don't try to access res.data.token if login failed!
    return { success: false, error: err.response?.data?.error || "Login failed" };
  }
}