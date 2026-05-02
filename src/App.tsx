import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { store, rehydrateStore } from './store';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { fetchProducts } from './store/slices/productsSlice';
import { fetchOrders } from './store/slices/ordersSlice';

import Dashboard from './pages/Dashboard';
import ProductsList from './pages/Products/ProductsList';
import ProductForm from './pages/Products/ProductForm';
import OrdersList from './pages/Orders/OrdersList';
import OrderDetails from './pages/Orders/OrderDetails';
import CreateOrder from './pages/Orders/CreateOrder';
import { NavBar } from './components/NavBar';

function AppContent() {
  const dispatch = useAppDispatch();
  const { items: products, loading: productsLoading } = useAppSelector(
    (state) => state.products
  );
  const { items: orders } = useAppSelector((state) => state.orders);
  useEffect(() => {
    rehydrateStore(store);
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
    if (orders.length === 0) {
      dispatch(fetchOrders());
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {productsLoading && (
          <div className="text-center py-8">
            <p className="text-gray-600">Loading...</p>
          </div>
        )}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<ProductsList />} />
          <Route path="/products/new" element={<ProductForm />} />
          <Route path="/products/:id/edit" element={<ProductForm />} />
          <Route path="/orders" element={<OrdersList />} />
          <Route path="/orders/:id" element={<OrderDetails />} />
          <Route path="/orders/create" element={<CreateOrder />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
