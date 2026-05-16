import { Product } from '../../domain/entities/Product';

const MOCK_PRODUCTS = [
  new Product(1, 'Pañales Premium XL', 'Pañales absorbentes para perros grandes, 60 piezas', 45.99, '🐾', 'XL', 50, 4.8),
  new Product(2, 'Pañales Mediano M', 'Pañales cómodos para perros medianos, 40 piezas', 32.99, '🐾', 'M', 75, 4.6),
  new Product(3, 'Pañales Pequeño S', 'Pañales ajustados para perros pequeños, 30 piezas', 24.99, '🐾', 'S', 100, 4.7),
  new Product(4, 'Pañales Gato', 'Pañales especiales para gatos, 20 piezas', 18.99, '😺', 'Gatos', 80, 4.5),
  new Product(5, 'Pañales Ecológicos', 'Pañales biodegradables y sustentables', 52.99, '♻️', 'Eco', 30, 4.9),
  new Product(6, 'Pañales Ultra Absorbentes', 'Máxima absorción, 12 horas protección', 58.99, '💧', 'Premium', 25, 4.9),
];

export class ProductService {
  getAll(filters = {}) {
    let filtered = [...MOCK_PRODUCTS];
    if (filters.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    if (filters.search) {
      filtered = filtered.filter(p => p.name.toLowerCase().includes(filters.search.toLowerCase()));
    }
    return filtered;
  }

  getById(id) {
    return MOCK_PRODUCTS.find(p => p.id === parseInt(id));
  }

  getByCategory(category) {
    return MOCK_PRODUCTS.filter(p => p.category === category);
  }

  getCategories() {
    return [...new Set(MOCK_PRODUCTS.map(p => p.category))];
  }
}
