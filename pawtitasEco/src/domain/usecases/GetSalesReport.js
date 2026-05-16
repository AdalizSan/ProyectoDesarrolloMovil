export class GetSalesReport {
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }

  execute(vendorId, startDate = null, endDate = null) {
    return this.orderRepository.getSalesData(vendorId, startDate, endDate);
  }

  getTopProducts(vendorId, limit = 10) {
    return this.orderRepository.getTopProducts(vendorId, limit);
  }

  getTotalSales(vendorId) {
    return this.orderRepository.getTotalSales(vendorId);
  }

  getOrderStats(vendorId) {
    const allOrders = this.orderRepository.getOrdersByVendorId(vendorId);
    return {
      total: allOrders.length,
      pending: allOrders.filter(o => o.status === 'pending').length,
      confirmed: allOrders.filter(o => o.status === 'confirmed').length,
      shipped: allOrders.filter(o => o.status === 'shipped').length,
      delivered: allOrders.filter(o => o.status === 'delivered').length,
    };
  }
}
