import axios from "axios";
import { useState } from "react";

const API_URL = "http://localhost:5000/auth";

// Move this OUTSIDE of useAuth!
export function getUserFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload;
  } catch {
    return null;
  }
}

export function useAuth() {
  const [user, setUser] = useState(null);

  // Register
  async function register({ username, email, password }) {
    try {
      const res = await axios.post(`${API_URL}/register`, { username, email, password });
      setUser(res.data.user);
      return { success: true, user: res.data.user, token: res.data.token }; // Make sure backend returns token!
    } catch (err) {
      return { success: false, error: err.response?.data?.error || "Registration failed" };
    }
  }

  // Login
  async function login({ email, password }) {
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      setUser(res.data.user);
      return { success: true, user: res.data.user, token: res.data.token };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || "Login failed" };
    }
  }

  async function getMe() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const res = await axios.get(`${API_URL}/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setUser(res.data.user);
    return res.data.user;
  } catch {
    setUser(null);
    return null;
  }
}

return { user, register, login, getMe };
}