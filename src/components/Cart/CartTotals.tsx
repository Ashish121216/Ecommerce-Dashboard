interface CartTotalsProps {
  subtotal: number;
}

export const CartTotals = ({ subtotal }: CartTotalsProps) => {
  return (
    <div className="border-t pt-3 sm:pt-4 space-y-2 text-xs sm:text-sm">
      <div className="flex justify-between">
        <span className="text-gray-600">Subtotal</span>
        <span className="font-medium text-gray-900">
          ₹{Math.round(subtotal)}
        </span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">Shipping</span>
        <span className="font-medium text-gray-900">₹0</span>
      </div>
      <div className="flex justify-between text-base sm:text-lg font-bold border-t pt-2 sm:pt-3">
        <span>Total</span>
        <span className="text-blue-600">₹{Math.round(subtotal)}</span>
      </div>
    </div>
  );
};
