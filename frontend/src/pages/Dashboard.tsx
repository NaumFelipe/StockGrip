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

function Dashboard() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [entradas, setEntradas] = useState<Movimentacao[]>([])
  const [saidas, setSaidas] = useState<Movimentacao[]>([])
  const [estoque, setEstoque] = useState<{ [key: number]: number }>({})

  useEffect(() => {
    const produtosSalvos = localStorage.getItem('produtos')
    if (produtosSalvos) setProdutos(JSON.parse(produtosSalvos))

    const entradasSalvas = localStorage.getItem('entradas')
    if (entradasSalvas) setEntradas(JSON.parse(entradasSalvas))

    const saidasSalvas = localStorage.getItem('saidas')
    if (saidasSalvas) setSaidas(JSON.parse(saidasSalvas))

    const estoqueSalvo = localStorage.getItem('estoque')
    if (estoqueSalvo) setEstoque(JSON.parse(estoqueSalvo))
  }, [])

  // Pega a data de hoje no formato brasileiro
  const hoje = new Date().toLocaleDateString('pt-BR')

  // Filtra entradas e saídas de hoje
  const entradasHoje = entradas.filter((e) => e.data === hoje)
  const saidasHoje = saidas.filter((s) => s.data === hoje)

  // Conta produtos com estoque abaixo do mínimo
  const produtosEmBaixa = produtos.filter((p) => {
    const quantidade = estoque[p.id] || 0
    return quantidade <= p.quantidadeMinima && quantidade > 0
  }).length

  // Conta produtos sem estoque
  const produtosSemEstoque = produtos.filter((p) => {
    return (estoque[p.id] || 0) === 0
  }).length

  // Últimas movimentações (entradas e saídas juntas, ordenadas por id)
  const ultimasMovimentacoes = [
    ...entradas.map((e) => ({ ...e, tipo: 'entrada' })),
    ...saidas.map((s) => ({ ...s, tipo: 'saida' })),
  ]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5)

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h2>
      <p className="text-gray-500 mb-6">Bem-vindo ao StockGrip — Mercado Agripino</p>

      {/* Cards de resumo */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Total de Produtos</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">{produtos.length}</h3>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Entradas Hoje</p>
          <h3 className="text-4xl font-bold text-green-500 mt-2">{entradasHoje.length}</h3>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Saídas Hoje</p>
          <h3 className="text-4xl font-bold text-red-500 mt-2">{saidasHoje.length}</h3>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500 text-sm">Produtos em Baixa</p>
          <h3 className="text-4xl font-bold text-yellow-500 mt-2">{produtosEmBaixa}</h3>
        </div>
      </div>

      {/* Segunda linha de cards */}
      <div className="grid grid-cols-2 gap-6 mb-8">

        {/* Alertas */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">⚠️ Alertas</h3>

          {produtosSemEstoque === 0 && produtosEmBaixa === 0 ? (
            <p className="text-green-600 bg-green-50 p-4 rounded-lg">
              ✅ Estoque em dia! Nenhum alerta no momento.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {produtosSemEstoque > 0 && (
                <div className="bg-red-50 text-red-700 p-4 rounded-lg">
                  ❌ <strong>{produtosSemEstoque} produto(s)</strong> sem estoque!
                </div>
              )}
              {produtosEmBaixa > 0 && (
                <div className="bg-yellow-50 text-yellow-700 p-4 rounded-lg">
                  ⚠️ <strong>{produtosEmBaixa} produto(s)</strong> com estoque abaixo do mínimo!
                </div>
              )}
            </div>
          )}
        </div>

        {/* Últimas movimentações */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">🕒 Últimas Movimentações</h3>

          {ultimasMovimentacoes.length === 0 ? (
            <p className="text-gray-400 text-center py-4">Nenhuma movimentação ainda.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {ultimasMovimentacoes.map((mov) => (
                <div key={mov.id} className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <div>
                    <p className="font-medium text-gray-800">{mov.produtoNome}</p>
                    <p className="text-sm text-gray-500">{mov.data}</p>
                  </div>
                  <span className={`font-semibold px-3 py-1 rounded-full text-sm ${
                    mov.tipo === 'entrada'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {mov.tipo === 'entrada' ? '+' : '-'}{mov.quantidade}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default Dashboard