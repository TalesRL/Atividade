const productRepository = require('../repositories/productRepository');

class ErroValidacao extends Error {}

function validarProduto(nome, preco) {
  if (typeof nome !== 'string' || nome === '') {
    throw new ErroValidacao('O nome do produto não pode ser vazio.');
  }
  if (nome.trim() === '') {
    throw new ErroValidacao('O nome do produto não pode conter apenas espaços em branco.');
  }
  if (typeof preco !== 'number' || !Number.isFinite(preco)) {
    throw new ErroValidacao('O preço deve ser um valor numérico válido.');
  }
  if (preco < 0) {
    throw new ErroValidacao('O preço não pode ser negativo.');
  }
}

function listar() {
  return productRepository.listar();
}

function buscarPorId(id) {
  if (!Number.isInteger(id)) {
    return null;
  }
  return productRepository.buscarPorId(id);
}

function cadastrar(dados) {
  const { nome, preco } = dados || {};
  validarProduto(nome, preco);
  return productRepository.inserir(nome.trim(), preco);
}

function atualizar(id, dados) {
  if (!buscarPorId(id)) {
    return null;
  }
  const { nome, preco } = dados || {};
  validarProduto(nome, preco);
  return productRepository.atualizar(id, nome.trim(), preco);
}

function excluir(id) {
  if (!Number.isInteger(id)) {
    return false;
  }
  return productRepository.excluir(id);
}

module.exports = { ErroValidacao, listar, buscarPorId, cadastrar, atualizar, excluir };
