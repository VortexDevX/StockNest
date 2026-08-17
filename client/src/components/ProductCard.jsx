import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Plus, Minus, Pencil, Trash2, AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ProductCard({ product, onDelete, onStockChange }) {
  const [imageError, setImageError] = useState(false);
  const [updating, setUpdating] = useState(false);

  const stock = Number(product.stock) || 0;
  const isOutOfStock = stock === 0;
  const isLowStock = stock > 0 && stock <= 5;

  const stockStatusClass = isOutOfStock
    ? 'stock-badge out-of-stock'
    : isLowStock
    ? 'stock-badge low-stock'
    : 'stock-badge in-stock';

  const StockStatusIcon = isOutOfStock
    ? AlertCircle
    : isLowStock
    ? AlertTriangle
    : CheckCircle2;

  const stockStatusText = isOutOfStock
    ? 'Out of Stock'
    : isLowStock
    ? `Low stock (${stock})`
    : `${stock} in stock`;

  const handleStockUpdate = async (delta) => {
    const newStock = Math.max(0, stock + delta);
    if (newStock === stock || updating) return;
    setUpdating(true);
    try {
      if (onStockChange) {
        await onStockChange(product._id, newStock);
      }
    } finally {
      setUpdating(false);
    }
  };

  return (
    <article className="card">
      <div className="image-box">
        {product.imageUrl && !imageError ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="placeholder">
            <Package className="placeholder-icon" size={36} strokeWidth={1.5} />
            <span>No image available</span>
          </div>
        )}
        <span className="category-pill">{product.category}</span>
      </div>

      <div className="card-body">
        <div className="card-top">
          <span className={stockStatusClass}>
            <StockStatusIcon size={13} strokeWidth={2.5} />
            {stockStatusText}
          </span>
        </div>

        <h3 className="card-title" title={product.name}>
          {product.name}
        </h3>

        {product.description ? (
          <p className="description" title={product.description}>
            {product.description}
          </p>
        ) : (
          <p className="description empty-desc">No description provided</p>
        )}

        <div className="price-row">
          <div className="price-info">
            <span className="price-label">Price / pc</span>
            <span className="price">₹{Number(product.price).toLocaleString('en-IN')}</span>
            {stock > 1 && (
              <span className="total-item-val" title="Combined total value of all in-stock units">
                Total: ₹{(Number(product.price) * stock).toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <div className="stock-stepper-box">
            <span className="stepper-label">Quantity</span>
            <div className="stock-stepper">
              <button
                type="button"
                className="stepper-btn minus"
                onClick={() => handleStockUpdate(-1)}
                disabled={isOutOfStock || updating}
                aria-label="Decrease stock quantity"
                title={isOutOfStock ? 'Cannot decrease (out of stock)' : 'Decrease quantity by 1'}
              >
                <Minus size={14} strokeWidth={2.5} />
              </button>
              <span className="stepper-count" title={`${stock} units in stock`}>
                {stock}
              </span>
              <button
                type="button"
                className="stepper-btn plus"
                onClick={() => handleStockUpdate(1)}
                disabled={updating}
                aria-label="Increase stock quantity"
                title="Increase quantity by 1"
              >
                <Plus size={14} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>

        <div className="actions">
          <Link className="button edit" to={`/edit/${product._id}`} title="Edit product">
            <Pencil size={14} strokeWidth={2} />
            Edit
          </Link>
          <button
            type="button"
            className="button delete"
            onClick={() => onDelete(product._id)}
            title="Delete product"
          >
            <Trash2 size={14} strokeWidth={2} />
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
