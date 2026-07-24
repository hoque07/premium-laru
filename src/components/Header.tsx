import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';

const navItems = [
  { to: '/', label: 'হোম' },
  { to: '/products', label: 'সকল লারু' },
  { to: '/combos', label: 'কম্বো অফার' },
  { to: '/about', label: 'আমাদের গল্প' },
  { to: '/contact', label: 'যোগাযোগ' },
];

export function Header() {
  const { cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <>
      <div className="announcement-bar">
        <span>ঢাকার ভিতরে ৳১,২০০+ অর্ডারে ফ্রি ডেলিভারি</span>
        <Link to="/track-order">অর্ডার ট্র্যাক করুন</Link>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="প্রধান নেভিগেশন">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? 'active' : ''}>{item.label}</NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <Link className="icon-button" to="/products" aria-label="পণ্য খুঁজুন"><Search size={20} /></Link>
            <Link className="icon-button badge-button" to="/wishlist" aria-label="পছন্দের তালিকা">
              <Heart size={20} />{wishlist.length > 0 && <span>{wishlist.length}</span>}
            </Link>
            <Link className="icon-button badge-button" to="/cart" aria-label="কার্ট">
              <ShoppingBag size={20} />{cartCount > 0 && <span>{cartCount}</span>}
            </Link>
            <button className="icon-button mobile-menu-button" type="button" onClick={() => setOpen(true)} aria-label="মেনু খুলুন"><Menu size={22} /></button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu-overlay ${open ? 'open' : ''}`} onClick={() => setOpen(false)} aria-hidden={!open}>
        <aside className="mobile-menu" onClick={(event) => event.stopPropagation()}>
          <div className="mobile-menu-head"><Logo /><button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="মেনু বন্ধ করুন"><X size={22} /></button></div>
          <nav aria-label="মোবাইল নেভিগেশন">
            {navItems.map((item) => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}
            <NavLink to="/track-order">অর্ডার ট্র্যাক করুন</NavLink>
            <NavLink to="/admin">ডেমো অ্যাডমিন</NavLink>
          </nav>
        </aside>
      </div>
    </>
  );
}
