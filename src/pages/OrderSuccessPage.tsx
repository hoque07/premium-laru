import { ArrowRight, CheckCircle2, Copy, PackageSearch } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';

export function OrderSuccessPage() {
  const { orderId } = useParams();
  const { orders, showToast } = useStore();
  const order = orders.find((item)=>item.id===orderId) ?? orders.find((item)=>item.id===localStorage.getItem('premium-laru-last-order'));
  if (!order) return <section className="section page-min-height"><div className="container success-card"><PackageSearch size={54}/><h1>অর্ডারটি পাওয়া যায়নি</h1><p>এই ব্রাউজারে অর্ডারটি সংরক্ষিত নেই।</p><Link className="button button-primary" to="/products">পণ্য দেখুন</Link></div></section>;
  return <section className="section success-page page-min-height"><div className="container"><div className="success-card"><span className="success-icon"><CheckCircle2/></span><span className="eyebrow">অর্ডার সম্পন্ন</span><h1>ধন্যবাদ, {order.customer.name}!</h1><p>আপনার অর্ডার সফলভাবে গ্রহণ করা হয়েছে। নিচের অর্ডার নম্বরটি সংরক্ষণ করুন।</p><button className="order-id-copy" type="button" onClick={()=>{void navigator.clipboard?.writeText(order.id);showToast('অর্ডার নম্বর কপি হয়েছে।')}}><strong>{order.id}</strong><Copy size={17}/></button><div className="success-summary"><div><span>বর্তমান স্ট্যাটাস</span><strong>{order.status}</strong></div><div><span>মোট মূল্য</span><strong>{formatPrice(order.total)}</strong></div><div><span>পেমেন্ট</span><strong>{order.customer.paymentMethod==='cod'?'ক্যাশ অন ডেলিভারি':order.customer.paymentMethod==='bkash'?'বিকাশ — ডেমো':'নগদ — ডেমো'}</strong></div><div><span>ডেলিভারি ঠিকানা</span><strong>{order.customer.area}, {order.customer.district}</strong></div></div><div className="success-actions"><Link className="button button-primary" to="/track-order">অর্ডার ট্র্যাক করুন <ArrowRight size={18}/></Link><Link className="button button-secondary" to="/products">আরও কেনাকাটা</Link></div></div></div></section>;
}
