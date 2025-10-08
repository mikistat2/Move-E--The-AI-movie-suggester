import dotenv from "dotenv";
import axios from "axios";
dotenv.config();

const TMDB_API_KEY = process.env.TMDB_API_KEY;

export async function getMovieDetails(title, year) {
  const url = `https://api.themoviedb.org/3/search/movie`;
  const params = {
    api_key: TMDB_API_KEY,
    query: title,
    year: year,
  };
  const res = await axios.get(url, { params });
  // Return the first result (best match)
  return res.data.results[0];
}