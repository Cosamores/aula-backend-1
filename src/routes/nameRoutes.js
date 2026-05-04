/**
 * Routes: nameRoutes.js
 * 
 * Define os caminhos (URLs) da nossa API.
 */

import express from "express";
import { getAllNames, addName, deleteName } from "../controllers/nameController.js";

const router = express.Router();

// Rota para pegar todos os nomes
router.get("/names", getAllNames);

// Rota para adicionar um nome
router.post("/names", addName);

// Rota para deletar um nome pelo índice
router.delete("/names/:index", deleteName);

export default router;
