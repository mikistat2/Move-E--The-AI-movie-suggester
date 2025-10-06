import React from 'react';

const TrendingCard = ({ index, movie }) => (
  <li className="flex flex-col items-center min-w-[90px] max-w-[110px] md:min-w-[120px] md:max-w-[160px] flex-shrink-0">
    <p
      className="font-bold mb-2 mr-2 drop-shadow text-blue-500 text-[1.25rem] md:text-[3rem]"
      style={{
        WebkitTextStroke: '1px #e3d8d8ff',
        textShadow: '0 0 8px #4282e8ff, 0 0 2px #fff',
        backgroundImage: 'linear-gradient(120deg, #f3ebebff 40%, #407ee0ff 100%)',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
      }}
    >
      {index + 1}
    </p>
    <img
      src={movie.poster_url ? movie.poster_url : '/no-movie.png'}
      alt="Movie Poster"
      className="w-[100px] h-[150px] md:w-[100px] md:h-[140px] object-cover rounded"
    />
    <span className="mt-1 text-xs md:text-base text-gray-700 font-semibold">{movie.search_term}</span>
  </li>
);

export default TrendingCard;
