const path = require('path');
const Database = require('better-sqlite3');

const db = new Database(path.join(__dirname, 'produtos.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    preco REAL NOT NULL
  )
`);

module.exports = db;
