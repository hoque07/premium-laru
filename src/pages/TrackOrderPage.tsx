import { Check, PackageSearch, Search, Truck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';
import type { Order } from '../types';

const stages = ['অর্ডার গ্রহণ করা হয়েছে','প্রস্তুত হচ্ছে','প্যাকেজিং সম্পন্ন','ডেলিভারিতে পাঠানো হয়েছে','ডেলিভারি সম্পন্ন'];

export function TrackOrderPage() {
  const { orders } = useStore();
  const [id, setId] = useState('');
  const [phone, setPhone] = useState('');
  const [result, setResult] = useState<Order | null | undefined>(undefined);
  const search = (event: FormEvent) => {event.preventDefault();const found=orders.find((order)=>order.id.trim().toUpperCase()===id.trim().toUpperCase()&&order.customer.phone.replace(/\s/g,'')===phone.replace(/\s/g,''));setResult(found??null)};
  const currentIndex = result ? stages.indexOf(result.status) : -1;
  return <><section className="page-hero compact-page-hero"><div className="container"><span className="eyebrow">অর্ডারের খবর</span><h1>অর্ডার ট্র্যাক করুন</h1><p>অর্ডার নম্বর এবং অর্ডারে ব্যবহৃত মোবাইল নম্বর দিন।</p></div></section><section className="section track-section"><div className="container track-grid"><form className="track-form" onSubmit={search}><span className="track-icon"><PackageSearch/></span><h2>আপনার অর্ডার খুঁজুন</h2><label><span>অর্ডার নম্বর</span><input value={id} onChange={(e)=>setId(e.target.value)} placeholder="PL-2026..." required/></label><label><span>মোবাইল নম্বর</span><input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="01XXXXXXXXX" required/></label><button className="button button-primary full-button" type="submit"><Search size={18}/> খুঁজুন</button><p>নোট: অর্ডার শুধু একই ব্রাউজারের LocalStorage-এ সংরক্ষিত থাকে।</p></form><div className="tracking-result">{result===undefined?<div className="tracking-placeholder"><Truck/><h2>ডেলিভারি অগ্রগতি এখানে দেখাবে</h2><p>চেকআউটের পর পাওয়া অর্ডার নম্বর ব্যবহার করুন।</p></div>:result===null?<div className="tracking-placeholder error"><PackageSearch/><h2>অর্ডার পাওয়া যায়নি</h2><p>অর্ডার নম্বর ও মোবাইল নম্বর আবার পরীক্ষা করুন।</p></div>:<div><div className="tracking-head"><div><span>অর্ডার নম্বর</span><strong>{result.id}</strong></div><div><span>মোট</span><strong>{formatPrice(result.total)}</strong></div></div><div className="tracking-timeline">{stages.map((stage,index)=><div key={stage} className={index<=currentIndex?'complete':currentIndex===-1&&index===0?'complete':''}><span>{index<currentIndex?<Check/>:index+1}</span><div><strong>{stage}</strong><small>{index===0?'আপনার অর্ডার আমাদের সিস্টেমে এসেছে।':index===1?'লারুগুলো প্রস্তুত ও যাচাই করা হচ্ছে।':index===2?'সুরক্ষিতভাবে বাক্সে সাজানো হচ্ছে।':index===3?'ডেলিভারি পার্টনারের কাছে হস্তান্তর করা হয়েছে।':'আপনার অর্ডার পৌঁছে গেছে।'}</small></div></div>)}</div><div className="tracking-address"><strong>ডেলিভারি ঠিকানা</strong><p>{result.customer.address}, {result.customer.area}, {result.customer.district}</p></div></div>}</div></div></section></>;
}
