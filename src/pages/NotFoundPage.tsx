import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
export function NotFoundPage(){return <section className="section page-min-height"><div className="container not-found"><span>৪০৪</span><h1>এই পেজটি পাওয়া যায়নি</h1><p>লিংকটি পরিবর্তন হয়েছে অথবা ঠিকানায় ভুল আছে।</p><Link className="button button-primary" to="/"><Home size={18}/> হোমপেজে ফিরুন</Link></div></section>}
