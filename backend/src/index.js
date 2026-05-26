const express = require("express");
const cors = require("cors");
const helloRoutes = require("./routes/hello.routes");
const rickAndMortyRoutes = require("./routes/rickandmorty.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors()); // It allows the frontend to communicate with the backend
app.use(express.json()); // It allows receiving data in JSON format

// Routes
app.use("/api/hello", helloRoutes);
app.use("/api/rickandmorty", rickAndMortyRoutes);
// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
