import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Star, ChevronDown } from 'lucide-react';

export default function Home({ onAddNew, cars = [] }) {
  const satista = cars.filter(c => c.status === 'Satışta').length;

  const features = [
    {
      icon: <Shield size={20} className="text-gold-400" />,
      title: 'Ekspertizli Stok',
      desc: 'Her araç eklenirken detaylı bilgi ve görsel kayıt sisteme işlenir.',
    },
    {
      icon: <Zap size={20} className="text-gold-400" />,
      title: 'Anlık Yönetim',
      desc: 'Ekleme, düzenleme ve silme işlemleri saniyeler içinde tamamlanır.',
    },
    {
      icon: <Star size={20} className="text-gold-400" />,
      title: 'Premium Arayüz',
      desc: 'Profesyonel görünüm ile galerinizi dijital dünyada en iyi şekilde sergileyin.',
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative flex flex-col items-center justify-center
                           text-center px-4 pt-28 pb-24 min-h-[90vh]">

        {/* Grid background */}
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />

        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b
                        from-carbon-950/30 via-carbon-950/20 to-carbon-950" />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold-400/20
                          bg-gold-400/5 mb-8 animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="section-label">{satista} Araç Aktif Satışta</span>
          </div>

          {/* Headline */}
          <h1 className="font-display leading-none mb-6 animate-fade-up animate-delay-100">
            <span className="block text-[clamp(4rem,12vw,9rem)] text-white tracking-widest">
              AUTO
            </span>
            <span className="block text-[clamp(4rem,12vw,9rem)] text-gradient tracking-widest
                             -mt-3 sm:-mt-6">
              GALLERY
            </span>
            <span className="block text-[clamp(1.5rem,4vw,3rem)] text-carbon-600
                             tracking-[0.5em] font-body font-light mt-2">
              PREMIUM MOTOR GROUP
            </span>
          </h1>

          {/* Sub */}
          <p className="text-gray-500 text-base sm:text-lg max-w-lg mx-auto mb-10
                        leading-relaxed animate-fade-up animate-delay-200">
            Galerinizin tüm araç envanterini modern bir arayüzle yönetin.
            Hızlı, güvenilir ve profesyonel.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center
                          animate-fade-up animate-delay-300">
            <button
              onClick={onAddNew}
              className="btn-primary flex items-center justify-center gap-2 text-base px-8 py-3"
            >
              Araç Ekle
              <ArrowRight size={16} />
            </button>
            <Link
              to="/cars"
              className="btn-ghost flex items-center justify-center gap-2 text-base px-8 py-3"
            >
              Stoku Görüntüle
            </Link>
          </div>

          {/* Scroll hint */}
          <div className="mt-20 flex flex-col items-center gap-2 text-carbon-600
                          animate-bounce animate-delay-400">
            <ChevronDown size={20} />
          </div>
        </div>
      </section>

      {/* ── GOLD DIVIDER ── */}
      <div className="gold-line mx-8 opacity-30" />

      {/* ── FEATURES ── */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Neden AutoGallery?</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-widest">
            HER ŞEY <span className="text-gradient">KONTROL</span>ÜNÜZDE
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-6 bg-carbon-800/50 border border-white/5
                         hover:border-gold-400/20 hover:bg-carbon-800
                         transition-all duration-300 group"
            >
              <div className="w-10 h-10 bg-gold-400/10 flex items-center justify-center
                              mb-4 group-hover:bg-gold-400/20 transition-colors">
                {f.icon}
              </div>
              <h3 className="text-white font-semibold mb-2 text-sm tracking-wide">{f.title}</h3>
              <p className="text-carbon-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="max-w-4xl mx-auto px-4 pb-24">
        <div className="relative overflow-hidden border border-gold-400/20 bg-carbon-800/30 p-10
                        text-center">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-gold-400/5 rounded-full blur-2xl" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-gold-400/5 rounded-full blur-2xl" />
          <p className="section-label mb-3">Hemen Başlayın</p>
          <h2 className="font-display text-3xl sm:text-4xl text-white tracking-widest mb-4">
            GALERİNİZİ <span className="text-gradient">DİJİTAL</span>LEŞTIRIN
          </h2>
          <p className="text-carbon-500 text-sm mb-6 max-w-md mx-auto">
            İlk aracınızı ekleyerek portföyünüzü oluşturmaya başlayın.
          </p>
          <button
            onClick={onAddNew}
            className="btn-primary inline-flex items-center gap-2 text-base px-10 py-3"
          >
            İlk Aracı Ekle <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}