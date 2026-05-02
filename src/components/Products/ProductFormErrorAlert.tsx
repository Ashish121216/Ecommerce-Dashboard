interface ProductFormErrorAlertProps {
  message: string;
}

export const ProductFormErrorAlert = ({ message }: ProductFormErrorAlertProps) => {
  if (!message) return null;
  
  return (
    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
      <p className="text-red-800 font-medium">{message}</p>
    </div>
  );
};
