import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import CarCard from '../components/CarCard';
import StatsBar from '../components/StatsBar';

export default function CarList({ cars, onEdit, onDelete, onAddNew ,onDetail }) {
  const [search,       setSearch]       = useState('');
  const [filterStatus, setFilterStatus] = useState('Tümü');
  const [filterFuel,   setFilterFuel]   = useState('Tümü');
  const [sortBy,       setSortBy]       = useState('newest');

  const statusOpts = ['Tümü', 'Satışta', 'Rezerve', 'Satıldı'];
  const fuelOpts   = ['Tümü', 'Benzin', 'Dizel', 'Elektrik', 'Hibrit', 'LPG'];

  const filtered = cars
    .filter(c => {
      const q = search.toLowerCase();
      return (
        c.brand?.toLowerCase().includes(q) ||
        c.model?.toLowerCase().includes(q) ||
        c.color?.toLowerCase().includes(q)
      );
    })
    .filter(c => filterStatus === 'Tümü' || c.status === filterStatus)
    .filter(c => filterFuel   === 'Tümü' || c.fuel   === filterFuel)
    .sort((a, b) => {
      const pa = Number(String(a.price).replace(/\./g, '') || 0);
      const pb = Number(String(b.price).replace(/\./g, '') || 0);
      if (sortBy === 'price-asc')  return pa - pb;
      if (sortBy === 'price-desc') return pb - pa;
      if (sortBy === 'year')       return Number(b.year) - Number(a.year);
      return b.id - a.id;
    });

  return (
    <div className="pb-20 md:pb-0">
      <StatsBar cars={cars} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="flex items-end justify-between mb-7">
          <div>
            <p className="section-label mb-1">Envanter</p>
            <h1 className="font-display text-4xl tracking-widest text-white">
              ARAÇ <span className="text-gradient">STOĞU</span>
            </h1>
          </div>
          <button
            onClick={onAddNew}
            className="btn-primary hidden sm:flex items-center gap-2"
          >
            + Yeni Araç
          </button>
        </div>

        {/* Filter bar */}
        <div className="bg-carbon-800/60 border border-white/5 p-4 mb-6
                        flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-carbon-500" />
            <input
              type="text"
              placeholder="Marka, model veya renk..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-carbon-700 border border-white/5 text-white text-sm
                         pl-9 pr-3 py-2.5 focus:outline-none focus:border-gold-400/50
                         transition-colors placeholder-carbon-500"
            />
          </div>

          <div className="flex gap-1 flex-wrap">
            {statusOpts.map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`text-xs px-3 py-2 transition-all duration-150 ${
                  filterStatus === s
                    ? 'bg-gold-400 text-carbon-950 font-semibold'
                    : 'bg-carbon-700 text-carbon-500 hover:text-white border border-white/5'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <SlidersHorizontal size={14} className="text-carbon-500" />
            <select
              value={filterFuel}
              onChange={e => setFilterFuel(e.target.value)}
              className="bg-carbon-700 border border-white/5 text-carbon-400 text-xs
                         px-3 py-2 focus:outline-none cursor-pointer"
            >
              {fuelOpts.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-carbon-700 border border-white/5 text-carbon-400 text-xs
                         px-3 py-2 focus:outline-none cursor-pointer"
            >
              <option value="newest">En Yeni</option>
              <option value="price-asc">Fiyat ↑</option>
              <option value="price-desc">Fiyat ↓</option>
              <option value="year">Yıl ↓</option>
            </select>
          </div>
        </div>

        {/* Result info */}
        <p className="text-xs text-carbon-500 mb-4">
          {filtered.length} araç gösteriliyor
          {search && ` — "${search}" araması`}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(car => (
              <CarCard
                 key={car.id}
                 car={car}
                 onEdit={onEdit}
                 onDelete={onDelete}
                 onDetail={onDetail}
/>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 border border-dashed border-carbon-700">
            <p className="font-display text-3xl tracking-widest text-carbon-700">
              SONUÇ BULUNAMADI
            </p>
            <p className="text-carbon-600 text-sm mt-2 mb-6">
              Filtreleri değiştir veya yeni araç ekle
            </p>
            <button onClick={onAddNew} className="btn-primary">
              Araç Ekle
            </button>
          </div>
        )}
      </div>
    </div>
  );
}