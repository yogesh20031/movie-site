import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  LikedMovie: JSON.parse(localStorage.getItem("likedMovies")) || [],
};

export const movieSlice = createSlice({
  name: "liked",
  initialState,
  reducers: {
    addToFavorite: (state, action) => {
      const id = action.payload;
      if (!state.LikedMovie.includes(id)) {
        state.LikedMovie.push(id);
        localStorage.setItem("likedMovies", JSON.stringify(state.LikedMovie));
      }
    },
    removeFromFavorite: (state, action) => {
      const id = action.payload;
      const index = state.LikedMovie.findIndex((item) => item === id);
      if (index >= 0) {
        state.LikedMovie.splice(index, 1);
        localStorage.setItem("likedMovies", JSON.stringify(state.LikedMovie));
      }
    },
  },
});

// Action creators are generated for each case reducer function
export const { addToFavorite, removeFromFavorite } = movieSlice.actions;

export default movieSlice.reducer;
