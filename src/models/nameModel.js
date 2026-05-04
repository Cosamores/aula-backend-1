/**
 * Model: nameModel.js
 * 
 * Responsável por lidar com os dados (nossa "Base de Dados").
 * Por ser um exemplo didático, usaremos apenas um array em memória.
 */

let names = ["Ana", "Beto", "Carlos"];

export const NameModel = {
  // Retorna todos os nomes
  findAll: () => {
    return names;
  },

  // Adiciona um novo nome
  create: (newName) => {
    names.push(newName);
    return newName;
  },

  // Remove um nome pelo index (ou poderíamos usar o próprio valor)
  deleteByIndex: (index) => {
    if (index >= 0 && index < names.length) {
      const removed = names.splice(index, 1);
      return removed;
    }
    return null;
  }
};
