function FormularioProduto({
  nome,
  setNome,
  preco,
  setPreco,
  categoria,
  setCategoria,
  cadastrarProduto,
  produtoEditando
}) {
  return (
    <div className="formulario">
      <input
        type="text"
        placeholder="Nome do produto"
        value={nome}
        onChange={(e) =>
          setNome(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(e) =>
          setPreco(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Categoria"
        value={categoria}
        onChange={(e) =>
          setCategoria(e.target.value)
        }
      />

      <button onClick={cadastrarProduto}>
        {produtoEditando ? "Atualizar" : "Cadastrar"}
      </button>
    </div>
  );
}

export default FormularioProduto;