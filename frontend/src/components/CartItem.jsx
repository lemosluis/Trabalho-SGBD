import { useCart } from '../context/CartContext';

const formatPrice = (price) =>
  new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(price);

const CartItem = ({ item }) => {
  const { increment, decrement, removeItem } = useCart();

  return (
    <div className="cart-item">
      <img
        src={item.image || `https://placehold.co/80x80/1a1a2e/e0e0e0?text=P`}
        alt={item.name}
        className="cart-item-img"
        onError={(e) => { e.target.src = `https://placehold.co/80x80/1a1a2e/e0e0e0?text=P`; }}
      />
      <div className="cart-item-info">
        <h4 className="cart-item-name">{item.name}</h4>
        <span className="cart-item-category">{item.category}</span>
        <span className="cart-item-unit">{formatPrice(item.price)} / un.</span>
      </div>
      <div className="cart-item-controls">
        <div className="qty-controls">
          <button className="qty-btn" onClick={() => decrement(item._id)}>−</button>
          <span className="qty-num">{item.quantity}</span>
          <button className="qty-btn" onClick={() => increment(item._id)}>+</button>
        </div>
        <span className="cart-item-subtotal">{formatPrice(item.price * item.quantity)}</span>
        <button className="btn-remove" onClick={() => removeItem(item._id)}>🗑</button>
      </div>
    </div>
  );
};

export default CartItem;
