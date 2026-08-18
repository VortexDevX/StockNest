import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, Image as ImageIcon, ImageOff, Save, PlusCircle, X } from 'lucide-react';
import api from '../api';

const initialForm = {
  name: '',
  price: '',
  category: '',
  stock: '',
  imageUrl: '',
  description: ''
};

const categories = ['Electronics', 'Clothing', 'Books', 'Accessories', 'Other'];

export default function ProductForm({ showToast }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(editing);
  const [submitting, setSubmitting] = useState(false);
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    if (editing) getProduct();
  }, [id]);

  async function getProduct() {
    try {
      const { data } = await api.get(`/products/${id}`);
      setForm({
        name: data.name || '',
        price: data.price ?? '',
        category: data.category || '',
        stock: data.stock ?? '',
        imageUrl: data.imageUrl || '',
        description: data.description || ''
      });
    } catch {
      setError('Failed to load product details. Please return to the product list and try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    if (name === 'imageUrl') {
      setPreviewError(false);
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function adjustStock(delta) {
    const current = Number(form.stock) || 0;
    const updated = Math.max(0, current + delta);
    setForm((prev) => ({ ...prev, stock: updated }));
  }

  function validate() {
    if (!form.name.trim()) return 'Product name is required.';
    if (!form.category) return 'Please select a category.';
    if (form.price === '' || form.price === null) return 'Price is required.';
    if (Number(form.price) < 0) return 'Price cannot be negative.';
    if (form.stock === '' || form.stock === null) return 'Stock is required.';
    if (Number(form.stock) < 0) return 'Stock cannot be negative.';
    return '';
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationError = validate();
    if (validationError) return setError(validationError);

    setError('');
    setSubmitting(true);

    try {
      const payload = {
        name: form.name.trim(),
        price: Number(form.price),
        category: form.category,
        stock: Number(form.stock),
        imageUrl: form.imageUrl.trim(),
        description: form.description.trim()
      };

      if (editing) {
        await api.put(`/products/${id}`, payload);
        showToast('Product updated successfully.', 'success');
      } else {
        await api.post('/products', payload);
        showToast('Product added to inventory successfully.', 'success');
      }
      navigate('/inventory');
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Could not save product. Please check the information and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="status loading-box">
        <p>Loading product details...</p>
      </div>
    );
  }

  return (
    <section className="form-page">
      <div className="form-heading">
        <Link to="/inventory" className="back-link">
          <ArrowLeft size={14} />
          <span>Back to Inventory</span>
        </Link>
        <h1>{editing ? 'Edit Product' : 'Add New Product'}</h1>
        <p>
          {editing
            ? 'Update the product specifications, pricing, and inventory levels below.'
            : 'Fill in the details to add a new item to your inventory catalog.'}
        </p>
      </div>

      {error && <p className="message error">{error}</p>}

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-layout">
          <div className="form-fields">
            <label>
              Product Name <span className="req">*</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Wireless Ergonomic Mouse"
                required
              />
            </label>

            <div className="two-fields">
              <label>
                Price (₹) <span className="req">*</span>
                <input
                  name="price"
                  type="number"
                  min="0"
                  step="any"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="799"
                  required
                />
              </label>

              <label>
                Stock Quantity <span className="req">*</span>
                <div className="input-stepper-group">
                  <button
                    type="button"
                    className="stepper-btn-side minus"
                    onClick={() => adjustStock(-1)}
                    disabled={Number(form.stock) <= 0}
                    title="Decrease stock"
                    aria-label="Decrease stock"
                  >
                    <Minus size={14} strokeWidth={2.5} />
                  </button>
                  <input
                    name="stock"
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={handleChange}
                    placeholder="12"
                    required
                    className="stepper-input-field mono"
                  />
                  <button
                    type="button"
                    className="stepper-btn-side plus"
                    onClick={() => adjustStock(1)}
                    title="Increase stock"
                    aria-label="Increase stock"
                  >
                    <Plus size={14} strokeWidth={2.5} />
                  </button>
                </div>
              </label>
            </div>

            <label>
              Category <span className="req">*</span>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select a category</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Image URL <span className="optional">(optional)</span>
              <input
                name="imageUrl"
                type="url"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/photo-..."
              />
            </label>

            <label>
              Description <span className="optional">(optional)</span>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="3"
                placeholder="Brief description of the product features, specs, or condition..."
              />
            </label>
          </div>

          <div className="form-preview-side">
            <span className="preview-label">Image Preview</span>
            <div className="preview-box">
              {form.imageUrl && !previewError ? (
                <img
                  src={form.imageUrl}
                  alt="Product preview"
                  onError={() => setPreviewError(true)}
                />
              ) : (
                <div className="preview-placeholder">
                  {previewError ? (
                    <>
                      <ImageOff size={28} strokeWidth={1.5} />
                      <span>Invalid Image URL</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon size={28} strokeWidth={1.5} />
                      <span>No image preview</span>
                    </>
                  )}
                </div>
              )}
            </div>
            <p className="preview-hint">
              Paste a direct image link (e.g. from Unsplash) to display product imagery.
            </p>
          </div>
        </div>

        <div className="form-actions">
          <button
            className="button secondary"
            type="button"
            onClick={() => navigate('/inventory')}
            disabled={submitting}
          >
            <X size={14} />
            Cancel
          </button>
          <button className="button primary" type="submit" disabled={submitting}>
            {submitting ? (
              'Saving...'
            ) : editing ? (
              <>
                <Save size={14} />
                Save Changes
              </>
            ) : (
              <>
                <PlusCircle size={14} />
                Add Product
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
