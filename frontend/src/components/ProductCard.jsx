import { useCart } from '../context/CartContext';

const formatPrice = (price) =>
  new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(price);

const Stars = ({ rating }) => {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= Math.round(rating) ? 'star filled' : 'star'}>★</span>
      ))}
      <span className="rating-num">({rating})</span>
    </div>
  );
};

const ProductCard = ({ product }) => {
  const { addItem, items } = useCart();
  const inCart = items.find((i) => i._id === product._id);

  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img
          src={product.image || `https://placehold.co/400x300/1a1a2e/e0e0e0?text=${encodeURIComponent(product.name)}`}
          alt={product.name}
          className="product-img"
          onError={(e) => {
            e.target.src = `https://placehold.co/400x300/1a1a2e/e0e0e0?text=Produto`;
          }}
        />
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <Stars rating={product.rating} />
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <span className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
            {product.stock > 0 ? `${product.stock} em stock` : 'Esgotado'}
          </span>
        </div>
        <button
          className={`btn-add ${inCart ? 'in-cart' : ''}`}
          onClick={() => addItem(product)}
          disabled={product.stock === 0}
        >
          {inCart ? `✓ No Carrinho (${inCart.quantity})` : '+ Adicionar ao Carrinho'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
