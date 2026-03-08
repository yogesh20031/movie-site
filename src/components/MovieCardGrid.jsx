import MovieCard from "./MovieCard";

const MovieCardGrid = (props) => {
  return (
    <div
      className="grid gap-5 bg-black text-white min-h-[calc(100vh-120px)] p-9
        grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
    >
      {props.data.map((movie) => (
        <MovieCard
          key={movie.id}
          id={movie.id}
          title={movie.title}
          img={movie.img}
          description={movie.description}
          type={movie.type}
        />
      ))}
    </div>
  );
};

export default MovieCardGrid;
