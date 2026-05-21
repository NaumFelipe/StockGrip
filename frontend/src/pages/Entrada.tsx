import { useState, useEffect } from 'react'

interface Produto {
  id: number
  nome: string
  categoria: string
  precoCompra: number
  precoVenda: number
  quantidadeMinima: number
}

interface Movimentacao {
  id: number
  produtoId: number
  produtoNome: string
  quantidade: number
  data: string
  observacao: string
}

function Entrada() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [entradas, setEntradas] = useState<Movimentacao[]>([])
  const [produtoId, setProdutoId] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [observacao, setObservacao] = useState('')

  // Carrega produtos e entradas do localStorage
  useEffect(() => {
    const produtosSalvos = localStorage.getItem('produtos')
    if (produtosSalvos) setProdutos(JSON.parse(produtosSalvos))

    const entradasSalvas = localStorage.getItem('entradas')
    if (entradasSalvas) setEntradas(JSON.parse(entradasSalvas))
  }, [])

  function handleRegistrar() {
    if (!produtoId || !quantidade) {
      alert('Selecione um produto e informe a quantidade!')
      return
    }

    // Busca o produto selecionado na lista
    const produto = produtos.find((p) => p.id === Number(produtoId))
    if (!produto) return

    const novaEntrada: Movimentacao = {
      id: Date.now(),
      produtoId: produto.id,
      produtoNome: produto.nome,
      quantidade: Number(quantidade),
      data: new Date().toLocaleDateString('pt-BR'),
      observacao,
    }

    const novasEntradas = [...entradas, novaEntrada]
    setEntradas(novasEntradas)
    localStorage.setItem('entradas', JSON.stringify(novasEntradas))

    // Atualiza o estoque
    const estoqueAtual = JSON.parse(localStorage.getItem('estoque') || '{}')
    estoqueAtual[produto.id] = (estoqueAtual[produto.id] || 0) + Number(quantidade)
    localStorage.setItem('estoque', JSON.stringify(estoqueAtual))

    setProdutoId('')
    setQuantidade('')
    setObservacao('')
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Entrada de Mercadorias</h2>

      {/* Formulário de entrada */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Registrar Entrada</h3>

        {produtos.length === 0 ? (
          <p className="text-yellow-600 bg-yellow-50 p-4 rounded-lg">
            ⚠️ Nenhum produto cadastrado. Cadastre produtos primeiro na tela de Mercadorias.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm text-gray-600">Produto *</label>
                <select
                  value={produtoId}
                  onChange={(e) => setProdutoId(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 mt-1"
                >
                  <option value="">Selecione um produto</option>
                  {produtos.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nome}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-600">Quantidade *</label>
                <input
                  type="number"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 mt-1"
                  placeholder="Ex: 50"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Observação</label>
                <input
                  type="text"
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 mt-1"
                  placeholder="Ex: Compra do fornecedor X"
                />
              </div>
            </div>

            <button
              onClick={handleRegistrar}
              className="mt-4 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg transition"
            >
              Registrar Entrada
            </button>
          </>
        )}
      </div>

      {/* Histórico de entradas */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Histórico de Entradas ({entradas.length})
        </h3>

        {entradas.length === 0 ? (
          <p className="text-gray-400 text-center py-8">Nenhuma entrada registrada ainda.</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="pb-3 text-gray-600">Produto</th>
                <th className="pb-3 text-gray-600">Quantidade</th>
                <th className="pb-3 text-gray-600">Data</th>
                <th className="pb-3 text-gray-600">Observação</th>
              </tr>
            </thead>
            <tbody>
              {entradas.map((entrada) => (
                <tr key={entrada.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 font-medium text-gray-800">{entrada.produtoNome}</td>
                  <td className="py-3">
                    <span className="bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full text-sm">
                      +{entrada.quantidade}
                    </span>
                  </td>
                  <td className="py-3 text-gray-600">{entrada.data}</td>
                  <td className="py-3 text-gray-500">{entrada.observacao || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Entrada