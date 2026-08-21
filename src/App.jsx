import { useState, useEffect } from 'react';
import './App.css'
import Pokemon from './Pokemon.jsx';

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100&offset=0');
      const data = await response.json();
      const pokemonList = data.results.map((pokemon, index) => ({
        id: index + 1,
        name: pokemon.name,
        url: pokemon.url
      }));
      setPokemons(pokemonList);
    };
    fetchPokemons();
  }, []);

  return (
    <>
      <h1>POKÉDEX</h1>
      <div className="pokemon-grid">
        {pokemons.map((p, i) => {
          return <Pokemon 
            key={i} 
            id={i + 1} 
            name={p.name}
            image={images[i + 1]}
          />
        })}
      </div>
    </>
  );
}

export default App;