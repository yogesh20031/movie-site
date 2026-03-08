import MovieCard from "./components/MovieCard";
import MovieCardGrid from "./components/MovieCardGrid";
import NavBar from "./components/NavBar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieDetails from "./components/MovieDetails";
import "font-awesome/css/font-awesome.min.css";
import FavouriteMovie from "./components/FavouriteMovie";
import { moviesInfo } from "./data/MoviesInfo";
import { webSeriesInfo } from "./data/WebSeries";
function App() {
  return (
    <>
      <NavBar></NavBar>

      <Routes>
        <Route path="/" element={<MovieCardGrid data={moviesInfo} />} />
        <Route
          path="/webSeries"
          element={<MovieCardGrid data={webSeriesInfo} />}
        ></Route>
        <Route path="/movieDetail/:id/:type" element={<MovieDetails />} />
        <Route path="/favouriteMovie" element={<FavouriteMovie />} />
      </Routes>
    </>
  );
}

export default App;
