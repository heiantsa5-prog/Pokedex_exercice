import { useState, useEffect } from "react";

function Pokemon(props) {
    const {id, name } = props;
     const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
    
    return (
        <div>
            <p>ID : {id}</p>
            <p>NAME : {name}</p>
            <img src={imageUrl} alt={name} />
        </div>
    );
}

export default Pokemon;