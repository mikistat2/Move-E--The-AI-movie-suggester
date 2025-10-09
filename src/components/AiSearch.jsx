import React from "react";

const AiSearch = ({ title, callback, submit }) => {
  return (
    <div className="flex flex-col items-center justify-center mt-10 px-4 w-full">
      <h1 className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 drop-shadow-lg text-center md:flex-col">
        🔍 AI Movie Search
      </h1>

      <div className="flex w-full sm:max-w-2xl flex-col  ">
        <textarea
          onChange={(e) => callback(e.target.value)}
          rows={4}
          placeholder="Describe the kind of movie you want to watch..."
          className=" hide-scrollbar flex-grow p-4   rounded-2xl border border-transparent bg-white/10 backdrop-blur-md text-gray-200 text-lg shadow-lg resize-none
                     focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400 placeholder-gray-400
                     transition-all duration-300 hover:shadow-blue-400/40 hover:shadow-xl w-full scrollbar-none"
        />
        <button onClick={ ()=>{submit()}} className=" px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-500 hover:to-purple-500 active:scale-95 transition-all duration-200 shadow-lg min-h-[50px] md:h-[15px] mt-4 w-full">
           ✨ Search
        </button >
      </div>
    </div>
  );
};

export default AiSearch;
