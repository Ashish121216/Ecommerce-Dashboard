import { Product, Order } from '../types';
import productsData from './products.json';
import ordersData from './orders.json';

// Initialize data
let products: Product[] = JSON.parse(JSON.stringify(productsData));
let orders: Order[] = JSON.parse(JSON.stringify(ordersData));

// Helper function to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const randomDelay = () => Math.random() * 500 + 300; // 300-800ms

// PRODUCTS API
export const productsAPI = {
  // Fetch all products
  getAll: async (): Promise<Product[]> => {
    await delay(randomDelay());
    return JSON.parse(JSON.stringify(products));
  },

  // Get product by ID
  getById: async (id: string): Promise<Product | null> => {
    await delay(randomDelay());
    return products.find(p => p.id === id) || null;
  },

  // Create product
  create: async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> => {
    await delay(randomDelay());
    const newProduct: Product = {
      ...product,
      id: String(Math.max(...products.map(p => parseInt(p.id))) + 1),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    products.push(newProduct);
    return newProduct;
  },

  // Update product
  update: async (id: string, updates: Partial<Product>): Promise<Product> => {
    await delay(randomDelay());
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    
    const updated: Product = {
      ...products[index],
      ...updates,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    products[index] = updated;
    return updated;
  },

  // Delete product (soft delete)
  delete: async (id: string): Promise<void> => {
    await delay(randomDelay());
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    
    products[index].status = 'inactive';
  },

  // Toggle product status
  toggleStatus: async (id: string): Promise<Product> => {
    await delay(randomDelay());
    const product = products.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    
    product.status = product.status === 'active' ? 'inactive' : 'active';
    product.updatedAt = new Date().toISOString().split('T')[0];
    return product;
  },
};

// ORDERS API
export const ordersAPI = {
  // Fetch all orders
  getAll: async (): Promise<Order[]> => {
    await delay(randomDelay());
    return JSON.parse(JSON.stringify(orders));
  },

  // Get order by ID
  getById: async (id: string): Promise<Order | null> => {
    await delay(randomDelay());
    return orders.find(o => o.id === id) || null;
  },

  // Create order
  create: async (order: Omit<Order, 'id' | 'createdAt'>): Promise<Order> => {
    await delay(randomDelay());
    const newOrder: Order = {
      ...order,
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    orders.push(newOrder);
    return newOrder;
  },

  // Update order status
  updateStatus: async (id: string, status: Order['status']): Promise<Order> => {
    await delay(randomDelay());
    const order = orders.find(o => o.id === id);
    if (!order) throw new Error('Order not found');
    
    order.status = status;
    return order;
  },

  // Get orders by status
  getByStatus: async (status: Order['status']): Promise<Order[]> => {
    await delay(randomDelay());
    return orders.filter(o => o.status === status);
  },
};

// Helper to reset data (for testing)
export const resetMockData = () => {
  products = JSON.parse(JSON.stringify(productsData));
  orders = JSON.parse(JSON.stringify(ordersData));
};
