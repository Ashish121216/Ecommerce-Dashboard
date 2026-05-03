import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  createProduct,
  updateProduct,
} from '../../store/slices/productsSlice';
import { Product } from '../../types';
import { getCategories } from '../../utils/dashboardUtils';
import { ProductFormHeader } from '../../components/Products/ProductFormHeader';
import { ProductFormErrorAlert } from '../../components/Products/ProductFormErrorAlert';
import { ProductNameField } from '../../components/Products/ProductNameField';
import { ProductCategoryField } from '../../components/Products/ProductCategoryField';
import { ProductPriceField } from '../../components/Products/ProductPriceField';
import { ProductStockField } from '../../components/Products/ProductStockField';
import { ProductRatingField } from '../../components/Products/ProductRatingField';
import { ProductStatusField } from '../../components/Products/ProductStatusField';
import { ProductFormButtons } from '../../components/Products/ProductFormButtons';
import { PRODUCTS_KEY } from '../../store';

export default function ProductForm() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;

  const products = useAppSelector((state) => state.products.items);
  const loading = useAppSelector((state) => state.products.loading);
  const categories = getCategories(products);

  const [formData, setFormData] = useState<
    Omit<Product, 'id' | 'createdAt' | 'updatedAt'>
  >({
    name: '',
    category: '',
    price: 0,
    stock: 0,
    status: 'active',
    rating: 3,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

// Load product data if editing
  useEffect(() => {
    if (isEdit && id) {
      const product = products.find((p) => p.id === id);
      if (product) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = product;
        setFormData(rest as typeof formData);
      }
    }
  }, [id, isEdit, products]);

  // Validation
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name || formData.name.length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (formData.stock < 0) {
      newErrors.stock = 'Stock cannot be negative';
    }

    if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 1 and 5';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      if (isEdit && id) {
        await dispatch(
          updateProduct({
            id,
            updates: formData,
          })
        ).unwrap()
      } else {
        await dispatch(createProduct(formData)).unwrap();
      }
      navigate('/products');
    } catch (error) {
      console.error('Error saving product:', error);
      setErrors({
        submit:
          error instanceof Error ? error.message : 'Failed to save product',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-2xl mx-auto">
      <ProductFormHeader isEdit={isEdit} />

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-4 sm:p-6 lg:p-8 mt-4 sm:mt-6">
        <ProductFormErrorAlert message={errors.submit || ''} />

        <ProductNameField
          value={formData.name}
          onChange={(name) => setFormData({ ...formData, name })}
          error={errors.name}
        />

        <ProductCategoryField
          value={formData.category}
          onChange={(category) => setFormData({ ...formData, category })}
          categories={categories}
          error={errors.category}
        />

        <ProductPriceField
          value={formData.price}
          onChange={(price) => setFormData({ ...formData, price })}
          error={errors.price}
        />

        <ProductStockField
          value={formData.stock}
          onChange={(stock) => setFormData({ ...formData, stock })}
          error={errors.stock}
        />

        <ProductRatingField
          value={formData.rating}
          onChange={(rating) => setFormData({ ...formData, rating })}
          error={errors.rating}
        />

        <ProductStatusField
          value={formData.status}
          onChange={(status) => setFormData({ ...formData, status })}
        />

        <ProductFormButtons
          isEdit={isEdit}
          isSubmitting={isSubmitting}
          isLoading={loading}
          onSubmit={(e: React.FormEvent) => handleSubmit(e)}
          onCancel={() => navigate('/products')}
        />
      </form>
    </div>
  );
}
