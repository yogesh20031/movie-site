import { createContext, useState } from "react";

export const LikedContext = createContext();

export const LikeProvider = ({ children }) => {
  const [likedMovies, setLikedMovies] = useState({});

  const toggleLike = (id) => {
    setLikedMovies((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <LikedContext.Provider value={{ likedMovies, toggleLike }}>
      {children}
    </LikedContext.Provider>
  );
};
