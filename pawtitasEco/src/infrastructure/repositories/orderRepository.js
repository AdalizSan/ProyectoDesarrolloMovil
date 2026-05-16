import { OrderService } from '../services/orderService';

export class OrderRepository {
  constructor() {
    this.service = new OrderService();
  }

  create(customerId, items, totalAmount) {
    return this.service.create(customerId, items, totalAmount);
  }

  getOrdersByCustomerId(customerId) {
    return this.service.getOrdersByCustomerId(customerId);
  }

  getOrdersByVendorId(vendorId) {
    return this.service.getOrdersByVendorId(vendorId);
  }

  updateOrderStatus(orderId, status) {
    return this.service.updateOrderStatus(orderId, status);
  }

  getSalesData(vendorId, startDate, endDate) {
    return this.service.getSalesData(vendorId, startDate, endDate);
  }

  getTopProducts(vendorId, limit) {
    return this.service.getTopProducts(vendorId, limit);
  }

  getTotalSales(vendorId) {
    return this.service.getTotalSales(vendorId);
  }
}
