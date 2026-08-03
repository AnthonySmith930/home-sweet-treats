import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/Home'
import ProductsPage from './pages/Products'
import PrivacyPolicyPage from './pages/PrivacyPolicy'
import TermsOfServicePage from './pages/TermsOfService'
import ShippingReturnsPage from './pages/ShippingAndReturns'
import Layout from './components/Layout'

import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
        <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
      </Route>
    </Routes>
  )
}

export default App
