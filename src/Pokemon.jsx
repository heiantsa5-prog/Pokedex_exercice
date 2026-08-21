import { useState, useEffect } from "react";

function Pokemon(props) {
    const { id, name, image } = props;
    
    return (
        <div className="pokemon-card">
            <p>ID : {id}</p>
            <p>NAME : {name}</p>
            {image ? (
                <img src={image} alt={name} />
            ) : (
                <p>Chargement...</p>
            )}
        </div>
    );
}

export default Pokemon;