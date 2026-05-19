import { Link } from 'react-router-dom'

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-100">

      {/* Menu Lateral */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-green-400">StockGrip</h1>
          <p className="text-gray-400 text-sm mt-1">Mercado Agripino</p>
        </div>

        <nav className="flex flex-col p-4 gap-2">
          <Link to="/" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition">
            🏠 Dashboard
          </Link>
          <Link to="/mercadorias" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition">
            📦 Mercadorias
          </Link>
          <Link to="/entrada" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition">
            📥 Entrada
          </Link>
          <Link to="/saida" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition">
            📤 Saída
          </Link>
          <Link to="/estoque" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition">
            📊 Estoque
          </Link>
        </nav>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>

    </div>
  )
}

export default MainLayout