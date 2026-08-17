import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Package,
  Boxes,
  IndianRupee,
  TrendingUp,
  AlertTriangle,
  AlertCircle,
  Search,
  X,
  RotateCcw,
  PackageSearch,
} from "lucide-react";
import api from "../api";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

const categories = ["Electronics", "Clothing", "Books", "Accessories", "Other"];

export default function ProductList({ showToast }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [analysis, setAnalysis] = useState({
    totalStock: 0,
    totalValue: 0,
    avgUnitPrice: 0,
    lowStock: 0,
    outOfStock: 0,
    totalProducts: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      loadProducts();
    }, 250);
    return () => clearTimeout(timer);
  }, [page, search, category, sort]);

  async function loadProducts() {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/products", {
        params: { page, limit: 9, search, category, sort },
      });
      setProducts(data.products || []);
      setTotalPages(data.totalPages || 0);
      setAnalysis({
        ...data.analysis,
        totalProducts: data.totalProducts || 0,
      });
    } catch {
      setError(
        "Failed to load products. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function changeSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function changeCategory(value) {
    setCategory(value);
    setPage(1);
  }

  function changeSort(value) {
    setSort(value);
    setPage(1);
  }

  function clearFilters() {
    setSearch("");
    setCategory("");
    setSort("newest");
    setPage(1);
  }

  async function handleStockChange(id, newStock) {
    const targetProduct = products.find((p) => p._id === id);
    if (!targetProduct) return;

    const oldStock = targetProduct.stock;
    const price = targetProduct.price || 0;
    const stockDiff = newStock - oldStock;
    const valueDiff = stockDiff * price;

    // Optimistic UI update
    setProducts((prev) =>
      prev.map((p) => (p._id === id ? { ...p, stock: newStock } : p)),
    );

    // Dynamic analysis update
    setAnalysis((prev) => {
      let lowDiff = 0;
      let outDiff = 0;

      if (oldStock === 0) outDiff -= 1;
      else if (oldStock > 0 && oldStock <= 5) lowDiff -= 1;

      if (newStock === 0) outDiff += 1;
      else if (newStock > 0 && newStock <= 5) lowDiff += 1;

      return {
        ...prev,
        totalStock: Math.max(0, (prev.totalStock || 0) + stockDiff),
        totalValue: Math.max(0, (prev.totalValue || 0) + valueDiff),
        lowStock: Math.max(0, (prev.lowStock || 0) + lowDiff),
        outOfStock: Math.max(0, (prev.outOfStock || 0) + outDiff),
      };
    });

    try {
      await api.put(`/products/${id}`, {
        name: targetProduct.name,
        price: targetProduct.price,
        category: targetProduct.category,
        description: targetProduct.description,
        imageUrl: targetProduct.imageUrl,
        stock: newStock,
      });
      showToast(
        `Updated "${targetProduct.name}" stock to ${newStock}.`,
        "success",
      );
    } catch {
      setProducts((prev) =>
        prev.map((p) => (p._id === id ? { ...p, stock: oldStock } : p)),
      );
      showToast("Failed to update stock. Please try again.", "error");
      loadProducts();
    }
  }

  async function deleteProduct(id) {
    const targetProduct = products.find((p) => p._id === id);
    const productName = targetProduct
      ? `"${targetProduct.name}"`
      : "this product";

    if (!window.confirm(`Are you sure you want to delete ${productName}?`))
      return;

    try {
      await api.delete(`/products/${id}`);
      showToast("Product deleted successfully.", "success");
      if (products.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        loadProducts();
      }
    } catch {
      setError("Failed to delete product. Please try again.");
      showToast("Failed to delete product.", "error");
    }
  }

  const hasActiveFilters = Boolean(search || category || sort !== "newest");

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Inventory Overview</p>
          <h1>Manage Products</h1>
          <p>
            Real-time catalog monitoring, stock adjustment, and product
            management.
          </p>
        </div>
        <Link className="button primary" to="/add">
          <Plus size={16} strokeWidth={2.5} />
          Add Product
        </Link>
      </div>

      <div className="analysis">
        <div className="analysis-card total-items">
          <div className="analysis-header">
            <span>Total Products</span>
            <div className="analysis-icon-box blue">
              <Package size={18} />
            </div>
          </div>
          <strong>{analysis.totalProducts || 0}</strong>
        </div>

        <div className="analysis-card total-units">
          <div className="analysis-header">
            <span>Total Units</span>
            <div className="analysis-icon-box purple">
              <Boxes size={18} />
            </div>
          </div>
          <strong>
            {Number(analysis.totalStock || 0).toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="analysis-card avg-price">
          <div className="analysis-header">
            <span>Avg. Piece Price</span>
            <div className="analysis-icon-box green">
              <TrendingUp size={18} />
            </div>
          </div>
          <strong>
            ₹{Math.round(analysis.avgUnitPrice || 0).toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="analysis-card value">
          <div className="analysis-header">
            <span>Total Stock Value</span>
            <div className="analysis-icon-box green">
              <IndianRupee size={18} />
            </div>
          </div>
          <strong>
            ₹{Number(analysis.totalValue || 0).toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="analysis-card warning">
          <div className="analysis-header">
            <span>Low Stock (≤5)</span>
            <div className="analysis-icon-box amber">
              <AlertTriangle size={18} />
            </div>
          </div>
          <strong>{analysis.lowStock || 0}</strong>
        </div>

        <div className="analysis-card danger">
          <div className="analysis-header">
            <span>Out of Stock</span>
            <div className="analysis-icon-box red">
              <AlertCircle size={18} />
            </div>
          </div>
          <strong>{analysis.outOfStock || 0}</strong>
        </div>
      </div>

      {/* Simplified, Clean Filters */}
      <div className="filters">
        <div className="search-field">
          <Search className="search-icon" size={16} />
          <input
            value={search}
            onChange={(e) => changeSearch(e.target.value)}
            placeholder="Search products by name..."
            aria-label="Search products"
          />
          {search && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => changeSearch("")}
              title="Clear search"
              aria-label="Clear search text"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="filter-select-group">
          <select
            value={category}
            onChange={(e) => changeCategory(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => changeSort(e.target.value)}
            aria-label="Sort products"
          >
            <option value="newest">Sort: Newest</option>
            <option value="name-asc">Sort: Name (A-Z)</option>
            <option value="per-pc-low">Per Piece (Low to High)</option>
            <option value="per-pc-high">Per Piece (High to Low)</option>
            <option value="stock-wise-high">Total Stock (High to Low)</option>
            <option value="stock-wise-low">Total Stock (Low to High)</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="button secondary reset-filters-btn"
            onClick={clearFilters}
            title="Reset all filters"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        )}
      </div>

      {error && <p className="message error">{error}</p>}

      {loading ? (
        <div className="grid">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <div key={i} className="card skeleton-card">
              <div className="image-box skeleton-box"></div>
              <div className="card-body">
                <div className="skeleton-line short"></div>
                <div className="skeleton-line medium"></div>
                <div className="skeleton-line long"></div>
                <div className="skeleton-actions"></div>
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">
            <PackageSearch size={28} />
          </div>
          <h2>No products found</h2>
          <p>
            {hasActiveFilters
              ? "No products match your current search or filter criteria."
              : "Your inventory is currently empty. Start by adding your first product!"}
          </p>
          <div className="empty-actions">
            {hasActiveFilters ? (
              <button className="button primary" onClick={clearFilters}>
                <RotateCcw size={14} />
                Clear Filters
              </button>
            ) : (
              <Link className="button primary" to="/add">
                <Plus size={16} strokeWidth={2.5} />
                Add Your First Product
              </Link>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="results-bar">
            <p className="result-count">
              Showing <strong>{products.length}</strong> of{" "}
              <strong>{analysis.totalProducts || products.length}</strong>{" "}
              products
            </p>
          </div>

          <div className="grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onDelete={deleteProduct}
                onStockChange={handleStockChange}
              />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </section>
  );
}
