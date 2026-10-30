import React, { useEffect, useState } from "react";

const API = '/api/produtos';

function App() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [tipoMensagem, setTipoMensagem] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [excluindoId, setExcluindoId] = useState(null);

  async function listarProdutos() {
    const resposta = await fetch(API);
    if (!resposta.ok) throw new Error('Não foi possível consultar os produtos.');
    const dados = await resposta.json();
    setProdutos(dados);
  }

  useEffect(() => {
    async function carregar() {
      try {
        await listarProdutos();
      } catch (erro) {
        setMensagem(erro.message);
        setTipoMensagem('erro');
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  async function cadastrarProduto(evento) {
    evento.preventDefault();
    setMensagem('');
    const valor = Number(preco);
    if (!nome.trim() || preco.trim() === '' || !Number.isFinite(valor) || valor < 0) {
      setMensagem('Preencha um nome e um preço válido.');
      setTipoMensagem('erro');
      return;
    }
    setSalvando(true);
    try {
      const resposta = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome: nome.trim(), preco: valor })
      });
      if (!resposta.ok) throw new Error('Não foi possível cadastrar o produto.');
      setNome('');
      setPreco('');
      await listarProdutos();
      setMensagem('Produto cadastrado com sucesso!');
      setTipoMensagem('sucesso');
    } catch (erro) {
      setMensagem(erro.message);
      setTipoMensagem('erro');
    } finally {
      setSalvando(false);
    }
  }

  async function excluirProduto(id) {
    if (!window.confirm('Deseja realmente excluir este produto?')) return;
    setExcluindoId(id);
    setMensagem('');
    try {
      const resposta = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (!resposta.ok) throw new Error('Não foi possível excluir o produto.');
      await listarProdutos();
      setMensagem('Produto excluído com sucesso!');
      setTipoMensagem('sucesso');
    } catch (erro) {
      setMensagem(erro.message);
      setTipoMensagem('erro');
    } finally {
      setExcluindoId(null);
    }
  }

  return (
    <main className="container">
      <header className="topo">
        <span className="etiqueta">API EXPRESS + REACT</span>
        <h1>Cadastro de produtos</h1>
        <p>Cadastre, consulte e exclua produtos de maneira simples.</p>
      </header>

      <section className="painel" aria-labelledby="titulo-cadastro">
        <h2 id="titulo-cadastro">Novo produto</h2>
        <form onSubmit={cadastrarProduto}>
          <label htmlFor="nome">Nome do produto</label>
          <input id="nome" value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex.: Teclado" required />
          <label htmlFor="preco">Preço (R$)</label>
          <input id="preco" type="number" min="0" step="0.01" value={preco} onChange={e => setPreco(e.target.value)} placeholder="Ex.: 120.00" required />
          <button type="submit" disabled={salvando}>{salvando ? 'Cadastrando...' : 'Cadastrar produto'}</button>
        </form>
      </section>

      {mensagem && <p className={`mensagem ${tipoMensagem}`} role="status">{mensagem}</p>}

      <section className="painel" aria-labelledby="titulo-lista">
        <div className="cabecalho-lista">
          <h2 id="titulo-lista">Produtos cadastrados</h2>
          <span className="contador">{produtos.length} produto(s)</span>
        </div>
        {carregando ? <p>Carregando produtos...</p> : produtos.length === 0 ? <p>Nenhum produto cadastrado.</p> : (
          <div className="tabela-scroll">
            <table>
              <thead><tr><th>ID</th><th>Nome</th><th>Preço</th><th>Ação</th></tr></thead>
              <tbody>
                {produtos.map(produto => (
                  <tr key={produto.id}>
                    <td>#{produto.id}</td>
                    <td>{produto.nome}</td>
                    <td>{Number(produto.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                    <td><button className="excluir" type="button" disabled={excluindoId === produto.id} onClick={() => excluirProduto(produto.id)}>{excluindoId === produto.id ? 'Excluindo...' : 'Excluir'}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
