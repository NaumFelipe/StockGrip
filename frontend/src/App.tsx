import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/Dashboard'
import Mercadorias from './pages/Mercadorias'
import Entrada from './pages/Entrada'
import Saida from './pages/Saida'
import Estoque from './pages/Estoque'

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/mercadorias" element={<Mercadorias />} />
          <Route path="/entrada" element={<Entrada />} />
          <Route path="/saida" element={<Saida />} />
          <Route path="/estoque" element={<Estoque />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default App