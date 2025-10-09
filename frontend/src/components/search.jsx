import React from "react"


const Search = ({title, callback}) => {
    return(
      
        <div className="search">
      <div>
        <img src="search.png" alt="search icon" />
        <input
          type="text"
          placeholder="Search for thousands of movies"
          value={title}
          onChange={(e) => callback(e.target.value)}
        />
      </div>
    </div>
    )
}


export default Search;