interface OrderSummaryProps {
  total: number;
}

export const OrderSummary = ({ total }: OrderSummaryProps) => {
  return (
    <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
      <h4 className="font-bold text-gray-900">Order Summary</h4>

      <div className="flex justify-between text-sm">
        <span className="text-gray-600">Subtotal</span>
        <span className="text-gray-900">₹{total}</span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-gray-600">Shipping</span>
        <span className="text-gray-900">₹0</span>
      </div>

      <div className="flex justify-between text-lg font-bold border-t pt-3">
        <span>Total</span>
        <span className="text-blue-600">₹{total}</span>
      </div>
    </div>
  );
};
