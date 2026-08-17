import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

const initialForm = { name: '', price: '', category: '', stock: '', imageUrl: '', description: '' };
const categories = ['Electronics', 'Clothing', 'Books', 'Accessories', 'Other'];

export default function ProductForm({ showToast }) {
  const { id } = useParams(); const navigate = useNavigate(); const editing = Boolean(id);
  const [form, setForm] = useState(initialForm); const [error, setError] = useState(''); const [loading, setLoading] = useState(editing);
  useEffect(() => { if (editing) getProduct(); }, [id]);
  async function getProduct() { try { const { data } = await api.get(`/products/${id}`); setForm({ name: data.name, price: data.price, category: data.category, stock: data.stock, imageUrl: data.imageUrl || '', description: data.description || '' }); } catch { setError('Failed to load product. Please go back and try again.'); } finally { setLoading(false); } }
  function handleChange(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  function validate() { if (!form.name.trim() || !form.category || form.price === '' || form.stock === '') return 'Please fill in all required fields.'; if (Number(form.price) < 0) return 'Price cannot be negative.'; if (Number(form.stock) < 0) return 'Stock cannot be negative.'; return ''; }
  async function handleSubmit(event) { event.preventDefault(); const validationError = validate(); if (validationError) return setError(validationError); setError(''); try { const data = { ...form, price: Number(form.price), stock: Number(form.stock) }; if (editing) await api.put(`/products/${id}`, data); else await api.post('/products', data); showToast(editing ? 'Product updated successfully.' : 'Product added successfully.'); navigate('/'); } catch (requestError) { setError(requestError.response?.data?.message || 'Could not save product. Please try again.'); } }
  if (loading) return <p className="status">Loading product...</p>;
  return <section className="form-page"><div className="form-heading"><h1>{editing ? 'Edit Product' : 'Add Product'}</h1><p>{editing ? 'Update the details below.' : 'Fill in the details to add a product.'}</p></div>{error && <p className="message error">{error}</p>}
    <form onSubmit={handleSubmit} className="product-form"><label>Product Name *<input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Wireless Mouse" /></label><div className="two-fields"><label>Price (₹) *<input name="price" type="number" min="0" value={form.price} onChange={handleChange} placeholder="799" /></label><label>Stock *<input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} placeholder="12" /></label></div><label>Category *<select name="category" value={form.category} onChange={handleChange}><option value="">Select category</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label>Image URL<input name="imageUrl" type="url" value={form.imageUrl} onChange={handleChange} placeholder="https://example.com/product.jpg" /></label><label>Description (optional)<textarea name="description" value={form.description} onChange={handleChange} rows="4" placeholder="Write a short product description..." /></label><div className="form-actions"><button className="button secondary" type="button" onClick={() => navigate('/')}>Cancel</button><button className="button primary" type="submit">{editing ? 'Save Changes' : 'Add Product'}</button></div></form>
  </section>;
}
