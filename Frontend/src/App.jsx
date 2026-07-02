import { useState, useEffect } from "react";
import "./App.css";

import FormularioProduto from "./components/FormularioProduto";
import ListaProdutos from "./components/ListaProdutos";

function App() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [categoria, setCategoria] = useState("");
  const [produtos, setProdutos] = useState([]);
  const [produtoEditando, setProdutoEditando] = useState(null);

  useEffect(() => {
    buscarProdutos();
  }, []);

  async function buscarProdutos() {
    const resposta = await fetch("http://localhost:3000/produtos");
    const dados = await resposta.json();
    setProdutos(dados);
  }

  async function cadastrarProduto() {
    if (!nome.trim() || !preco || !categoria.trim()) {
      alert("Preencha todos os campos!");
      return;
    }

    if (Number(preco) <= 0) {
      alert("O preço deve ser maior que zero");
      return;
    }

    if (produtoEditando) {
      const produtoAtualizado = {
        nome,
        preco: Number(preco),
        categoria
      };

      const resposta = await fetch(
        `http://localhost:3000/produtos/${produtoEditando.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(produtoAtualizado)
        }
      );

      const dadosAtualizados = await resposta.json();

      const novaLista = produtos.map((produto) =>
        produto.id === produtoEditando.id ? dadosAtualizados : produto
      );

      setProdutos(novaLista);
      setProdutoEditando(null);
      setNome("");
      setPreco("");
      setCategoria("");
      return;
    }

    const novoProduto = {
      nome,
      preco: Number(preco),
      categoria
    };

    const resposta = await fetch("http://localhost:3000/produtos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novoProduto)
    });

    const produtoCadastrado = await resposta.json();

    setProdutos([...produtos, produtoCadastrado]);

    setNome("");
    setPreco("");
    setCategoria("");
  }

  async function excluirProduto(id) {
    await fetch(`http://localhost:3000/produtos/${id}`, {
      method: "DELETE"
    });

    const novaLista = produtos.filter((produto) => produto.id !== id);
    setProdutos(novaLista);
  }

  function editarProduto(produto) {
    setProdutoEditando(produto);
    setNome(produto.nome);
    setPreco(produto.preco);
    setCategoria(produto.categoria);
  }

  function limparLista() {
    setProdutos([]);
  }

  return (
    <div className="container">
      <h1>Cadastro de Produtos</h1>

      <FormularioProduto
        nome={nome}
        setNome={setNome}
        preco={preco}
        setPreco={setPreco}
        categoria={categoria}
        setCategoria={setCategoria}
        cadastrarProduto={cadastrarProduto}
        produtoEditando={produtoEditando}
      />

      <ListaProdutos
        produtos={produtos}
        excluirProduto={excluirProduto}
        editarProduto={editarProduto}
        limparLista={limparLista}
      />
    </div>
  );
}

export default App;