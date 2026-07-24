import { ArrowRight, BadgeCheck, Box, Check, Gift, HeartHandshake, Leaf, PackageCheck, ShieldCheck, ShoppingBag, Sparkles, Star, Truck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';

const reviews = [
  { name: 'সাদিয়া রহমান', text: 'তিলের লারুর স্বাদ একদম ঘরের মতো। প্যাকেজিংও খুব সুন্দর ছিল।', product: 'সোনালি তিলের লারু' },
  { name: 'আরিফ হাসান', text: 'পরিবারের কম্বোটি অতিথিদের জন্য নিয়েছিলাম। চারটি স্বাদই ফ্রেশ ছিল।', product: 'পারিবারিক পছন্দ কম্বো' },
  { name: 'নুসরাত জাহান', text: 'ড্রাই ফ্রুট লারু মিষ্টি কম এবং বেশ পেট ভরা। আবার অর্ডার করব।', product: 'ড্রাই ফ্রুট এনার্জি লারু' },
];

const faqs = [
  ['ঢাকার বাইরে ডেলিভারি করা হয়?', 'হ্যাঁ। পণ্যের ধরন ও গন্তব্য অনুযায়ী কুরিয়ার নির্বাচন করা হয়। চেকআউটে জেলা লিখলে আনুমানিক ডেলিভারি চার্জ দেখাবে।'],
  ['লারু কতদিন ভালো থাকে?', 'পণ্যের উপকরণভেদে ৫ থেকে ১৪ দিন। প্রতিটি পণ্যের বিস্তারিত পেজে নির্দিষ্ট সংরক্ষণ নির্দেশনা দেওয়া আছে।'],
  ['ক্যাশ অন ডেলিভারি আছে?', 'হ্যাঁ। ডেমো V1-এ ক্যাশ অন ডেলিভারি, বিকাশ ও নগদ অপশন আছে। অনলাইন লেনদেনটি বর্তমানে ডেমো মোডে।'],
  ['উপহারের বার্তা যোগ করা যাবে?', 'চেকআউটের নোট ঘরে আপনার শুভেচ্ছা বার্তা লিখতে পারবেন। উৎসব কম্বোতে কার্ড যোগ করার ধারণা অন্তর্ভুক্ত আছে।'],
];

export function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [phone, setPhone] = useState('');
  const { showToast } = useStore();
  const featured = products.filter((product) => product.featured && !product.isCombo).slice(0, 4);
  const combos = products.filter((product) => product.isCombo);
  const join = (event: FormEvent) => {
    event.preventDefault();
    if (phone.trim().length < 10) return showToast('সঠিক মোবাইল নম্বর লিখুন।', 'error');
    showToast('অফার তালিকায় আপনার নম্বর যোগ হয়েছে।'); setPhone('');
  };

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy reveal-up">
            <span className="eyebrow"><Sparkles size={16}/> হাতে তৈরি প্রিমিয়াম মিষ্টি</span>
            <h1>প্রতিটি লারুতে <em>ঘরের পরিচিত স্বাদ</em></h1>
            <p>তিল, নারকেল, খাঁটি গুড় ও নির্বাচিত উপকরণে তৈরি বাংলা ঐতিহ্যের মিষ্টি—এখন সুন্দর বাক্সে আপনার দরজায়।</p>
            <div className="hero-actions"><Link className="button button-primary button-large" to="/products">এখনই লারু কিনুন <ArrowRight size={18}/></Link><Link className="button button-secondary button-large" to="/combos">কম্বো দেখুন</Link></div>
            <div className="hero-trust"><span><Check size={17}/> বিশুদ্ধ উপকরণ</span><span><Check size={17}/> অর্ডারের পর প্রস্তুত</span><span><Check size={17}/> নিরাপদ প্যাকেজিং</span></div>
          </div>
          <div className="hero-visual reveal-scale">
            <div className="hero-image-shell"><img src="./images/hero-laru.svg" alt="সোনালি তিলের লারু ভর্তি বাটি"/><span className="hero-offer-pill"><strong>১৫% পর্যন্ত</strong><small>কম্বো সাশ্রয়</small></span><span className="hero-rating-pill"><Star size={18} fill="currentColor"/><strong>৪.৯</strong><small>গ্রাহকের ভালোবাসা</small></span></div>
          </div>
        </div>
        <div className="container hero-stats">
          <div><strong>৮+</strong><span>স্বাদ ও কম্বো</span></div><div><strong>৫০০+</strong><span>সন্তুষ্ট পরিবার</span></div><div><strong>৪.৯/৫</strong><span>গড় রেটিং</span></div><div><strong>১০০%</strong><span>যত্নে তৈরি</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><div><span className="eyebrow">সবচেয়ে পছন্দের</span><h2>আজকের জনপ্রিয় লারু</h2><p>পরিচিত স্বাদ, উন্নত উপকরণ এবং সুন্দর পরিবেশনের সমন্বয়।</p></div><Link className="text-link" to="/products">সব পণ্য দেখুন <ArrowRight size={18}/></Link></div>
          <div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
        </div>
      </section>

      <section className="section section-dark combo-showcase">
        <div className="container">
          <div className="section-head light"><div><span className="eyebrow light">এক বাক্সে একাধিক স্বাদ</span><h2>বিশেষ কম্বো প্যাকেজ</h2><p>পরিবার, অতিথি বা উপহারের জন্য সাজানো সাশ্রয়ী প্যাকেজ।</p></div><Link className="text-link light" to="/combos">সব কম্বো <ArrowRight size={18}/></Link></div>
          <div className="combo-grid">{combos.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container values-grid">
          <div className="values-copy"><span className="eyebrow">কেন প্রিমিয়াম লারু</span><h2>স্বাদে ঐতিহ্য, প্রতিটি ধাপে যত্ন</h2><p>পণ্য নির্বাচন থেকে প্যাকেজিং পর্যন্ত প্রতিটি ধাপে আমরা গুণমান, পরিচ্ছন্নতা এবং গ্রাহকের অভিজ্ঞতাকে গুরুত্ব দিই।</p><Link className="button button-secondary" to="/about">আমাদের গল্প <ArrowRight size={18}/></Link></div>
          <div className="values-cards">
            <article><span><Leaf/></span><h3>বিশুদ্ধ উপকরণ</h3><p>নির্বাচিত তিল, নারকেল, গুড়, দুধ ও বাদাম।</p></article>
            <article><span><HeartHandshake/></span><h3>হাতে তৈরি</h3><p>ছোট ব্যাচে যত্ন নিয়ে প্রস্তুত করা হয়।</p></article>
            <article><span><PackageCheck/></span><h3>সুরক্ষিত প্যাকেজিং</h3><p>স্বাদ ও গঠন ভালো রাখতে মানসম্মত বাক্স।</p></article>
            <article><span><Truck/></span><h3>সহজ ডেলিভারি</h3><p>ঢাকা ও দেশের বিভিন্ন এলাকায় অর্ডার সুবিধা।</p></article>
          </div>
        </div>
      </section>

      <section className="section story-section">
        <div className="container story-grid"><div className="story-image"><img src="./images/about-kitchen.svg" alt="প্রিমিয়াম লারু তৈরির গল্পের ইলাস্ট্রেশন"/></div><div className="story-copy"><span className="eyebrow">আমাদের শুরু</span><h2>নানুর রান্নাঘর থেকে আধুনিক উপহারের বাক্সে</h2><p>শৈশবের উৎসব, ঘরের মানুষ এবং পরিচিত রেসিপির স্মৃতি থেকেই প্রিমিয়াম লারুর ধারণা। আমরা ঐতিহ্যবাহী স্বাদকে পরিষ্কার ডিজাইন, নিয়ন্ত্রিত রেসিপি এবং আধুনিক প্যাকেজিংয়ের সঙ্গে উপস্থাপন করি।</p><ul><li><BadgeCheck/> কৃত্রিম চাকচিক্যের বদলে আসল উপকরণের স্বাদ</li><li><BadgeCheck/> প্রতিটি পণ্যের স্পষ্ট উপকরণ ও সংরক্ষণ তথ্য</li><li><BadgeCheck/> ছোট ও বড়—দুই ধরনের অর্ডারের সুবিধা</li></ul><Link className="button button-primary" to="/about">আরও জানুন <ArrowRight size={18}/></Link></div></div>
      </section>

      <section className="section process-section">
        <div className="container"><div className="section-head centered"><div><span className="eyebrow">অর্ডার করা সহজ</span><h2>চার ধাপে মিষ্টি পৌঁছে যাবে</h2></div></div><div className="process-grid">
          <article><span>০১</span><ShoppingBag/><h3>পছন্দ করুন</h3><p>লারু বা কম্বো নির্বাচন করে কার্টে যোগ করুন।</p></article>
          <article><span>০২</span><Box/><h3>ঠিকানা দিন</h3><p>চেকআউটে যোগাযোগ ও ডেলিভারি তথ্য লিখুন।</p></article>
          <article><span>০৩</span><ShieldCheck/><h3>পেমেন্ট বাছুন</h3><p>COD, বিকাশ বা নগদ ডেমো পদ্ধতি নির্বাচন করুন।</p></article>
          <article><span>০৪</span><Gift/><h3>ডেলিভারি নিন</h3><p>অর্ডার নম্বর দিয়ে অগ্রগতি ট্র্যাক করুন।</p></article>
        </div></div>
      </section>

      <section className="section testimonial-section"><div className="container"><div className="section-head centered"><div><span className="eyebrow">গ্রাহকের কথা</span><h2>যারা খেয়েছেন, তারা যা বলেছেন</h2></div></div><div className="review-grid">{reviews.map((review) => <article key={review.name}><div className="stars">{Array.from({length:5}).map((_,i)=><Star key={i} size={17} fill="currentColor"/>)}</div><p>“{review.text}”</p><div><span className="avatar">{review.name.charAt(0)}</span><div><strong>{review.name}</strong><small>{review.product} · ভেরিফায়েড অর্ডার</small></div></div></article>)}</div></div></section>

      <section className="section"><div className="container faq-grid"><div><span className="eyebrow">সাধারণ প্রশ্ন</span><h2>অর্ডারের আগে যা জানতে চান</h2><p>আরও কিছু জানতে যোগাযোগ পেজ থেকে আমাদের বার্তা পাঠান।</p><Link className="button button-secondary" to="/contact">যোগাযোগ করুন</Link></div><div className="accordion">{faqs.map(([question, answer], index)=><article className={openFaq===index?'open':''} key={question}><button type="button" onClick={()=>setOpenFaq(openFaq===index?-1:index)}><span>{question}</span><i>{openFaq===index?'−':'+'}</i></button><div><p>{answer}</p></div></article>)}</div></div></section>

      <section className="section"><div className="container offer-banner"><div><span className="eyebrow light">শুধু নতুন গ্রাহকের জন্য</span><h2>NARU10 কোডে ১০% ছাড়</h2><p>ন্যূনতম ৳৫০০ অর্ডারে সর্বোচ্চ ৳১৫০ ছাড়।</p><form onSubmit={join}><input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="মোবাইল নম্বর" aria-label="মোবাইল নম্বর"/><button className="button button-gold" type="submit">অফার নিন</button></form></div><div className="offer-orb"><Sparkles size={40}/><strong>NARU10</strong><span>কুপন কোড</span></div></div></section>
    </>
  );
}
