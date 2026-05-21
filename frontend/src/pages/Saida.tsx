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

function Saida() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [saidas, setSaidas] = useState<Movimentacao[]>([])
  const [estoque, setEstoque] = useState<{ [key: number]: number }>({})
  const [produtoId, setProdutoId] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [observacao, setObservacao] = useState('')

  useEffect(() => {
    const produtosSalvos = localStorage.getItem('produtos')
    if (produtosSalvos) setProdutos(JSON.parse(produtosSalvos))

    const saidasSalvas = localStorage.getItem('saidas')
    if (saidasSalvas) setSaidas(JSON.parse(saidasSalvas))

    const estoqueSalvo = localStorage.getItem('estoque')
    if (estoqueSalvo) setEstoque(JSON.parse(estoqueSalvo))
  }, [])

  function handleRegistrar() {
    if (!produtoId || !quantidade) {
      alert('Selecione um produto e informe a quantidade!')
      return
    }

    const produto = produtos.find((p) => p.id === Number(produtoId))
    if (!produto) return

    const estoqueAtual = estoque[produto.id] || 0

    // Verifica se tem estoque suficiente
    if (Number(quantidade) > estoqueAtual) {
      alert(`Estoque insuficiente! Disponível: ${estoqueAtual} unidades.`)
      return
    }

    const novaSaida: Movimentacao = {
      id: Date.now(),
      produtoId: produto.id,
      produtoNome: produto.nome,
      quantidade: Number(quantidade),
      data: new Date().toLocaleDateString('pt-BR'),
      observacao,
    }

    const novasSaidas = [...saidas, novaSaida]
    setSaidas(novasSaidas)
    localStorage.setItem('saidas', JSON.stringify(novasSaidas))

    // Atualiza o estoque subtraindo a quantidade
    const novoEstoque = { ...estoque }
    novoEstoque[produto.id] = estoqueAtual - Number(quantidade)
    setEstoque(novoEstoque)
    localStorage.setItem('estoque', JSON.stringify(novoEstoque))

    setProdutoId('')
    setQuantidade('')
    setObservacao('')
  }

  // Mostra o estoque disponível do produto selecionado
  const estoqueDisponivel = produtoId ? (estoque[Number(produtoId)] || 0) : null

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Saída de Mercadorias</h2>

      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Registrar Saída</h3>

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

                {/* Mostra o estoque disponível ao selecionar um produto */}
                {estoqueDisponivel !== null && (
                  <p className="text-sm mt-1 font-medium text-blue-600">
                    Disponível em estoque: {estoqueDisponivel} unidades
                  </p>
                )}
              </div>

              <div>
                <label className="text-sm text-gray-600">Quantidade *</label>
                <input
                  type="number"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 mt-1"
                  placeholder="Ex: 10"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Observação</label>
                <input
                  type="text"
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 mt-1"
                  placeholder="Ex: Venda balcão"
                />
              </div>
            </div>

            <button
              onClick={handleRegistrar}
              className="mt-4 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-lg transition"
            >
              Registrar Saída
            </button>
          </>
        )}
      </div>

      {/* Histórico de saídas */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Histórico de Saídas ({saidas.length})
        </h3>

        {saidas.length === 0 ? (
          <p className="text-gray-400 text-center py-8">Nenhuma saída registrada ainda.</p>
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
              {saidas.map((saida) => (
                <tr key={saida.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 font-medium text-gray-800">{saida.produtoNome}</td>
                  <td className="py-3">
                    <span className="bg-red-100 text-red-700 font-semibold px-3 py-1 rounded-full text-sm">
                      -{saida.quantidade}
                    </span>
                  </td>
                  <td className="py-3 text-gray-600">{saida.data}</td>
                  <td className="py-3 text-gray-500">{saida.observacao || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Saida