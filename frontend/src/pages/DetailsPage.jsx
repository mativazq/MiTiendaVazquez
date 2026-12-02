import { useParams, Link } from 'react-router-dom';
import { productos } from '../data/Productos';
import './DetailsPage.css';

export function DetailsPage() {
  const { id } = useParams();
  const producto = productos.find((p) => p.id === parseInt(id, 10));

  if (!producto) {
    return (
      <div className="detalle-container">
        <h2>Producto no encontrado</h2>
        <Link to="/" className="detalle-back-link">Volver al Catálogo</Link>
      </div>
    );
  }

  return (
    <div className="detalle-container">
      <h2 className="detalle-title">{producto.nombre}</h2>
      <p><strong>Código de Identificación:</strong> #{producto.id}</p>
      <p className="detalle-price">Precio: ${producto.precio}</p>
      <p><strong>Descripción detallada:</strong> {producto.descripcion}</p>
      <hr className="detalle-divider" />
      <Link to="/" className="detalle-back-link">
        ← Volver al Catálogo
      </Link>
    </div>
  );
}