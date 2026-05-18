import { Pencil, Trash2, Fuel, Gauge, Calendar, Cog } from 'lucide-react';

const statusConfig = {
  'Satışta': { cls: 'bg-green-500/15 text-green-400 border-green-500/25', dot: 'bg-green-400' },
  'Rezerve':  { cls: 'bg-blue-500/15 text-blue-400 border-blue-500/25',   dot: 'bg-blue-400'  },
  'Satıldı':  { cls: 'bg-red-500/15 text-red-400 border-red-500/25',      dot: 'bg-red-400'   },
};

export default function CarCard({ car, onEdit, onDelete, onDetail }) {
  const status   = statusConfig[car.status] || statusConfig['Satışta'];
  const priceNum = Number(String(car.price).replace(/\./g, '') || 0);
  const kmNum    = Number(String(car.km).replace(/\./g, '')    || 0);

  return (
    <article className="card-hover bg-carbon-800 border border-white/5
                        overflow-hidden group animate-slide-in">

      {/* ── IMAGE (tıklanabilir) ── */}
      <div
        onClick={() => onDetail(car)}
        className="relative h-52 overflow-hidden bg-carbon-700 cursor-pointer"
      >
        {car.image ? (
          <>
            <img
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-full object-cover transition-transform
                         duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t
                            from-carbon-800/80 via-transparent to-transparent" />
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <span className="font-display text-6xl text-carbon-600 tracking-widest select-none">
              {car.brand?.charAt(0) || '?'}
            </span>
          </div>
        )}

        {/* Status */}
        <div className={`absolute top-3 left-3 flex items-center gap-1.5
                         px-2.5 py-1 border text-[11px] font-medium
                         tracking-wide ${status.cls}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
          {car.status}
        </div>

        {/* Hover hint */}
        <div className="absolute inset-0 flex items-center justify-center
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-black/60 backdrop-blur-sm text-white text-xs
                           px-4 py-2 tracking-widest font-medium border border-white/20">
            DETAY GÖRÜNTÜLE
          </span>
        </div>

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <p className="font-display text-xl text-gold-400 tracking-wider drop-shadow-lg">
            {priceNum.toLocaleString('tr-TR')} ₺
          </p>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="p-4">
        <div
          onClick={() => onDetail(car)}
          className="cursor-pointer mb-3 group/title"
        >
          <h3 className="font-display text-2xl tracking-wider text-white
                         leading-none group-hover/title:text-gold-400/80 transition-colors">
            {car.brand}
          </h3>
          <p className="text-gold-400 text-sm font-medium mt-0.5">
            {car.model}
            <span className="text-carbon-500 font-normal ml-2">· {car.color}</span>
          </p>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-3 py-3 border-t border-b
                        border-white/5 mb-4 flex-wrap">
          {[
            { icon: <Calendar size={12}/>, val: car.year },
            { icon: <Gauge size={12}/>,    val: `${kmNum.toLocaleString('tr-TR')} km` },
            { icon: <Fuel size={12}/>,     val: car.fuel },
            { icon: <Cog size={12}/>,      val: car.transmission },
          ].map(({ icon, val }, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="text-gold-400/50">{icon}</span>
              {val}
              {i < 3 && <span className="ml-2 w-px h-3 bg-carbon-600 inline-block" />}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(car)}
            className="flex-1 flex items-center justify-center gap-2 py-2 text-xs
                       font-medium bg-carbon-700 hover:bg-carbon-600 text-gray-300
                       hover:text-white border border-white/5 hover:border-gold-400/30
                       transition-all duration-200"
          >
            <Pencil size={13} /> Düzenle
          </button>
          <button
            onClick={() => onDelete(car.id)}
            className="flex items-center justify-center px-3 py-2 text-xs
                       bg-carbon-700 hover:bg-red-950/50 text-carbon-500
                       hover:text-red-400 border border-white/5
                       hover:border-red-500/30 transition-all duration-200"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </article>
  );
}