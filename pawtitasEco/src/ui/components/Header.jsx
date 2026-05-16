import { useContext } from 'react';
import { AppContext } from '../../application/context/AppContext';
import { Link } from 'react-router-dom';

export function Header() {
  const { cart, currentUser } = useContext(AppContext);

  return (
    <header className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🐾</span>
            <Link to="/" className="text-2xl font-bold hover:opacity-90">
              PawTitas Eco
            </Link>
          </div>
          
          <nav className="hidden md:flex gap-6">
            <Link to="/" className="hover:opacity-80 transition">Inicio</Link>
            <Link to="/products" className="hover:opacity-80 transition">Productos</Link>
            <Link to="/chat" className="hover:opacity-80 transition">Chat</Link>
            <Link to="/dashboard" className="hover:opacity-80 transition">Dashboard</Link>
          </nav>

          <div className="flex items-center gap-4">
            <span className="text-sm">Hola, {currentUser.name}</span>
            <Link to="/cart" className="relative">
              <span className="text-2xl">🛒</span>
              {cart.items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {cart.items.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
