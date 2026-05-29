import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

export const useProducts = (filters = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (filters.category) params.append('category', filters.category);
        if (filters.search) params.append('search', filters.search);

        const { data } = await axios.get(`${API_URL}/api/products?${params}`);
        setProducts(data.data);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar produtos. Verifique se o servidor está a correr.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters.category, filters.search]);

  return { products, loading, error };
};
