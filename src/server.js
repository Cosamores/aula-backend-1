/**
 * Server: server.js
 * 
 * Ponto de entrada que inicia o servidor.
 */

import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`-----------------------------------------`);
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Acesse http://localhost:${PORT}/api/names para ver os dados`);
  console.log(`-----------------------------------------`);
});
