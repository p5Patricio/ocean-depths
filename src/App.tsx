import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Anchor, Waves, Info, Fish, MapPin, Ghost, Ship, Rocket } from 'lucide-react';

interface OceanItem {
  depth: number;
  title: string;
  description: string;
  image: string;
  type: 'biological' | 'mythical' | 'historical';
  icon: React.ReactNode;
}

const oceanData: OceanItem[] = [
  {
    depth: 50,
    title: "Zona Epipelágica (Sol)",
    description: "Donde prospera el 90% de la vida marina. Los delfines y tiburones nadan en estas aguas iluminadas.",
    image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80&w=1000",
    type: 'biological',
    icon: <Waves className="text-blue-400" />
  },
  {
    depth: 600,
    title: "Zona Mesopelágica (Crepúsculo)",
    description: "La luz empieza a desvanecerse. Aquí vive el pez linterna y ocurre la migración más grande del planeta.",
    image: "https://images.unsplash.com/photo-1508624217470-5ef0f947d8be?auto=format&fit=crop&q=80&w=1000",
    type: 'biological',
    icon: <Fish className="text-blue-300" />
  },
  {
    depth: 1200,
    title: "Reino de las Sirenas",
    description: "Cuenta la leyenda que a esta profundidad, donde la luz es un recuerdo, las sirenas construyeron sus primeros refugios.",
    image: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=1000",
    type: 'mythical',
    icon: <Ghost className="text-purple-400" />
  },
  {
    depth: 2500,
    title: "Zona Batipelágica (Medianoche)",
    description: "Oscuridad total. El Calamar Gigante acecha en estas profundidades aplastantes.",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=1000",
    type: 'biological',
    icon: <Anchor className="text-slate-400" />
  },
  {
    depth: 3800,
    title: "Restos del Titanic",
    description: "El transatlántico más famoso del mundo descansa aquí desde 1912, siendo consumido lentamente por bacterias.",
    image: "https://images.unsplash.com/photo-1544254181-e37996df7e05?auto=format&fit=crop&q=80&w=1000",
    type: 'historical',
    icon: <Ship className="text-red-400" />
  },
  {
    depth: 4500,
    title: "La Ciudad de Atlantis",
    description: "La joya perdida de Poseidón. Estructuras de cristal que aún brillan con una energía desconocida.",
    image: "https://images.unsplash.com/photo-1518116552250-9363574d3204?auto=format&fit=crop&q=80&w=1000",
    type: 'mythical',
    icon: <MapPin className="text-yellow-400" />
  },
  {
    depth: 5500,
    title: "Zona Abisal",
    description: "Presión extrema y frío eterno. El Pulpo Dumbo 'vuela' por aquí buscando restos orgánicos.",
    image: "https://images.unsplash.com/photo-1621640786029-220e9df8dd09?auto=format&fit=crop&q=80&w=1000",
    type: 'biological',
    icon: <Info className="text-blue-200" />
  },
  {
    depth: 8000,
    title: "Anomalía Sumergida",
    description: "Un objeto metálico de origen no humano enterrado en el lecho marino. Las señales que emite son inexplicables.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1000",
    type: 'mythical',
    icon: <Rocket className="text-emerald-400" />
  },
  {
    depth: 10900,
    title: "Fosa de las Marianas",
    description: "El punto más profundo de la Tierra. El Pez Caracol sobrevive a una presión equivalente a 1600 elefantes sobre ti.",
    image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&q=80&w=1000",
    type: 'biological',
    icon: <Waves className="text-indigo-900" />
  }
];

const DepthCard = ({ item }: { item: OceanItem }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, margin: "-100px" }}
      className="flex flex-col md:flex-row items-center gap-8 mb-64 group"
    >
      <div className="w-full md:w-1/2 relative overflow-hidden rounded-2xl shadow-2xl border border-white/10 group-hover:border-white/30 transition-colors">
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2 border border-white/20">
          {item.icon}
          <span className="text-xs font-bold tracking-widest uppercase">{item.type}</span>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 text-left">
        <h3 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <span className="text-blue-400 font-mono">{item.depth}m</span>
          {item.title}
        </h3>
        <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
};

const App = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  
  // Suavizamos el progreso para el HUD
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  // Transformaciones de color de fondo
  const background = useTransform(
    scrollYProgress,
    [0, 0.1, 0.3, 0.6, 1],
    [
      "linear-gradient(to bottom, #7dd3fc, #0ea5e9)", // Superficie
      "linear-gradient(to bottom, #0ea5e9, #1d4ed8)", // Mesopelágica
      "linear-gradient(to bottom, #1d4ed8, #1e3a8a)", // Medianoche
      "linear-gradient(to bottom, #1e3a8a, #0f172a)", // Abisal
      "linear-gradient(to bottom, #0f172a, #020617)"  // Fosa
    ]
  );

  // Cálculo de profundidad actual para el HUD (Max 11000m)
  const [currentDepth, setCurrentDepth] = React.useState(0);
  
  React.useEffect(() => {
    return scrollYProgress.onChange(v => {
      setCurrentDepth(Math.round(v * 11000));
    });
  }, [scrollYProgress]);

  return (
    <motion.div 
      style={{ background }}
      className="min-h-[15000px] text-white selection:bg-blue-500/30 overflow-x-hidden"
    >
      {/* HUD Fijo */}
      <div className="fixed top-8 right-8 z-50 bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-2xl min-w-[200px]">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-400">Profundidad Actual</span>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black font-mono tracking-tighter tabular-nums">
              {currentDepth.toLocaleString()}
            </span>
            <span className="text-xl font-bold text-blue-400">m</span>
          </div>
        </div>
        <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            style={{ scaleX: smoothProgress }} 
            className="h-full bg-blue-500 origin-left" 
          />
        </div>
      </div>

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-7xl md:text-9xl font-black mb-6 tracking-tighter italic">
            OCEAN<span className="text-blue-500">DEPTHS</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 max-w-2xl mx-auto font-medium leading-relaxed">
            Un viaje vertical por los secretos mejores guardados de nuestro planeta.
            Desliza para sumergirte.
          </p>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-12 opacity-50 flex flex-col items-center gap-2"
          >
            <span className="text-sm font-bold uppercase tracking-widest">Scroll Down</span>
            <Anchor size={32} />
          </motion.div>
        </motion.div>
      </section>

      {/* Contenido Principal */}
      <main className="max-w-6xl mx-auto px-6 py-32">
        {oceanData.map((item, index) => (
          <DepthCard key={index} item={item} />
        ))}
      </main>

      {/* Footer / Fondo Marino Final */}
      <section className="h-screen flex items-center justify-center text-center bg-black">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex flex-col items-center"
        >
          <Waves className="text-blue-900 mb-8 w-24 h-24" />
          <h2 className="text-4xl font-bold mb-4">Has llegado al lecho marino</h2>
          <p className="text-slate-500">Donde la luz nunca ha llegado y la historia se detiene.</p>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default App;
