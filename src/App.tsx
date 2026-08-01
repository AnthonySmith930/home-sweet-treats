import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/Home'
import ProductsPage from './pages/Products'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductsPage />} />
    </Routes>
  )
}

export default App
