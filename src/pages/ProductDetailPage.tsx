import { ArrowLeft, Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { formatPrice, getProductBySlug, products } from '../data/products';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const navigate = useNavigate();
  const related = useMemo(() => product ? products.filter((item)=>item.id!==product.id && (item.category===product.category || item.featured)).slice(0,3) : [], [product]);
  if (!product) return <NotFoundPage/>;
  const liked = wishlist.includes(product.id);
  const buyNow = () => { addToCart(product.id, quantity); navigate('/checkout'); };

  return (
    <>
      <section className="product-detail-section section"><div className="container"><Link className="back-link" to="/products"><ArrowLeft size={18}/> সকল লারুতে ফিরুন</Link><div className="product-detail-grid">
        <div className="product-detail-media"><img src={product.image} alt={product.name}/><div className="media-notes"><span><ShieldCheck/> নিরাপদ প্যাকেজিং</span><span><Truck/> দ্রুত ডেলিভারি</span></div></div>
        <div className="product-detail-copy"><div className="detail-topline"><span className="eyebrow">{product.category}</span>{product.badge&&<span className="detail-badge">{product.badge}</span>}</div><h1>{product.name}</h1><div className="detail-rating"><span><Star size={17} fill="currentColor"/> {product.rating}</span><span>{product.reviewCount}টি রিভিউ</span><span>{product.stock>0?'স্টকে আছে':'স্টকে নেই'}</span></div><p className="detail-lead">{product.description}</p><div className="detail-price"><strong>{formatPrice(product.price)}</strong>{product.oldPrice&&<del>{formatPrice(product.oldPrice)}</del>}<span>{product.pieces} পিস · {product.weight}</span></div>
          <div className="quantity-block"><span>পরিমাণ</span><div className="quantity-control"><button type="button" onClick={()=>setQuantity(Math.max(1,quantity-1))} aria-label="পরিমাণ কমান"><Minus size={17}/></button><strong>{quantity}</strong><button type="button" onClick={()=>setQuantity(Math.min(product.stock,quantity+1))} aria-label="পরিমাণ বাড়ান"><Plus size={17}/></button></div></div>
          <div className="detail-actions"><button className="button button-primary button-large" type="button" onClick={()=>addToCart(product.id,quantity)}><ShoppingBag size={19}/> কার্টে যোগ করুন</button><button className="button button-dark button-large" type="button" onClick={buyNow}>এখনই কিনুন</button><button className={`icon-button detail-wishlist ${liked?'active':''}`} type="button" onClick={()=>toggleWishlist(product.id)} aria-label="পছন্দের তালিকা"><Heart fill={liked?'currentColor':'none'}/></button></div>
          <div className="detail-info-grid"><article><h3>উপকরণ</h3><ul>{product.ingredients.map((item)=><li key={item}><Check size={16}/>{item}</li>)}</ul></article><article><h3>সংরক্ষণ</h3><p>{product.shelfLife}</p><p>সূর্যের আলো ও আর্দ্রতা থেকে দূরে রাখুন।</p></article></div>
        </div>
      </div></div></section>
      <section className="section related-section"><div className="container"><div className="section-head"><div><span className="eyebrow">আরও স্বাদ</span><h2>আপনার ভালো লাগতে পারে</h2></div></div><div className="product-grid three-column">{related.map((item)=><ProductCard key={item.id} product={item}/>)}</div></div></section>
    </>
  );
}
