import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { createOrder } from '../../store/slices/ordersSlice';
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} from '../../store/slices/cartSlice';
import { Product } from '../../types';
import { PageHeader } from '../../components/PageHeader';
import { CustomerNameField } from '../../components/CustomerNameField';
import { ProductSelection } from '../../components/Products/ProductSelection';
import { CartSummary } from '../../components/Cart/CartSummary';

export default function CreateOrder() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const products = useAppSelector((state) => state.products.items);
  const cartItems = useAppSelector((state) => state.cart.items);
  const loading = useAppSelector((state) => state.orders.loading);

  const [customerName, setCustomerName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(
      (p) =>
        p.status === 'active' &&
        p.stock > 0 &&
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  // Get product details for cart
  const cartWithDetails = useMemo(
    () =>
      cartItems.map((item) => ({
        ...item,
        product: products.find((p) => p.id === item.productId),
      })),
    [cartItems, products]
  );

  // Calculate cart total
  const cartTotal = useMemo(() => {
    return cartWithDetails.reduce((sum, item) => {
      if (item.product) {
        return sum + item.quantity * item.product.price;
      }
      return sum;
    }, 0);
  }, [cartWithDetails]);

  // Helper to get cart item count
  const getCartItemCount = (productId: string) => {
    return cartItems.find((i) => i.productId === productId)?.quantity || 0;
  };

  // Handle add to cart
  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find((i) => i.productId === product.id);
    const maxQuantity = Math.min(
      5,
      product.stock - (existingItem?.quantity || 0)
    );

    if (maxQuantity > 0) {
      dispatch(addToCart({ productId: product.id, quantity: 1 }));
    }
  };

  // Handle quantity change
  const handleQuantityChange = (productId: string, newQuantity: number) => {
    const product = products.find((p) => p.id === productId);
    if (product && newQuantity > 0 && newQuantity <= product.stock) {
      dispatch(updateQuantity({ productId, quantity: newQuantity }));
    }
  };

  // Handle remove from cart
  const handleRemoveFromCart = (productId: string) => {
    dispatch(removeFromCart(productId));
  };

  // Validate and submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!customerName.trim()) {
      newErrors.customerName = 'Customer name is required';
    }

    if (cartItems.length === 0) {
      newErrors.cart = 'Please add at least one product to the order';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const orderItems = cartWithDetails.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.product?.price || 0,
      }));

      await dispatch(
        createOrder({
          items: orderItems,
          total: cartTotal,
          status: 'pending',
          customerName: customerName.trim(),
        })
      ).unwrap();

      // Clear cart and navigate
      dispatch(clearCart());
      navigate('/orders');
    } catch (error) {
      console.error('Failed to create order:', error);
      setErrors({
        submit:
          error instanceof Error ? error.message : 'Failed to create order',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create New Order"
        backLink="/orders"
      />

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Products Section */}
        <div className="lg:col-span-2 space-y-6">
          <CustomerNameField
            value={customerName}
            onChange={setCustomerName}
            error={errors.customerName}
          />

          <ProductSelection
            filteredProducts={filteredProducts}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onAddToCart={handleAddToCart}
            cartItemsCount={getCartItemCount}
          />
        </div>

        {/* Cart Section */}
        <div className="lg:col-span-1">
          <CartSummary
            cartWithDetails={cartWithDetails}
            cartTotal={cartTotal}
            cartItemsCount={cartItems.length}
            cartError={errors.cart}
            submitError={errors.submit}
            isSubmitting={isSubmitting}
            isLoading={loading}
            onRemoveItem={handleRemoveFromCart}
            onQuantityChange={handleQuantityChange}
            onClearCart={() => {
              if (cartItems.length > 0) {
                dispatch(clearCart());
              }
            }}
          />
        </div>
      </form>
    </div>
  );
}
