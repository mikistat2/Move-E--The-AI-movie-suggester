import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { getUserFromToken } from "../hooks/useAuth.js";
import Navbar from "../components/NavBar.jsx";
import Footer from "../components/Footer";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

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

const WatchLaterPage = () => {
  const [watchLaterList, setWatchLaterList] = useState([]);

  const user = getUserFromToken();
  const userId = user?.id || null;

  const fetchWatchLaterList = async () => {
    if (!userId) return;
    try {
      const response = await axios.get(
        `${BACKEND_URL}/api/watch-later/${userId}`
      );
      setWatchLaterList(response.data);
    } catch (err) {
      console.error("Error fetching watch later list:", err);
    }
  };

  const removeFromWatchLater = async (movieId) => {
    if (!userId) return;
    try {
      await axios.delete(
        `${BACKEND_URL}/api/watch-later/${userId}/${movieId}`
      );
      setWatchLaterList((prev) =>
        prev.filter((movie) => movie.id !== movieId)
      );
    } catch (err) {
      console.error("Error removing movie:", err);
    }
  };

  useEffect(() => {
    fetchWatchLaterList();
  }, [userId]);

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="mt-20 flex flex-col min-h-screen bg-neutral-950 text-white"
    >
      <Navbar />

      <main className="mb-20 flex-1 container mx-auto p-6">
        <h2 className="mb-16 text-2xl font-bold mb-6 text-center">
          My Watch Later
        </h2>

        {watchLaterList.length === 0 ? (
          <p className="text-center text-gray-400 text-lg py-10">
            Your Watch Later list is empty 🎥
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {watchLaterList.map((movie) => (
              <div
                key={movie.id}
                className="bg-neutral-900 rounded-xl overflow-hidden shadow-md hover:shadow-lg hover:scale-[1.01] transition-all duration-300 flex flex-col"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-72 object-cover"
                />
                <div className="p-4 flex flex-col justify-between flex-1">
                  <h3 className="text-md font-semibold text-white mb-2 line-clamp-1">
                    {movie.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-3 line-clamp-5">
                    {movie.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-gray-500">
                      Added on:{" "}
                      {new Date(movie.added_at).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <button
                      onClick={() => removeFromWatchLater(movie.id)}
                      className="bg-red-600 hover:bg-red-700 text-white text-sm py-1 px-3 rounded-md transition-colors duration-200"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </motion.div>
  );
};

export default WatchLaterPage;