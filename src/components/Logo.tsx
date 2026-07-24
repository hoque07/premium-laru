import { Link } from 'react-router-dom';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="brand-logo" aria-label="প্রিমিয়াম লারু হোমপেজ">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      {!compact && (
        <span className="brand-copy">
          <strong>প্রিমিয়াম লারু</strong>
          <small>ঐতিহ্যের স্বাদ</small>
        </span>
      )}
    </Link>
  );
}
