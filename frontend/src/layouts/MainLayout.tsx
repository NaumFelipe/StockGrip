import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Package, PackagePlus, PackageMinus, BarChart3 } from 'lucide-react'

function MainLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  function isAtivo(path: string) {
    return location.pathname === path
  }

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/mercadorias', label: 'Mercadorias', icon: Package },
    { path: '/entrada', label: 'Entrada', icon: PackagePlus },
    { path: '/saida', label: 'Saída', icon: PackageMinus },
    { path: '/estoque', label: 'Estoque', icon: BarChart3 },
  ]

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Menu Lateral */}
      <aside className="w-64 bg-gray-950 text-white flex flex-col">

        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold text-green-400">StockGrip</h1>
          <p className="text-gray-500 text-sm mt-1">Mercado Agripino</p>
        </div>

        {/* Links do menu */}
        <nav className="flex flex-col p-4 gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const ativo = isAtivo(item.path)

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                  ativo
                    ? 'bg-green-500 text-gray-950 font-semibold'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon
                  size={20}
                  className={ativo ? 'text-gray-950' : 'text-green-400'}
                />
                {item.label}
              </Link>
            )
          })}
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