const db = require('../data/database');

function listar() {
  return db.prepare('SELECT id, nome, preco FROM products ORDER BY id').all();
}

function buscarPorId(id) {
  return db.prepare('SELECT id, nome, preco FROM products WHERE id = ?').get(id) || null;
}

function inserir(nome, preco) {
  const resultado = db.prepare('INSERT INTO products (nome, preco) VALUES (?, ?)').run(nome, preco);
  return buscarPorId(resultado.lastInsertRowid);
}

function atualizar(id, nome, preco) {
  db.prepare('UPDATE products SET nome = ?, preco = ? WHERE id = ?').run(nome, preco, id);
  return buscarPorId(id);
}

function excluir(id) {
  const resultado = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  return resultado.changes > 0;
}

module.exports = { listar, buscarPorId, inserir, atualizar, excluir };
