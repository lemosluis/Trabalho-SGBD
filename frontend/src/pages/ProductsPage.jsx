import { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['Todos', 'Electrónica', 'Vestuário', 'Casa', 'Desporto', 'Alimentação'];

const ProductsPage = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [inputVal, setInputVal] = useState('');

  const { products, loading, error } = useProducts({ category, search });

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(inputVal);
  };

  const handleCategory = (cat) => {
    setCategory(cat === 'Todos' ? '' : cat);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Nossos Produtos</h1>
        <p className="page-subtitle">Encontre tudo o que precisa num só lugar</p>
      </div>

      <div className="filters">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            className="search-input"
            type="text"
            placeholder="Pesquisar produtos..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
          <button className="btn-search" type="submit">Pesquisar</button>
          {search && (
            <button className="btn-clear" type="button" onClick={() => { setSearch(''); setInputVal(''); }}>
              ✕
            </button>
          )}
        </form>

        <div className="category-filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`cat-btn ${(cat === 'Todos' && !category) || cat === category ? 'active' : ''}`}
              onClick={() => handleCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>A carregar produtos...</p>
        </div>
      )}

      {error && (
        <div className="error-box">
          <p>⚠️ {error}</p>
          <p className="error-hint">Certifique-se que o backend está a correr em localhost:5000</p>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="empty-state">
          <p>😕 Nenhum produto encontrado.</p>
        </div>
      )}

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
