import { X, Pencil, Trash2, Fuel, Gauge, Calendar, Cog,
         Palette, Tag, CheckCircle, Clock, TrendingUp,
         ChevronLeft, Share2 } from 'lucide-react';

const statusConfig = {
  'Satışta': { cls: 'bg-green-500/15 text-green-400 border-green-500/30', dot: 'bg-green-400', icon: <TrendingUp size={12}/> },
  'Rezerve':  { cls: 'bg-blue-500/15 text-blue-400 border-blue-500/30',   dot: 'bg-blue-400',  icon: <Clock size={12}/> },
  'Satıldı':  { cls: 'bg-red-500/15 text-red-400 border-red-500/30',      dot: 'bg-red-400',   icon: <CheckCircle size={12}/> },
};

export default function CarDetail({ isOpen, car, onClose, onEdit, onDelete }) {
  if (!isOpen || !car) return null;

  const status  = statusConfig[car.status] || statusConfig['Satışta'];
  const priceNum = Number(String(car.price).replace(/\./g,'') || 0);
  const kmNum    = Number(String(car.km).replace(/\./g,'')    || 0);

  const specs = [
    { icon: <Calendar size={16}/>, label: 'Model Yılı',   value: car.year           },
    { icon: <Gauge size={16}/>,    label: 'Kilometre',    value: `${kmNum.toLocaleString('tr-TR')} km` },
    { icon: <Fuel size={16}/>,     label: 'Yakıt Tipi',   value: car.fuel           },
    { icon: <Cog size={16}/>,      label: 'Vites',        value: car.transmission   },
    { icon: <Palette size={16}/>,  label: 'Renk',         value: car.color || '—'   },
    { icon: <Tag size={16}/>,      label: 'Durum',        value: car.status         },
  ];

  return (
    <div className="fixed inset-0 z-[60]" style={{ animation: 'fadeIn .2s ease' }}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />

      {/* Panel */}
      <div className="relative flex items-center justify-center min-h-screen p-4">
        <div
          className="w-full max-w-3xl bg-carbon-900 border border-white/8
                     shadow-2xl shadow-black/80 overflow-hidden max-h-[92vh] overflow-y-auto"
          style={{ animation: 'slideIn .3s cubic-bezier(.22,.68,0,1.1)' }}
        >
          {/* ── IMAGE HERO ── */}
          <div className="relative h-72 sm:h-96 overflow-hidden bg-carbon-800">
            {car.image ? (
              <>
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t
                                from-carbon-900 via-carbon-900/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r
                                from-carbon-900/60 via-transparent to-transparent" />
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <span className="font-display text-[8rem] text-carbon-700 tracking-widest select-none">
                  {car.brand?.charAt(0)}
                </span>
              </div>
            )}

            {/* Top bar */}
            <div className="absolute top-0 left-0 right-0 flex items-center
                            justify-between p-4">
              <button onClick={onClose}
                className="flex items-center gap-1.5 text-xs text-white/70
                           hover:text-white bg-black/30 hover:bg-black/50
                           backdrop-blur-sm px-3 py-1.5 transition-all">
                <ChevronLeft size={14} /> Geri
              </button>
              <div className={`flex items-center gap-1.5 px-3 py-1.5
                              border text-xs font-medium backdrop-blur-sm ${status.cls}`}>
                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${status.dot}`} />
                {car.status}
              </div>
            </div>

            {/* Bottom overlay content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-gold-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-1">
                {car.year} · {car.fuel} · {car.transmission}
              </p>
              <h1 className="font-display text-5xl sm:text-6xl text-white tracking-widest leading-none">
                {car.brand}
              </h1>
              <h2 className="font-display text-2xl sm:text-3xl text-gold-400 tracking-widest">
                {car.model}
              </h2>
            </div>
          </div>

          {/* ── BODY ── */}
          <div className="p-6">

            {/* Price + actions */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[11px] text-carbon-500 uppercase tracking-widest mb-1">
                  Satış Fiyatı
                </p>
                <p className="font-display text-4xl text-gradient tracking-wider">
                  {priceNum.toLocaleString('tr-TR')} ₺
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(car)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium
                             bg-gold-400 hover:bg-gold-500 text-carbon-950
                             transition-all active:scale-95"
                >
                  <Pencil size={14} /> Düzenle
                </button>
                <button
                  onClick={() => onDelete(car.id)}
                  className="flex items-center gap-2 px-3 py-2.5 text-sm
                             border border-red-500/30 text-red-400 hover:bg-red-950/40
                             transition-all active:scale-95"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="gold-line mb-6 opacity-20" />

            {/* Specs grid */}
            <div className="mb-6">
              <p className="section-label mb-4">Teknik Özellikler</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {specs.map(({ icon, label, value }) => (
                  <div key={label}
                    className="bg-carbon-800/60 border border-white/5
                               hover:border-gold-400/15 transition-colors p-4 group">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-gold-400/50 group-hover:text-gold-400
                                       transition-colors">
                        {icon}
                      </span>
                      <p className="text-[10px] text-carbon-500 uppercase tracking-widest">
                        {label}
                      </p>
                    </div>
                    <p className="text-white font-medium text-sm">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="mb-6">
                <p className="section-label mb-3">Açıklama</p>
                <div className="bg-carbon-800/40 border border-white/5 p-4">
                  <p className="text-carbon-400 text-sm leading-relaxed">
                    {car.description}
                  </p>
                </div>
              </div>
            )}

            {/* Bottom actions */}
            <div className="flex gap-3 pt-4 border-t border-white/5">
              <button onClick={onClose} className="btn-ghost flex-1 py-3 text-sm">
                Kapat
              </button>
              <button
                onClick={() => onEdit(car)}
                className="btn-primary flex-1 flex items-center justify-center gap-2 py-3 text-sm"
              >
                <Pencil size={14} /> Düzenlemeye Geç
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}