import { useState, useEffect } from 'react';
import './App.css'
import Pokemon from './Pokemon.jsx';

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [images, setImages] = useState({});

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100&offset=0');
        const data = await response.json();
        
        const pokemonList = data.results.map((pokemon, index) => ({
          id: index + 1,
          name: pokemon.name,
          url: pokemon.url
        }));
        setPokemons(pokemonList);
      } catch (error) {
        console.error('Erreur:', error);
      }
    };
    fetchPokemons();
  }, []);

  useEffect(() => {
    if (pokemons.length === 0) return;

    pokemons.forEach((pokemon) => {
      fetch(pokemon.url)
        .then(response => response.json())
        .then(data => {
          setImages(prev => ({
            ...prev,
            [pokemon.id]: data.sprites.front_default
          }));
        })
        .catch(error => console.error('Erreur image:', error));
    });
  }, [pokemons]);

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