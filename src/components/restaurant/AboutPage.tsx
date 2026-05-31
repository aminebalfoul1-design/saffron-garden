'use client';

import { motion } from 'framer-motion';
import { useAppStore } from './store';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const timelineItems = [
  {
    year: '2010',
    title: 'Restaurant gegründet',
    desc: 'Mit einem kleinen Familienküchen-Traum eröffneten wir unsere Pforten in Berlin. Nur 6 Tische, aber voller Herz.',
  },
  {
    year: '2013',
    title: 'Erweiterung des Speiseangebots',
    desc: 'Neue Gerichte aus der türkischen und asiatischen Küche bereicherten unsere Karte — immer authentisch, immer hausgemacht.',
  },
  {
    year: '2018',
    title: 'Umzug in größere Räumlichkeiten',
    desc: 'Unser wachsendes Familienunternehmen brauchte mehr Platz. Der Umzug war ein Meilenstein auf unserer Reise.',
  },
  {
    year: '2023',
    title: 'Über 10.000 zufriedene Gäste',
    desc: 'Ein Dank an jede und jeden, der uns begleitet hat. Wir feiern Gemeinschaft, Kultur und gutes Essen.',
  },
];

const teamMembers = [
  {
    name: 'Omar Al-Rashid',
    role: 'Chefkoch',
    oneLiner: '„Ohne Leidenschaft im Herzen schmeckt jedes Gericht fades."',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=400&fit=crop',
  },
  {
    name: 'Fatima Al-Rashid',
    role: 'Service-Leiterin',
    oneLiner: '„Jeder Gast ist wie Familie — bei uns wird jeder begrüßt mit einem Lächeln."',
    image: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=400&h=400&fit=crop',
  },
  {
    name: 'Karim Yılmaz',
    role: 'Inhaber',
    oneLiner: '„Dieses Restaurant ist mein Lebenswerk — ein Ort der Verbindung."',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
];

const values = [
  {
    icon: '🥬',
    title: 'Frische',
    desc: 'Täglich vom Markt — wir verwenden nur die besten und frischesten Zutaten für jedes Gericht.',
  },
  {
    icon: '🤝',
    title: 'Gastfreundschaft',
    desc: 'Bei uns ist jeder willkommen. Wir feiern die Tradition, Gäste wie Familie zu behandeln.',
  },
  {
    icon: '⭐',
    title: 'Qualität',
    desc: 'Kompromisslose Qualität in jedem Detail — von der Zubereitung bis zum Service am Tisch.',
  },
];

export default function AboutPage() {
  const { setRoute } = useAppStore();

  return (
    <div style={{ backgroundColor: '#fdfaf6' }}>
      {/* ===== HERO ===== */}
      <section
        className="flex items-center justify-center py-20 md:py-28"
        style={{ backgroundColor: '#fff4ed' }}
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.h1
            className="font-heading text-4xl font-extrabold md:text-5xl lg:text-6xl"
            style={{ color: '#2d2416' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Unsere Geschichte
          </motion.h1>
          <motion.p
            className="mx-auto mt-4 max-w-xl font-body text-lg"
            style={{ color: '#7a6652' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Von einer kleinen Familienküche zu einem Ort, der Menschen verbindet
          </motion.p>
          <motion.div
            className="mx-auto mt-5 h-1 w-16 rounded-full"
            style={{ backgroundColor: '#e8622a' }}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>
      </section>

      {/* ===== TIMELINE ===== */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h2
              className="font-heading text-3xl font-bold md:text-4xl"
              style={{ color: '#6b4f3a' }}
            >
              Unsere Reise
            </h2>
            <div
              className="mx-auto mt-4 h-1 w-16 rounded-full"
              style={{ backgroundColor: '#e8622a' }}
            />
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-6 top-0 h-full w-0.5 md:left-1/2 md:-translate-x-px"
              style={{ backgroundColor: '#e8ddd3' }}
            />

            <motion.div
              className="space-y-12"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
            >
              {timelineItems.map((item, i) => (
                <motion.div
                  key={item.year}
                  variants={fadeUp}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div
                    className="absolute left-6 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center md:left-1/2"
                    style={{ top: '6px' }}
                  >
                    <div
                      className="h-4 w-4 rounded-full border-4 border-white"
                      style={{ backgroundColor: '#e8622a', boxShadow: '0 0 0 3px #e8622a' }}
                    />
                  </div>

                  {/* Mobile: content right of dot */}
                  <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                    <span
                      className="inline-block rounded-[999px] px-4 py-1 font-heading text-sm font-bold text-white"
                      style={{ backgroundColor: '#e8622a' }}
                    >
                      {item.year}
                    </span>
                    <h3
                      className="mt-3 font-heading text-lg font-bold"
                      style={{ color: '#2d2416' }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-1 font-body text-sm leading-relaxed"
                      style={{ color: '#7a6652' }}
                    >
                      {item.desc}
                    </p>
                  </div>

                  {/* Spacer for alternating sides on desktop */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="py-16 md:py-24" style={{ backgroundColor: '#fff4ed' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h2
              className="font-heading text-3xl font-bold md:text-4xl"
              style={{ color: '#6b4f3a' }}
            >
              Unser Team
            </h2>
            <div
              className="mx-auto mt-4 h-1 w-16 rounded-full"
              style={{ backgroundColor: '#e8622a' }}
            />
          </motion.div>

          <motion.div
            className="flex flex-col items-center gap-8 md:flex-row md:justify-center md:gap-10"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {teamMembers.map((member, i) => {
              const rotations = [-3, 0, 3];
              return (
                <motion.div
                  key={member.name}
                  variants={fadeUp}
                  className="soft-shadow w-full max-w-[280px] rounded-2xl bg-white p-6 text-center"
                  style={{ transform: `rotate(${rotations[i]}deg)` }}
                  whileHover={{ transform: 'rotate(0deg) scale(1.03)', transition: { duration: 0.3 } }}
                >
                  <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-4" style={{ borderColor: '#fff4ed' }}>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3
                    className="mt-4 font-heading text-lg font-bold"
                    style={{ color: '#2d2416' }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: '#e8622a' }}
                  >
                    {member.role}
                  </p>
                  <p
                    className="mt-2 font-body text-xs italic leading-relaxed"
                    style={{ color: '#7a6652' }}
                  >
                    {member.oneLiner}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section style={{ backgroundColor: '#e8622a' }}>
        <motion.div
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div className="mb-12 text-center" variants={fadeUp}>
            <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
              Wofür wir stehen
            </h2>
            <div
              className="mx-auto mt-4 h-1 w-16 rounded-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.5)' }}
            />
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeUp}
                className="rounded-2xl p-8 text-center"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-3xl" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
                  {value.icon}
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-white">
                  {value.title}
                </h3>
                <p
                  className="mt-3 font-body text-sm leading-relaxed"
                  style={{ color: 'rgba(255,255,255,0.85)' }}
                >
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-heading text-3xl font-bold md:text-4xl"
              style={{ color: '#6b4f3a' }}
            >
              Werden Sie Teil unserer Geschichte
            </h2>
            <p
              className="mx-auto mt-4 max-w-md font-body text-base"
              style={{ color: '#7a6652' }}
            >
              Reservieren Sie einen Tisch und erleben Sie die Wärme und Aromen von Saffron Garden
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                onClick={() => setRoute('contact')}
                className="btn-hover rounded-[999px] px-8 py-4 font-heading text-base font-bold text-white"
                style={{ backgroundColor: '#e8622a' }}
              >
                Tisch reservieren
              </button>
              <button
                onClick={() => setRoute('menu')}
                className="btn-hover rounded-[999px] border-2 px-8 py-4 font-heading text-base font-bold"
                style={{ borderColor: '#e8622a', color: '#e8622a' }}
              >
                Speisekarte ansehen
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
