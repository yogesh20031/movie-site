import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { LikedContext } from "./LikedStatus";
import { useDispatch, useSelector } from "react-redux";
import {
  addToFavorite,
  removeFromFavorite,
} from "../features/counter/counterSlice";
const image = import.meta.glob("../assets/*jpg", { eager: true });
const MovieCard = (props) => {
  const navigate = useNavigate();
  function handleMovieClick() {
    const type = props.type;
    const key = props.id;
    navigate(`/movieDetail/${key}/${type}`);
  }
  const { likedMovies, toggleLike } = useContext(LikedContext);
  const isLike = likedMovies[props.id] || false;
  const dispatch = useDispatch();
  useEffect(() => {
    isLike
      ? dispatch(addToFavorite(props.id))
      : dispatch(removeFromFavorite(props.id));
  }, [isLike, props.id, dispatch]);
  return (
    <>
      <div className="transition-all duration-600 hover:scale-110 relative">
        <div
          className="flex justify-between flex-col gap-3 items-center "
          key={props.id}
          onClick={handleMovieClick}
        >
          <img
            src={image[`../assets/${props.img}.jpg`].default}
            alt={`${props.title}`}
            className="w-full h-100 object-cover rounded-lg"
          />
          <p className="text-white">{props.title}</p>
        </div>
        <button
          onClick={() => toggleLike(props.id)}
          className="absolute top-3 right-3"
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
export default MovieCard;
