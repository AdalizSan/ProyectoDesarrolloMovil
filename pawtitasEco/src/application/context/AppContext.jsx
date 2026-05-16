import { createContext, useReducer, useCallback } from 'react';
import { ProductRepository } from '../../infrastructure/repositories/productRepository';
import { OrderRepository } from '../../infrastructure/repositories/orderRepository';
import { ChatRepository } from '../../infrastructure/repositories/chatRepository';
import { GetProducts } from '../../domain/usecases/GetProducts';
import { CreateOrder } from '../../domain/usecases/CreateOrder';
import { SendMessage } from '../../domain/usecases/SendMessage';
import { GetSalesReport } from '../../domain/usecases/GetSalesReport';
import { Cart } from '../../domain/entities/Cart';

// Contexto
export const AppContext = createContext();

// Estado inicial
const initialState = {
  cart: new Cart(),
  products: [],
  orders: [],
  messages: [],
  salesReport: null,
  currentUser: { id: 'cust1', name: 'Cliente Demo' },
  isLoading: false,
  error: null,
};

// Reductor
function appReducer(state, action) {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    case 'ADD_TO_CART':
      state.cart.addItem(action.payload.product, action.payload.quantity);
      return { ...state, cart: new Cart(state.cart.items) };
    case 'REMOVE_FROM_CART':
      state.cart.removeItem(action.payload);
      return { ...state, cart: new Cart(state.cart.items) };
    case 'CLEAR_CART':
      state.cart.clear();
      return { ...state, cart: new Cart() };
    case 'SET_ORDERS':
      return { ...state, orders: action.payload };
    case 'ADD_ORDER':
      return { ...state, orders: [...state.orders, action.payload] };
    case 'SET_MESSAGES':
      return { ...state, messages: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_SALES_REPORT':
      return { ...state, salesReport: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_CURRENT_USER':
      return { ...state, currentUser: action.payload };
    default:
      return state;
  }
}

// Provider
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Inicializar repositorios y casos de uso
  const productRepo = new ProductRepository();
  const orderRepo = new OrderRepository();
  const chatRepo = new ChatRepository();
  const getProductsUseCase = new GetProducts(productRepo);
  const createOrderUseCase = new CreateOrder(orderRepo, productRepo);
  const sendMessageUseCase = new SendMessage(chatRepo);
  const getSalesReportUseCase = new GetSalesReport(orderRepo);

  // Acciones
  const loadProducts = useCallback((filters = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const products = getProductsUseCase.execute(filters);
      dispatch({ type: 'SET_PRODUCTS', payload: products });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const addToCart = useCallback((product, quantity = 1) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity } });
  }, []);

  const removeFromCart = useCallback((productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const checkout = useCallback(() => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const order = createOrderUseCase.execute(state.currentUser.id, state.cart.items);
      dispatch({ type: 'ADD_ORDER', payload: order });
      dispatch({ type: 'CLEAR_CART' });
      return order;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.currentUser.id, state.cart.items]);

  const sendMessage = useCallback((receiverId, content) => {
    try {
      const message = sendMessageUseCase.execute(state.currentUser.id, receiverId, content);
      dispatch({ type: 'ADD_MESSAGE', payload: message });
      return message;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  }, [state.currentUser.id]);

  const loadConversation = useCallback((otherUserId) => {
    try {
      const messages = sendMessageUseCase.getConversation(state.currentUser.id, otherUserId);
      dispatch({ type: 'SET_MESSAGES', payload: messages });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  }, [state.currentUser.id]);

  const loadSalesReport = useCallback((vendorId) => {
    try {
      const report = getSalesReportUseCase.getOrderStats(vendorId);
      dispatch({ type: 'SET_SALES_REPORT', payload: report });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  }, []);

  const value = {
    ...state,
    loadProducts,
    addToCart,
    removeFromCart,
    clearCart,
    checkout,
    sendMessage,
    loadConversation,
    loadSalesReport,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
