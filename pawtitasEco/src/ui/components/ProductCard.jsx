import { useContext } from 'react';
import { AppContext } from '../../application/context/AppContext';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatters';

export function ProductCard({ product }) {
  const { addToCart } = useContext(AppContext);

  return (
    <div className="card bg-base-100 shadow-lg hover:shadow-2xl transition-shadow h-full flex flex-col">
      <figure className="px-4 pt-4 h-32 flex items-center justify-center bg-gradient-to-br from-green-100 to-blue-100">
        <span className="text-6xl">{product.image}</span>
      </figure>
      <div className="card-body flex-1 flex flex-col">
        <h2 className="card-title text-lg">{product.name}</h2>
        <p className="text-sm text-gray-600 flex-1">{product.description}</p>
        
        <div className="flex justify-between items-center mt-4">
          <div>
            <div className="text-2xl font-bold text-green-600">{formatPrice(product.price)}</div>
            <div className="text-sm">
              ⭐ {product.ratings}/5 | Stock: {product.stock}
            </div>
          </div>
        </div>

        <div className="card-actions justify-between mt-4">
          <button
            onClick={() => addToCart(product, 1)}
            className="btn btn-primary btn-sm flex-1"
          >
            Agregar 🛒
          </button>
          <Link to={`/product/${product.id}`} className="btn btn-ghost btn-sm">
            Ver detalles
          </Link>
        </div>
      </div>
    </div>
  );
}
