import ProdutoCard from "./ProdutoCard";

function ListaProdutos({
  produtos,
  excluirProduto,
  editarProduto,
  limparLista
}) {
  return (
    <div className="lista-produtos">
      <h2>Produtos cadastrados ({produtos.length})</h2>

      <button onClick={limparLista}>
        Limpar Lista
      </button>

      {produtos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        produtos.map((produto) => (
          <ProdutoCard
            key={produto.id}
            produto={produto}
            excluirProduto={excluirProduto}
            editarProduto={editarProduto}
            id={produto.id}
          />
        ))
      )}
    </div>
  );
}

export default ListaProdutos;