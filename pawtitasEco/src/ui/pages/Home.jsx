import { useContext, useEffect } from 'react';
import { AppContext } from '../../application/context/AppContext';
import { MainLayout } from '../layouts/MainLayout';
import { SearchBar } from '../components/SearchBar';
import { formatPrice } from '../../utils/formatters';

export function Home() {
  const { products, loadProducts } = useContext(AppContext);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="mb-12">
        <div className="bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-lg shadow-lg p-12 text-white text-center">
          <h1 className="text-5xl font-bold mb-4"> Bienvenido a PawTitas Eco</h1>
          <p className="text-xl mb-6">
            Pañales de alta calidad, confort y responsabilidad ambiental para tus mascotas queridas
          </p>
          <div className="flex gap-4 justify-center">
            <button className="btn btn-lg btn-primary">Conoce más</button>
            <button className="btn btn-lg btn-outline text-white border-white hover:bg-white hover:text-green-600">
              Compra ahora
            </button>
          </div>
        </div>
      </section>

      {/* Acerca de nosotros */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-center">¿Qué es PawTitas Eco?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-base-100 shadow-md hover:shadow-lg transition">
            <div className="card-body">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="card-title">Sustentable</h3>
              <p>Pañales biodegradables y amigables con el ambiente para proteger a nuestras mascotas y el planeta.</p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-md hover:shadow-lg transition">
            <div className="card-body">
              <div className="text-4xl mb-4"></div>
              <h3 className="card-title">Confortable</h3>
              <p>Diseñados con materiales premium que garantizan máxima absorción y comodidad durante todo el día.</p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-md hover:shadow-lg transition">
            <div className="card-body">
              <div className="text-4xl mb-4">💚</div>
              <h3 className="card-title">Con amor</h3>
              <p>Cuidamos a tus mascotas como si fueran las nuestras, porque merecen lo mejor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Búsqueda */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-center">Encuentra lo que necesitas</h2>
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar onSearch={(term) => console.log('Buscando:', term)} />
        </div>
      </section>

      {/* Productos destacados */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Productos Destacados</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 6).map((product) => (
            <div key={product.id} className="card bg-base-100 shadow-lg hover:shadow-2xl transition-shadow h-full flex flex-col">
              <figure className="px-4 pt-4 h-32 flex items-center justify-center bg-gradient-to-br from-green-100 to-blue-100">
                <span className="text-6xl">{product.image}</span>
              </figure>
              <div className="card-body flex-1 flex flex-col">
                <h2 className="card-title text-lg">{product.name}</h2>
                <p className="text-sm text-gray-600 flex-1">{product.description}</p>
                <div className="text-2xl font-bold text-green-600">{formatPrice(product.price)}</div>
                <div className="card-actions justify-end mt-4">
                  <button className="btn btn-primary btn-sm">Agregar al carrito</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
