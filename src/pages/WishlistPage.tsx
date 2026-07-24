import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';

export function WishlistPage() {
  const { wishlist } = useStore();
  const selected = products.filter((product)=>wishlist.includes(product.id));
  return <section className="section page-min-height"><div className="container"><div className="page-title-row"><div><span className="eyebrow">পরে কিনবেন</span><h1>পছন্দের তালিকা</h1></div></div>{selected.length?<div className="product-grid">{selected.map((product)=><ProductCard key={product.id} product={product}/>)}</div>:<EmptyState title="পছন্দের তালিকা খালি" text="যে লারুগুলো ভালো লাগে, হৃদয় চিহ্নে চাপ দিয়ে এখানে রাখুন।"/>}</div></section>;
}
