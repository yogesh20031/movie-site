import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "./features/counter/counterSlice";

export const store = configureStore({
  reducer: {
    liked: movieReducer,
  },
});
