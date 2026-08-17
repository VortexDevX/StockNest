import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
const categories = ['Electronics', 'Clothing', 'Books', 'Accessories', 'Other'];

export default function ProductList({ showToast }) {
  const [products, setProducts] = useState([]); const [search, setSearch] = useState(''); const [category, setCategory] = useState('');
  const [page, setPage] = useState(1); const [totalPages, setTotalPages] = useState(0); const [sort, setSort] = useState('newest'); const [analysis, setAnalysis] = useState({ totalStock: 0, lowStock: 0, outOfStock: 0 }); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { const timer = setTimeout(() => loadProducts(), 250); return () => clearTimeout(timer); }, [page, search, category, sort]);
  async function loadProducts() { setLoading(true); setError(''); try { const { data } = await api.get('/products', { params: { page, limit: 6, search, category, sort } }); setProducts(data.products); setTotalPages(data.totalPages); setAnalysis({ ...data.analysis, totalProducts: data.totalProducts }); } catch { setError('Failed to load products. Please try again.'); } finally { setLoading(false); } }
  function changeSearch(value) { setSearch(value); setPage(1); }
  function changeCategory(value) { setCategory(value); setPage(1); }
  function changeSort(value) { setSort(value); setPage(1); }
  async function deleteProduct(id) { if (!window.confirm('Are you sure you want to delete this product?')) return; try { await api.delete(`/products/${id}`); showToast('Product deleted successfully.'); if (products.length === 1 && page > 1) setPage(page - 1); else loadProducts(); } catch { setError('Failed to delete product. Please try again.'); } }
  return <section><div className="page-heading"><div><p className="eyebrow">INVENTORY OVERVIEW</p><h1>Manage your products</h1><p>Keep your catalogue accurate, organised, and ready to sell.</p></div><Link className="button primary" to="/add">+ Add Product</Link></div>
    <div className="analysis"><div className="analysis-card"><span>Products found</span><strong>{analysis.totalProducts || 0}</strong></div><div className="analysis-card"><span>Total units in stock</span><strong>{analysis.totalStock}</strong></div><div className="analysis-card value"><span>Total inventory value</span><strong>₹{Number(analysis.totalValue || 0).toLocaleString('en-IN')}</strong></div><div className="analysis-card warning"><span>Low stock items</span><strong>{analysis.lowStock}</strong></div><div className="analysis-card danger"><span>Out of stock</span><strong>{analysis.outOfStock}</strong></div></div>
    <div className="filters"><div className="search-field"><span>⌕</span><input value={search} onChange={(e) => changeSearch(e.target.value)} placeholder="Search products by name..." /></div><select value={category} onChange={(e) => changeCategory(e.target.value)}><option value="">All Categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><select value={sort} onChange={(e) => changeSort(e.target.value)}><option value="newest">Newest first</option><option value="name-asc">Name: A to Z</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="stock-high">Stock: high to low</option></select></div>
    {error && <p className="message error">{error}</p>}{loading ? <p className="status">Loading products...</p> : products.length === 0 ? <div className="empty"><div className="empty-icon">⌕</div><h2>No products found</h2><p>Try changing your search or add a new product.</p></div> : <><p className="result-count">Showing {products.length} product{products.length !== 1 ? 's' : ''}</p><div className="grid">{products.map((product) => <ProductCard key={product._id} product={product} onDelete={deleteProduct} />)}</div><Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} /></>}
  </section>;
}
