const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());

const produtos = [
  { id: 1, nome: 'Teclado', preco: 120.0 },
  { id: 2, nome: 'Mouse', preco: 65.9 },
  { id: 3, nome: 'Monitor', preco: 899.9 }
];
let proximoId = 4;

app.get('/api/produtos', (req, res) => {
  res.status(200).json(produtos);
});

app.get('/api/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find(p => p.id === id);
  if (!produto) {
    return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  }
  res.status(200).json(produto);
});

app.post('/api/produtos', (req, res) => {
  const { nome, preco } = req.body || {};
  if (typeof nome !== 'string' || !nome.trim() || typeof preco !== 'number' || !Number.isFinite(preco) || preco < 0) {
    return res.status(400).json({ mensagem: 'Informe um nome e um preço válido.' });
  }
  const novoProduto = { id: proximoId++, nome: nome.trim(), preco };
  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

app.put('/api/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find(p => p.id === id);
  if (!produto) {
    return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  }
  const { nome, preco } = req.body || {};
  if (typeof nome !== 'string' || !nome.trim() || typeof preco !== 'number' || !Number.isFinite(preco) || preco < 0) {
    return res.status(400).json({ mensagem: 'Informe um nome e um preço válido.' });
  }
  produto.nome = nome.trim();
  produto.preco = preco;
  res.status(200).json(produto);
});

app.delete('/api/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = produtos.findIndex(p => p.id === id);
  if (indice === -1) {
    return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  }
  produtos.splice(indice, 1);
  res.status(200).json({ mensagem: 'Produto excluído com sucesso.' });
});

// Depois de "npm run build", o Express também entrega o React.
const pastaFrontend = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(pastaFrontend)) {
  app.use(express.static(pastaFrontend));
  app.get(/^(?!\/api(?:\/|$)).*/, (req, res) => {
    res.sendFile(path.join(pastaFrontend, 'index.html'));
  });
}

app.listen(PORTA, () => {
  console.log(`Servidor executando na porta ${PORTA}`);
});
