import { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../application/context/AppContext';
import { MainLayout } from '../layouts/MainLayout';
import { ProductCard } from '../components/ProductCard';

export function Products() {
  const { products, loadProducts } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === selectedCategory));
    }
  }, [products, selectedCategory]);

  const categories = ['all', ...new Set(products.map(p => p.category))];

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-6">Todos nuestros productos</h1>
        
        {/* Filtros */}
        <div className="mb-6 flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-outline'}`}
            >
              {cat === 'all' ? 'Todos' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No hay productos en esta categoría.</p>
        </div>
      )}
    </MainLayout>
  );
}
