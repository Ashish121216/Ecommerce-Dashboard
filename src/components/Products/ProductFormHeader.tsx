interface ProductFormHeaderProps {
  isEdit: boolean;
}

export const ProductFormHeader = ({ isEdit }: ProductFormHeaderProps) => {
  return (
    <h1 className="text-3xl font-bold text-gray-900 mb-6">
      {isEdit ? 'Edit Product' : 'Create Product'}
    </h1>
  );
};
