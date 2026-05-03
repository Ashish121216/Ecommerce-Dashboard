import { Product } from '../../types';
import { CartErrorMessages } from './CartErrorMessages';
import { CartItemsList } from './CartItemsList';
import { CartTotals } from './CartTotals';
import { CartActions } from './CartActions';

interface CartItem {
  productId: string;
  quantity: number;
  product?: Product;
}

interface CartSummaryProps {
  cartWithDetails: CartItem[];
  cartTotal: number;
  cartItemsCount: number;
  cartError?: string;
  submitError?: string;
  isSubmitting: boolean;
  isLoading: boolean;
  onRemoveItem: (productId: string) => void;
  onQuantityChange: (productId: string, quantity: number) => void;
  onClearCart: () => void;
}

export const CartSummary = ({
  cartWithDetails,
  cartTotal,
  cartItemsCount,
  cartError,
  submitError,
  isSubmitting,
  isLoading,
  onRemoveItem,
  onQuantityChange,
  onClearCart,
}: CartSummaryProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 sm:p-6 sticky top-6 space-y-3 sm:space-y-4">
      <h2 className="text-base sm:text-lg font-bold text-gray-900">Order Summary</h2>

      <CartErrorMessages cartError={cartError} submitError={submitError} />

      <CartItemsList
        cartWithDetails={cartWithDetails}
        onRemoveItem={onRemoveItem}
        onQuantityChange={onQuantityChange}
      />

      <CartTotals subtotal={cartTotal} />

      <CartActions
        isSubmitting={isSubmitting}
        isLoading={isLoading}
        cartItemsCount={cartItemsCount}
        onClearCart={onClearCart}
      />
    </div>
  );
};
