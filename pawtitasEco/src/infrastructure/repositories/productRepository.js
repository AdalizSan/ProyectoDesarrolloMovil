import { ProductService } from '../services/productService';

export class ProductRepository {
  constructor() {
    this.service = new ProductService();
  }

  getAll(filters) {
    return this.service.getAll(filters);
  }

  getById(id) {
    return this.service.getById(id);
  }

  getByCategory(category) {
    return this.service.getByCategory(category);
  }

  getCategories() {
    return this.service.getCategories();
  }
}
