/**
 * Controller: nameController.js
 * 
 * Responsável por receber as requisições (req) e enviar as respostas (res).
 * Ele faz a ponte entre as Rotas e o Model.
 */

import { NameModel } from "../models/nameModel.js";

export const getAllNames = (req, res) => {
  const names = NameModel.findAll();
  res.status(200).json(names);
};

export const addName = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "O nome é obrigatório!" });
  }

  const createdName = NameModel.create(name);
  res.status(201).json({ message: "Nome adicionado com sucesso!", name: createdName });
};

export const deleteName = (req, res) => {
  const { index } = req.params;
  
  const removed = NameModel.deleteByIndex(parseInt(index));

  if (removed) {
    res.status(200).json({ message: "Nome removido com sucesso!" });
  } else {
    res.status(404).json({ message: "Nome não encontrado!" });
  }
};
