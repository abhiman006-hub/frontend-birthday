import { NavLink } from 'react-router-dom';
import { Heart } from 'lucide-react';
export default function Navbar({ paths }) {
  return (
    <nav className="nav" aria-label="Pages">
      {paths.map((p, i) => <NavLink key={p} to={p} end aria-label={`Page ${i + 1}`}><Heart size={16} /></NavLink>)}
    </nav>
  );
}
