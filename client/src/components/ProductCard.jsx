import { Link } from 'react-router-dom';

export default function ProductCard({ product, onDelete }) {
  const imageFailed = (event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid'; };
  return <article className="card">
    <div className="image-box">{product.imageUrl && <img src={product.imageUrl} alt={product.name} onError={imageFailed} />}<div className="placeholder" style={{ display: product.imageUrl ? 'none' : 'grid' }}>No Image</div></div>
    <div className="card-body"><div className="card-top"><span className="tag">{product.category}</span><span className={product.stock === 0 ? 'out-stock' : product.stock <= 5 ? 'low-stock' : 'stock'}>{product.stock === 0 ? 'Out of Stock' : product.stock <= 5 ? `Low stock: ${product.stock}` : `${product.stock} in stock`}</span></div><h3>{product.name}</h3>
      {product.description && <p className="description">{product.description}</p>}<p className="price">₹{Number(product.price).toLocaleString('en-IN')}</p>
      <div className="actions"><Link className="button edit" to={`/edit/${product._id}`}>Edit</Link><button className="button delete" onClick={() => onDelete(product._id)}>Delete</button></div>
    </div>
  </article>;
}
