import React, { useContext, useEffect } from "react";
import { LikedContext } from "./LikedStatus";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import {
  addToFavorite,
  removeFromFavorite,
} from "../features/counter/counterSlice";
const image = import.meta.glob("../assets/*jpg", { eager: true });

const MovieData = ({ matchingMovie }) => {
  const { likedMovies, toggleLike } = useContext(LikedContext);
  const isLike = likedMovies[matchingMovie.id] || false;
  const dispatch = useDispatch();
  useEffect(() => {
    isLike
      ? dispatch(addToFavorite(matchingMovie.id))
      : dispatch(removeFromFavorite(matchingMovie.id));
  }, [isLike, matchingMovie.id, dispatch]);

  return (
    <>
      <div className="h-full p-7  flex gap-6 relative" key={matchingMovie.id}>
        <img
          src={image[`../assets/${matchingMovie.img}.jpg`].default}
          alt={matchingMovie.title}
          className="h-[300px] w-[180px] rounded-lg shadow-xl shadow-gray-700 transition-all hover:scale-102 "
        />
        <ul className="flex flex-col gap-4">
          <li>
            <p className="font-bold text-2xl text-white">
              {matchingMovie.title}
            </p>
          </li>
          <li className="flex items-center gap-3">
            Gerne:
            <ul className="  flex gap-3 ">
              {matchingMovie.genre.map((movieGenre, index) => (
                <li key={index}>{movieGenre} </li>
              ))}
            </ul>
          </li>
          <li>Release In: {matchingMovie.releaseDate}</li>
          <li className="flex items-center gap-3">
            Characters:
            <ul className="  flex gap-3 ">
              {matchingMovie.characters.map((movieChar, index) => (
                <li key={index}>{movieChar} </li>
              ))}
            </ul>
          </li>
          <li>Type: {matchingMovie.type}</li>
          <li>{matchingMovie.description}</li>
        </ul>
        <button
          className="absolute top-9 left-43"
          onClick={() => toggleLike(matchingMovie.id)}
        >
          <FontAwesomeIcon
            icon={faHeart}
            className={`text-2xl ${isLike ? "text-red-500" : "text-white"}`} // Dynamically set the color based on isLike
          />
        </button>
      </div>
    </>
  );
};

export default MovieData;
