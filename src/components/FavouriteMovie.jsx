import React from "react";
import { moviesInfo } from "../data/MoviesInfo";
import { useSelector } from "react-redux";
import MovieData from "./MovieData";
import { webSeriesInfo } from "../data/WebSeries";
const FavouriteMovie = () => {
  const favouriteMovieId = useSelector((state) => state.liked.LikedMovie);
  return favouriteMovieId.length > 0 ? (
    <div className="bg-[#181818] min-h-[calc(100vh-120px)] text-amber-50 grid grid-cols-2 gap-3 p-5">
      {favouriteMovieId.map((id) => {
        let matchingMovie =
          moviesInfo.find((movie) => movie.id === id) ||
          webSeriesInfo.find((movie) => movie.id === id);

        return matchingMovie ? (
          <MovieData matchingMovie={matchingMovie}></MovieData>
        ) : null;
      })}
    </div>
  ) : (
    <div className="bg-[#181818] min-h-[calc(100vh-120px)] text-amber-50 flex justify-center items-center p-5">
      <p className="text-3xl">No Favourite Movies</p>
    </div>
  );
};

export default FavouriteMovie;
