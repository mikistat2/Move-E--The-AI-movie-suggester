import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import MovieLoading from "./MovieLoading";

const examples = [
  {
    prompt:
      " A high school love story with girls, some dramatic moments, good comedy scenes, and a happy ending. ",
    suggestions: [
      {
        title: "The Edge of Seventeen (2016)",
        poster:
          "https://m.media-amazon.com/images/S/pv-target-images/ac97a94f42609dde8f139339e0106c8e2ad47f12dbc56cb68dd441e2dea72d26.jpg",
      },
      {
        title: "Love, Simon (2018)",
        poster:
          "https://image.tmdb.org/t/p/w300/5YUYg5q7QfC4IoNwNUtiwdiYKPr.jpg",
      },
      {
        title: "To All the Boys I’ve Loved Before (2018)",
        poster:
          "https://image.tmdb.org/t/p/w300/hKHZhUbIyUAjcSrqJThFGYIR6kI.jpg",
      },
    ],
  },
  {
    prompt:
      " Recommend a movie about time travel, lots of adventure, and a fun, lighthearted tone that's a classic for all ages and not a very happy ending .",
    suggestions: [
      {
        title: "Back to the Future (1985)",
        poster:
          "https://image.tmdb.org/t/p/w300/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg",
      },
      {
        title: "Interstellar (2014)",
        poster:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9oW0XQlu1lo1G_49M-YwGzKR6rUg-CtflZj07HfbT8d2GwKWg",
      },
      {
        title: "Oblivion (2013)",
        poster:
          "https://a.ltrbxd.com/resized/film-poster/6/2/1/0/8/62108-oblivion-0-2000-0-3000-crop.jpg?v=34e6dfa548",
      },
    ],
  },
  {
    prompt:
      " Suggest me a psychological thriller movie with dark storyline that I cannot expect the ending and has a lot of plot twists. The ending shouldn't necessarily be happy.",
    suggestions: [
      {
        title: "Fractured (2019)",
        poster:
          "https://images.saymedia-content.com/.image/ar_4:3%2Cc_fill%2Ccs_srgb%2Cfl_progressive%2Cq_auto:eco%2Cw_1200/MTc0NTAyMTk0OTc1MjIxNzUw/fractured-movie-review.jpg",
      },
      {
        title: "Manchester by the Sea (2016)",
        poster:
          "https://resizing.flixster.com/VmyqZmQ9vNa_udy7k5oM_v9x16w=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12902057_p_v8_ak.jpg",
      },
      {
        title: "Beautiful Boy (2018)",
        poster:
          "https://play-lh.googleusercontent.com/q96-JlF-S4Je2-s159k_BRPE2gK94Ezfao6ephnXEaU68CbJsfbSLwNhFGKEUZOmgaK4",
      },
    ],
  },
];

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

const LandingPage = () => {
  const [current, setCurrent] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [showPoster, setShowPoster] = useState(false);

  useEffect(() => {
    setDisplayedText("");
    setShowPoster(false);
    let i = 0;
    const prompt = examples[current].prompt;
    const interval = setInterval(() => {
      if (i < prompt.length) {
        setDisplayedText((prev) => prev + prompt[i]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowPoster(true), 800);
      }
    }, 55);
    return () => clearInterval(interval);
  }, [current]);

  useEffect(() => {
    let timeout;
    if (showPoster) {
      timeout = setTimeout(() => {
        setCurrent((prev) => (prev + 1) % examples.length);
      }, 3500);
    }
    return () => clearTimeout(timeout);
  }, [showPoster]);

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <NavBar />

      {/* Hero Section */}
      <section className="pt-36 pb-16 w-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 via-black to-gray-900 text-white px-6 pt-16 pb-8">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg text-center text-gradient">
          Discover Movies with AI-Powered Prompts
        </h1>
        <p className="text-lg md:text-2xl mb-6 text-gray-200 text-center max-w-2xl">
          Describe the kind of movie you want to watch in your own words, and
          our AI will suggest the perfect film for you. No need to waste time
          searching through endless Movie lists.
        </p>
        <div className="flex gap-4 mt-2">
          <Link
            to="/signup"
            className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-yellow-300 transition duration-300"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="bg-transparent border border-yellow-400 text-yellow-400 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-yellow-400 hover:text-black transition"
          >
            Login
          </Link>
        </div>
      </section>

      {/* Example Prompts Section */}
      <section className="w-full min-h-[60vh] flex flex-col items-center justify-center bg-gray-900 text-white px-6 pb-16 h-[650px]">
        <h2 className="text-3xl font-bold mb-6 mt-16 text-gradient">
          ✨ Example Prompts
        </h2>

        <div className="bg-black/40 border border-blue-500/30 rounded-xl p-4 w-full max-w-xl text-lg font-mono min-h-[90px]">
          {displayedText}
          <span className="animate-pulse">|</span>
        </div>

        {!showPoster && (
          <div className="flex flex-row items-center justify-center mt-8 gap-4">
            <MovieLoading />
            <MovieLoading />
            <MovieLoading />
          </div>
        )}

        {showPoster && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.3 },
              },
            }}
            className="flex flex-row items-center justify-center mt-8 gap-4"
          >
            {examples[current].suggestions.map((movie, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-20 h-32 sm:w-24 sm:h-36 md:w-28 md:h-44 lg:w-32 lg:h-48 object-cover rounded-2xl shadow-lg mx-2"
                />
                <span className="mt-2 text-center text-xs sm:text-sm md:text-base text-green-300 font-semibold max-w-[120px]">
                  {movie.title}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* Footer Hero */}
      <section className="w-full bg-gradient-to-br from-blue-900 via-black to-gray-900 text-white py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gradient">
            Write what you want to watch based on your current mood.
          </h2>

          <Link
            to="/app"
            className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-yellow-300 transition duration-300"
          >
            Get Started
          </Link>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default LandingPage;