import React from 'react';

const MovieLoading = () => (
  <div className="
      w-24 h-36   /* default (mobile) */
      sm:w-28 sm:h-40   /* small screens (≥640px) */
      md:w-32 md:h-48   /* medium screens (≥768px) */
      lg:w-36 lg:h-56   /* large screens (≥1024px) */
      bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900
      rounded-2xl shadow-lg flex items-center justify-center animate-pulse mx-2
    "
  >
    <div className="
        w-8 h-8   /* mobile spinner size */
        sm:w-9 sm:h-9
        md:w-10 md:h-10
        lg:w-12 lg:h-12
        border-4 border-yellow-400 border-t-transparent
        rounded-full animate-spin
      "
    ></div>
  </div>
);

export default MovieLoading;
