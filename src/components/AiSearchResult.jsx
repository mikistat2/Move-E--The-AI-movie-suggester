import React from "react";
import axios from "axios";
import { getUserFromToken } from "../hooks/useAuth.js";


const AiMovieCard = ({ aiSuggestions, addToWatchLater }) => {
  const [currentUserId, setCurrentUserId] = React.useState(null);
  React.useEffect(() => {
    const user = getUserFromToken();
    setCurrentUserId(user?.id || null);
  }, []);
  const imageBase = "https://image.tmdb.org/t/p/w500";

  // 🧠 If the data is missing or not an array, show a fallback message
  if (!aiSuggestions || !Array.isArray(aiSuggestions) || aiSuggestions.length === 0) {
    return (
      <div className="text-gray-400 text-center p-10">
        No movie suggestions yet. Try submitting a new request!
      </div>
    );
  }

  console.log("AI Movie Suggestions in the AiMovieCard:", aiSuggestions);
  

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-9 lg:grid-cols-3 gap-6 p-6 mt-4">
      {aiSuggestions.map((movie) => (
        <div
          key={movie.id}
          className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl flex flex-col"
        >
          {/* Poster */}
          <img
            src={
              movie.poster_path
                ? imageBase + movie.poster_path
                : "../No-Poster.png"
            }
            alt={movie.title || "Movie Poster"}
            className="w-full h-72 object-cover"
          />

          {/* Content */}
          <div className="p-4 flex flex-col flex-grow">
            <h2 className="text-xl font-semibold text-white mb-1 truncate">
              {movie.title || "Untitled"}
            </h2>

            <p className="text-gray-400 text-sm mb-2">
              Release: {movie.release_date || "Unknown"}
            </p>

            <p className="text-gray-300 text-sm flex-grow line-clamp-3 mb-3">
              {movie.overview || "No description available."}
            </p>

            <div className="flex items-center justify-between mt-auto">
              <span className="text-yellow-400 font-semibold">
                ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
              </span>
              
              <button
  onClick={() => {
    console.log("Add to Watch Later clicked:", movie);
    addToWatchLater(movie, currentUserId);
  }}
  className="p-1 bg-yellow-500 text-white text-sm rounded-lg hover:bg-yellow-600 transition"
>
  Add to Watch Later
</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AiMovieCard;


