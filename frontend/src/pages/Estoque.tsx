import { useState, useEffect } from 'react'

interface Produto {
  id: number
  nome: string
  categoria: string
  precoCompra: number
  precoVenda: number
  quantidadeMinima: number
}

function Estoque() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [estoque, setEstoque] = useState<{ [key: number]: number }>({})

  useEffect(() => {
    const produtosSalvos = localStorage.getItem('produtos')
    if (produtosSalvos) setProdutos(JSON.parse(produtosSalvos))

    const estoqueSalvo = localStorage.getItem('estoque')
    if (estoqueSalvo) setEstoque(JSON.parse(estoqueSalvo))
  }, [])

  // Classifica a situação do produto pelo estoque
  function getSituacao(produto: Produto) {
    const quantidade = estoque[produto.id] || 0
    if (quantidade === 0) return 'sem-estoque'
    if (quantidade <= produto.quantidadeMinima) return 'baixo'
    return 'normal'
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Controle de Estoque</h2>

      {/* Cards de resumo */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Total de Produtos</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">{produtos.length}</h3>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Produtos em Baixa</p>
          <h3 className="text-4xl font-bold text-yellow-500 mt-2">
            {produtos.filter((p) => getSituacao(p) === 'baixo').length}
          </h3>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Sem Estoque</p>
          <h3 className="text-4xl font-bold text-red-500 mt-2">
            {produtos.filter((p) => getSituacao(p) === 'sem-estoque').length}
          </h3>
        </div>
      </div>

      {/* Tabela de estoque */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Posição do Estoque</h3>

        {produtos.length === 0 ? (
          <p className="text-gray-400 text-center py-8">Nenhum produto cadastrado ainda.</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="pb-3 text-gray-600">Produto</th>
                <th className="pb-3 text-gray-600">Categoria</th>
                <th className="pb-3 text-gray-600">Qtd. Atual</th>
                <th className="pb-3 text-gray-600">Qtd. Mínima</th>
                <th className="pb-3 text-gray-600">Situação</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => {
                const quantidade = estoque[produto.id] || 0
                const situacao = getSituacao(produto)

                return (
                  <tr key={produto.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 font-medium text-gray-800">{produto.nome}</td>
                    <td className="py-3 text-gray-600">{produto.categoria}</td>
                    <td className="py-3 font-bold text-gray-800">{quantidade}</td>
                    <td className="py-3 text-gray-600">{produto.quantidadeMinima}</td>
                    <td className="py-3">
                      {situacao === 'normal' && (
                        <span className="bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full text-sm">
                          ✅ Normal
                        </span>
                      )}
                      {situacao === 'baixo' && (
                        <span className="bg-yellow-100 text-yellow-700 font-semibold px-3 py-1 rounded-full text-sm">
                          ⚠️ Baixo
                        </span>
                      )}
                      {situacao === 'sem-estoque' && (
                        <span className="bg-red-100 text-red-700 font-semibold px-3 py-1 rounded-full text-sm">
                          ❌ Sem Estoque
                        </span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Estoque