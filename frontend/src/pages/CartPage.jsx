import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

const formatPrice = (price) =>
  new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(price);

const API_URL = import.meta.env.VITE_API_URL || '';

const CartPage = () => {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ customerName: '', customerEmail: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    setLoading(true);
    setError('');
    try {
      const orderItems = items.map((i) => ({
        product: i._id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      }));

      await axios.post(`${API_URL}/api/orders`, {
        ...form,
        items: orderItems,
        total,
      });

      clearCart();
      setSuccess(true);
    } catch (err) {
      setError('Erro ao finalizar pedido. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="page">
        <div className="success-screen">
          <div className="success-icon">🎉</div>
          <h2>Pedido Confirmado!</h2>
          <p>Obrigado pela sua compra, <strong>{form.customerName}</strong>!</p>
          <p>Receberá uma confirmação em <strong>{form.customerEmail}</strong>.</p>
          <Link to="/" className="btn-primary">← Continuar a Comprar</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">O Meu Carrinho</h1>
        <p className="page-subtitle">
          {items.length === 0 ? 'O carrinho está vazio' : `${items.length} produto(s) selecionado(s)`}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="empty-cart">
          <span className="empty-cart-icon">🛒</span>
          <p>Ainda não adicionou nenhum produto.</p>
          <Link to="/" className="btn-primary">Ver Produtos</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-section">
            <div className="cart-items-list">
              {items.map((item) => (
                <CartItem key={item._id} item={item} />
              ))}
            </div>
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3 className="summary-title">Resumo do Pedido</h3>
              <div className="summary-rows">
                {items.map((i) => (
                  <div key={i._id} className="summary-row">
                    <span>{i.name} × {i.quantity}</span>
                    <span>{formatPrice(i.price * i.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-divider"></div>
              <div className="summary-total">
                <span>Total</span>
                <span className="total-price">{formatPrice(total)}</span>
              </div>

              <form className="checkout-form" onSubmit={handleCheckout}>
                <h4 className="checkout-title">Dados para Entrega</h4>
                <input
                  className="checkout-input"
                  type="text"
                  name="customerName"
                  placeholder="Nome completo"
                  value={form.customerName}
                  onChange={handleChange}
                  required
                />
                <input
                  className="checkout-input"
                  type="email"
                  name="customerEmail"
                  placeholder="Email"
                  value={form.customerEmail}
                  onChange={handleChange}
                  required
                />
                {error && <p className="form-error">{error}</p>}
                <button className="btn-checkout" type="submit" disabled={loading}>
                  {loading ? 'A processar...' : '✓ Finalizar Compra'}
                </button>
              </form>
            </div>

            <Link to="/" className="btn-continue">← Continuar a Comprar</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
