interface ProductFormErrorAlertProps {
  message: string;
}

export const ProductFormErrorAlert = ({ message }: ProductFormErrorAlertProps) => {
  if (!message) return null;
  
  return (
    <div className="mb-3 sm:mb-4 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg">
      <p className="text-xs sm:text-sm text-red-800 font-medium">{message}</p>
    </div>
  );
};
