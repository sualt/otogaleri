import { useState, useEffect, useCallback } from 'react';
import { X, Save, Car, AlertCircle, Image } from 'lucide-react';
import {
  defaultCar, fuelTypes, transmissionTypes, statusTypes, carBrands
} from '../interfaces/carInterface';

export default function CarModal({ isOpen, onClose, onSave, editCar }) {
  const [form,   setForm]   = useState({ ...defaultCar });
  const [errors, setErrors] = useState({});

  // Sadece modal açıldığında formu doldur
  useEffect(() => {
    if (!isOpen) return;
    setForm(editCar ? { ...editCar } : { ...defaultCar, id: Date.now() });
    setErrors({});
  }, [isOpen, editCar]);

  const validate = () => {
    const e = {};
    if (!form.brand)              e.brand = 'Zorunlu alan';
    if (!form.model.trim())       e.model = 'Zorunlu alan';
    if (!form.year || isNaN(form.year)) e.year = 'Geçerli yıl girin';
    if (!form.price.trim())       e.price = 'Zorunlu alan';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // useCallback ile stabil referans — re-render yok
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form);
    onClose();
  };

  if (!isOpen) return null;

  const inputCls = (field) =>
    `w-full bg-carbon-900 border text-white text-sm px-3 py-2.5
     focus:outline-none transition-colors placeholder-carbon-600
     ${errors[field]
       ? 'border-red-500/60 focus:border-red-400'
       : 'border-carbon-600 focus:border-gold-400'}`;

  const selectCls =
    `w-full bg-carbon-900 border border-carbon-600 text-white text-sm
     px-3 py-2.5 focus:outline-none focus:border-gold-400
     transition-colors cursor-pointer`;

  const Label = ({ children, required }) => (
    <label className="block text-[10px] font-semibold text-carbon-500
                       uppercase tracking-[0.2em] mb-1.5">
      {children}{required && <span className="text-gold-400 ml-1">*</span>}
    </label>
  );

  const ErrorMsg = ({ field }) => errors[field] ? (
    <p className="flex items-center gap-1 text-red-400 text-[11px] mt-1">
      <AlertCircle size={10} />{errors[field]}
    </p>
  ) : null;

  return (
    <div className="fixed inset-0 z-[60]" style={{ animation: 'fadeIn .2s ease' }}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-xl bg-carbon-800 border border-white/8
                        shadow-2xl shadow-black max-h-[92vh] overflow-y-auto"
             style={{ animation: 'slideIn .25s ease' }}>

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4
                          border-b border-white/5 sticky top-0 bg-carbon-800 z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gold-400 flex items-center justify-center shrink-0">
                <Car size={15} className="text-carbon-950" />
              </div>
              <div>
                <h2 className="font-display text-lg tracking-[0.15em] text-white leading-none">
                  {editCar ? 'ARACI DÜZENLE' : 'YENİ ARAÇ EKLE'}
                </h2>
                <p className="text-[11px] text-carbon-500 mt-0.5">
                  {editCar ? `${editCar.brand} ${editCar.model}` : 'Bilgileri eksiksiz doldurun'}
                </p>
              </div>
            </div>
            <button onClick={onClose}
              className="text-carbon-500 hover:text-white transition-colors
                         hover:bg-carbon-700 p-1.5 rounded">
              <X size={18} />
            </button>
          </div>

          {/* Form */}
          <div className="px-6 py-5 space-y-4">

            {/* Marka + Model */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label required>Marka</Label>
                <select name="brand" value={form.brand}
                  onChange={handleChange} className={selectCls}>
                  <option value="">Seçiniz</option>
                  {carBrands.map(b => <option key={b}>{b}</option>)}
                </select>
                <ErrorMsg field="brand" />
              </div>
              <div>
                <Label required>Model</Label>
                <input name="model" value={form.model} onChange={handleChange}
                  placeholder="M3 Competition" className={inputCls('model')} />
                <ErrorMsg field="model" />
              </div>
            </div>

            {/* Yıl + Renk */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label required>Yıl</Label>
                <input name="year" value={form.year} onChange={handleChange}
                  placeholder="2023" type="number" min="1950" max="2025"
                  className={inputCls('year')} />
                <ErrorMsg field="year" />
              </div>
              <div>
                <Label>Renk</Label>
                <input name="color" value={form.color} onChange={handleChange}
                  placeholder="Siyah" className={inputCls('color')} />
              </div>
            </div>

            {/* Fiyat + KM */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label required>Fiyat (₺)</Label>
                <input name="price" value={form.price} onChange={handleChange}
                  placeholder="1.500.000" className={inputCls('price')} />
                <ErrorMsg field="price" />
              </div>
              <div>
                <Label>Kilometre</Label>
                <input name="km" value={form.km} onChange={handleChange}
                  placeholder="25.000" className={inputCls('km')} />
              </div>
            </div>

            {/* Yakıt + Vites + Durum */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label>Yakıt</Label>
                <select name="fuel" value={form.fuel}
                  onChange={handleChange} className={selectCls}>
                  {fuelTypes.map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <Label>Vites</Label>
                <select name="transmission" value={form.transmission}
                  onChange={handleChange} className={selectCls}>
                  {transmissionTypes.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <Label>Durum</Label>
                <select name="status" value={form.status}
                  onChange={handleChange} className={selectCls}>
                  {statusTypes.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Görsel */}
            <div>
              <Label>Görsel URL</Label>
              <input name="image" value={form.image} onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                className={inputCls('image')} />
              {form.image && (
                <div className="mt-2 h-32 overflow-hidden border border-white/5">
                  <img src={form.image} alt="önizleme"
                    className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            {/* Açıklama */}
            <div>
              <Label>Açıklama</Label>
              <textarea name="description" value={form.description}
                onChange={handleChange} rows={3} placeholder="Araç hakkında kısa bilgi..."
                className={`${inputCls('description')} resize-none`} />
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 px-6 py-4 border-t border-white/5
                          sticky bottom-0 bg-carbon-800">
            <button onClick={onClose} className="btn-ghost flex-1 py-2.5">
              İptal
            </button>
            <button onClick={handleSubmit}
              className="btn-primary flex-1 flex items-center justify-center gap-2 py-2.5">
              <Save size={14} />
              {editCar ? 'Güncelle' : 'Kaydet'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}