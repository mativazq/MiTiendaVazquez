import { useState, useEffect } from 'react';
import { ProductCard } from '../Components/ProductCard';
import './CatalogoPages.css';

export function CatalogoPage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

    fetch(`${apiUrl}/api/productos`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Error al obtener los productos desde el servidor');
        }
        return response.json();
      })
      .then((data) => {
        setProductos(data);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <p style={{ color: '#f7fafc' }}>Cargando catálogo desde el servidor...</p>;
  }

  if (error) {
    return <p style={{ color: '#fc8181' }}>Error: {error}</p>;
  }

  return (
    <div>
      <h2 className="catalogo-title">Catálogo de Productos</h2>
      <div className="catalogo-grid">
        {productos.map((prod) => (
          <ProductCard key={prod.id} producto={prod} />
        ))}
      </div>
    </div>
  );
}
