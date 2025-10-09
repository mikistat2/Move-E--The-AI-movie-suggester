import React from 'react';

const MovieCard = ({ movie }) => {
  const {
    title,
    vote_average,
    poster_path,
    release_date,
    original_language
  } = movie;

  return (
    <div className="bg-gray-900 rounded-lg shadow-lg flex flex-col items-center p-2 md:p-4">
      <img
        className="w-[90px] h-[130px] md:w-auto md:h-auto rounded-lg mb-2 md:mb-4"
        src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : '../No-Poster.png'}
        alt={title}
      />
      <div className="w-full text-center">
        <h3 className="text-white text-sm md:text-lg font-bold mb-1 md:mb-2 truncate">{title}</h3>
        <p className="text-white/80 text-xs md:text-sm mb-0.5 md:mb-1">Release: <span className="font-semibold text-white">{release_date || 'N/A'}</span></p>
        <p className="text-white/80 text-xs md:text-sm mb-0.5 md:mb-1">Language: <span className="font-semibold text-white uppercase">{original_language}</span></p>
        <p className="text-white/80 text-xs md:text-sm">Rating: <span className="font-semibold text-yellow-400">{vote_average || 'N/A'}</span></p>
      </div>
    </div>
  );
};

export default MovieCard;