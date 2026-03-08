import React from "react";

const MovieLink = ({ matchingMovie }) => {
  return (
    <div>
      <p className="font-bold text-2xl text-white">
        | Free Link. Tap To Know The More Details
      </p>

      <button className="mt-7 p-3 text-white relative text-2xl shadow-[0_0_10px_3px_rgba(255,255,255,0.8)]">
        <a href={matchingMovie.link}>{matchingMovie.title} Link</a>
      </button>
    </div>
  );
};

export default MovieLink;
