interface CartActionsProps {
  isSubmitting: boolean;
  isLoading: boolean;
  cartItemsCount: number;
  onClearCart: () => void;
}

export const CartActions = ({
  isSubmitting,
  isLoading,
  cartItemsCount,
  onClearCart,
}: CartActionsProps) => {
  return (
    <div className="space-y-2 sm:space-y-3 pt-3 sm:pt-4">
      <button
        type="submit"
        disabled={isSubmitting || isLoading || cartItemsCount === 0}
        className="w-full px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm sm:text-base"
      >
        {isSubmitting ? 'Creating...' : 'Create Order'}
      </button>
      <button
        type="button"
        onClick={onClearCart}
        disabled={cartItemsCount === 0}
        className="w-full px-3 sm:px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm sm:text-base"
      >
        Clear Cart
      </button>
    </div>
  );
};
