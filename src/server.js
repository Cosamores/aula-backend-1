/**
 * Server: server.js
 * 
 * Ponto de entrada que inicia o servidor.
 */

import app from "./app.js";
import { initializeDatabase } from "./config/db.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`-----------------------------------------`);
      console.log(`Servidor rodando em http://localhost:${PORT}`);
      console.log(`Acesse http://localhost:${PORT}/api/names para ver os dados`);
      console.log(`-----------------------------------------`);
    });
  } catch (error) {
    console.error("Erro ao iniciar o servidor:", error.message);
    process.exit(1);
  }
};

startServer();
