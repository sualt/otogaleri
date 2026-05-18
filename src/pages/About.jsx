const stack = [
  ['Framework',       'ReactJS 18 + Vite'],
  ['Stil Kütüphanesi','Tailwind CSS v3'],
  ['Routing',         'React Router DOM v6'],
  ['İkonlar',         'Lucide React'],
  ['Durum Yönetimi',  'React useState / useEffect'],
  ['Veri Kalıcılığı', 'LocalStorage API'],
  ['Deploy',          'Netlify'],
  ['Versiyon Kontrol','Git + GitHub'],
];

const crud = [
  ['CREATE', 'Yeni araç ekleme — CarModal formu'],
  ['READ',   'Araç listeleme — filtreleme & sıralama'],
  ['UPDATE', 'Araç düzenleme — mevcut veriyi güncelleme'],
  ['DELETE', 'Araç silme — onay ile kaldırma'],
];

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 pb-24 md:pb-16">
      {/* Header */}
      <div className="mb-10">
        <p className="section-label mb-2">Proje Hakkında</p>
        <h1 className="font-display text-5xl tracking-widest text-white">
          AUTO<span className="text-gradient">GALLERY</span>
        </h1>
        <div className="gold-line mt-4 opacity-40" />
      </div>

      <p className="text-carbon-500 leading-relaxed mb-8">
        <strong className="text-white">AutoGallery Pro</strong>, modern oto galerileri için
        geliştirilmiş bir araç envanter yönetim sistemidir. Web Geliştirme eğitimi
        kapsamında CRUD operasyonlarını ReactJS ile uygulamak amacıyla tasarlanmıştır.
      </p>

      {/* CRUD */}
      <div className="mb-8">
        <h2 className="font-display text-2xl tracking-widest text-white mb-4">
          CRUD <span className="text-gold-400">OPERASYONLARİ</span>
        </h2>
        <div className="space-y-2">
          {crud.map(([op, desc]) => (
            <div key={op}
              className="flex items-center gap-4 p-4 bg-carbon-800/50
                         border border-white/5 hover:border-gold-400/15 transition-colors">
              <span className="font-display text-lg text-gold-400 tracking-widest w-20 shrink-0">
                {op}
              </span>
              <span className="text-carbon-400 text-sm">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech stack */}
      <div>
        <h2 className="font-display text-2xl tracking-widest text-white mb-4">
          TEKNOLOJİ <span className="text-gold-400">STACKİ</span>
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {stack.map(([k, v]) => (
            <div key={k}
              className="p-4 bg-carbon-800/50 border border-white/5
                         hover:border-gold-400/15 transition-colors">
              <p className="text-[10px] text-carbon-600 uppercase tracking-widest mb-1">{k}</p>
              <p className="text-gold-400 text-sm font-medium">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}