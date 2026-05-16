export class GetProducts {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  execute(filters = {}) {
    return this.productRepository.getAll(filters);
  }

  executeById(productId) {
    return this.productRepository.getById(productId);
  }

  executeByCategory(category) {
    return this.productRepository.getByCategory(category);
  }
}
