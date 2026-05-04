/**
 * App: app.js
 * 
 * Configurações principais do Express.
 */

import express from "express";
import cors from "cors";
import nameRoutes from "./routes/nameRoutes.js";

const app = express();

// Middlewares
app.use(cors()); // Permite que o Frontend acesse a API
app.use(express.json()); // Permite que o Express entenda JSON no corpo da requisição (req.body)

// Rotas
app.use("/api", nameRoutes);

// Rota raiz para teste
app.get("/", (req, res) => {
  res.send("API de Nomes está rodando! 🚀");
});

export default app;
