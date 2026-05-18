import { Car, TrendingUp, CheckCircle, Clock, DollarSign } from 'lucide-react';

export default function StatsBar({ cars }) {
  const satista  = cars.filter(c => c.status === 'Satışta').length;
  const rezerve  = cars.filter(c => c.status === 'Rezerve').length;
  const satildi  = cars.filter(c => c.status === 'Satıldı').length;
  const toplam   = cars.length;

  const portfolyo = cars
    .filter(c => c.status === 'Satışta')
    .reduce((s, c) => s + Number(String(c.price).replace(/\./g, '') || 0), 0);

  const fmt = (n) =>
    n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M ₺`
    : n >= 1_000   ? `${(n / 1_000).toFixed(0)}K ₺`
    : `${n} ₺`;

  const stats = [
    { label: 'Toplam Araç',     value: toplam,        color: 'text-white',      icon: <Car size={14} /> },
    { label: 'Satışta',         value: satista,       color: 'text-green-400',  icon: <TrendingUp size={14} /> },
    { label: 'Rezerve',         value: rezerve,       color: 'text-blue-400',   icon: <Clock size={14} /> },
    { label: 'Satıldı',         value: satildi,       color: 'text-red-400',    icon: <CheckCircle size={14} /> },
    { label: 'Portföy Değeri',  value: fmt(portfolyo),color: 'text-gold-400',   icon: <DollarSign size={14} /> },
  ];

  return (
    <div className="border-b border-white/5 bg-carbon-900/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-0 overflow-x-auto">
          {stats.map((s, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-5 py-3 shrink-0 border-r border-white/5 last:border-0"
            >
              <span className={`${s.color} opacity-70`}>{s.icon}</span>
              <div>
                <p className="text-[10px] text-carbon-500 leading-none tracking-wider uppercase">{s.label}</p>
                <p className={`text-sm font-semibold leading-tight mt-0.5 ${s.color}`}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}