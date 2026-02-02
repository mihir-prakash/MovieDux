import logo from "./logo.svg";
import "./App.css";
import "./styles.css"; // Importing the styles.css file
import Header from "./components/Header"; // Importing the Header component
import Footer from "./components/Footer";
import MoviesGrid from "./components/MoviesGrid";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Watchlist from "./components/Watchlist";
import React, {useState, useEffect} from "react";
function App() {
  const [movies, setMovies] = useState([]);
  const [watchList, setWatchList] = useState([]);

  useEffect(()=>{
          // const m  = ['a','b','c'];
          // setMovies(m);
  
          //since movies.json is in public folder, we can fetch it directly
          fetch("movies.json")
          .then(response => response.json())
          .then(data=>setMovies(data));
  
  
      }, []); //empty array means it will run only once

      //function to add or remove movie from watchlist
  const toggleWatchList = (movieId)=>{
      //check if movieId is in watchlist
      setWatchList(prev => 
        prev.includes(movieId) ? prev.filter(id => id !== movieId) : [...prev, movieId]
      ); 
  }

  return (
    <div className="App">

      <div className="container">
        <Header></Header>
        <Router>
            <nav>
                <ul>
                    <li>
                        <Link to = '/'>Home</Link>
                    </li>
                    <li>
                        <Link to = '/watchlist'>Watchlist</Link>
                    </li>
                </ul>

            </nav>
            <Routes>
              <Route path = '/' element = {<MoviesGrid movies = {movies} watchlist = {watchList} toggleWatchList = {toggleWatchList}></MoviesGrid>}></Route>
              <Route path = '/watchlist' element = {<Watchlist movies = {movies} watchlist = {watchList} toggleWatchList = {toggleWatchList}></Watchlist>}></Route>
               
            </Routes>
        </Router> 
        {/* <MoviesGrid></MoviesGrid>  */} 
      </div>  
    
      <Footer></Footer>

      
    </div>
  );
}

export default App;
