import { ArrowRight, Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const liked = wishlist.includes(product.id);
  return (
    <article className="product-card">
      <div className="product-card-media">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className={`wishlist-button ${liked ? 'active' : ''}`} type="button" onClick={() => toggleWishlist(product.id)} aria-label={liked ? 'পছন্দের তালিকা থেকে সরান' : 'পছন্দের তালিকায় যোগ করুন'}><Heart size={19} fill={liked ? 'currentColor' : 'none'} /></button>
        <Link to={`/products/${product.slug}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
      </div>
      <div className="product-card-body">
        <div className="product-meta"><span>{product.category}</span><span><Star size={15} fill="currentColor"/> {product.rating}</span></div>
        <Link className="product-title" to={`/products/${product.slug}`}>{product.name}</Link>
        <p>{product.shortDescription}</p>
        <div className="product-price-row"><div><strong>{formatPrice(product.price)}</strong>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div><span>{product.pieces} পিস</span></div>
        <div className="product-actions">
          <button className="button button-primary button-small" type="button" onClick={() => addToCart(product.id)}><ShoppingBag size={17}/> কার্টে যোগ</button>
          <Link className="round-link" to={`/products/${product.slug}`} aria-label={`${product.name} বিস্তারিত`}><ArrowRight size={18}/></Link>
        </div>
      </div>
    </article>
  );
}
