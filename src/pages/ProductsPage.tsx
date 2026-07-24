import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { categories, products } from '../data/products';

export function ProductsPage({ comboOnly = false }: { comboOnly?: boolean }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(comboOnly ? 'কম্বো' : 'সব');
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    const result = products.filter((product) => {
      const categoryMatch = comboOnly ? product.isCombo : category === 'সব' || product.category === category;
      const queryMatch = `${product.name} ${product.shortDescription} ${product.category}`.toLowerCase().includes(query.trim().toLowerCase());
      return Boolean(categoryMatch && queryMatch);
    });
    return [...result].sort((a, b) => {
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [category, comboOnly, query, sort]);

  return (
    <>
      <section className="page-hero compact-page-hero"><div className="container"><span className="eyebrow">{comboOnly ? 'সাশ্রয়ী ও সুন্দর প্যাকেজ' : 'সব স্বাদ একসঙ্গে'}</span><h1>{comboOnly ? 'কম্বো অফার' : 'সকল লারু'}</h1><p>{comboOnly ? 'পরিবার, অতিথি ও উপহারের জন্য তৈরি বিশেষ বাক্স।' : 'আপনার পছন্দের স্বাদ খুঁজে কার্টে যোগ করুন।'}</p></div></section>
      <section className="section shop-section"><div className="container">
        <div className="shop-toolbar">
          <label className="search-field"><Search size={19}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="লারু খুঁজুন..."/></label>
          <label className="sort-field"><SlidersHorizontal size={18}/><select value={sort} onChange={(e)=>setSort(e.target.value)}><option value="featured">জনপ্রিয় আগে</option><option value="low">কম দাম আগে</option><option value="high">বেশি দাম আগে</option><option value="rating">রেটিং আগে</option></select></label>
        </div>
        {!comboOnly && <div className="category-pills">{categories.map((item)=><button type="button" key={item} className={category===item?'active':''} onClick={()=>setCategory(item)}>{item}</button>)}</div>}
        <div className="result-count"><span>{filtered.length}টি পণ্য পাওয়া গেছে</span></div>
        {filtered.length > 0 ? <div className="product-grid">{filtered.map((product)=><ProductCard key={product.id} product={product}/>)}</div> : <div className="no-results"><h2>কোনো পণ্য পাওয়া যায়নি</h2><p>অন্য শব্দ বা ক্যাটাগরি দিয়ে চেষ্টা করুন।</p></div>}
      </div></section>
    </>
  );
}
