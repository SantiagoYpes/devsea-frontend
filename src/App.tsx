import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home/Home'
import Productos from './pages/products/Productos'
import Facturas from './pages/invoices/Facturas'
import Usuarios from './pages/users/Usuarios'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/facturas"  element={<Facturas />} />
        <Route path="/usuarios"  element={<Usuarios />} />
      </Routes>
    </BrowserRouter>
  )
}
