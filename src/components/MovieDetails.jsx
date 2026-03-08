import React from "react";
import MovieData from "./MovieData";
import MovieLink from "./MovieLink";
import { useParams } from "react-router-dom";
import { moviesInfo } from "../data/MoviesInfo";
import { webSeriesInfo } from "../data/WebSeries";
const MovieDetails = () => {
  const { id, type } = useParams();
  let matchingItem;
  matchingItem =
    type === "movie"
      ? moviesInfo.find((item) => item.id === id)
      : webSeriesInfo.find((item) => item.id === id);
  return (
    <div className="bg-[#181818] min-h-[calc(100vh-120px)] p-7 text-amber-50 flex flex-col gap-5">
      <MovieData matchingMovie={matchingItem}></MovieData>
      <MovieLink matchingMovie={matchingItem}></MovieLink>
    </div>
  );
};

export default MovieDetails;
