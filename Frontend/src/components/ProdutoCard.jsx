function ProdutoCard({ 
  produto, 
  excluirProduto, 
  editarProduto,
  id
}) {
  return (

    <div className="card-produto">
      <h3>{produto.nome}</h3>

      <p>
        <strong>Preço:</strong> R$ {Number(produto.preco).toFixed(2)}
      </p>

      <p>
        <strong>Categoria:</strong> {produto.categoria}
      </p>

      <button onClick={() => editarProduto(produto)}>
        Editar
      </button>

      <button onClick={() => excluirProduto(id)}>
      Excluir
      </button>
    </div>
  );
}

export default ProdutoCard;