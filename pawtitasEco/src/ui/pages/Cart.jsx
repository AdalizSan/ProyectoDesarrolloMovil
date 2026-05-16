import { useContext } from 'react';
import { AppContext } from '../../application/context/AppContext';
import { MainLayout } from '../layouts/MainLayout';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatters';

export function Cart() {
  const { cart, removeFromCart, clearCart, checkout, isLoading } = useContext(AppContext);

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-8">🛒 Tu Carrito</h1>

      {cart.items.length === 0 ? (
        <div className="card bg-base-100 shadow-lg p-8 text-center">
          <p className="text-xl text-gray-600 mb-4">Tu carrito está vacío</p>
          <Link to="/products" className="btn btn-primary">
            Continuar comprando
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Productos */}
          <div className="lg:col-span-2">
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body">
                <h2 className="card-title mb-6">Productos en tu carrito</h2>
                
                {cart.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-4 border-b last:border-0">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-4xl">{item.image}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-gray-600">Cantidad: {item.quantity}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{formatPrice(item.price * item.quantity)}</div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="btn btn-sm btn-ghost text-red-600"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}

                <div className="mt-6">
                  <button
                    onClick={clearCart}
                    className="btn btn-outline btn-sm"
                  >
                    Vaciar carrito
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Resumen */}
          <div className="card bg-base-100 shadow-lg h-fit sticky top-4">
            <div className="card-body">
              <h2 className="card-title mb-4">Resumen de compra</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatPrice(cart.getTotalPrice())}</span>
                </div>
                <div className="flex justify-between">
                  <span>Envío:</span>
                  <span className="text-green-600">Gratis</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-green-600">{formatPrice(cart.getTotalPrice())}</span>
                </div>
              </div>

              <button
                onClick={checkout}
                disabled={isLoading}
                className="btn btn-primary w-full mt-6"
              >
                {isLoading ? 'Procesando...' : 'Proceder al pago'}
              </button>

              <Link to="/products" className="btn btn-ghost w-full mt-2">
                Seguir comprando
              </Link>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
