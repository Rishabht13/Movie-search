
import { useState } from 'react';
import './App.css';
import axios from 'axios';


export function App(){
  
  const [movies,setMovies] = useState("");

  const api = import.meta.env.VITE_API_KEY;

  

  function handleSearch(){

  }

  return(
    <div className="App">
      <input type="text" placeholder="Search for movies..." 
      value={movies}
      onChange={(e)=>{
        setMovies(e.target.value);
      }}

      />
      <button onClick={handleSearch}>Search</button>
    </div>
  )
}