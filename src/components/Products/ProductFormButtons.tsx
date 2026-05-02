interface ProductFormButtonsProps {
  isEdit: boolean;
  isSubmitting: boolean;
  isLoading: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export const ProductFormButtons = ({
  isEdit,
  isSubmitting,
  isLoading,
  onSubmit,
  onCancel,
}: ProductFormButtonsProps) => {
  return (
    <div className="flex gap-4">
      <button
        type="submit"
        disabled={isSubmitting || isLoading}
        onClick={onSubmit}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
      >
        {isSubmitting ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
      >
        Cancel
      </button>
    </div>
  );
};
