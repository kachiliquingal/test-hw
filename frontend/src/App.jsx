import { useEffect, useState } from "react";
import CharacterCard from "./components/CharacterCard";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    // Request to the backend, not directly to the original API.
    fetch("http://localhost:3000/api/rickandmorty/characters")
      .then((response) => response.json())
      .then((data) => setCharacters(data))
      .catch((error) => console.error("Error fetching characters:", error));
  }, []);

  return (
    <div>
      <h1>¡Hola Mundo!</h1>
      <p>Personajes cargados desde el backend:</p>

      <div
        style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
      >
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            name={character.name}
            image={character.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
