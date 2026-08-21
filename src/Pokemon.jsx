import { useState, useEffect } from "react";

function Pokemon(props) {
    const { id, name, image } = props;
    
    return (
        <div className="pokemon-card">
            <p>ID : {id}</p>
            <p>NAME : {name}</p>
            <img src={image} alt={name} />
        </div>
    );
}

export default Pokemon;