export class CreateOrder {
  constructor(orderRepository, productRepository) {
    this.orderRepository = orderRepository;
    this.productRepository = productRepository;
  }

  execute(customerId, cartItems) {
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return this.orderRepository.create(customerId, cartItems, totalAmount);
  }

  getOrderHistory(customerId) {
    return this.orderRepository.getOrdersByCustomerId(customerId);
  }
}
