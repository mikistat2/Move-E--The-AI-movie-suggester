import React, { useState, useEffect } from 'react';
import NavBar from './NavBar';
import Search from './search';
import TrendingCard from './TrendingCard';
import Spinner from './Spinner';
import MovieCard from './MovieCard';
import { useDebounce } from 'react-use';
import axios from 'axios';
import AiSearch from './AiSearch';
import MovieLoading from './MovieLoading';
import { getUserFromToken } from "../hooks/useAuth.js"; // adjust path if needed
import AiMovieCard from './AiSearchResult';
import Footer from './Footer';
import { motion } from "framer-motion";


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

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

// Use environment variable for backend URL
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const user = getUserFromToken();
const username = user?.username || "Guest";

const API_URL = "https://localhost:5000/auth";
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
};

const MainApp = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [trandingMovies, setTrandingMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [aiLoading, setAiLoading] = useState(false)
  const [aiMovie, setAiMovie] = useState("");
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [aiMovieDetails, setAiMovieDetails] = useState([]);
  const [watchLaterList, setWatchLaterList] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    const user = getUserFromToken();
    setCurrentUserId(user?.id || null);
    console.log("Watch later list:", watchLaterList);
  }, []);

// for the user data from the token
  const user = getUserFromToken();
  const username = user?.username || "Guest";
  const userId = user?.id || null;

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm]);


 // trending movies handlers


  
  const getTrendingMoviesFromBackend = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/search-history`);
      return response.data.slice(0, 10); // Top 10
    } catch (error) {
      console.error('Error fetching trending movies from backend:', error);
      return [];
    }
  };

  const updateSearchCountInBackend = async (searchTerm, movie) => {
    try {
      await axios.post(`${BACKEND_URL}/api/search-history`, {
        search_term: searchTerm,
        count: 1,
        poster_url: `https://image.tmdb.org/t/p/w500/${movie.poster_path}`,
      });
    } catch (error) {
      console.error('Error updating search count in backend:', error);
    }
  };

  const loadTrandingMovies = async () => {
    try {
      const movies = await getTrendingMoviesFromBackend();
      setTrandingMovies(movies);
    } catch (error) {
      console.log(`Error fetching trending movies: ${error}`)
    }
  };

//for the AI search handler




  const fetchMovies = async (query = '') => {
    setLoading(true);
    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();

      if (data.response === 'false') {
        setErrorMessage(data.error || "No movies found")
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);
      setErrorMessage("");
      setLoading(false);

      if (query && data.results.length > 0) {
        await updateSearchCountInBackend(query, data.results[0]);
      }

    } catch (error) {
      setErrorMessage("Error fetching movies. Please try again later.");
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  useEffect(() => {
    loadTrandingMovies();
    console.log("at movie:", aiMovie);
    
  }, []);

  // for the AI search handler 


  const submitAisearch = async () => {
    if (!aiMovie) return;
    setAiLoading(true);
    try {
      const response = await axios.post(`${BACKEND_URL}/api/suggest-movie`, { description: aiMovie });
      const suggestions = response.data.suggestions;
      setAiSuggestions(suggestions);

      const movieDetails = await Promise.all(suggestions.map(async (suggestion) => {
        const response = await axios.post(`${BACKEND_URL}/api/get-movie-details`, {
          title: suggestion.title,
          year: suggestion.year
        });
        return response.data;
      }));
      setAiMovieDetails(movieDetails.filter(detail => detail !== null));
    } catch (error) {
      console.error("Error fetching AI suggestions:", error);
    } finally {
      setAiLoading(false);
    }
}




const addToWatchLater = async (movie, currentUserId) => {
  
  await axios.post(`${BACKEND_URL}/api/watch-later`, {
    movieId: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    description: movie.overview,
    userid: currentUserId
  });
};


const fetchWatchLaterList = async () => {
  console.log ("Fetching watch later list for user ID:", userId);
  const response = await axios.get(`${BACKEND_URL}/api/watch-later/${userId}`);
  console.log("Watch later list response:", response.data);
  setWatchLaterList(response.data);
};

useEffect(() => {
  fetchWatchLaterList();
  console.log("Fetched watch later list:", watchLaterList);
}, []);




  return (
    
<motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
    <>
    
    <main>
      
      <NavBar />
      <h2 className="mt-22 ml-4">Hello <span className="text-yellow-400" >{username} </span>, grab your 🍿</h2>


      <div className="pattern">
        <div className="wrapper ">
          <header>
            <img src="./hero-img.png" alt="hero background" />
            <h1>Find <span className="text-gradient">movies</span> you'll Enjoy Without the Hassle</h1>
            <AiSearch title={aiMovie} callback={setAiMovie} submit={submitAisearch}  />
            <AiMovieCard aiSuggestions={aiMovieDetails} addToWatchLater={addToWatchLater} />

            <div className="mt-4">
              {aiMovie && aiMovieDetails.length === 0 &&  <div className="flex flex-row items-center justify-center gap-4 "><MovieLoading /> <MovieLoading /> <MovieLoading /></div> }
            </div>
            
            <Search title={searchTerm} callback={setSearchTerm} />
            <p>{searchTerm}</p>
          </header>

          <section className='trending-movies'>
            {trandingMovies.length > 0 && !debouncedSearchTerm && (
              <section>
                <h2 className='section-title mb-8 mt-4'>Trending Movies</h2>
                <ul
                  className="flex flex-nowrap overflow-x-auto gap-6 md:gap-12 px-4 md:px-0"
                  style={{
                    scrollbarWidth: 'none', // Firefox
                    msOverflowStyle: 'none', // IE and Edge
                  }}
                >
                  {trandingMovies.map((movie, index) => (
                    <TrendingCard key={movie.id} index={index} movie={movie} />
                  ))}
                </ul>
                <style>{`
                  ul::-webkit-scrollbar {
                    display: none;
                  }
                `}</style>
              </section>
            )}
          </section>

          <section className='all-movies'>
            <h2 className='section-title mt-8'>All Movies</h2>
            {loading ? (
              <div className="flex items-center justify-center">
                <Spinner />
              </div>
            ) : errorMessage ? (
              <p className="text-red-500">{errorMessage}</p>
            ) : (
              <div className="grid grid-cols-3 md:grid-cols-4 gap-6">
                {movieList.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            )}

           
          </section>
           
        </div>
        <Footer />
      </div>
      
    </main>
    
    
    </>
    </motion.div>
  );
};

export default MainApp;