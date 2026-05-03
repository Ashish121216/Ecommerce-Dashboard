interface CartErrorMessagesProps {
  cartError?: string;
  submitError?: string;
}

export const CartErrorMessages = ({
  cartError,
  submitError,
}: CartErrorMessagesProps) => {
  return (
    <>
      {cartError && (
        <div className="p-2 sm:p-3 bg-red-50 border border-red-200 rounded text-xs sm:text-sm text-red-800">
          {cartError}
        </div>
      )}
      {submitError && (
        <div className="p-2 sm:p-3 bg-red-50 border border-red-200 rounded text-xs sm:text-sm text-red-800">
          {submitError}
        </div>
      )}
    </>
  );
};
