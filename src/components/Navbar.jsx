import { Link, useLocation } from 'react-router-dom';
import { Car, LayoutGrid, Info, Plus, Gauge } from 'lucide-react';

export default function Navbar({ onAddNew }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const links = [
    { to: '/',      icon: <LayoutGrid size={15} />, label: 'Ana Sayfa' },
    { to: '/cars',  icon: <Car size={15} />,        label: 'Araçlar' },
    { to: '/about', icon: <Info size={15} />,       label: 'Hakkında' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[60px]">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="relative w-8 h-8 bg-gold-400 flex items-center justify-center shrink-0
                              group-hover:bg-gold-500 transition-colors">
                <Gauge size={16} className="text-carbon-950" />
                <div className="absolute inset-0 bg-gold-400 opacity-0 group-hover:opacity-40
                                blur-md transition-opacity" />
              </div>
              <div className="leading-none">
                <p className="font-display text-[22px] tracking-[0.2em] text-white leading-none">
                  AUTO<span className="text-gold-400">GALLERY</span>
                </p>
                <p className="text-[9px] tracking-[0.35em] text-carbon-500 font-medium uppercase">
                  Premium Motor Group
                </p>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {links.map(({ to, icon, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-2 px-4 py-2 text-sm transition-all duration-200 relative group ${
                    isActive(to)
                      ? 'text-gold-400'
                      : 'text-gray-500 hover:text-gray-200'
                  }`}
                >
                  {icon}
                  <span className="font-medium">{label}</span>
                  {isActive(to) && (
                    <span className="absolute bottom-0 left-4 right-4 h-px bg-gold-400" />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={onAddNew}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={15} />
              <span className="hidden sm:inline">Araç Ekle</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass-card border-t border-white/5">
        <div className="flex">
          {links.map(({ to, icon, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex-1 flex flex-col items-center gap-1 py-3 text-[11px] font-medium
                          transition-colors ${
                isActive(to) ? 'text-gold-400' : 'text-carbon-500 hover:text-gray-300'
              }`}
            >
              {icon}
              {label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}