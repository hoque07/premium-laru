import { ArrowLeft, CheckCircle2, CreditCard, MapPin, PackageCheck, ShieldCheck, Smartphone } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { useStore } from '../context/StoreContext';
import { formatPrice, products } from '../data/products';
import type { CheckoutForm, PaymentMethod } from '../types';

const initialForm: CheckoutForm = { name: '', phone: '', email: '', district: 'ঢাকা', area: '', address: '', landmark: '', note: '', paymentMethod: 'cod', transactionId: '' };

export function CheckoutPage() {
  const { cart, subtotal, discount, couponCode, createOrder, showToast } = useStore();
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const deliveryCharge = useMemo(() => form.district.trim().toLowerCase().includes('ঢাকা') ? (subtotal >= 1200 ? 0 : 80) : (subtotal >= 1800 ? 0 : 140), [form.district, subtotal]);
  const total = subtotal - discount + deliveryCharge;

  if (!cart.length) return <section className="section page-min-height"><div className="container"><EmptyState title="চেকআউট করার মতো পণ্য নেই" text="প্রথমে কার্টে অন্তত একটি পণ্য যোগ করুন।"/></div></section>;

  const setField = (field: keyof CheckoutForm, value: string) => setForm((current) => ({ ...current, [field]: value }));
  const validate = () => {
    if (form.name.trim().length < 2) return 'আপনার পূর্ণ নাম লিখুন।';
    if (!/^01\d{9}$/.test(form.phone.replace(/\s/g, ''))) return '১১ সংখ্যার সঠিক মোবাইল নম্বর লিখুন।';
    if (!form.district.trim() || !form.area.trim() || form.address.trim().length < 8) return 'সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন।';
    if (form.paymentMethod !== 'cod' && form.transactionId.trim().length < 5) return 'ডেমো ট্রানজ্যাকশন আইডি লিখুন।';
    return '';
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const error = validate();
    if (error) return showToast(error, 'error');
    setSubmitting(true);
    window.setTimeout(() => {
      const order = createOrder({ ...form, phone: form.phone.replace(/\s/g, '') });
      setSubmitting(false);
      navigate(`/order-success/${order.id}`);
    }, 650);
  };

  const paymentOptions: { id: PaymentMethod; title: string; text: string; icon: typeof CreditCard }[] = [
    { id: 'cod', title: 'ক্যাশ অন ডেলিভারি', text: 'পণ্য হাতে পাওয়ার পর মূল্য পরিশোধ করুন।', icon: PackageCheck },
    { id: 'bkash', title: 'বিকাশ — ডেমো', text: 'আসল মার্চেন্ট গেটওয়ে নয়; শুধু UI পরীক্ষার জন্য।', icon: Smartphone },
    { id: 'nagad', title: 'নগদ — ডেমো', text: 'আসল লেনদেন হবে না; ডেমো আইডি দিলেই চলবে।', icon: CreditCard },
  ];

  return <section className="section checkout-page"><div className="container"><Link className="back-link" to="/cart"><ArrowLeft size={18}/> কার্টে ফিরুন</Link><div className="page-title-row"><div><span className="eyebrow">নিরাপদ ও সহজ</span><h1>চেকআউট</h1></div><div className="checkout-security"><ShieldCheck/><span>ডেমো অর্ডার সিস্টেম</span></div></div><form onSubmit={submit} className="checkout-layout"><div className="checkout-form-column">
    <section className="checkout-card"><div className="checkout-card-title"><span>১</span><div><h2>যোগাযোগ ও ঠিকানা</h2><p>অর্ডার পৌঁছানোর জন্য প্রয়োজনীয় তথ্য দিন।</p></div></div><div className="form-grid"><label><span>পূর্ণ নাম *</span><input value={form.name} onChange={(e)=>setField('name',e.target.value)} placeholder="যেমন: সাদিয়া রহমান"/></label><label><span>মোবাইল নম্বর *</span><input inputMode="numeric" value={form.phone} onChange={(e)=>setField('phone',e.target.value)} placeholder="01XXXXXXXXX"/></label><label className="full"><span>ইমেইল (ঐচ্ছিক)</span><input type="email" value={form.email} onChange={(e)=>setField('email',e.target.value)} placeholder="name@example.com"/></label><label><span>জেলা *</span><input value={form.district} onChange={(e)=>setField('district',e.target.value)} placeholder="ঢাকা"/></label><label><span>এলাকা / থানা *</span><input value={form.area} onChange={(e)=>setField('area',e.target.value)} placeholder="ধানমন্ডি"/></label><label className="full"><span>সম্পূর্ণ ঠিকানা *</span><textarea value={form.address} onChange={(e)=>setField('address',e.target.value)} placeholder="বাসা, রাস্তা, ব্লক ও এলাকার বিস্তারিত"/></label><label className="full"><span>কাছাকাছি পরিচিত স্থান</span><input value={form.landmark} onChange={(e)=>setField('landmark',e.target.value)} placeholder="যেমন: মসজিদের পাশে"/></label></div></section>
    <section className="checkout-card"><div className="checkout-card-title"><span>২</span><div><h2>পেমেন্ট পদ্ধতি</h2><p>আপনার সুবিধাজনক মাধ্যমটি নির্বাচন করুন।</p></div></div><div className="payment-options">{paymentOptions.map((option)=>{const Icon=option.icon;return <button type="button" className={form.paymentMethod===option.id?'active':''} key={option.id} onClick={()=>setField('paymentMethod',option.id)}><Icon/><div><strong>{option.title}</strong><small>{option.text}</small></div>{form.paymentMethod===option.id&&<CheckCircle2 className="payment-check"/>}</button>})}</div>{form.paymentMethod!=='cod'&&<div className="demo-payment-panel"><strong>ডেমো পেমেন্ট নির্দেশনা</strong><p>যেকোনো ৫ বা তার বেশি অক্ষরের ট্রানজ্যাকশন আইডি দিন। এই V1 কোনো আসল টাকা গ্রহণ করে না।</p><label><span>ট্রানজ্যাকশন আইডি *</span><input value={form.transactionId} onChange={(e)=>setField('transactionId',e.target.value)} placeholder="DEMO12345"/></label></div>}</section>
    <section className="checkout-card"><div className="checkout-card-title"><span>৩</span><div><h2>অতিরিক্ত নির্দেশনা</h2><p>উপহার বার্তা বা ডেলিভারি নোট লিখতে পারেন।</p></div></div><label className="single-field"><span>অর্ডার নোট</span><textarea value={form.note} onChange={(e)=>setField('note',e.target.value)} placeholder="যেমন: গিফট কার্ডে লিখবেন—শুভ জন্মদিন"/></label></section>
  </div><aside className="order-summary checkout-summary"><h2>আপনার অর্ডার</h2><div className="checkout-items">{cart.map((item)=>{const product=products.find((p)=>p.id===item.productId)!;return <div key={item.productId}><img src={product.image} alt=""/><span><strong>{product.name}</strong><small>{item.quantity} × {formatPrice(product.price)}</small></span><b>{formatPrice(item.quantity*product.price)}</b></div>})}</div><dl><div><dt>সাবটোটাল</dt><dd>{formatPrice(subtotal)}</dd></div>{couponCode&&<div><dt>কুপন ({couponCode})</dt><dd className="discount">− {formatPrice(discount)}</dd></div>}<div><dt>ডেলিভারি</dt><dd>{deliveryCharge===0?'ফ্রি':formatPrice(deliveryCharge)}</dd></div><div className="summary-total"><dt>সর্বমোট</dt><dd>{formatPrice(total)}</dd></div></dl><div className="address-preview"><MapPin size={18}/><span>{form.area || 'এলাকা'}, {form.district || 'জেলা'}</span></div><button className="button button-primary button-large full-button" type="submit" disabled={submitting}>{submitting?'অর্ডার তৈরি হচ্ছে...':'অর্ডার নিশ্চিত করুন'}</button><p className="secure-note">বাটনে ক্লিক করলে ডেমো অর্ডারটি এই ব্রাউজারের LocalStorage-এ সংরক্ষিত হবে।</p></aside></form></div></section>;
}
