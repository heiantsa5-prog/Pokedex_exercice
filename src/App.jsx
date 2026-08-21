import { useState, useEffect } from 'react';

import './App.css'
import Pokemon from './Pokemon.jsx';

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
      .then(response => response.json())
      .then(data => setPokemons(data.results))
  }, []);

  return (
    <>
      <h1>POKÉDEX</h1>
      {pokemons.map((p, i) => {
        return <Pokemon key = {i} id = {i + 1} name = {p.name}/>
      })}
    </>
  );
}

export default App
