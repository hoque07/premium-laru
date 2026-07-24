import { Camera, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';

export function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useStore();
  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return showToast('ইমেইল বা মোবাইল নম্বর লিখুন।', 'error');
    showToast('সাবস্ক্রিপশন সফল হয়েছে।');
    setEmail('');
  };
  return (
    <footer className="site-footer">
      <div className="footer-cta container">
        <div><span className="eyebrow light">নতুন স্বাদের খবর</span><h2>অফার ও নতুন লারুর আপডেট পান</h2><p>স্প্যাম নয়—শুধু দরকারি খবর ও বিশেষ ছাড়।</p></div>
        <form onSubmit={subscribe}><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ইমেইল বা মোবাইল" aria-label="ইমেইল বা মোবাইল"/><button className="button button-gold" type="submit">সাবস্ক্রাইব <Send size={17}/></button></form>
      </div>
      <div className="container footer-grid">
        <div className="footer-brand"><Logo /><p>বিশুদ্ধ উপকরণ, যত্নশীল প্রস্তুতি এবং বাংলার ঘরোয়া স্বাদ—প্রতিটি বাক্সে।</p><div className="social-row"><a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><MessageCircle size={18}/></a><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera size={18}/></a></div></div>
        <div><h3>দ্রুত লিংক</h3><Link to="/products">সকল লারু</Link><Link to="/combos">কম্বো অফার</Link><Link to="/track-order">অর্ডার ট্র্যাকিং</Link><Link to="/wishlist">পছন্দের তালিকা</Link></div>
        <div><h3>গ্রাহক সেবা</h3><Link to="/policy/delivery">ডেলিভারি নীতি</Link><Link to="/policy/refund">রিফান্ড নীতি</Link><Link to="/policy/privacy">গোপনীয়তা নীতি</Link><Link to="/contact">যোগাযোগ</Link></div>
        <div className="contact-list"><h3>যোগাযোগ</h3><span><Phone size={17}/> ০১৭০০-০০০০০০</span><span><Mail size={17}/> hello@premiumlaru.test</span><span><MapPin size={17}/> ঢাকা, বাংলাদেশ</span></div>
      </div>
      <div className="footer-bottom container"><span>© ২০২৬ প্রিমিয়াম লারু। সর্বস্বত্ব সংরক্ষিত।</span><span>ভালোবাসায় তৈরি বাংলা মিষ্টির অভিজ্ঞতা</span></div>
    </footer>
  );
}
