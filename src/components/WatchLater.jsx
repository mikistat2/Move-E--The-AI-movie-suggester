import { useState } from "react";
import NavBar from "./NavBar";
import Footer from "./Footer"

const WatchLater = ({ user }) => {
  const [movies, setMovies] = useState([]);
  const [newMovie, setNewMovie] = useState("");

  const addMovie = () => {
    if (!newMovie.trim()) return;
    setMovies([...movies, { id: Date.now(), title: newMovie }]);
    setNewMovie("");
  };

  const removeMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };


  function getUserFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload; // contains id, email, username, etc.
  } catch {
    return null;
  }
}

const userData = getUserFromToken();
const userName = userData ? userData.email : "Guest";

  return (

    <>

    <NavBar />
    <div className="max-w-2xl w-full mx-auto mt-10 p-6 bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-4 min-h-[100vh] mt-16">
        🎬 {userName}'s Watch Later List
      </h2>

      {/* Add new movie */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={newMovie}
          onChange={(e) => setNewMovie(e.target.value)}
          placeholder="Add a movie..."
          className="flex-grow p-3 rounded-2xl border-none outline-none text-gray-800"
        />
        <button
          onClick={addMovie}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-500 hover:to-purple-500 active:scale-95 transition"
        >
          Add
        </button>
      </div>

      {/* Movies list */}
      <ul className="space-y-3">
        {movies.length === 0 ? (
          <p className="text-gray-400 text-center">No movies added yet.</p>
        ) : (
          movies.map((movie) => (
            <li
              key={movie.id}
              className="flex justify-between items-center p-3 bg-gray-800 rounded-xl shadow-md"
            >
              <span className="text-white">{movie.title}</span>
              <button
                onClick={() => removeMovie(movie.id)}
                className="text-red-500 hover:text-red-400 font-bold"
              >
                ✕
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  <Footer />
  </>
  );
};

export default WatchLater;
