import React from "react";
import "./SearchBox.css";

const SearchBox = () => {
  return (
    <div className="search-container">

      <input
        type="text"
        placeholder="Search jobs..."
      />

      <button>Search</button>

    </div>
  );
};

export default SearchBox;