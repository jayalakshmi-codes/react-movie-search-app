import { useState } from "react";
import axios from "axios";
import MovieCard from "./MovieCard";

function MovieSearch(){

const [movie,setMovie] = useState("");
const [movies,setMovies] = useState([]);
const API_KEY="6a4da7a";

  const searchMovie = async () => {
     const response = await axios.get(
      `https://www.omdbapi.com/?s=${movie}&apikey=${API_KEY}`
       );

    setMovies(response.data.Search);  
  };

return(
    <div className="container">
        <h1>🎬 Movie Search App</h1>
        <div className="search-box">
            <input
             type="text"
             placeholder="Search movie..."
             onChange={(e)=>setMovie(e.target.value)}
            />
         <button onClick={searchMovie}>Search</button>
        </div>
    
     <div className="movie-grid">
          {movies && movies.map((m)=>(
            <MovieCard key={m.imdbID} movie={m}/>
            ))}
     </div>
   </div>
)
}
export default MovieSearch