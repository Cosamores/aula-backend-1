/**
 * Controller: nameController.js
 * 
 * Responsável por receber as requisições (req) e enviar as respostas (res).
 * Ele faz a ponte entre as Rotas e o Model.
 */

import { NameModel } from "../models/nameModel.js";


export const getEscola = (req, res) => {
  const escola = NameModel.setEscola();
  res.status(200).json(escola);

};

export const getAllNames = async (req, res) => {
  try {
    const names = await NameModel.findAll();
    res.status(200).json(names);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar nomes.", error: error.message });
  }
};

export const addName = async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "O nome é obrigatório!" });
  }

  try {
    const createdName = await NameModel.create(name);
    res.status(201).json({ message: "Nome adicionado com sucesso!", name: createdName });
  } catch (error) {
    res.status(500).json({ message: "Erro ao adicionar nome.", error: error.message });
  }
};

export const deleteName = async (req, res) => {
  const { id } = req.params;

  try {
    const removed = await NameModel.deleteById(Number(id));

    if (removed) {
      res.status(200).json({ message: "Nome removido com sucesso!" });
    } else {
      res.status(404).json({ message: "Nome não encontrado!" });
    }
  } catch (error) {
    res.status(500).json({ message: "Erro ao remover nome.", error: error.message });
  }
};
