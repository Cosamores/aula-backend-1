/**
 * Model: nameModel.js
 * 
 * Responsável por lidar com os dados (nossa "Base de Dados").
 * Agora os dados ficam em MySQL.
 */

import { query } from "../config/db.js";

export const NameModel = {
  escola: "Thomaz Ribeiro de Lima",
  setEscola: (escola) => { return escola || "Jurandir"; },
  // Retorna todos os nomes
  findAll: async () => {
    const [rows] = await query("SELECT id, name FROM names ORDER BY id ASC");
    return rows;
  },

  // Adiciona um novo nome
  create: async (newName) => {
    const [result] = await query("INSERT INTO names (name) VALUES (?)", [newName]);
    return { id: result.insertId, name: newName };
  },

  // Remove um nome pelo id
  deleteById: async (id) => {
    const [result] = await query("DELETE FROM names WHERE id = ?", [id]);
    return result.affectedRows > 0;
  }
};
