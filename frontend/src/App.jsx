import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<ProductsPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>© 2024 ShopCart — Lemos Gomes Luis · João Mbiavanga · Vicente Barato · Garcia Mbala Domingos</p>
        </footer>
      </Router>
    </CartProvider>
  );
}

export default App;
