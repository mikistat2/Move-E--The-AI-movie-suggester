import React from 'react';


const MovieCard = ({ movie }) => {
  const {
    title,
    poster_path,
    release_date,
    vote_average,
    overview
  } = movie;

  return (
    <div className="movie-card">
      <img src={`https://image.tmdb.org/t/p/w500/${poster_path}`} alt={title} />
      <h3>{title}</h3>
      <p>Release Date: {release_date}</p>
      <p>Rating: {vote_average}</p>
      <p>{overview}</p>

      <a> watch later</a>
    </div>
  );
};

export default MovieCard;
