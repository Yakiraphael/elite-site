import { motion } from 'framer-motion';
import { useState } from 'react';
import { useHomeStrings } from '@/lib/i18n/homeStrings';

const PHOTOS = [
  // Kiryat Gat neighborhood league tournament, Aug 2026 (from Instagram post)
  `${import.meta.env.BASE_URL}images/ks-tournament-1.jpg`,
  `${import.meta.env.BASE_URL}images/ks-tournament-2.jpg`,
  `${import.meta.env.BASE_URL}images/ks-tournament-3.jpg`,
  `${import.meta.env.BASE_URL}images/ks-tournament-7.jpg`,
  `${import.meta.env.BASE_URL}images/ks-tournament-8.jpg`,
  `${import.meta.env.BASE_URL}images/39caff1b2_WhatsAppImage2026-05-27at1520561.jpg`,
  `${import.meta.env.BASE_URL}images/d2e3afbc0_WhatsAppImage2026-05-27at1520562.jpg`,
  `${import.meta.env.BASE_URL}images/d6b81bde6_WhatsAppImage2026-05-27at1520563.jpg`,
  `${import.meta.env.BASE_URL}images/25bfa9401_WhatsAppImage2026-05-27at1520564.jpg`,
  `${import.meta.env.BASE_URL}images/a1c562c9e_WhatsAppImage2026-05-27at1520565.jpg`,
  `${import.meta.env.BASE_URL}images/9bd4e5d41_WhatsAppImage2026-05-27at1520566.jpg`,
  `${import.meta.env.BASE_URL}images/6efe32825_WhatsAppImage2026-05-27at1520567.jpg`,
  `${import.meta.env.BASE_URL}images/60b0299ac_WhatsAppImage2026-05-27at1520568.jpg`,
  `${import.meta.env.BASE_URL}images/efb74961e_WhatsAppImage2026-05-27at1520569.jpg`,
  `${import.meta.env.BASE_URL}images/85063194c_WhatsAppImage2026-05-27at15205610.jpg`,
  `${import.meta.env.BASE_URL}images/ae5980d67_WhatsAppImage2026-05-27at15205611.jpg`,
  `${import.meta.env.BASE_URL}images/604eeb80c_WhatsAppImage2026-05-27at15205612.jpg`,
  `${import.meta.env.BASE_URL}images/9a330b2e9_WhatsAppImage2026-05-27at15205613.jpg`,
  `${import.meta.env.BASE_URL}images/0e183d3ab_WhatsAppImage2026-05-27at15205614.jpg`,
  `${import.meta.env.BASE_URL}images/104169076_WhatsAppImage2026-05-27at15205615.jpg`,
  `${import.meta.env.BASE_URL}images/94b031381_WhatsAppImage2026-05-27at15205616.jpg`,
  `${import.meta.env.BASE_URL}images/522d45828_WhatsAppImage2026-05-27at15205617.jpg`,
  `${import.meta.env.BASE_URL}images/27fa8dbae_WhatsAppImage2026-05-27at15205618.jpg`,
  `${import.meta.env.BASE_URL}images/2beee1357_WhatsAppImage2026-05-27at152056.jpg`,
  `${import.meta.env.BASE_URL}images/322617fed_WhatsAppImage2026-05-27at1521051.jpg`,
  `${import.meta.env.BASE_URL}images/b29c306db_WhatsAppImage2026-05-27at1521052.jpg`,
  `${import.meta.env.BASE_URL}images/ca73544f0_WhatsAppImage2026-05-27at1521053.jpg`,
  `${import.meta.env.BASE_URL}images/f1d21446d_WhatsAppImage2026-05-27at1521054.jpg`,
  `${import.meta.env.BASE_URL}images/50d1a09b8_WhatsAppImage2026-05-27at1521055.jpg`,
  `${import.meta.env.BASE_URL}images/9029725b8_WhatsAppImage2026-05-27at152105.jpg`,
];

export default function BubblesGallery() {
  const s = useHomeStrings();
  const [selected, setSelected] = useState(null);

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="text-center mb-14 px-6">
        <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="font-body text-xs tracking-[0.3em] text-gold font-bold uppercase">{s.gallery.badge}</motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="font-display text-4xl md:text-5xl font-black text-navy mt-4 mb-4">
          {s.gallery.title1} <span className="gold-gradient">{s.gallery.title2}</span>
        </motion.h2>
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
          className="w-24 h-0.5 bg-gold mx-auto" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {PHOTOS.map((url, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }} className="aspect-square rounded-lg overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow"
              onClick={() => setSelected(url)}>
              <img src={url} alt={s.gallery.gridAlt} loading="lazy" decoding="async" className="w-full h-full object-cover blur-sm" style={{ filter: 'blur(8px)' }} />
            </motion.div>
          ))}
        </div>
      </div>

      {selected && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6" onClick={() => setSelected(null)}>
          <motion.img initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} src={selected}
            alt={s.gallery.lightboxAlt} className="max-w-3xl max-h-[85vh] w-full object-contain rounded-xl shadow-2xl" onClick={e => e.stopPropagation()} />
          <button onClick={() => setSelected(null)} className="absolute top-6 left-6 text-white/70 hover:text-white text-3xl leading-none">×</button>
        </motion.div>
      )}
    </section>
  );
}