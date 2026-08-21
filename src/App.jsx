import { useState, useEffect } from 'react';
import './App.css';
import Pokemon from './Pokemon.jsx';

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100&offset=0');
        const data = await response.json();
        
        const pokemonList = [];

        data.results.forEach(async (pokemon) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();

          pokemonList.push({
            id: details.id,
            name: details.name,
            image: details.sprites.front_default
          });

          if (pokemonList.length === data.results.length) {
            pokemonList.sort((a, b) => a.id - b.id);
            setPokemons(pokemonList.slice());
          }
        });

      } catch (error) {
        console.error('Erreur:', error);
      }
    };
    fetchPokemons();
  }, []);

  return (
    <>
      <h1>POKÉDEX</h1>
      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <Pokemon key={pokemon.id} id={pokemon.id} name={pokemon.name} image={pokemon.image} />
        ))}
      </div>
    </>
  );
}

export default App;