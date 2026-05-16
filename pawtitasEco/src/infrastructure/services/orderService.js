import { Order } from '../../domain/entities/Order';

let MOCK_ORDERS = [
  new Order(1, 'cust1', [{ id: 1, name: 'Pañales Premium XL', price: 45.99, quantity: 2 }], 91.98, 'delivered', new Date('2026-05-01')),
  new Order(2, 'cust2', [{ id: 2, name: 'Pañales Mediano M', price: 32.99, quantity: 1 }], 32.99, 'shipped', new Date('2026-05-08')),
  new Order(3, 'cust1', [{ id: 3, name: 'Pañales Pequeño S', price: 24.99, quantity: 3 }], 74.97, 'confirmed', new Date('2026-05-09')),
  new Order(4, 'cust3', [{ id: 5, name: 'Pañales Ecológicos', price: 52.99, quantity: 1 }, { id: 4, name: 'Pañales Gato', price: 18.99, quantity: 2 }], 124.97, 'pending', new Date('2026-05-09')),
];

export class OrderService {
  create(customerId, items, totalAmount) {
    const id = MOCK_ORDERS.length + 1;
    const order = new Order(id, customerId, items, totalAmount);
    MOCK_ORDERS.push(order);
    return order;
  }

  getOrdersByCustomerId(customerId) {
    return MOCK_ORDERS.filter(o => o.customerId === customerId);
  }

  getOrdersByVendorId(vendorId) {
    return MOCK_ORDERS;
  }

  updateOrderStatus(orderId, status) {
    const order = MOCK_ORDERS.find(o => o.id === orderId);
    if (order) {
      order.status = status;
    }
    return order;
  }

  getSalesData(vendorId, startDate = null, endDate = null) {
    let filtered = MOCK_ORDERS;
    if (startDate) {
      filtered = filtered.filter(o => o.createdAt >= startDate);
    }
    if (endDate) {
      filtered = filtered.filter(o => o.createdAt <= endDate);
    }
    return filtered;
  }

  getTopProducts(vendorId, limit = 10) {
    const productCounts = {};
    MOCK_ORDERS.forEach(order => {
      order.items.forEach(item => {
        productCounts[item.id] = (productCounts[item.id] || 0) + item.quantity;
      });
    });
    return Object.entries(productCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([id, quantity]) => ({ id, quantity }));
  }

  getTotalSales(vendorId) {
    return MOCK_ORDERS.reduce((sum, order) => sum + order.totalAmount, 0);
  }
}
