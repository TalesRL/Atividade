const productService = require('../services/productService');

function tratarErro(erro, res) {
  if (erro instanceof productService.ErroValidacao) {
    return res.status(400).json({ mensagem: erro.message });
  }
  throw erro;
}

function listar(req, res) {
  res.status(200).json(productService.listar());
}

function buscarPorId(req, res) {
  const produto = productService.buscarPorId(Number(req.params.id));
  if (!produto) {
    return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  }
  res.status(200).json(produto);
}

function cadastrar(req, res) {
  try {
    const novoProduto = productService.cadastrar(req.body);
    res.status(201).json(novoProduto);
  } catch (erro) {
    tratarErro(erro, res);
  }
}

function atualizar(req, res) {
  try {
    const produto = productService.atualizar(Number(req.params.id), req.body);
    if (!produto) {
      return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    }
    res.status(200).json(produto);
  } catch (erro) {
    tratarErro(erro, res);
  }
}

function excluir(req, res) {
  const excluido = productService.excluir(Number(req.params.id));
  if (!excluido) {
    return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  }
  res.status(200).json({ mensagem: 'Produto excluído com sucesso.' });
}

module.exports = { listar, buscarPorId, cadastrar, atualizar, excluir };
