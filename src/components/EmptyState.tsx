import { ArrowLeft, PackageOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EmptyState({ title, text, action = 'লারু দেখুন' }: { title: string; text: string; action?: string }) {
  return <div className="empty-state"><span className="empty-state-icon"><PackageOpen size={34}/></span><h2>{title}</h2><p>{text}</p><Link className="button button-primary" to="/products"><ArrowLeft size={17}/>{action}</Link></div>;
}
