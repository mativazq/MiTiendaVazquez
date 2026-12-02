import { productos } from '../data/Productos';
import { ProductCard } from '../Components/ProductCard';
import './CatalogoPages.css';

export function CatalogoPage() {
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