
import React, {useState, useEffect} from "react"; //{} --> denotes named import
import "../styles.css";
import MovieCard from "./MovieCard";

export default function MoviesGrid({movies, watchlist, toggleWatchList}){ //{} --> destructuring
    // const [movies, setMovies] = useState([]); //move to App.js
    const [searchTerm, setSearchTerm] = useState("");
    const [genre, setGenre] = useState("All Genres");
    const [rating, setRating] = useState("All");
    // const m  = ['a','b','c']; //fake movies (let's see we get them from our DB/JSON)
    //How can we put them into our state variable? --> useEffect 

    // useEffect(()=>{
    //     // const m  = ['a','b','c'];
    //     // setMovies(m);

    //     //since movies.json is in public folder, we can fetch it directly
    //     fetch("movies.json")
    //     .then(response => response.json())
    //     .then(data=>setMovies(data));


    // }, []); //empty array means it will run only once

    //Event Handlers --> Trigger re-render when value of state changes
    const handleSearch = (e)=>{
        setSearchTerm(e.target.value);
        console.log("Re-render");
    }
    const handleGenreChange = (e)=>{
        setGenre(e.target.value);
        console.log("Re-render");
    }
    const handleRatingChange = (e)=>{
        setRating(e.target.value);   
        console.log("Re-render");
    }

    //Filter logic --> Create functions that return boolean values based on matches

    const matchesGenre = (movie, genre)=>{
        //will return true once selected genre is "All Genres" or the genre of the movie matches the selected genre
        return genre === "All Genres" || movie.genre.toLowerCase() === genre.toLowerCase();
    }

    const matchesSearchTerm = (movie, searchTerm)=>{
        //will return true if the movie title includes the search term
        return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    }

    const matchesRating = (movie, rating)=>{
        switch(rating){
            case "All":
                return true;
            case "Good":
                return movie.rating >= 8; // Returns true if rating is 8 or more, else false
            case "Ok":
                return movie.rating >= 5 && movie.rating < 8;
            case "Bad":
                return movie.rating < 5;
            default:
                return false;
        }             

    }    

    const filteredMovies = movies.filter((movie) => {
        return matchesGenre(movie, genre) && matchesRating(movie, rating) &&
         matchesSearchTerm(movie, searchTerm);
    });

    return(
        // <>
        //     {movies.length} 
        
        // </>
        <>
        <input type="text" placeholder="Search Movies" className="search-input " 
        value= {searchTerm} onChange={handleSearch}/>

        <div className="filter-bar">
            <div className="filter-slot">
                <label>Genre</label>
                <select className="filter-dropdown"value={genre} onChange={handleGenreChange}>
                    <option>All Genres</option>
                    <option>Action</option>
                    <option>Drama</option>
                    <option>Fantasy</option>
                    <option>Horror</option>
                </select>
               
            </div>
            <div className="filter-slot">
                <label>Rating</label>
                <select className="filter-dropdown" value={rating} onChange={handleRatingChange}>
                    <option>All</option>
                    <option>Good</option>
                    <option>Ok</option>
                    <option>Bad</option>
                </select>

            </div>
        </div>


        <div className="movies-grid">   

            { //we want to say that for every movie in the movies array create an html element (card)

                filteredMovies.map(movie =>(
                    //creating a movie card -->later we will refactor code to make it a sep component
                    // <div key={movie.id} className="movie-card">
                    //     <img src={`images/${movie.image}`} alt = {movies.title}/>
                    //     <div className="movie-card-info">
                    //         <h3 className="movie-card-title">{movie.title}</h3>
                    //         <p className="movie-card-genre">{movie.genre}</p>
                    //         <p className="movie-card-rating">{movie.rating}</p>
                    //     </div>

                    // </div> 
                    <MovieCard movie = {movie} key={movie.id} toggleWatchList={toggleWatchList} isWatchListed={watchlist.includes(movie.id)}></MovieCard>

                ) )
            }
        </div>
        </>
    );

}