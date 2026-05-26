const getCharacters = async (req, res) => {
    try {
        // Request to the external API
        const response = await fetch('https://rickandmortyapi.com/api/character');
        const data = await response.json();
        
        // Return only the list of characters (results) to our frontend
        res.json(data.results); 
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener los datos de Rick and Morty" });
    }
};

module.exports = { getCharacters };