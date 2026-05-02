import { useMemo } from 'react';
import { Product, Order } from '../types';

/**
 * Calculate dashboard summary statistics
 */
export const useDashboardStats = (products: Product[], orders: Order[]) => {
  return useMemo(() => {
    const totalProducts = products.length;
    const activeProducts = products.filter(p => p.status === 'active').length;
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const revenue = orders
      .filter(o => o.status === 'completed')
      .reduce((sum, order) => sum + order.total, 0);

    return {
      totalProducts,
      activeProducts,
      totalOrders,
      pendingOrders,
      revenue,
    };
  }, [products, orders]);
};

/**
 * Calculate orders per day for the last N days
 */
export const useOrdersPerDay = (orders: Order[], days: number = 7) => {
  return useMemo(() => {
    const data = [];
    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const count = orders.filter(o => o.createdAt === dateStr).length;
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

      data.push({
        date: dayName,
        orders: count,
        fullDate: dateStr,
      });
    }

    return data;
  }, [orders, days]);
};

/**
 * Calculate order status distribution
 */
export const useOrderStatusDistribution = (orders: Order[]) => {
  return useMemo(() => {
    const pending = orders.filter(o => o.status === 'pending').length;
    const completed = orders.filter(o => o.status === 'completed').length;
    const cancelled = orders.filter(o => o.status === 'cancelled').length;

    return [
      { name: 'Pending', value: pending, fill: '#f59e0b' },
      { name: 'Completed', value: completed, fill: '#10b981' },
      { name: 'Cancelled', value: cancelled, fill: '#ef4444' },
    ];
  }, [orders]);
};

/**
 * Get categories from products
 */
export const getCategories = (products: Product[]): string[] => {
  const categories = new Set(products.map(p => p.category));
  return Array.from(categories).sort();
};
