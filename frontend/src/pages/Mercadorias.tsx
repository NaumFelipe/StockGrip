import { useState, useEffect } from 'react'

interface Produto {
  id: number
  nome: string
  categoria: string
  precoCompra: number
  precoVenda: number
  quantidadeMinima: number
}

function Mercadorias() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [nome, setNome] = useState('')
  const [categoria, setCategoria] = useState('')
  const [precoCompra, setPrecoCompra] = useState('')
  const [precoVenda, setPrecoVenda] = useState('')
  const [quantidadeMinima, setQuantidadeMinima] = useState('')

  useEffect(() => {
    const salvos = localStorage.getItem('produtos')
    if (salvos) {
      setProdutos(JSON.parse(salvos))
    }
  }, [])

  useEffect(() => {
    if (produtos.length > 0) {
      localStorage.setItem('produtos', JSON.stringify(produtos))
    }
  }, [produtos])

  function handleCadastrar() {
    if (!nome || !categoria || !precoCompra || !precoVenda) {
      alert('Preencha todos os campos obrigatórios!')
      return
    }

    const novoProduto: Produto = {
      id: Date.now(),
      nome,
      categoria,
      precoCompra: Number(precoCompra),
      precoVenda: Number(precoVenda),
      quantidadeMinima: Number(quantidadeMinima) || 0,
    }

    setProdutos([...produtos, novoProduto])
    setNome('')
    setCategoria('')
    setPrecoCompra('')
    setPrecoVenda('')
    setQuantidadeMinima('')
  }

  function handleExcluir(id: number) {
    const novaLista = produtos.filter((p) => p.id !== id)
    setProdutos(novaLista)
    localStorage.setItem('produtos', JSON.stringify(novaLista))
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Mercadorias</h2>

      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Cadastrar Produto</h3>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-sm text-gray-600">Nome do Produto *</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1"
              placeholder="Ex: Arroz 5kg"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Categoria *</label>
            <input
              type="text"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1"
              placeholder="Ex: Alimentos"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Preço de Compra *</label>
            <input
              type="number"
              value={precoCompra}
              onChange={(e) => setPrecoCompra(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1"
              placeholder="Ex: 25.00"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Preço de Venda *</label>
            <input
              type="number"
              value={precoVenda}
              onChange={(e) => setPrecoVenda(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1"
              placeholder="Ex: 35.00"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Quantidade Mínima</label>
            <input
              type="number"
              value={quantidadeMinima}
              onChange={(e) => setQuantidadeMinima(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1"
              placeholder="Ex: 10"
            />
          </div>
        </div>

        <button
          onClick={handleCadastrar}
          className="mt-4 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg transition"
        >
          Cadastrar Produto
        </button>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Produtos Cadastrados ({produtos.length})
        </h3>

        {produtos.length === 0 ? (
          <p className="text-gray-400 text-center py-8">Nenhum produto cadastrado ainda.</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="pb-3 text-gray-600">Nome</th>
                <th className="pb-3 text-gray-600">Categoria</th>
                <th className="pb-3 text-gray-600">Preço Compra</th>
                <th className="pb-3 text-gray-600">Preço Venda</th>
                <th className="pb-3 text-gray-600">Qtd. Mínima</th>
                <th className="pb-3 text-gray-600">Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 font-medium text-gray-800">{produto.nome}</td>
                  <td className="py-3 text-gray-600">{produto.categoria}</td>
                  <td className="py-3 text-gray-600">R$ {produto.precoCompra.toFixed(2)}</td>
                  <td className="py-3 text-gray-600">R$ {produto.precoVenda.toFixed(2)}</td>
                  <td className="py-3 text-gray-600">{produto.quantidadeMinima}</td>
                  <td className="py-3">
                    <button
                      onClick={() => handleExcluir(produto.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium transition"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Mercadorias