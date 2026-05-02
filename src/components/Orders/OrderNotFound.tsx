import { Link } from 'react-router-dom';

export const OrderNotFound = () => {
  return (
    <div className="bg-white rounded-lg shadow p-8 text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Order Not Found
      </h2>
      <p className="text-gray-600 mb-6">
        The order you're looking for doesn't exist or has been removed.
      </p>
      <Link
        to="/orders"
        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
      >
        Back to Orders
      </Link>
    </div>
  );
};
