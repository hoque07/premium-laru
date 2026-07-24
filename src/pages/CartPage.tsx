import { ArrowRight, Minus, Plus, Tag, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { useStore } from '../context/StoreContext';
import { formatPrice, products } from '../data/products';

export function CartPage() {
  const { cart, subtotal, discount, couponCode, updateQuantity, removeFromCart, applyCoupon, clearCoupon } = useStore();
  const [code, setCode] = useState(couponCode);
  if (!cart.length) return <section className="section page-min-height"><div className="container"><EmptyState title="আপনার কার্ট এখনো খালি" text="পছন্দের লারু বা কম্বো যোগ করলে এখানে দেখা যাবে।"/></div></section>;
  const estimatedDelivery = subtotal >= 1200 ? 0 : 80;
  const total = subtotal - discount + estimatedDelivery;

  return <section className="section cart-page page-min-height"><div className="container"><div className="page-title-row"><div><span className="eyebrow">আপনার নির্বাচন</span><h1>শপিং কার্ট</h1></div><Link className="text-link" to="/products">কেনাকাটা চালিয়ে যান <ArrowRight size={18}/></Link></div><div className="cart-layout"><div className="cart-list">{cart.map((item)=>{const product=products.find((p)=>p.id===item.productId)!;return <article className="cart-item" key={item.productId}><img src={product.image} alt={product.name}/><div className="cart-item-copy"><span>{product.category}</span><Link to={`/products/${product.slug}`}>{product.name}</Link><small>{product.pieces} পিসের বক্স</small><button type="button" onClick={()=>removeFromCart(product.id)}><Trash2 size={16}/> সরিয়ে দিন</button></div><div className="cart-item-end"><strong>{formatPrice(product.price*item.quantity)}</strong><div className="quantity-control"><button type="button" onClick={()=>updateQuantity(product.id,item.quantity-1)}><Minus size={15}/></button><span>{item.quantity}</span><button type="button" onClick={()=>updateQuantity(product.id,item.quantity+1)}><Plus size={15}/></button></div></div></article>})}</div><aside className="order-summary"><h2>অর্ডারের সারাংশ</h2><div className="coupon-box"><label><Tag size={17}/><input value={code} onChange={(e)=>setCode(e.target.value)} placeholder="কুপন কোড"/></label><button type="button" onClick={()=>applyCoupon(code)}>প্রয়োগ</button></div>{couponCode&&<div className="active-coupon"><span>{couponCode} প্রয়োগ হয়েছে</span><button type="button" onClick={()=>{clearCoupon();setCode('')}}>সরান</button></div>}<dl><div><dt>পণ্যের মূল্য</dt><dd>{formatPrice(subtotal)}</dd></div><div><dt>ছাড়</dt><dd className="discount">− {formatPrice(discount)}</dd></div><div><dt>আনুমানিক ডেলিভারি</dt><dd>{estimatedDelivery===0?'ফ্রি':formatPrice(estimatedDelivery)}</dd></div><div className="summary-total"><dt>মোট</dt><dd>{formatPrice(total)}</dd></div></dl><p className="summary-note">চূড়ান্ত ডেলিভারি চার্জ ঠিকানার জেলা অনুযায়ী চেকআউটে নির্ধারিত হবে।</p><Link className="button button-primary button-large full-button" to="/checkout">চেকআউটে যান <ArrowRight size={18}/></Link><small className="secure-note">ডেমো V1: আসল অনলাইন পেমেন্ট গেটওয়ে সংযুক্ত নয়।</small></aside></div></div></section>;
}
