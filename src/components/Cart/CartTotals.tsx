interface CartTotalsProps {
  subtotal: number;
}

export const CartTotals = ({ subtotal }: CartTotalsProps) => {
  return (
    <div className="border-t pt-4 space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">Subtotal</span>
        <span className="font-medium text-gray-900">
          ₹{Math.round(subtotal)}
        </span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">Shipping</span>
        <span className="font-medium text-gray-900">₹0</span>
      </div>
      <div className="flex justify-between text-lg font-bold border-t pt-2">
        <span>Total</span>
        <span className="text-blue-600">₹{Math.round(subtotal)}</span>
      </div>
    </div>
  );
};
