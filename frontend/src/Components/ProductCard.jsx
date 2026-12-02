import { Link } from 'react-router-dom';
import './ProductCard.css';

export function ProductCard({ producto }) {
  return (
    <div className="card">
      <div>
        <h3 className="card-title">{producto.nombre}</h3>
        <p className="card-price">${producto.precio}</p>
        <p className="card-description">{producto.descripcion}</p>
      </div>
      <Link to={`/producto/${producto.id}`} className="card-link">
        Ver Detalle
      </Link>
    </div>
  );
}