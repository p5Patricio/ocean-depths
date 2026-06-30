import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Anchor, Waves, Info, Fish, MapPin, Ghost, Ship, Volume2, VolumeX, ChevronDown, Sliders, X, Globe } from 'lucide-react';
import './App.css';

const Github = ({ size = 24 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }} className="w-4 h-4">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const Linkedin = ({ size = 24 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }} className="w-4 h-4">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);


interface OceanItem {
  depth: number;
  title: { es: string; en: string };
  description: { es: string; en: string };
  image: string;
  type: 'biological' | 'mythical' | 'historical';
  icon: React.ReactNode;
  accent: string;
  dossier: {
    scientificName: { es: string; en: string };
    facts: { es: string[]; en: string[] };
    habitat: { es: string; en: string };
  };
}

const oceanData: OceanItem[] = [
  {
    depth: 0,
    title: {
      es: "Barco de Investigación",
      en: "Research Vessel"
    },
    description: {
      es: "El punto de partida de nuestra expedición. Desde la superficie, los científicos monitorean el océano profundo.",
      en: "The starting point of our expedition. From the surface, scientists monitor the deep ocean."
    },
    image: "/research_vessel.webp",
    type: 'historical',
    icon: <Ship className="text-sky-400" />,
    accent: "#38bdf8",
    dossier: {
      scientificName: { es: "Navis Investigandi", en: "Navis Investigandi" },
      facts: {
        es: [
          "Equipado con sonares multihaz para cartografiar el lecho marino.",
          "Sirve de base para lanzar vehículos autónomos y tripulados.",
          "Monitorea la temperatura superficial del mar y corrientes."
        ],
        en: [
          "Equipped with multibeam sonars to map the seafloor.",
          "Serves as a launchpad for autonomous and crewed vehicles.",
          "Monitors sea surface temperature and currents."
        ]
      },
      habitat: { es: "Superficie del océano (0m)", en: "Ocean surface (0m)" }
    }
  },
  {
    depth: 10,
    title: {
      es: "Thonis-Heracleion",
      en: "Thonis-Heracleion"
    },
    description: {
      es: "La legendaria ciudad portuaria egipcia que se hundió en el siglo VIII debido a sismos y licuefacción del suelo.",
      en: "The legendary Egyptian port city that sank in the 8th century due to earthquakes and soil liquefaction."
    },
    image: "/thonis_heracleion.webp",
    type: 'historical',
    icon: <Anchor className="text-yellow-500" />,
    accent: "#eab308",
    dossier: {
      scientificName: { es: "Civitas Heracleion", en: "Civitas Heracleion" },
      facts: {
        es: [
          "Fue el principal puerto de entrada a Egipto antes de la fundación de Alejandría.",
          "Redescubierta en el año 2000 por el arqueólogo Franck Goddio.",
          "Se han recuperado estatuas gigantes, monedas y barcos hundidos."
        ],
        en: [
          "It was Egypt's main port of entry before the founding of Alexandria.",
          "Rediscovered in 2000 by archaeologist Franck Goddio.",
          "Giant statues, coins, and sunken ships have been recovered."
        ]
      },
      habitat: { es: "Bahía de Abu Qir, Egipto (5m - 10m de profundidad)", en: "Abu Qir Bay, Egypt (5m - 10m deep)" }
    }
  },
  {
    depth: 50,
    title: {
      es: "Zona Epipelágica (Sol)",
      en: "Epipelagic Zone (Sunlight)"
    },
    description: {
      es: "Donde prospera el 90% de la vida marina. Los delfines y tiburones nadan en estas aguas iluminadas.",
      en: "Where 90% of marine life thrives. Dolphins and sharks swim in these sunlit waters."
    },
    image: "/sunlight_zone.webp",
    type: 'biological',
    icon: <Waves className="text-blue-400" />,
    accent: "#38bdf8",
    dossier: {
      scientificName: { es: "Zona Epipelágica", en: "Epipelagic Zone" },
      facts: {
        es: [
          "Recibe abundante luz solar para la fotosíntesis.",
          "Alberga mamíferos marinos, arrecifes y plancton.",
          "Concentra la mayor biodiversidad del océano."
        ],
        en: [
          "Receives abundant sunlight for photosynthesis.",
          "Hosts marine mammals, coral reefs, and plankton.",
          "Concentrates the highest biodiversity in the ocean."
        ]
      },
      habitat: { es: "Capa superficial del océano (0m - 200m)", en: "Surface layer of the ocean (0m - 200m)" }
    }
  },
  {
    depth: 100,
    title: {
      es: "Ballena Azul",
      en: "Blue Whale"
    },
    description: {
      es: "El animal más grande de la Tierra. Su lengua pesa tanto como un elefante y su corazón es del tamaño de un automóvil pequeño.",
      en: "The largest animal on Earth. Its tongue weighs as much as an elephant and its heart is the size of a small car."
    },
    image: "/blue_whale.webp",
    type: 'biological',
    icon: <Fish className="text-cyan-400" />,
    accent: "#22d3ee",
    dossier: {
      scientificName: { es: "Balaenoptera musculus", en: "Balaenoptera musculus" },
      facts: {
        es: [
          "Su canto puede viajar miles de kilómetros por debajo del agua.",
          "Se alimenta casi exclusivamente de krill, consumiendo hasta 4 toneladas al día.",
          "Su arteria principal es lo suficientemente grande como para que un humano nade en ella."
        ],
        en: [
          "Its song can travel thousands of kilometers underwater.",
          "Feeds almost exclusively on krill, consuming up to 4 tons a day.",
          "Its main artery is large enough for a human to swim through."
        ]
      },
      habitat: { es: "Océanos abiertos templados y fríos", en: "Open temperate and cold oceans" }
    }
  },
  {
    depth: 150,
    title: {
      es: "Gran Barrera de Coral",
      en: "Great Barrier Reef"
    },
    description: {
      es: "El sistema de arrecifes de coral más grande del mundo. Alberga miles de especies marinas y es visible desde el espacio.",
      en: "The world's largest coral reef system. It hosts thousands of marine species and is visible from space."
    },
    image: "/great_barrier_reef.webp",
    type: 'biological',
    icon: <Waves className="text-rose-400" />,
    accent: "#f43f5e",
    dossier: {
      scientificName: { es: "Anthozoa (Clase)", en: "Anthozoa (Class)" },
      facts: {
        es: [
          "Alberga más de 1,500 especies de peces y 400 tipos de coral.",
          "Es la estructura viva más grande de la Tierra.",
          "Se puede ver desde el espacio exterior."
        ],
        en: [
          "Hosts more than 1,500 species of fish and 400 types of coral.",
          "It is the largest living structure on Earth.",
          "It can be seen from outer space."
        ]
      },
      habitat: { es: "Mares tropicales cálidos y poco profundos", en: "Warm and shallow tropical seas" }
    }
  },
  {
    depth: 200,
    title: {
      es: "Mito del Megalodón",
      en: "Megalodon Myth"
    },
    description: {
      es: "El tiburón gigante prehistórico que dominó los océanos. Aunque se extinguió hace millones de años, abundan los mitos de que acecha en las fosas.",
      en: "The prehistoric giant shark that dominated the oceans. Although extinct millions of years ago, myths claim it still lurks in the trenches."
    },
    image: "/megalodon.webp",
    type: 'mythical',
    icon: <Ghost className="text-orange-500" />,
    accent: "#f97316",
    dossier: {
      scientificName: { es: "Otodus megalodon", en: "Otodus megalodon" },
      facts: {
        es: [
          "Llegaba a medir hasta 18 metros de longitud, tres veces más que el gran tiburón blanco.",
          "Sus mandíbulas ejercían una presión de mordida de hasta 182,000 newtons.",
          "No podría sobrevivir en las trincheras abisales debido a la falta de presas grandes y temperaturas extremas."
        ],
        en: [
          "Measured up to 18 meters long, three times larger than a great white shark.",
          "Its jaws exerted a bite force of up to 182,000 Newtons.",
          "Could not survive in abyssal trenches due to lack of large prey and extreme cold."
        ]
      },
      habitat: { es: "Aguas costeras templadas y cálidas (extinto hace 3.6 millones de años)", en: "Warm and temperate coastal waters (extinct 3.6 million years ago)" }
    }
  },
  {
    depth: 300,
    title: {
      es: "El Kraken",
      en: "The Kraken"
    },
    description: {
      es: "La legendaria bestia nórdica capaz de hundir barcos enteros. Probablemente inspirada en avistamientos de calamares gigantes.",
      en: "The legendary Norse beast capable of sinking entire ships. Likely inspired by giant squid sightings."
    },
    image: "/kraken.webp",
    type: 'mythical',
    icon: <Ghost className="text-red-500" />,
    accent: "#ef4444",
    dossier: {
      scientificName: { es: "Architeuthis mythicus", en: "Architeuthis mythicus" },
      facts: {
        es: [
          "Surgió de la mitología nórdica y las sagas escandinavas.",
          "Se creía que sus tentáculos confundían barcos enteros con islas.",
          "Inspiró el monstruo 'Cthulhu' de Lovecraft."
        ],
        en: [
          "Originated from Norse mythology and Scandinavian sagas.",
          "It was believed that its tentacles mistook entire ships for islands.",
          "Inspired Lovecraft's sea monster 'Cthulhu'."
        ]
      },
      habitat: { es: "Océanos del norte de Europa", en: "Northern European oceans" }
    }
  },
  {
    depth: 400,
    title: {
      es: "Coral de Agua Fría",
      en: "Cold-Water Coral"
    },
    description: {
      es: "Arrecifes profundos que crecen sin luz solar directa, alimentándose de materia orgánica flotante en corrientes heladas.",
      en: "Deep reefs that grow without direct sunlight, feeding on organic matter floating in freezing currents."
    },
    image: "/deep_sea_coral.webp",
    type: 'biological',
    icon: <Waves className="text-emerald-400" />,
    accent: "#10b981",
    dossier: {
      scientificName: { es: "Lophelia pertusa", en: "Lophelia pertusa" },
      facts: {
        es: [
          "Crecen muy lentamente, apenas unos milímetros al año.",
          "Albergan centenares de especies de peces y crustáceos de profundidad.",
          "Están amenazados por la pesca de arrastre industrial."
        ],
        en: [
          "They grow very slowly, barely a few millimeters per year.",
          "They host hundreds of deep-sea species of fish and crustaceans.",
          "They are threatened by industrial bottom trawling."
        ]
      },
      habitat: { es: "Taludes continentales profundos y fríos", en: "Deep and cold continental slopes" }
    }
  },
  {
    depth: 600,
    title: {
      es: "Pez Cabeza Transparente",
      en: "Barreleye Fish"
    },
    description: {
      es: "Un pez de aguas profundas con un escudo transparente lleno de líquido en su cabeza, a través del cual mira hacia arriba con ojos tubulares verdes.",
      en: "A deep-sea fish with a transparent, fluid-filled shield on its head, through which it looks upwards with tubular green eyes."
    },
    image: "/barreleye_fish.webp",
    type: 'biological',
    icon: <Fish className="text-green-400" />,
    accent: "#4ade80",
    dossier: {
      scientificName: { es: "Macropinna microstoma", en: "Macropinna microstoma" },
      facts: {
        es: [
          "Sus ojos verdes brillan para detectar siluetas de presas filtradas por la débil luz superior.",
          "La cúpula transparente de su cabeza protege sus ojos de los nematocistos de los sifonóforos.",
          "Puede girar sus ojos hacia adelante para ver lo que está comiendo."
        ],
        en: [
          "Its green eyes filter bioluminescence to detect silhouettes of prey above.",
          "The transparent shield protects its eyes from siphonophore stinging cells.",
          "Can rotate its eyes forward to see what it is eating directly."
        ]
      },
      habitat: { es: "Zona mesopelágica templada y subártica", en: "Temperate and sub-Arctic mesopelagic zone" }
    }
  },
  {
    depth: 650,
    title: {
      es: "Galeón San José",
      en: "San Jose Galleon"
    },
    description: {
      es: "Conocido como el 'Santo Grial de los naufragios', este galeón español cargado de tesoros fue hundido por los británicos en 1708.",
      en: "Known as the 'Holy Grail of shipwrecks', this treasure-laden Spanish galleon was sunk by the British in 1708."
    },
    image: "/san_jose_galleon.webp",
    type: 'historical',
    icon: <Ship className="text-amber-600" />,
    accent: "#d97706",
    dossier: {
      scientificName: { es: "Galeón de la Flota de Indias", en: "Spanish Treasure Galleon" },
      facts: {
        es: [
          "Llevaba un cargamento de oro, plata y esmeraldas valorado en miles de millones de dólares actuales.",
          "Descubierto en 2015 por la Armada de Colombia cerca de la costa de Cartagena.",
          "Su ubicación exacta se mantiene como secreto de Estado para proteger su patrimonio."
        ],
        en: [
          "Carried a cargo of gold, silver, and emeralds valued in billions of today's dollars.",
          "Discovered in 2015 by the Colombian Navy off the coast of Cartagena.",
          "Its exact location remains a state secret to protect its heritage."
        ]
      },
      habitat: { es: "Talud continental del Mar Caribe (aprox. 600m de profundidad)", en: "Continental slope of the Caribbean Sea (approx. 600m deep)" }
    }
  },
  {
    depth: 700,
    title: {
      es: "Pez Remo",
      en: "Oarfish"
    },
    description: {
      es: "El pez óseo más largo del mundo. Su apariencia serpentina ha inspirado avistamientos legendarios de serpientes marinas.",
      en: "The longest bony fish in the world. Its serpentine appearance has inspired legendary sea serpent sightings."
    },
    image: "/oarfish.webp",
    type: 'biological',
    icon: <Fish className="text-teal-400" />,
    accent: "#2dd4bf",
    dossier: {
      scientificName: { es: "Regalecus glesne", en: "Regalecus glesne" },
      facts: {
        es: [
          "Puede alcanzar longitudes de hasta 11 metros o más.",
          "La mitología japonesa lo asocia con terremotos inminentes.",
          "Nada de forma vertical orientándose con corrientes profundas."
        ],
        en: [
          "Can reach lengths of up to 11 meters or more.",
          "Japanese mythology associates its surfacing with impending earthquakes.",
          "Swims vertically orienting itself with deep water currents."
        ]
      },
      habitat: { es: "Zona mesopelágica templada y tropical", en: "Temperate and tropical mesopelagic zone" }
    }
  },
  {
    depth: 800,
    title: {
      es: "Zona Mesopelágica (Crepúsculo)",
      en: "Mesopelagic Zone (Twilight)"
    },
    description: {
      es: "La luz solar apenas penetra aquí. Criaturas extrañas con ojos gigantes detectan destellos bioluminiscentes.",
      en: "Sunlight barely penetrates here. Strange creatures with giant eyes detect bioluminescent flashes."
    },
    image: "/twilight_zone.webp",
    type: 'biological',
    icon: <Waves className="text-indigo-400" />,
    accent: "#818cf8",
    dossier: {
      scientificName: { es: "Zona Mesopelágica", en: "Mesopelagic Zone" },
      facts: {
        es: [
          "Abarca desde los 200m hasta los 1,000m.",
          "Aloja la 'capa de dispersión profunda' que confunde los sonares.",
          "Es escenario de la migración vertical diaria más grande de la Tierra."
        ],
        en: [
          "Spans from 200m down to 1,000m.",
          "Hosts the 'deep scattering layer' that confuses sonars.",
          "Scene of the largest daily vertical migration on Earth."
        ]
      },
      habitat: { es: "Capa media del océano (200m - 1000m)", en: "Middle layer of the ocean (200m - 1000m)" }
    }
  },
  {
    depth: 1000,
    title: {
      es: "Zona Batipelágica (Medianoche)",
      en: "Bathypelagic Zone (Midnight)"
    },
    description: {
      es: "Oscuridad total. La presión es enorme, alcanzando los 100 kilogramos por cm². La bioluminiscencia es la única luz.",
      en: "Total darkness. Pressure is massive, reaching 100 kilograms per cm². Bioluminescence is the only light."
    },
    image: "/midnight_zone.webp",
    type: 'biological',
    icon: <Waves className="text-slate-400" />,
    accent: "#60a5fa",
    dossier: {
      scientificName: { es: "Zona Batipelágica", en: "Bathypelagic Zone" },
      facts: {
        es: [
          "Se extiende de 1000m a 4000m de profundidad.",
          "Las temperaturas rondan los 4°C y no hay fotosíntesis.",
          "Aloja peces abisales y calamares gigantes."
        ],
        en: [
          "Extends from 1000m down to 4000m deep.",
          "Temperatures hover around 4°C and there is no photosynthesis.",
          "Hosts abyssal fish and giant squids."
        ]
      },
      habitat: { es: "Capa profunda del océano (1000m - 4000m)", en: "Deep layer of the ocean (1000m - 4000m)" }
    }
  },
  {
    depth: 1100,
    title: {
      es: "Monstruo de Espagueti Volador",
      en: "Flying Spaghetti Monster"
    },
    description: {
      es: "Un organismo sifonóforo abisal que se asemeja al dios de la religión paródica pastafarista.",
      en: "A deep-sea siphonophore organism that resembles the deity of the pastafarian parodic religion."
    },
    image: "/flying_spaghetti_monster.webp",
    type: 'biological',
    icon: <Ghost className="text-orange-300" />,
    accent: "#fde047",
    dossier: {
      scientificName: { es: "Bathyphysa siberiana", en: "Bathyphysa siberiana" },
      facts: {
        es: [
          "Es una colonia colonial de miles de zooides individuales especializados.",
          "Fue grabado por primera vez en video por un ROV en 2015 en la costa de Angola.",
          "Utiliza sus tentáculos amarillos colgantes para atrapar pequeños crustáceos."
        ],
        en: [
          "It is a colonial organism made of thousands of specialized individual zooids.",
          "First captured on video by an ROV in 2015 off the coast of Angola.",
          "Uses its dangling yellow tentacles to snare small crustaceans."
        ]
      },
      habitat: { es: "Zonas batipelágicas profundas (1000m - 3000m)", en: "Deep bathypelagic zones (1000m - 3000m)" }
    }
  },
  {
    depth: 1200,
    title: {
      es: "Calamar Gigante",
      en: "Giant Squid"
    },
    description: {
      es: "El molusco más grande conocido. Sus ojos gigantes del tamaño de platos le ayudan a detectar la silueta de los cachalotes.",
      en: "The largest known mollusk. Its giant dinner-plate-sized eyes help it spot sperm whales."
    },
    image: "/giant_squid.webp",
    type: 'biological',
    icon: <Fish className="text-pink-400" />,
    accent: "#f472b6",
    dossier: {
      scientificName: { es: "Architeuthis dux", en: "Architeuthis dux" },
      facts: {
        es: [
          "Tiene ojos de hasta 30 cm de diámetro para ver en la penumbra.",
          "Lucha contra cachalotes en batallas que dejan cicatrices circulares.",
          "Sus tentáculos tienen ventosas armadas con anillos de quitina dentados."
        ],
        en: [
          "Has eyes up to 30 cm in diameter to see in the dim light.",
          "Fights sperm whales in battles that leave circular scars.",
          "Its tentacles have suckers armed with serrated chitin rings."
        ]
      },
      habitat: { es: "Océanos profundos templados y subtropicales", en: "Deep temperate and subtropical oceans" }
    }
  },
  {
    depth: 1500,
    title: {
      es: "Pez Diablo Negro",
      en: "Black Seadevil"
    },
    description: {
      es: "Un pez rape abisal con una antena bioluminiscente que utiliza para atraer presas en la oscuridad absoluta.",
      en: "An abyssal anglerfish with a bioluminescent lure used to attract prey in absolute darkness."
    },
    image: "/black_seadevil.webp",
    type: 'biological',
    icon: <Fish className="text-slate-600" />,
    accent: "#475569",
    dossier: {
      scientificName: { es: "Melanocetus johnsonii", en: "Melanocetus johnsonii" },
      facts: {
        es: [
          "Solo las hembras poseen la linterna bioluminiscente.",
          "Los machos son mucho más pequeños y viven como parásitos de la hembra.",
          "Su boca y estómago elástico le permiten tragar presas más grandes que él."
        ],
        en: [
          "Only females possess the bioluminescent lure.",
          "Males are much smaller and live as parasites on the female.",
          "Its elastic mouth and stomach allow it to swallow prey larger than itself."
        ]
      },
      habitat: { es: "Zonas abisales y batipelágicas oscuras", en: "Dark bathypelagic and abyssal zones" }
    }
  },
  {
    depth: 1800,
    title: {
      es: "Ballena de Cuvier",
      en: "Cuvier's Beaked Whale"
    },
    description: {
      es: "El mamífero que realiza las inmersiones más profundas y prolongadas documentadas, alimentándose de calamares en las llanuras abisales.",
      en: "The mammal that performs the deepest and longest documented dives, feeding on squid in the abyssal plains."
    },
    image: "/cuviers_beaked_whale.webp",
    type: 'biological',
    icon: <Waves className="text-slate-400" />,
    accent: "#94a3b8",
    dossier: {
      scientificName: { es: "Ziphius cavirostris", en: "Ziphius cavirostris" },
      facts: {
        es: [
          "Ha registrado inmersiones de hasta 2,992 metros de profundidad.",
          "Puede permanecer bajo el agua más de 2 horas sin respirar.",
          "Se alimenta principalmente de calamares de aguas profundas."
        ],
        en: [
          "Has recorded dives down to 2,992 meters in depth.",
          "Can remain underwater for over 2 hours without breathing.",
          "Feeds primarily on deep-water squid."
        ]
      },
      habitat: { es: "Aguas profundas templadas y tropicales de todo el mundo", en: "Deep temperate and tropical waters worldwide" }
    }
  },
  {
    depth: 2000,
    title: {
      es: "Isópodo Gigante",
      en: "Giant Isopod"
    },
    description: {
      es: "Un ejemplo emblemático de gigantismo abisal, este pariente terrestre de la cochinilla de humedad crece hasta 50 cm en el frío abismo.",
      en: "An iconic example of deep-sea gigantism, this relative of the woodlouse grows up to 50 cm in the freezing abyss."
    },
    image: "/giant_isopod.webp",
    type: 'biological',
    icon: <Fish className="text-slate-400" />,
    accent: "#cbd5e1",
    dossier: {
      scientificName: { es: "Bathynomus giganteus", en: "Bathynomus giganteus" },
      facts: {
        es: [
          "Su gran tamaño es una adaptación para resistir la escasez de comida y la alta presión.",
          "Es un carroñero oportunista que se alimenta de cadáveres de ballenas y peces caídos.",
          "Puede pasar varios años en cautiverio sin comer gracias a su lento metabolismo."
        ],
        en: [
          "Its large size is an adaptation to withstand food scarcity and high pressure.",
          "It is an opportunistic scavenger feeding on fallen whale carcasses and fish.",
          "Can go several years without eating in captivity due to its slow metabolism."
        ]
      },
      habitat: { es: "Fondos fangosos del océano profundo y talud continental", en: "Muddy deep ocean floors and continental slope" }
    }
  },
  {
    depth: 2200,
    title: {
      es: "Calamar Vampiro",
      en: "Vampire Squid"
    },
    description: {
      es: "Un pequeño cefalópodo de aguas profundas dotado de órganos bioluminiscentes y filamentos sensoriales, bautizado por su coloración oscura y brazos palmeados.",
      en: "A small deep-sea cephalopod equipped with bioluminescent organs and sensory filaments, named for its dark coloration and webbed arms."
    },
    image: "/vampire_squid.webp",
    type: 'biological',
    icon: <Fish className="text-red-400" />,
    accent: "#f87171",
    dossier: {
      scientificName: { es: "Vampyroteuthis infernalis", en: "Vampyroteuthis infernalis" },
      facts: {
        es: [
          "No es un calamar ni un pulpo verdadero, pertenece a su propio orden.",
          "Se alimenta de detritos conocidos como 'nieve marina'.",
          "Puede cubrirse con sus brazos para simular una capa defensiva."
        ],
        en: [
          "It is neither a true squid nor an octopus, belonging to its own order.",
          "It feeds on detritus known as 'marine snow'.",
          "It can fold its arms back to reveal a defensive 'cloak'."
        ]
      },
      habitat: { es: "Zonas de mínimo oxígeno del océano profundo", en: "Oxygen minimum zones of the deep ocean" }
    }
  },
  {
    depth: 2500,
    title: {
      es: "Triángulo de las Bermudas",
      en: "Bermuda Triangle"
    },
    description: {
      es: "Una región infame por la desaparición misteriosa de barcos y aviones. Teorías locales hablan de vórtices y anomalías abisales.",
      en: "An infamous region for the mysterious disappearance of ships and planes. Local theories speak of abyssal vortices."
    },
    image: "/bermuda_triangle.webp",
    type: 'mythical',
    icon: <MapPin className="text-purple-500" />,
    accent: "#a855f7",
    dossier: {
      scientificName: { es: "Zona de Anomalía Geofísica", en: "Geophysical Anomaly Zone" },
      facts: {
        es: [
          "Delimitado por Miami, Bermudas y Puerto Rico.",
          "Popularizado por mitos de abducciones y portales dimensionales.",
          "Investigaciones científicas sugieren burbujas de gas metano."
        ],
        en: [
          "Delimited by Miami, Bermuda, and Puerto Rico.",
          "Popularized by myths of abductions and dimensional portals.",
          "Scientific research suggests methane gas bubbles."
        ]
      },
      habitat: { es: "Océano Atlántico Occidental", en: "Western Atlantic Ocean" }
    }
  },
  {
    depth: 2600,
    title: {
      es: "El Bloop",
      en: "The Bloop"
    },
    description: {
      es: "El sonido de baja frecuencia más potente grabado bajo el agua por la NOAA en 1997. Generó especulaciones sobre monstruos abisales.",
      en: "The most powerful low-frequency sound recorded underwater by NOAA in 1997. Spawned myths of deep sea monsters."
    },
    image: "/bloop_sound.webp",
    type: 'mythical',
    icon: <Waves className="text-teal-400" />,
    accent: "#14b8a6",
    dossier: {
      scientificName: { es: "Sonido de Frecuencia Ultra Baja", en: "Ultra-Low Frequency Sound" },
      facts: {
        es: [
          "Fue captado por micrófonos militares separados por más de 5000 km.",
          "Varias teorías lo atribuyeron al monstruo marino Cthulhu de Lovecraft.",
          "Hoy en día se asocia con terremotos de hielo en los glaciares antárticos."
        ],
        en: [
          "Captured by military hydrophones separated by more than 5000 km.",
          "Various theories attributed it to Lovecraft's sea monster Cthulhu.",
          "Today it is associated with icequakes in Antarctic glaciers."
        ]
      },
      habitat: { es: "Mar de Ross, Antártida (Grabado a distancia)", en: "Ross Sea, Antarctica (Recorded remotely)" }
    }
  },
  {
    depth: 3000,
    title: {
      es: "Pulpo Dumbo",
      en: "Dumbo Octopus"
    },
    description: {
      es: "Un pulpo abisal bautizado por sus grandes aletas en forma de orejas que recuerdan al elefante volador de Disney.",
      en: "A deep-sea octopus named for its large ear-like fins resembling Disney's flying elephant."
    },
    image: "/dumbo_octopus.webp",
    type: 'biological',
    icon: <Fish className="text-pink-300" />,
    accent: "#f472b6",
    dossier: {
      scientificName: { es: "Grimpoteuthis", en: "Grimpoteuthis" },
      facts: {
        es: [
          "Es la especie de pulpo que vive a mayor profundidad conocida.",
          "No tiene saco de tinta ya que no la necesita en la oscuridad eterna.",
          "Traga a sus presas enteras, principalmente gusanos y crustáceos."
        ],
        en: [
          "It is the deepest-living species of octopus known.",
          "Has no ink sac since it is useless in eternal darkness.",
          "Swallows its prey whole, primarily worms and small crustaceans."
        ]
      },
      habitat: { es: "Llanuras abisales ultraprofundas (3000m - 4000m)", en: "Ultra-deep abyssal plains (3000m - 4000m)" }
    }
  },
  {
    depth: 3500,
    title: {
      es: "Sumergible Alvin",
      en: "Alvin Submersible"
    },
    description: {
      es: "El legendario vehículo de investigación tripulado que ha facilitado descubrimientos geológicos e hidrotermales cruciales en el fondo oceánico.",
      en: "The legendary crewed research vehicle that has enabled crucial geological and hydrothermal discoveries on the ocean floor."
    },
    image: "/alvin_submersible.webp",
    type: 'historical',
    icon: <Ship className="text-purple-400" />,
    accent: "#c084fc",
    dossier: {
      scientificName: { es: "Alvin (DSV-2)", en: "Alvin (DSV-2)" },
      facts: {
        es: [
          "Operado por el Instituto Oceanográfico de Woods Hole desde 1964.",
          "Ha completado más de 5,000 inmersiones científicas.",
          "Was upgraded to safely dive down to 6,500 meters."
        ],
        en: [
          "Operated by the Woods Hole Oceanographic Institution since 1964.",
          "Has completed over 5,000 scientific dives.",
          "Was upgraded to safely dive down to 6,500 meters."
        ]
      },
      habitat: { es: "Fondo marino global y talud continental", en: "Global seafloor and continental slope" }
    }
  },
  {
    depth: 3600,
    title: {
      es: "Fuentes Hidrotermales",
      en: "Hydrothermal Vents"
    },
    description: {
      es: "Grietas volcánicas que emiten agua recalentada y minerales sulfurosos, sustentando ecosistemas quimiosintéticos únicos.",
      en: "Volcanic fissures emitting superheated water and sulfurous minerals, supporting unique chemosynthetic ecosystems."
    },
    image: "/hydrothermal_vents.webp",
    type: 'biological',
    icon: <Waves className="text-rose-500" />,
    accent: "#ef4444",
    dossier: {
      scientificName: { es: "Ecosistema Quimiosintético Vent", en: "Chemosynthetic Vent Ecosystem" },
      facts: {
        es: [
          "El agua brota a temperaturas de hasta 400°C sin hervir debido a la presión.",
          "La vida prospera mediante la quimiosíntesis de bacterias que oxidan azufre.",
          "Aloja a los gigantescos gusanos tubícolas Rimicaris sin ojos."
        ],
        en: [
          "Water erupts at temperatures up to 400°C without boiling due to pressure.",
          "Life thrives via chemosynthesis of sulfur-oxidizing bacteria.",
          "Hosts giant tube worms and eyeless Rimicaris shrimp."
        ]
      },
      habitat: { es: "Límites de placas tectónicas abisales", en: "Abyssal tectonic plate boundaries" }
    }
  },
  {
    depth: 3800,
    title: {
      es: "Naufragio del Titanic",
      en: "Titanic Wreck"
    },
    description: {
      es: "El trágico transatlántico británico reposa en dos secciones principales a 3,800 metros de profundidad en el Atlántico Norte.",
      en: "The tragic British ocean liner rests in two main sections 3,800 meters deep in the North Atlantic."
    },
    image: "/titanic_wreck.webp",
    type: 'historical',
    icon: <Ship className="text-slate-400" />,
    accent: "#94a3b8",
    dossier: {
      scientificName: { es: "RMS Titanic Wreck", en: "RMS Titanic Wreck" },
      facts: {
        es: [
          "Descubierto en 1985 mediante expediciones de Robert Ballard.",
          "Se está desintegrando lentamente debido a bacterias comedoras de metal.",
          "Se estima que la estructura colapsará por completo alrededor de 2030."
        ],
        en: [
          "Discovered in 1985 using Robert Ballard's sonar and submersibles.",
          "Slowly disintegrating due to metal-eating bacteria Halomonas titanicae.",
          "It is estimated that bacteria will consume the metal by 2030."
        ]
      },
      habitat: { es: "Fondo marino del Atlántico Norte", en: "North Atlantic seabed" }
    }
  },
  {
    depth: 3900,
    title: {
      es: "Titan (Sumergible)",
      en: "Titan Submersible"
    },
    description: {
      es: "El sumergible de fibra de carbono que sufrió una implosión catastrófica en 2023 durante un descenso turístico al Titanic.",
      en: "The carbon-fiber submersible that suffered a catastrophic implosion in 2023 during a tourist dive to the Titanic."
    },
    image: "/titan_submersible.webp",
    type: 'historical',
    icon: <Ship className="text-red-400" />,
    accent: "#f87171",
    dossier: {
      scientificName: { es: "Sumergible de Fibra de Carbono", en: "Carbon Fiber Submersible" },
      facts: {
        es: [
          "Sufrió una implosión instantánea en milisegundos debido al fallo de la cámara de presión.",
          "Operado por la compañía OceanGate.",
          "Abrió debates internacionales sobre la regulación de expediciones civiles profundas."
        ],
        en: [
          "Suffered an instantaneous implosion in milliseconds due to pressure hull failure.",
          "Operated by the OceanGate company.",
          "Sparked global debates on the regulation of deep civil expeditions."
        ]
      },
      habitat: { es: "Cerca de los restos del Titanic, Atlántico Norte", en: "Near the Titanic wreck, North Atlantic" }
    }
  },
  {
    depth: 4000,
    title: {
      es: "Zona Abisal (Llanuras)",
      en: "Abyssal Zone (Plains)"
    },
    description: {
      es: "Presión extrema y frío eterno. Las llanuras abisales cubren la mayor parte del fondo marino global.",
      en: "Extreme pressure and eternal cold. Abyssal plains cover most of the global seabed."
    },
    image: "/abyssal_zone.webp",
    type: 'biological',
    icon: <Waves className="text-teal-500" />,
    accent: "#14b8a6",
    dossier: {
      scientificName: { es: "Zona Abisopelágica", en: "Abyssopelagic Zone" },
      facts: {
        es: [
          "Cubre más del 80% del lecho marino global.",
          "Las temperaturas se mantienen constantes cerca de los 2°C.",
          "La presión alcanza las 400 atmósferas (400 veces la presión de la superficie)."
        ],
        en: [
          "Covers more than 80% of the global seabed.",
          "Temperatures remain constant near 2°C.",
          "Pressure reaches 400 atmospheres (400 times the surface pressure)."
        ]
      },
      habitat: { es: "Llanuras abisales del océano (4000m - 6000m)", en: "Abyssal plains of the ocean (4000m - 6000m)" }
    }
  },
  {
    depth: 4200,
    title: {
      es: "El Holandés Errante",
      en: "The Flying Dutchman"
    },
    description: {
      es: "El barco fantasma condenado a navegar los océanos por la eternidad, avistado por marineros entre la niebla y las olas.",
      en: "The ghost ship doomed to sail the oceans for eternity, sighted by sailors amidst the fog and waves."
    },
    image: "/flying_dutchman.webp",
    type: 'mythical',
    icon: <Ship className="text-amber-500" />,
    accent: "#fbbf24",
    dossier: {
      scientificName: { es: "Fata Morgana (Ilusión Óptica)", en: "Fata Morgana (Optical Illusion)" },
      facts: {
        es: [
          "La leyenda se originó en el siglo XVII con barcos de la Compañía Holandesa de las Indias.",
          "Su capitán juró que no retrocedería ante ninguna tormenta.",
          "Avistarlo se consideraba un presagio de fatalidad inminente."
        ],
        en: [
          "The legend originated in the 17th century with Dutch East India Company ships.",
          "Its captain swore he would not turn back in any storm.",
          "Sighting it was considered an omen of imminent doom."
        ]
      },
      habitat: { es: "Fondos abisales mitológicos", en: "Mythological abyssal depths" }
    }
  },
  {
    depth: 4500,
    title: {
      es: "La Ciudad de Atlantis",
      en: "The City of Atlantis"
    },
    description: {
      es: "La joya perdida de Poseidón. Estructuras de cristal que aún brillan con una energía desconocida.",
      en: "Poseidon's lost jewel. Ancient crystal structures that still glow with an unknown energy."
    },
    image: "/atlantis_city.webp",
    type: 'mythical',
    icon: <MapPin className="text-yellow-400" />,
    accent: "#fbbf24",
    dossier: {
      scientificName: { es: "Civitas Atlantis", en: "Civitas Atlantis" },
      facts: {
        es: [
          "Mencionada por primera vez por el filósofo Platón.",
          "Según el mito, se hundió en el mar en un solo día y una noche.",
          "Ha inspirado incontables expediciones arqueológicas y obras literarias."
        ],
        en: [
          "First mentioned by the philosopher Plato.",
          "According to myth, it sank into the sea in a single day and night.",
          "Has inspired countless archaeological expeditions and literary works."
        ]
      },
      habitat: { es: "Fondos abisales mitológicos", en: "Mythological abyssal depths" }
    }
  },
  {
    depth: 4800,
    title: {
      es: "Naufragio del Bismarck",
      en: "Bismarck Wreck"
    },
    description: {
      es: "El orgullo de la marina alemana durante la Segunda Guerra Mundial, hundido en 1941 y hallado a una profundidad mayor que la del Titanic.",
      en: "The pride of the German navy during WWII, sunk in 1941 and discovered at a depth greater than that of the Titanic."
    },
    image: "/bismarck_wreck.webp",
    type: 'historical',
    icon: <Ship className="text-zinc-500" />,
    accent: "#71717a",
    dossier: {
      scientificName: { es: "Clase Bismarck (Acorazado)", en: "Bismarck-Class Battleship" },
      facts: {
        es: [
          "Descubierto en 1989 por el Dr. Robert Ballard, el mismo que descubrió el Titanic.",
          "El Bismarck se encuentra en un excelente estado de conservación sobre la ladera de un volcán extinto.",
          "Descansa a 4,790 metros bajo la superficie, 1,000 metros más profundo que el Titanic."
        ],
        en: [
          "Discovered in 1989 by Dr. Robert Ballard, who also located the Titanic.",
          "The Bismarck lies in an excellent state of preservation on an extinct underwater volcano.",
          "Rests at 4,790 meters below the surface, 1,000 meters deeper than the Titanic."
        ]
      },
      habitat: { es: "Llanuras abisales del Atlántico Norte (4,790m de profundidad)", en: "North Atlantic abyssal plains (4,790m deep)" }
    }
  },
  {
    depth: 6000,
    title: {
      es: "Zona Hadal (Trincheras)",
      en: "Hadal Zone (Trenches)"
    },
    description: {
      es: "Las fosas oceánicas más profundas del mundo. Un mundo de oscuridad perpetua y presiones que superan las 800 atmósferas.",
      en: "The deepest ocean trenches in the world. A world of perpetual darkness and pressures exceeding 800 atmospheres."
    },
    image: "/mariana_trench.webp",
    type: 'biological',
    icon: <Waves className="text-indigo-400" />,
    accent: "#818cf8",
    dossier: {
      scientificName: { es: "Zona Hadal", en: "Hadal Zone" },
      facts: {
        es: [
          "Nombrada en honor a Hades, el dios griego del inframundo.",
          "Consiste principalmente de fosas tectónicas estrechas.",
          "La vida aquí depende enteramente de la nieve marina que cae de la superficie."
        ],
        en: [
          "Named after Hades, the Greek god of the underworld.",
          "Consists primarily of narrow tectonic trenches.",
          "Life here depends entirely on marine snow falling from the surface."
        ]
      },
      habitat: { es: "Fosas tectónicas profundas (6000m - 11000m)", en: "Deep tectonic trenches (6000m - 11000m)" }
    }
  },
  {
    depth: 6450,
    title: {
      es: "Naufragio del USS Johnston",
      en: "USS Johnston Wreck"
    },
    description: {
      es: "El destructor de la Armada de EE.UU. hundido en la Batalla de Samar en 1944. Es el segundo naufragio más profundo identificado.",
      en: "The US Navy destroyer sunk in the Battle off Samar in 1944. It is the second deepest shipwreck ever identified."
    },
    image: "/uss_johnston.webp",
    type: 'historical',
    icon: <Ship className="text-sky-600" />,
    accent: "#0284c7",
    dossier: {
      scientificName: { es: "Destructor Clase Fletcher", en: "Fletcher-Class Destroyer" },
      facts: {
        es: [
          "Descubierto y filmado en 2021 por Victor Vescovo a 6,456 metros de profundidad.",
          "La tripulación del sumergible Limiting Factor identificó el número de casco '557'.",
          "Soportó intensos cañonazos y combatió heroicamente antes de hundirse."
        ],
        en: [
          "Discovered and filmed in 2021 by Victor Vescovo at 6,456 meters deep.",
          "The crew of the Limiting Factor submersible identified the hull number '557'.",
          "Endured heavy shelling and fought heroically before sinking."
        ]
      },
      habitat: { es: "Fosa de Filipinas, Océano Pacífico (6,456m de profundidad)", en: "Philippine Trench, Pacific Ocean (6,456m deep)" }
    }
  },
  {
    depth: 6860,
    title: {
      es: "USS Samuel B. Roberts (El más profundo)",
      en: "USS Samuel B. Roberts (Deepest)"
    },
    description: {
      es: "Conocido como el 'Sammy B', es el naufragio más profundo jamás registrado en la historia, descansando en la Fosa de Filipinas.",
      en: "Known as the 'Sammy B', it is the deepest shipwreck ever recorded in history, resting in the Philippine Trench."
    },
    image: "/samuel_b_roberts.webp",
    type: 'historical',
    icon: <Ship className="text-indigo-500" />,
    accent: "#6366f1",
    dossier: {
      scientificName: { es: "Destructor de Escolta Clase John C. Butler", en: "John C. Butler-Class Destroyer Escort" },
      facts: {
        es: [
          "Descubierto en junio de 2022 por Victor Vescovo a una profundidad extrema de 6,865 metros.",
          "Se hundió en la misma batalla que el USS Johnston, combatiendo contra una fuerza japonesa muy superior.",
          "Su descubrimiento superó el récord mundial anterior de profundidad de naufragio del USS Johnston."
        ],
        en: [
          "Discovered in June 2022 by Victor Vescovo at an extreme depth of 6,865 meters.",
          "Sank in the same battle as the USS Johnston, fighting a massive Japanese fleet.",
          "Its discovery surpassed the previous world record held by the USS Johnston."
        ]
      },
      habitat: { es: "Fosa de Filipinas, Mar de Filipinas (6,865m de profundidad)", en: "Philippine Trench, Philippine Sea (6,865m deep)" }
    }
  },
  {
    depth: 7000,
    title: {
      es: "Pez Caracol de la Fosa de las Marianas",
      en: "Mariana Snailfish"
    },
    description: {
      es: "El pez caracol de la fosa de las Marianas sobrevive a presiones aplastantes en la oscuridad hadal, alimentándose de pequeños anfípodos.",
      en: "The Mariana snailfish survives crushing pressures in the hadal darkness, feeding on tiny amphipods."
    },
    image: "/snailfish_mariana.webp",
    type: 'biological',
    icon: <Fish className="text-blue-300" />,
    accent: "#93c5fd",
    dossier: {
      scientificName: { es: "Pseudoliparis swirei", en: "Pseudoliparis swirei" },
      facts: {
        es: [
          "Muestras recolectadas a 7,966 metros confirman su capacidad de soportar la presión.",
          "Carece de vejiga natatoria y sus huesos son flexibles.",
          "Sus proteínas están adaptadas molecularmente para no desnaturalizarse por la presión."
        ],
        en: [
          "Samples collected at 7,966 meters confirm its pressure tolerance.",
          "Lacks a swim bladder and has highly flexible bones.",
          "Its proteins are molecularly adapted to prevent denaturation under pressure."
        ]
      },
      habitat: { es: "Fosa de las Marianas (Aguas profundas)", en: "Mariana Trench (Deep waters)" }
    }
  },
  {
    depth: 8000,
    title: {
      es: "Anfípodo Gigante",
      en: "Giant Amphipod"
    },
    description: {
      es: "Crustáceos carroñeros que alcanzan tamaños descomunales en las profundidades debido al gigantismo abisal.",
      en: "Scavenger crustaceans that reach enormous sizes in the deep ocean due to abyssal gigantism."
    },
    image: "/giant_amphipod.webp",
    type: 'biological',
    icon: <Fish className="text-teal-200" />,
    accent: "#22d3ee",
    dossier: {
      scientificName: { es: "Alicella gigantea", en: "Alicella gigantea" },
      facts: {
        es: [
          "Son los anfípodos más grandes conocidos, midiendo hasta 34 centímetros de largo.",
          "Cuentan con un sentido del olfato sumamente desarrollado para localizar carroña.",
          "Su caparazón está adaptado para soportar presiones extremas de más de 800 atmósferas."
        ],
        en: [
          "They are the largest known amphipods, measuring up to 34 centimeters long.",
          "They possess a highly developed sense of smell to locate falling organic matter.",
          "Their exoskeleton is adapted to withstand extreme pressures of over 800 atmospheres."
        ]
      },
      habitat: { es: "Llanuras y fosas hadales ultraprofundas (6000m - 10000m)", en: "Ultra-deep hadal plains and trenches (6000m - 10000m)" }
    }
  },
  {
    depth: 8200,
    title: {
      es: "Anomalía Sumergida",
      en: "Sunken Anomaly"
    },
    description: {
      es: "Misteriosas formaciones geométricas talladas en la roca abisal. ¿Una civilización olvidada o capricho de la geología?",
      en: "Mysterious geometric formations carved into the abyssal rock. A forgotten civilization or a geological quirk?"
    },
    image: "/sunken_anomaly.webp",
    type: 'mythical',
    icon: <MapPin className="text-pink-500" />,
    accent: "#ec4899",
    dossier: {
      scientificName: { es: "Monumentum Incognitum", en: "Monumentum Incognitum" },
      facts: {
        es: [
          "Formaciones similares a escalinatas y monolitos.",
          "Ningún ROV ha logrado cartografiarla por completo.",
          "Los sonares registran ecos inusuales en sus inmediaciones."
        ],
        en: [
          "Formations resembling staircases and monoliths.",
          "No ROV has managed to fully map it yet.",
          "Sonars register unusual echoes in its vicinity."
        ]
      },
      habitat: { es: "Fosas abisales inexploradas", en: "Unexplored abyssal trenches" }
    }
  },
  {
    depth: 8376,
    title: {
      es: "Fosa de Puerto Rico",
      en: "Puerto Rico Trench"
    },
    description: {
      es: "El punto más profundo de todo el Océano Atlántico, situado en el límite entre el mar Caribe y el océano Atlántico.",
      en: "The deepest point in the entire Atlantic Ocean, located on the boundary between the Caribbean Sea and Atlantic Ocean."
    },
    image: "/puerto_rico_trench.webp",
    type: 'historical',
    icon: <MapPin className="text-indigo-400" />,
    accent: "#818cf8",
    dossier: {
      scientificName: { es: "Depressio Portoricensis", en: "Depressio Portoricensis" },
      facts: {
        es: [
          "Su profundidad máxima registrada es de 8,376 metros en la Sima Milwaukee.",
          "Es una zona de subducción tectónica de alta actividad sísmica.",
          "Fue investigada en detalle por el sumergible Limiting Factor en 2018."
        ],
        en: [
          "Its maximum recorded depth is 8,376 meters in the Milwaukee Deep.",
          "It is a highly active tectonic subduction zone.",
          "Was investigated in detail by the Limiting Factor submersible in 2018."
        ]
      },
      habitat: { es: "Océano Atlántico Occidental (Fosa de Puerto Rico)", en: "Western Atlantic Ocean (Puerto Rico Trench)" }
    }
  },
  {
    depth: 8380,
    title: {
      es: "Pez más profundo registrado",
      en: "Deepest Fish Recorded"
    },
    description: {
      es: "Un pez caracol desconocido grabado a una profundidad récord en la fosa de Izu-Ogasawara, al sur de Japón.",
      en: "An unknown snailfish recorded at a record-breaking depth in the Izu-Ogasawara Trench, south of Japan."
    },
    image: "/snailfish_izu_ogasawara.webp",
    type: 'biological',
    icon: <Fish className="text-teal-300" />,
    accent: "#5eead4",
    dossier: {
      scientificName: { es: "Pseudoliparis (Especie no identificada)", en: "Pseudoliparis (Unidentified Species)" },
      facts: {
        es: [
          "Grabado a 8,336 metros de profundidad por un lander autónomo en 2022.",
          "Superó el récord anterior de avistamiento de peces vivos a 8,178 metros.",
          "Se trata de un juvenil adaptado a las condiciones extremas de la fosa."
        ],
        en: [
          "Filmed at 8,336 meters deep by an autonomous lander in 2022.",
          "Surpassed the previous live fish sighting record of 8,178 meters.",
          "It was a juvenile specimen adapted to the extreme conditions of the trench."
        ]
      },
      habitat: { es: "Fosa de Izu-Ogasawara, Japón (8,336m de profundidad)", en: "Izu-Ogasawara Trench, Japan (8,336m deep)" }
    }
  },
  {
    depth: 9000,
    title: {
      es: "Fosa de las Sandwich del Sur",
      en: "South Sandwich Trench"
    },
    description: {
      es: "La fosa más profunda del Océano Austral y la segunda de todo el Atlántico, expuesta a temperaturas gélidas.",
      en: "The deepest trench in the Southern Ocean and the second deepest in the Atlantic, exposed to freezing temperatures."
    },
    image: "/south_sandwich_trench.webp",
    type: 'historical',
    icon: <MapPin className="text-emerald-300" />,
    accent: "#6ee7b7",
    dossier: {
      scientificName: { es: "Fosa de las Sandwich del Sur", en: "South Sandwich Trench" },
      facts: {
        es: [
          "Su profundidad máxima es de 8,428 metros en el Abismo Meteor.",
          "Es la única fosa profunda del mundo situada en condiciones polares.",
          "Fue cartografiada en su totalidad por primera vez en 2019."
        ],
        en: [
          "Its maximum depth is 8,428 meters in the Meteor Deep.",
          "It is the only deep trench in the world located in polar conditions.",
          "Was mapped in its entirety for the first time in 2019."
        ]
      },
      habitat: { es: "Fosa del Océano Atlántico Sur / Antártico", en: "South Atlantic / Antarctic Ocean Trench" }
    }
  },
  {
    depth: 9500,
    title: {
      es: "Reino de las Sirenas",
      en: "Mermaid Kingdom"
    },
    description: {
      es: "Cuenta la leyenda que a esta profundidad, donde la luz es un recuerdo, las sirenas construyeron sus primeros refugios.",
      en: "Legend has it that at this depth, where light is a distant memory, sirens built their first sanctuaries."
    },
    image: "/mermaid_kingdom.webp",
    type: 'mythical',
    icon: <Ghost className="text-pink-400" />,
    accent: "#f472b6",
    dossier: {
      scientificName: { es: "Sirenia Mythica", en: "Sirenia Mythica" },
      facts: {
        es: [
          "Mencionadas en la Odisea de Homero como criaturas seductoras.",
          "Se asociaban históricamente con los manatíes y dugongos.",
          "Símbolo ancestral del misterio y peligro del mar."
        ],
        en: [
          "Mentioned in Homer's Odyssey as seductive creatures.",
          "Historically associated with manatees and dugongs.",
          "Ancestral symbol of the sea's mystery and danger."
        ]
      },
      habitat: { es: "Océanos míticos profundos", en: "Deep mythical oceans" }
    }
  },
  {
    depth: 10500,
    title: {
      es: "Batiscafo Trieste",
      en: "Bathyscaphe Trieste"
    },
    description: {
      es: "El histórico sumergible tripulado por Jacques Piccard y Don Walsh que tocó fondo en la Fosa de las Marianas en 1960.",
      en: "The historic crewed submersible piloted by Jacques Piccard and Don Walsh that reached the bottom of the Mariana Trench in 1960."
    },
    image: "/bathyscaphe_trieste.webp",
    type: 'historical',
    icon: <Anchor className="text-emerald-500" />,
    accent: "#10b981",
    dossier: {
      scientificName: { es: "Batiscafo de Inmersión Profunda", en: "Deep-Submergence Bathyscaphe" },
      facts: {
        es: [
          "Soportó una presión de más de 1,000 atmósferas durante su inmersión.",
          "Tenía una esfera de presión de acero de 12.7 cm de espesor.",
          "Tardó casi 5 horas en descender hasta el Challenger Deep."
        ],
        en: [
          "Withstood a pressure of over 1,000 atmospheres during its dive.",
          "Had a steel pressure sphere that was 12.7 cm thick.",
          "Took nearly 5 hours to descend to the Challenger Deep."
        ]
      },
      habitat: { es: "Fosa de las Marianas (Challenger Deep)", en: "Mariana Trench (Challenger Deep)" }
    }
  },
  {
    depth: 10900,
    title: {
      es: "Deepsea Challenger",
      en: "Deepsea Challenger"
    },
    description: {
      es: "El sumergible de alta tecnología diseñado y tripulado por el director de cine James Cameron en 2012 para alcanzar la sima más profunda.",
      en: "The high-tech green submersible designed and piloted by filmmaker James Cameron in 2012 to reach the deepest abyss."
    },
    image: "/deepsea_challenger.webp",
    type: 'historical',
    icon: <Anchor className="text-emerald-400" />,
    accent: "#34d399",
    dossier: {
      scientificName: { es: "Sumergible de Penetración Hadal", en: "Hadal Penetration Submersible" },
      facts: {
        es: [
          "James Cameron se convirtió en la primera persona en realizar una inmersión en solitario al Challenger Deep.",
          "El sumergible utilizó espuma sintáctica especializada para resistir presiones extremas.",
          "Estaba equipado con cámaras 3D de alta definición para registrar el fondo marino."
        ],
        en: [
          "James Cameron became the first person to complete a solo dive to Challenger Deep.",
          "The vehicle used specialized syntactic foam to withstand crushing pressure.",
          "It was equipped with high-definition 3D cameras to record the seafloor."
        ]
      },
      habitat: { es: "Fosa de las Marianas (10,908m de profundidad)", en: "Mariana Trench (10,908m deep)" }
    }
  },
  {
    depth: 10928,
    title: {
      es: "Fosa de las Marianas",
      en: "Mariana Trench"
    },
    description: {
      es: "El punto más profundo de la Tierra. El Abismo Challenger se sumerge a casi 11,000 metros bajo el nivel del mar.",
      en: "The deepest point on Earth. The Challenger Deep plunges to nearly 11,000 meters below sea level."
    },
    image: "/mariana_trench.webp",
    type: 'biological',
    icon: <Waves className="text-indigo-900" />,
    accent: "#818cf8",
    dossier: {
      scientificName: { es: "Abyssus Challenger", en: "Challenger Deep" },
      facts: {
        es: [
          "Es más profunda que la altura del Monte Everest boca abajo.",
          "La presión es de 1,086 bares, unas 1,000 veces mayor que en la superficie.",
          "A pesar de las condiciones extremas, alberga anfípodos gigantes y bacterias extremófilas."
        ],
        en: [
          "It is deeper than the height of Mount Everest turned upside down.",
          "Pressure is 1,086 bar, about 1,000 times greater than at the surface.",
          "Despite extreme conditions, it hosts giant amphipods and extremophilic bacteria."
        ]
      },
      habitat: { es: "Pacífico Occidental, al este de Filipinas", en: "Western Pacific, east of the Philippines" }
    }
  },
  {
    depth: 10994,
    title: {
      es: "Basura de Plástico en Hadal",
      en: "Plastic Pollution in the Hadal Zone"
    },
    description: {
      es: "Una bolsa de plástico y envoltorios de dulces encontrados a casi 11,000 metros de profundidad. Un triste recordatorio del impacto humano.",
      en: "A plastic bag and candy wrappers found at nearly 11,000 meters deep. A sad reminder of human global footprint."
    },
    image: "/hadal_plastic.webp",
    type: 'biological',
    icon: <Sliders className="text-red-300" />,
    accent: "#fca5a5",
    dossier: {
      scientificName: { es: "Polímeros Sintéticos Abisales", en: "Abyssal Synthetic Polymers" },
      facts: {
        es: [
          "Una bolsa de plástico fue filmada a 10,994 metros de profundidad en la Fosa de las Marianas.",
          "Los anfípodos de estas profundidades contienen microplásticos en sus sistemas digestivos.",
          "Demuestra que ningún lugar de la Tierra está a salvo de la contaminación humana."
        ],
        en: [
          "A plastic bag was recorded at 10,994 meters deep in the Mariana Trench.",
          "Amphipods at these depths contain microplastics in their digestive tracts.",
          "Proves that no place on Earth is safe from human pollution."
        ]
      },
      habitat: { es: "Fondo abisal y fosas hadales profundas", en: "Abyssal floor and deep hadal trenches" }
    }
  }
];

const t = {
  es: {
    hudTitle: "Profundidad Actual",
    heroSubtitle: "Un viaje vertical por los secretos mejores guardados de nuestro planeta. Desliza para sumergirte.",
    heroScroll: "Desliza para bajar",
    filterAll: "Todos",
    filterBio: "Biológico",
    filterMyth: "Mitológico",
    filterHist: "Histórico",
    timelineSurface: "Superficie",
    timelineTwilight: "Crepúsculo",
    timelineMidnight: "Medianoche",
    timelineAbyssal: "Abisal",
    timelineMariana: "Mariana",
    footerTitle: "Has llegado al lecho marino",
    footerSubtitle: "Donde la luz nunca ha llegado y la historia se detiene.",
    biological: "Biológico",
    mythical: "Mitológico",
    historical: "Histórico",
    dossierTitle: "Dossier Científico",
    scientificNameLabel: "Nombre Científico",
    factsLabel: "Datos de Interés",
    habitatLabel: "Hábitat",
    soundMute: "Silenciar",
    soundUnmute: "Activar sonido",
    pressureLabel: "Presión",
    temperatureLabel: "Temperatura",
    lightLabel: "Nivel de Luz",
    soundVolume: "Volumen",
    dossierShow: "Ver Dossier Científico",
    dossierHide: "Ocultar Dossier",
    devTagline: "Explorando las profundidades del desarrollo para crear experiencias interactivas memorables."
  },
  en: {
    hudTitle: "Current Depth",
    heroSubtitle: "A vertical journey through the best-kept secrets of our planet. Scroll to submerge.",
    heroScroll: "Scroll Down",
    filterAll: "All",
    filterBio: "Biological",
    filterMyth: "Mythical",
    filterHist: "Historical",
    timelineSurface: "Surface",
    timelineTwilight: "Twilight",
    timelineMidnight: "Midnight",
    timelineAbyssal: "Abyssal",
    timelineMariana: "Mariana",
    footerTitle: "You have reached the seabed",
    footerSubtitle: "Where light has never reached and history stands still.",
    biological: "Biological",
    mythical: "Mythical",
    historical: "Historical",
    dossierTitle: "Scientific Dossier",
    scientificNameLabel: "Scientific Name",
    factsLabel: "Key Facts",
    habitatLabel: "Habitat",
    soundMute: "Mute",
    soundUnmute: "Unmute",
    pressureLabel: "Pressure",
    temperatureLabel: "Temperature",
    lightLabel: "Light Level",
    soundVolume: "Volume",
    dossierShow: "View Scientific Dossier",
    dossierHide: "Hide Dossier",
    devTagline: "Exploring the depths of development to build memorable interactive experiences."
  }
} as const;

const getTelemetry = (depth: number) => {
  const pressure = (depth / 10) + 1;

  let temperature: number;
  if (depth <= 1000) {
    temperature = 25 - (21 * (depth / 1000));
  } else {
    const ratio = Math.min((depth - 1000) / 10000, 1);
    temperature = 4 - (2 * ratio);
  }

  const light = depth <= 1000 ? Math.max(100 * (1 - depth / 1000), 0) : 0;

  return { pressure, temperature, light };
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      staggerChildren: 0.15
    }
  }
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 1.15 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

const contentVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const DepthCard = React.forwardRef<HTMLDivElement, {
  item: OceanItem;
  index: number;
  language: 'es' | 'en';
  isExpanded: boolean;
  onToggle: () => void;
}>(({ item, index, language, isExpanded, onToggle }, ref) => {
  const isLayoutA = index % 3 === 0;
  const isLayoutC = index % 3 === 2;

  const telemetry = getTelemetry(item.depth);

  if (isLayoutC) {
    return (
      <motion.div 
        ref={ref}
        layout
        id={`depth-card-${item.depth}`}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        viewport={{ once: true, margin: "-50px" }}
        className="flex flex-col md:flex-row items-center justify-start gap-6 md:gap-0 mb-20 md:mb-48 xl:mb-64 2xl:mb-72 group w-full relative"
      >
        <div className="w-full md:w-3/5 relative overflow-hidden rounded-2xl shadow-2xl border border-white/10 group-hover:border-white/30 transition-colors">
          <motion.img 
            variants={imageVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            src={`${import.meta.env.BASE_URL}${item.image.replace(/^\//, '')}`} 
            alt={item.title[language]} 
            className="w-full h-80 xl:h-96 2xl:h-[420px] object-cover"
          />
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2 border border-white/20">
            <span style={{ color: item.accent }} className="flex items-center">{item.icon}</span>
            <span className="text-xs font-bold tracking-widest uppercase">{t[language][item.type]}</span>
          </div>
        </div>
        
        <motion.div 
          layout
          variants={contentVariants}
          className="w-full md:w-auto md:max-w-md xl:max-w-lg 2xl:max-w-xl bg-black/70 backdrop-blur-xl border border-white/10 rounded-3xl p-5 sm:p-8 xl:p-10 2xl:p-12 shadow-3xl text-left md:-ml-20 xl:-ml-24 md:z-10 group-hover:border-white/20 transition-all animate-height"
        >
          <h3 className="text-3xl font-bold mb-3 flex items-center gap-3">
            <span className="font-mono text-2xl font-bold" style={{ color: item.accent }}>{item.depth}m</span>
            {item.title[language]}
          </h3>
          <p className="text-base text-slate-300 leading-relaxed">
            {item.description[language]}
          </p>

          <button
            onClick={onToggle}
            style={{ '--btn-accent': item.accent, '--btn-accent-glow': `${item.accent}80` } as React.CSSProperties}
            className="dossier-toggle-btn mt-6 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white focus:outline-hidden cursor-pointer"
          >
            <span>{isExpanded ? t[language].dossierHide : t[language].dossierShow}</span>
            <ChevronDown size={16} className={isExpanded ? 'rotate-180' : ''} />
          </button>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                layout
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden mt-6 border-t border-white/10 pt-6 text-left"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="space-y-4">
                  <h4 className="text-lg font-bold tracking-wider text-blue-400 uppercase flex items-center gap-2">
                    <Info size={16} />
                    {t[language].dossierTitle}
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/5 p-4 rounded-xl border border-white/5 backdrop-blur-md">
                    <div>
                      <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">
                        {t[language].scientificNameLabel}
                      </span>
                      <span className="text-sm font-semibold italic text-slate-200">
                        {item.dossier.scientificName[language]}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">
                        {t[language].habitatLabel}
                      </span>
                      <span className="text-sm text-slate-200">
                        {item.dossier.habitat[language]}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 bg-blue-500/5 p-3 rounded-xl border border-blue-500/10">
                    <div className="text-center">
                      <span className="block text-[10px] text-slate-400 uppercase tracking-wider">
                        {t[language].pressureLabel}
                      </span>
                      <span className="text-xs font-mono font-bold text-blue-300">
                        {telemetry.pressure.toFixed(1)} atm
                      </span>
                    </div>
                    <div className="text-center">
                      <span className="block text-[10px] text-slate-400 uppercase tracking-wider">
                        {t[language].temperatureLabel}
                      </span>
                      <span className="text-xs font-mono font-bold text-blue-300">
                        {telemetry.temperature.toFixed(1)}°C
                      </span>
                    </div>
                    <div className="text-center">
                      <span className="block text-[10px] text-slate-400 uppercase tracking-wider">
                        {t[language].lightLabel}
                      </span>
                      <span className="text-xs font-mono font-bold text-blue-300">
                        {telemetry.light.toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                      {t[language].factsLabel}
                    </span>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
                      {item.dossier.facts[language].map((fact, idx) => (
                        <li key={idx}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      ref={ref}
      layout
      id={`depth-card-${item.depth}`}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      viewport={{ once: true, margin: "-50px" }}
      className={`flex flex-col ${isLayoutA ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-6 md:gap-12 xl:gap-16 2xl:gap-24 mb-20 md:mb-48 xl:mb-64 2xl:mb-72 group w-full`}
    >
      <div className="w-full md:w-1/2 relative overflow-hidden rounded-2xl shadow-2xl border border-white/10 group-hover:border-white/30 transition-colors">
        <motion.img 
          variants={imageVariants}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={`${import.meta.env.BASE_URL}${item.image.replace(/^\//, '')}`} 
          alt={item.title[language]} 
          className="w-full h-72 xl:h-80 2xl:h-96 object-cover"
        />
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2 border border-white/20">
          <span style={{ color: item.accent }} className="flex items-center">{item.icon}</span>
          <span className="text-xs font-bold tracking-widest uppercase">{t[language][item.type]}</span>
        </div>
      </div>
      
      <motion.div 
        layout
        variants={contentVariants}
        className="w-full md:w-1/2 text-left bg-black/45 backdrop-blur-md border border-white/5 rounded-3xl p-5 sm:p-8 xl:p-10 2xl:p-12 hover:bg-black/60 hover:border-white/10 transition-all animate-height"
      >
        <h3 className="text-3xl font-bold mb-3 flex items-center gap-3">
          <span className="font-mono text-2xl font-bold" style={{ color: item.accent }}>{item.depth}m</span>
          {item.title[language]}
        </h3>
        <p className="text-base text-slate-300 leading-relaxed max-w-xl">
          {item.description[language]}
        </p>

        <button
          onClick={onToggle}
          style={{ '--btn-accent': item.accent, '--btn-accent-glow': `${item.accent}80` } as React.CSSProperties}
          className="dossier-toggle-btn mt-6 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white focus:outline-hidden cursor-pointer"
        >
          <span>{isExpanded ? t[language].dossierHide : t[language].dossierShow}</span>
          <ChevronDown size={16} className={isExpanded ? 'rotate-180' : ''} />
        </button>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              layout
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden mt-6 border-t border-white/10 pt-6 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-4">
                <h4 className="text-lg font-bold tracking-wider text-blue-400 uppercase flex items-center gap-2">
                  <Info size={16} />
                  {t[language].dossierTitle}
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/5 p-4 rounded-xl border border-white/5 backdrop-blur-md">
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">
                      {t[language].scientificNameLabel}
                    </span>
                    <span className="text-sm font-semibold italic text-slate-200">
                      {item.dossier.scientificName[language]}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">
                      {t[language].habitatLabel}
                    </span>
                    <span className="text-sm text-slate-200">
                      {item.dossier.habitat[language]}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-blue-500/5 p-3 rounded-xl border border-blue-500/10">
                  <div className="text-center">
                    <span className="block text-[10px] text-slate-400 uppercase tracking-wider">
                      {t[language].pressureLabel}
                    </span>
                    <span className="text-xs font-mono font-bold text-blue-300">
                      {telemetry.pressure.toFixed(1)} atm
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="block text-[10px] text-slate-400 uppercase tracking-wider">
                      {t[language].temperatureLabel}
                    </span>
                    <span className="text-xs font-mono font-bold text-blue-300">
                      {telemetry.temperature.toFixed(1)}°C
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="block text-[10px] text-slate-400 uppercase tracking-wider">
                      {t[language].lightLabel}
                    </span>
                    <span className="text-xs font-mono font-bold text-blue-300">
                      {telemetry.light.toFixed(0)}%
                    </span>
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                    {t[language].factsLabel}
                  </span>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
                    {item.dossier.facts[language].map((fact, idx) => (
                      <li key={idx}>{fact}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
});
DepthCard.displayName = 'DepthCard';

interface KelpPlantProps {
  baseX?: number;
  baseY?: number;
  height?: number;
  amplitude?: number;
  frequency?: number;
  phase?: number;
  strokeWidth?: number;
  leafInterval?: number;
  className?: string;
  id: string;
  style?: React.CSSProperties;
}

const KelpPlant = ({
  baseX = 90,
  baseY = 600,
  height = 600,
  amplitude = 15,
  frequency = 0.015,
  phase = 0,
  strokeWidth = 5,
  leafInterval = 30,
  className = '',
  id,
  style,
}: KelpPlantProps) => {
  const stemPoints: string[] = [];
  for (let dist = 0; dist <= height; dist += 5) {
    const y = baseY - dist;
    const x = baseX + amplitude * Math.sin(dist * frequency + phase);
    if (dist === 0) {
      stemPoints.push(`M ${x},${y}`);
    } else {
      stemPoints.push(`L ${x},${y}`);
    }
  }
  const stemPath = stemPoints.join(' ');

  const leaves: React.ReactNode[] = [];
  const leafScale = 0.8;
  let leafIndex = 0;

  for (let dist = leafInterval; dist < height - 15; dist += leafInterval) {
    const y = baseY - dist;
    const x = baseX + amplitude * Math.sin(dist * frequency + phase);
    const dx = amplitude * frequency * Math.cos(dist * frequency + phase);
    const tangentAngleDeg = Math.atan2(-1, dx) * (180 / Math.PI);

    const isRight = leafIndex % 2 === 0;
    const rotateAngle = isRight ? tangentAngleDeg + 30 : tangentAngleDeg - 30;
    const scaleX = isRight ? leafScale : -leafScale;
    const scaleY = leafScale;

    leaves.push(
      <path
        key={dist}
        d="M0,0 Q15,-10 30,-5 Q15,5 0,0"
        fill={`url(#kelp-grad-${id})`}
        transform={`translate(${x}, ${y}) rotate(${rotateAngle}) scale(${scaleX}, ${scaleY})`}
      />
    );
    leafIndex++;
  }

  return (
    <div className={`absolute pointer-events-none select-none opacity-20 z-0 ${className}`} style={style}>
      <svg width="180" height={height} viewBox={`0 0 180 ${height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`kelp-grad-${id}`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="50%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
        <path
          d={stemPath}
          stroke={`url(#kelp-grad-${id})`}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
        {leaves}
      </svg>
    </div>
  );
};

const SeaweedForest = () => (
  <div className="absolute top-0 left-0 right-0 h-[1200px] pointer-events-none z-0 overflow-hidden select-none">
    {/* Left margin plants */}
    <KelpPlant id="l1" baseX={30} height={650} amplitude={16} frequency={0.012} phase={0.0} leafInterval={35} className="kelp-sway-slow" style={{ top: '0px', left: '0px' }} />
    <KelpPlant id="l2" baseX={45} height={500} amplitude={20} frequency={0.015} phase={1.2} leafInterval={30} className="kelp-sway-medium" style={{ top: '100px', left: '10px' }} />
    <KelpPlant id="l3" baseX={35} height={600} amplitude={12} frequency={0.010} phase={2.4} leafInterval={40} className="kelp-sway-fast" style={{ top: '220px', left: '-15px' }} />
    <KelpPlant id="l4" baseX={50} height={550} amplitude={18} frequency={0.014} phase={3.6} leafInterval={32} className="kelp-sway-slow" style={{ top: '350px', left: '5px' }} />
    <KelpPlant id="l5" baseX={40} height={700} amplitude={15} frequency={0.011} phase={4.8} leafInterval={38} className="kelp-sway-medium" style={{ top: '480px', left: '-5px' }} />

    {/* Right margin plants */}
    <KelpPlant id="r1" baseX={150} height={600} amplitude={14} frequency={0.013} phase={0.6} leafInterval={33} className="kelp-sway-medium" style={{ top: '20px', right: '0px' }} />
    <KelpPlant id="r2" baseX={135} height={550} amplitude={19} frequency={0.016} phase={1.8} leafInterval={28} className="kelp-sway-fast" style={{ top: '120px', right: '10px' }} />
    <KelpPlant id="r3" baseX={145} height={650} amplitude={13} frequency={0.009} phase={3.0} leafInterval={42} className="kelp-sway-slow" style={{ top: '240px', right: '-15px' }} />
    <KelpPlant id="r4" baseX={130} height={500} amplitude={17} frequency={0.015} phase={4.2} leafInterval={30} className="kelp-sway-medium" style={{ top: '380px', right: '5px' }} />
    <KelpPlant id="r5" baseX={140} height={680} amplitude={15} frequency={0.012} phase={5.4} leafInterval={36} className="kelp-sway-slow" style={{ top: '500px', right: '-5px' }} />
  </div>
);

const DeepRifts = () => (
  <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-60 z-0 select-none">
    <svg className="w-full h-64" viewBox="0 0 1440 256" fill="#020617" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      <path d="M0,256 L1440,256 L1440,120 L1300,150 L1200,90 L1050,160 L900,80 L750,150 L600,90 L480,170 L300,70 L150,140 L0,100 Z" />
      {/* Vents smoke */}
      <path d="M300,70 C290,30 310,15 300,0 C290,15 280,30 290,70 Z" fill="rgba(255,255,255,0.06)" />
      <path d="M900,80 C890,40 910,20 900,0 C890,20 880,40 890,80 Z" fill="rgba(255,255,255,0.06)" />
    </svg>
  </div>
);

interface JellyfishConfig {
  id: number;
  top: string;
  left: string;
  scale: number;
  color: string;
  type: 'comb' | 'medusa' | 'ribbon';
  name: { es: string; en: string };
}

const jellyfishList: JellyfishConfig[] = [
  {
    id: 1,
    top: '7.27%',
    left: '15%',
    scale: 0.8,
    color: '#f472b6',
    type: 'comb',
    name: { es: 'Ctenóforo', en: 'Comb Jelly' }
  },
  {
    id: 2,
    top: '15.45%',
    left: '75%',
    scale: 1.1,
    color: '#c084fc',
    type: 'medusa',
    name: { es: 'Medusa Común', en: 'Moon Jellyfish' }
  },
  {
    id: 3,
    top: '25.45%',
    left: '20%',
    scale: 0.95,
    color: '#f87171',
    type: 'ribbon',
    name: { es: 'Medusa de Cinta', en: 'Ribbon Jelly' }
  },
  {
    id: 4,
    top: '38.18%',
    left: '80%',
    scale: 1.2,
    color: '#60a5fa',
    type: 'medusa',
    name: { es: 'Medusa de Cristal', en: 'Crystal Jellyfish' }
  },
  {
    id: 5,
    top: '53.64%',
    left: '10%',
    scale: 0.7,
    color: '#34d399',
    type: 'comb',
    name: { es: 'Grosella de Mar', en: 'Sea Gooseberry' }
  },
  {
    id: 6,
    top: '68.18%',
    left: '85%',
    scale: 1.0,
    color: '#f472b6',
    type: 'ribbon',
    name: { es: 'Sifonóforo Gigante', en: 'Giant Siphonophore' }
  }
];

const CombJellySVG = ({ color }: { color: string }) => {
  const gradId = `comb-jelly-grad-${color.replace('#', '')}`;
  return (
    <svg width="60" height="120" viewBox="0 0 60 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="jelly-svg" style={{ filter: `drop-shadow(0 0 12px ${color}) drop-shadow(0 0 4px ${color})` }}>
      <defs>
        <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.6" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </radialGradient>
      </defs>
      {/* Capsule Body */}
      <path d="M30,15 C15,15 12,35 12,60 C12,85 15,105 30,105 C45,105 48,85 48,60 C48,35 45,15 30,15 Z" fill={`url(#${gradId})`} stroke={color} strokeWidth="1.5" />
      {/* Comb Rows */}
      <path d="M30,15 Q20,60 30,105" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,3" className="comb-row-1" />
      <path d="M30,15 Q15,60 30,105" stroke="#f472b6" strokeWidth="1" strokeDasharray="3,3" className="comb-row-2" />
      <path d="M30,15 Q40,60 30,105" stroke="#34d399" strokeWidth="1" strokeDasharray="3,3" className="comb-row-3" />
      <path d="M30,15 Q45,60 30,105" stroke="#fb7185" strokeWidth="1" strokeDasharray="3,3" className="comb-row-4" />
    </svg>
  );
};

const MedusaSVG = ({ color }: { color: string }) => {
  const gradId = `medusa-grad-${color.replace('#', '')}`;
  return (
    <svg width="60" height="120" viewBox="0 0 60 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="jelly-svg" style={{ filter: `drop-shadow(0 0 12px ${color}) drop-shadow(0 0 4px ${color})` }}>
      <defs>
        <radialGradient id={gradId} cx="50%" cy="30%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.7" />
          <stop offset="100%" stopColor={color} stopOpacity="0.1" />
        </radialGradient>
      </defs>
      <path d="M10,35 C10,10 50,10 50,35 C50,42 40,40 30,42 C20,40 10,42 10,35 Z" fill={`url(#${gradId})`} stroke={color} strokeWidth="1.5" />
      {/* Oral Arms */}
      <path d="M25,40 Q20,70 32,100 T25,120" stroke={color} strokeWidth="2" strokeOpacity="0.8" className="tentacle-2" />
      <path d="M35,40 Q40,70 28,100 T35,120" stroke={color} strokeWidth="2" strokeOpacity="0.8" className="tentacle-3" />
      {/* Fine Outer Tentacles */}
      <path d="M15,38 Q10,68 18,98 T13,120" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" className="tentacle-1" />
      <path d="M45,38 Q50,68 42,98 T47,120" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" className="tentacle-5" />
    </svg>
  );
};

const RibbonJellySVG = ({ color }: { color: string }) => {
  const gradId = `ribbon-grad-${color.replace('#', '')}`;
  return (
    <svg width="100" height="60" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="ribbon-jelly-svg" style={{ filter: `drop-shadow(0 0 12px ${color}) drop-shadow(0 0 4px ${color})` }}>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="50%" stopColor={color} stopOpacity="0.8" />
          <stop offset="100%" stopColor={color} stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Wavy Ribbon Body */}
      <path d="M5,30 C20,10 35,50 50,30 C65,10 80,50 95,30" stroke={`url(#${gradId})`} strokeWidth="12" strokeLinecap="round" fill="none" className="ribbon-body" />
      <path d="M5,25 C20,5 35,45 50,25 C65,5 80,45 95,25" stroke={color} strokeWidth="1.5" fill="none" strokeDasharray="3,3" className="ribbon-comb" />
      <path d="M5,35 C20,15 35,55 50,35 C65,15 80,55 95,35" stroke={color} strokeWidth="1.5" fill="none" strokeDasharray="3,3" className="ribbon-comb" />
    </svg>
  );
};

// Generamos burbujas una sola vez a nivel de módulo para mantener la pureza del componente
const BUBBLE_COUNT = 40;
const BUBBLE_SIZES: ('sm' | 'md' | 'lg')[] = ['sm', 'md', 'lg'];
const INITIAL_BUBBLES = Array.from({ length: BUBBLE_COUNT }).map((_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: BUBBLE_SIZES[Math.floor(Math.random() * BUBBLE_SIZES.length)],
  delay: Math.random() * 15,
  duration: 10 + Math.random() * 15,
  swayDelay: Math.random() * 5,
  swayDuration: 3 + Math.random() * 3,
}));

// Seeded random helper to ensure static-seeded parameters for marine snow
const createSeededRandom = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

const snowRand = createSeededRandom(42);

const SNOW_COUNT = 40;
const SNOW_SIZES: ('sm' | 'md' | 'lg')[] = ['sm', 'md', 'lg'];
const INITIAL_SNOW = Array.from({ length: SNOW_COUNT }).map((_, i) => {
  const r1 = snowRand();
  const r2 = snowRand();
  const r3 = snowRand();
  const r4 = snowRand();
  const r5 = snowRand();
  return {
    id: i,
    left: r1 * 100,
    size: SNOW_SIZES[Math.floor(r2 * SNOW_SIZES.length)],
    driftX: -25 + r3 * 50,
    delay: r4 * 20,
    duration: 8 + r5 * 12,
  };
});

// Creature Silhouette Components
const DolphinSilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="120" height="60" viewBox="0 0 120 60" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M10,32 C22,25 38,15 65,15 C82,15 95,20 110,22 C115,22 118,20 120,24 C115,28 100,38 82,38 C68,38 52,32 38,34 C25,36 12,38 10,32 Z M60,15 C62,8 55,4 58,10 C60,13 60,15 60,15 Z M32,28 Q36,36 28,38" />
  </svg>
);

const WhaleSilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="160" height="80" viewBox="0 0 160 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M10,40 C30,20 70,10 120,25 C135,30 148,22 155,25 C150,35 135,55 110,50 C90,46 70,55 45,58 C25,60 15,50 10,40 Z M100,22 C101,15 95,12 97,18" />
  </svg>
);

const SharkSilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="140" height="70" viewBox="0 0 140 70" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M10,35 C25,25 50,15 85,22 C100,25 115,15 130,18 C122,26 110,35 95,38 C80,40 68,32 50,36 C35,40 20,44 10,35 Z M75,20 C78,10 68,5 71,13 M48,32 Q52,42 42,45" />
  </svg>
);

const SquidSilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="120" height="60" viewBox="0 0 120 60" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M70,30 C70,15 90,15 90,30 C90,45 70,45 70,30 Z M70,22 Q60,18 20,22 M70,26 Q55,26 20,28 M70,30 Q58,32 20,34 M70,34 Q55,38 20,40 M70,38 Q60,42 20,46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const AnglerfishSilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="100" height="80" viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20,40 C20,22 45,15 70,28 C80,33 85,42 80,55 C72,62 50,65 35,58 C25,52 28,45 20,40 Z M65,26 Q75,10 78,15 T82,5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="82" cy="5" r="4" fill="#22d3ee" className="animate-pulse" />
    <path d="M25,43 L30,46 L27,48 L32,50 L28,52 L35,52" stroke="currentColor" strokeWidth="1" fill="none" />
  </svg>
);

const MantaRaySilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="120" height="60" viewBox="0 0 120 60" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M60,10 C50,12 35,25 10,32 C25,35 45,38 56,38 C57,42 58,48 59,58 C60,58 61,42 62,38 C73,38 93,35 108,32 C83,25 68,12 60,10 Z M54,12 C52,9 53,6 55,7 C57,8 57,11 57,12 Z M64,12 C62,11 62,8 64,7 C66,6 67,9 65,12 Z" />
  </svg>
);

const PlesiosaurSilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="140" height="70" viewBox="0 0 140 70" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M10,12 C13,10 18,12 16,16 C14,18 10,25 15,35 C20,45 35,48 50,48 C70,48 95,40 120,45 C130,47 135,46 140,43 C135,49 115,55 90,55 C70,55 55,54 40,50 C30,47 22,42 16,36 C10,30 6,15 10,12 Z M45,50 C40,58 32,65 35,68 C38,70 45,62 48,51 Z M80,50 C76,58 68,66 71,68 C74,70 82,61 84,51 Z M55,48 C57,40 61,33 59,31 C57,29 52,36 50,47 Z M85,48 C87,40 91,33 89,31 C87,29 82,36 80,47 Z" />
  </svg>
);

const MegalodonSilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="300" height="150" viewBox="0 0 160 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M10,40 C25,25 55,10 95,20 C110,25 130,10 150,15 C142,28 135,45 110,50 C95,52 80,45 55,52 C35,58 20,60 10,40 Z M80,18 C83,5 72,0 75,10 Z M52,38 C56,54 42,62 45,55 Z M102,40 C104,48 98,54 100,50 Z" />
  </svg>
);

const GiantSquidSilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="140" height="70" viewBox="0 0 140 70" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M90,35 C90,20 115,20 125,35 C115,50 90,50 90,35 Z" />
    <path d="M120,35 Q135,25 140,35 Q135,45 120,35 Z" />
    <path d="M90,28 Q70,25 30,30 M90,32 Q70,31 25,34 M90,35 Q70,35 20,35 M90,38 Q70,39 25,37 M90,42 Q70,45 30,41" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M90,33 C65,33 45,20 10,23 C20,25 45,35 90,35" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M90,37 C65,37 45,50 10,47 C20,45 45,35 90,35" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>
);

const DeepSubmersibleSilhouette = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} width="120" height="70" viewBox="0 0 120 70" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="35" r="22" />
    <path d="M82,35 L95,30 L95,40 Z M95,25 L95,45" stroke="currentColor" strokeWidth="3" />
    <path d="M60,13 L60,5 M55,5 L65,5" stroke="currentColor" strokeWidth="2" />
    <path d="M38,38 L25,45 L15,40" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M38,30 L5,15 L5,55 Z" fill="currentColor" opacity="0.15" />
    <circle cx="45" cy="30" r="6" fill="#020617" />
  </svg>
);

const getCutoffForDepth = (depth: number): number => {
  if (depth <= 200) {
    return 800;
  } else if (depth <= 1000) {
    const ratio = (depth - 200) / 800;
    return 800 - 450 * ratio;
  } else {
    const ratio = Math.min((depth - 1000) / 10000, 1);
    return 350 - 285 * ratio;
  }
};

const App = () => {
  const [language, setLanguage] = React.useState<'es' | 'en'>('es');
  const [currentDepth, setCurrentDepth] = React.useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  // Web Audio Context & Nodes Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const noiseSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const noiseGainRef = useRef<GainNode | null>(null);
  const subOscRef = useRef<OscillatorNode | null>(null);
  const subGainRef = useRef<GainNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const lfoGainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  // States
  const [isAudioMuted, setIsAudioMuted] = React.useState(true);
  const [isAudioInitialized, setIsAudioInitialized] = React.useState(false);
  const [audioVolume, setAudioVolume] = React.useState(0.5);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeJellyfishId, setActiveJellyfishId] = React.useState<number | null>(null);
  const [isDarknessEnabled, setIsDarknessEnabled] = React.useState(true);
  const [isControlsExpanded, setIsControlsExpanded] = React.useState(() => 
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );


  // State for category filtering
  const [selectedCategory, setSelectedCategory] = React.useState<'all' | 'biological' | 'mythical' | 'historical'>('all');

  const filteredData = selectedCategory === 'all'
    ? oceanData
    : oceanData.filter(item => item.type === selectedCategory);

  React.useEffect(() => {
    const handleResize = () => {
      setIsControlsExpanded(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVolume = parseFloat(e.target.value);
    setAudioVolume(nextVolume);

    if (audioContextRef.current && masterGainRef.current && !isAudioMuted) {
      const ctx = audioContextRef.current;
      const time = ctx.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(time);
      masterGainRef.current.gain.setValueAtTime(masterGainRef.current.gain.value, time);
      masterGainRef.current.gain.linearRampToValueAtTime(nextVolume, time + 0.1);
    }
  };

  // Initialize Custom White Noise generator & wiring
  const initAudio = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      // 1. Custom White Noise loopable buffer populated with randomized float values
      const sampleRate = ctx.sampleRate;
      const bufferSize = sampleRate * 2; // 2 seconds
      const noiseBuffer = ctx.createBuffer(1, bufferSize, sampleRate);
      const outputBuffer = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        outputBuffer[i] = Math.random() * 2 - 1;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;
      noiseSourceRef.current = noiseSource;

      // 2. Noise Gain
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, ctx.currentTime);
      noiseGainRef.current = noiseGain;

      // 3. Low-Frequency Oscillator (LFO) modulating Noise Gain
      const lfo = ctx.createOscillator();
      lfo.type = 'triangle';
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
      lfoRef.current = lfo;

      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(0.04, ctx.currentTime);
      lfoGainRef.current = lfoGain;

      lfo.connect(lfoGain);
      lfoGain.connect(noiseGain.gain);

      // 4. Sub-bass Oscillator (sine wave 45Hz)
      const subOsc = ctx.createOscillator();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(45, ctx.currentTime);
      subOscRef.current = subOsc;

      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.12, ctx.currentTime);
      subGainRef.current = subGain;

      // 5. BiquadFilter lowpass node
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(getCutoffForDepth(currentDepth), ctx.currentTime);
      filterRef.current = filter;

      // 6. Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime); // Starts silent/muted
      masterGainRef.current = masterGain;

      // 7. Analyser Node
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      // Connections:
      noiseSource.connect(noiseGain);
      noiseGain.connect(filter);

      subOsc.connect(subGain);
      subGain.connect(filter);

      filter.connect(masterGain);
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      // Start sound sources
      noiseSource.start();
      subOsc.start();
      lfo.start();

      setIsAudioInitialized(true);
    } catch (e) {
      console.error("Failed to initialize Web Audio context:", e);
    }
  };

  const handleToggleMute = async () => {
    let ctx = audioContextRef.current;
    let isFirstInit = false;
    if (!ctx) {
      initAudio();
      ctx = audioContextRef.current;
      isFirstInit = true;
    }

    if (ctx) {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      const nextMuteState = isFirstInit ? false : !isAudioMuted;
      setIsAudioMuted(nextMuteState);

      const targetGain = nextMuteState ? 0 : audioVolume;
      if (masterGainRef.current) {
        const time = ctx.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(time);
        masterGainRef.current.gain.setValueAtTime(masterGainRef.current.gain.value, time);
        masterGainRef.current.gain.linearRampToValueAtTime(targetGain, time + 0.1);
      }
    }
  };

  // React scroll progress effect to trigger cutoff transitions over 0.1s
  React.useEffect(() => {
    if (audioContextRef.current && filterRef.current && audioContextRef.current.state === 'running') {
      const targetCutoff = getCutoffForDepth(currentDepth);
      const time = audioContextRef.current.currentTime;
      filterRef.current.frequency.cancelScheduledValues(time);
      filterRef.current.frequency.setValueAtTime(filterRef.current.frequency.value, time);
      filterRef.current.frequency.linearRampToValueAtTime(targetCutoff, time + 0.1);
    }
  }, [currentDepth]);

  // Clean up audio nodes on unmount
  React.useEffect(() => {
    return () => {
      if (noiseSourceRef.current) {
        try { noiseSourceRef.current.stop(); } catch { /* ignore */ }
      }
      if (subOscRef.current) {
        try { subOscRef.current.stop(); } catch { /* ignore */ }
      }
      if (lfoRef.current) {
        try { lfoRef.current.stop(); } catch { /* ignore */ }
      }
      if (audioContextRef.current) {
        try { audioContextRef.current.close(); } catch { /* ignore */ }
      }
    };
  }, []);

  // Live soundwave visualizer canvas connected to the AnalyserNode
  React.useEffect(() => {
    let animationId: number;

    const draw = () => {
      animationId = requestAnimationFrame(draw);

      const canvas = canvasRef.current;
      const analyser = analyserRef.current;

      if (!canvas || !analyser) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      if (!isAudioMuted && isAudioInitialized) {
        analyser.getByteTimeDomainData(dataArray);
      } else {
        for (let i = 0; i < bufferLength; i++) {
          dataArray[i] = 128;
        }
      }

      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 2;

      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, 'rgba(56, 189, 248, 0.2)');
      gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.8)');
      gradient.addColorStop(1, 'rgba(56, 189, 248, 0.2)');

      ctx.strokeStyle = gradient;
      ctx.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * height) / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      ctx.lineTo(width, height / 2);
      ctx.stroke();
    };

    if (isAudioInitialized) {
      draw();
    }

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isAudioInitialized, isAudioMuted]);



  const { pressure, temperature, light } = getTelemetry(currentDepth);
  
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

  // Cálculo de profundidad actual basado en las posiciones de las tarjetas y radio del flashlight
  React.useEffect(() => {
    const updateDepthFromScroll = () => {
      const cards = filteredData.map(item => {
        const el = document.getElementById(`depth-card-${item.depth}`);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        const docTop = rect.top + window.scrollY;
        return { depth: item.depth, y: docTop + rect.height / 2 };
      }).filter((c): c is { depth: number; y: number } => c !== null);

      let computedDepth = 0;
      const centerY = window.scrollY + window.innerHeight / 2;

      if (cards.length > 0) {
        if (centerY <= cards[0].y) {
          const pct = Math.max(0, centerY / cards[0].y);
          computedDepth = pct * cards[0].depth;
        } else if (centerY >= cards[cards.length - 1].y) {
          const docHeight = document.documentElement.scrollHeight;
          const bottomY = docHeight;
          const diffY = bottomY - cards[cards.length - 1].y;
          if (diffY > 0) {
            const pct = Math.min(1, (centerY - cards[cards.length - 1].y) / diffY);
            computedDepth = cards[cards.length - 1].depth + pct * (11000 - cards[cards.length - 1].depth);
          } else {
            computedDepth = 11000;
          }
        } else {
          for (let i = 0; i < cards.length - 1; i++) {
            const c1 = cards[i];
            const c2 = cards[i + 1];
            if (centerY >= c1.y && centerY <= c2.y) {
              const pct = (centerY - c1.y) / (c2.y - c1.y);
              computedDepth = c1.depth + pct * (c2.depth - c1.depth);
              break;
            }
          }
        }
      } else {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        computedDepth = pct * 11000;
      }

      const depth = Math.round(computedDepth);
      setCurrentDepth(depth);

      // Flashlight radius calculation (adapted for mobile)
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      let radius = isTouch ? 2000 : 1200;

      if (depth > 200 && depth < 1000) {
        const ratio = (depth - 200) / 800;
        const targetRadius = isTouch ? 500 : 250;
        const baseRadius = isTouch ? 2000 : 1200;
        radius = baseRadius - ratio * (baseRadius - targetRadius);
      } else if (depth >= 1000) {
        radius = isTouch ? 500 : 250;
      }

      if (containerRef.current) {
        containerRef.current.style.setProperty('--flashlight-radius', `${radius}px`);
      }
    };

    const handleScroll = () => {
      updateDepthFromScroll();
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    updateDepthFromScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [filteredData]);

  const bubbles = INITIAL_BUBBLES;

  // Efecto para escuchar el movimiento del mouse y eventos touch, actualizando variables CSS
  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
        containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0 && containerRef.current) {
        const touch = e.touches[0];
        containerRef.current.style.setProperty('--mouse-x', `${touch.clientX}px`);
        containerRef.current.style.setProperty('--mouse-y', `${touch.clientY}px`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchstart', handleTouchMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Click-off outside handler for interactive jellyfish tooltips
  React.useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.jellyfish-interactive-node')) {
        return;
      }
      setActiveJellyfishId(null);
    };
    document.addEventListener('click', handleDocumentClick);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  const maskOpacity = !isDarknessEnabled
    ? 0
    : currentDepth <= 200
      ? 0
      : currentDepth >= 1000
        ? 1
        : (currentDepth - 200) / 800;

  // State for expanded card depth levels (allowing multiple cards open simultaneously)
  const [expandedCards, setExpandedCards] = React.useState<number[]>([]);

  const toggleCardExpansion = (depth: number) => {
    setExpandedCards(prev =>
      prev.includes(depth)
        ? prev.filter(d => d !== depth)
        : [...prev, depth]
    );
  };



  // Timeline zones definition
  const zones = [
    { id: 'surface', label: t[language].timelineSurface, depth: 0, cardDepth: 0 },
    { id: 'twilight', label: t[language].timelineTwilight, depth: 600, cardDepth: 600 },
    { id: 'midnight', label: t[language].timelineMidnight, depth: 1000, cardDepth: 1000 },
    { id: 'abyssal', label: t[language].timelineAbyssal, depth: 4000, cardDepth: 4000 },
    { id: 'mariana', label: t[language].timelineMariana, depth: 10900, cardDepth: 10928 },
  ];

  const getActiveZone = (depth: number) => {
    if (depth < 200) return 'surface';
    if (depth < 1000) return 'twilight';
    if (depth < 4000) return 'midnight';
    if (depth < 6000) return 'abyssal';
    return 'mariana';
  };

  const activeZone = getActiveZone(currentDepth);

  const handleScrollToZone = (zone: typeof zones[0]) => {
    if (zone.depth === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const cardElement = document.getElementById(`depth-card-${zone.cardDepth}`);
    if (cardElement) {
      cardElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      // Fallback: scroll proportionally based on depth ratio
      const targetProgress = zone.depth / 11000;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: targetProgress * scrollHeight, behavior: 'smooth' });
    }
  };

  return (
    <motion.div 
      ref={containerRef}
      style={{ background }}
      className="min-h-[9000px] text-white selection:bg-blue-500/30 overflow-x-hidden relative"
    >
      {/* Settings Container (Combined Language & Sound Dashboard) */}
      <div className="fixed top-4 left-4 md:top-8 md:left-8 xl:top-12 xl:left-12 2xl:top-16 2xl:left-16 z-50">
        <AnimatePresence mode="wait">
          {!isControlsExpanded ? (
            <motion.button
              key="settings-toggle"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsControlsExpanded(true)}
              className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-slate-400 hover:text-white shadow-2xl hover:bg-white/10 transition-all cursor-pointer focus:outline-hidden"
              aria-label="Open settings"
            >
              <Sliders size={20} />
            </motion.button>
          ) : (
            <motion.div
              key="settings-drawer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-3xl shadow-2xl flex flex-col gap-4 min-w-[240px] max-w-[280px]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2">
                <span className="text-xs font-bold tracking-wider uppercase text-blue-400">
                  {language === 'es' ? 'Configuración' : 'Settings'}
                </span>
                <button
                  onClick={() => setIsControlsExpanded(false)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer focus:outline-hidden"
                  aria-label="Close settings"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Language Selector */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  {language === 'es' ? 'Idioma' : 'Language'}
                </span>
                <div className="bg-white/5 p-1 rounded-full border border-white/5 flex items-center gap-1">
                  {(['es', 'en'] as const).map((lang) => {
                    const isSelected = language === lang;
                    return (
                      <button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        className={`flex-1 py-1 rounded-full text-xs font-bold uppercase transition-all duration-300 relative cursor-pointer focus:outline-hidden ${
                          isSelected ? 'text-white font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="active-lang-bg"
                            className="absolute inset-0 bg-blue-500/20 border border-blue-500/40 rounded-full -z-10"
                            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                          />
                        )}
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Audio Synth controls */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    Ambient Synth
                  </span>
                  <button
                    onClick={handleToggleMute}
                    className={`p-1.5 rounded-full shadow-md flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer focus:outline-hidden ${
                      isAudioInitialized && !isAudioMuted ? 'text-blue-400 bg-blue-500/10' : 'text-slate-400 bg-white/5'
                    } hover:text-white`}
                    aria-label={isAudioMuted ? t[language].soundUnmute : t[language].soundMute}
                  >
                    {isAudioMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                  </button>
                </div>

                <div className="flex items-center gap-2 bg-white/5 px-2.5 py-1.5 rounded-xl border border-white/5">
                  <span className="text-xs text-slate-400">{t[language].soundVolume}</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={audioVolume}
                    onChange={handleVolumeChange}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-hidden"
                  />
                  <span className="text-[10px] font-mono text-slate-400 min-w-[28px] text-right font-bold">
                    {Math.round(audioVolume * 100)}%
                  </span>
                </div>
              </div>

              {/* Visual Effects Selector */}
              <div className="flex flex-col gap-1.5 border-t border-white/10 pt-2">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  {language === 'es' ? 'Efecto de Oscuridad' : 'Darkness Effect'}
                </span>
                <div className="flex items-center justify-between bg-white/5 px-2.5 py-1.5 rounded-xl border border-white/5">
                  <span className="text-xs text-slate-400">
                    {language === 'es' ? 'Linterna y Abismo' : 'Flashlight & Abyss'}
                  </span>
                  <button
                    onClick={() => setIsDarknessEnabled(prev => !prev)}
                    className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300 ${
                      isDarknessEnabled ? 'bg-blue-500 justify-end' : 'bg-slate-700 justify-start'
                    } focus:outline-hidden`}
                    aria-label="Toggle darkness effect"
                  >
                    <motion.div
                      layout
                      className="bg-white w-4 h-4 rounded-full shadow-md"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>
              </div>

              {/* Canvas Visualizer */}
              <div 
                onClick={!isAudioInitialized ? handleToggleMute : undefined}
                className={`h-10 bg-black/40 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center relative ${!isAudioInitialized ? 'cursor-pointer hover:bg-black/60 transition-colors' : 'cursor-default'}`}
              >
                <canvas
                  ref={canvasRef}
                  width="200"
                  height="40"
                  className="w-full h-full block"
                />
                {!isAudioInitialized && (
                  <span className="absolute inset-0 flex items-center justify-center text-[9px] text-slate-300 font-bold uppercase tracking-widest pointer-events-none select-none transition-colors">
                    Click to Start Audio
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Flashlight Overlay */}
      {maskOpacity > 0 && (
        <div 
          className="flashlight-overlay"
          style={{ opacity: maskOpacity }}
        />
      )}

      {/* Elementos Decorativos de Fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
        <SeaweedForest />
        
        {/* Jellyfish at different depths */}
        {jellyfishList.map((jelly) => {
          const renderJellySVG = () => {
            switch (jelly.type) {
              case 'comb':
                return <CombJellySVG color={jelly.color} />;
              case 'medusa':
                return <MedusaSVG color={jelly.color} />;
              case 'ribbon':
                return <RibbonJellySVG color={jelly.color} />;
              default:
                return null;
            }
          };
          return (
            <div
              key={jelly.id}
              className="absolute transition-transform duration-300 jellyfish-interactive-node"
              style={{
                top: jelly.top,
                left: jelly.left,
                transform: `scale(${jelly.scale})`,
              }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveJellyfishId(prev => prev === jelly.id ? null : jelly.id);
                }}
                className="pointer-events-auto cursor-pointer focus:outline-hidden relative group"
                aria-label={jelly.name[language]}
              >
                {renderJellySVG()}
              </button>
              {activeJellyfishId === jelly.id && (
                <div
                  className="absolute bottom-[115%] left-1/2 -translate-x-1/2 z-30 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shadow-xl pointer-events-auto text-white"
                  onClick={(e) => e.stopPropagation()}
                >
                  {jelly.name.es} / {jelly.name.en}
                </div>
              )}
            </div>
          );
        })}

        <DeepRifts />

        {/* Creature Silhouettes absolute containers by depth range */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden select-none">
          {/* Dolphins: 0-200m (0% to 1.818%) */}
          <div className="absolute left-0 w-full overflow-hidden" style={{ top: '0%', height: '1.818%' }}>
            <div className="swim-right absolute" style={{ top: '20%', animationDelay: '0s', animationDuration: '25s' }}>
              <DolphinSilhouette className="creature-silhouette text-sky-200" style={{ transform: 'scale(1.0)' }} />
            </div>
            <div className="swim-left absolute" style={{ top: '60%', animationDelay: '8s', animationDuration: '30s' }}>
              <DolphinSilhouette className="creature-silhouette text-sky-200" style={{ transform: 'scale(0.8) scaleX(-1)' }} />
            </div>
          </div>

          {/* Manta Ray: 50m - 500m (0.455% to 4.545%) */}
          <div className="absolute left-0 w-full overflow-hidden" style={{ top: '0.455%', height: '4.091%' }}>
            <div className="swim-right absolute" style={{ top: '25%', animationDelay: '4s', animationDuration: '32s' }}>
              <MantaRaySilhouette className="creature-silhouette text-sky-300" style={{ transform: 'scale(1.0)' }} />
            </div>
            <div className="swim-left absolute" style={{ top: '65%', animationDelay: '12s', animationDuration: '28s' }}>
              <MantaRaySilhouette className="creature-silhouette text-sky-300" style={{ transform: 'scale(0.8) scaleX(-1)' }} />
            </div>
          </div>

          {/* Sharks & Whales: 200-3000m (1.818% to 27.273%) */}
          <div className="absolute left-0 w-full overflow-hidden" style={{ top: '1.818%', height: '25.455%' }}>
            <div className="swim-right absolute" style={{ top: '15%', animationDelay: '2s', animationDuration: '45s' }}>
              <WhaleSilhouette className="creature-silhouette text-blue-300" style={{ transform: 'scale(1.5)' }} />
            </div>
            <div className="swim-left absolute" style={{ top: '45%', animationDelay: '10s', animationDuration: '32s' }}>
              <SharkSilhouette className="creature-silhouette text-blue-300" style={{ transform: 'scale(1.0) scaleX(-1)' }} />
            </div>
            <div className="swim-right absolute" style={{ top: '75%', animationDelay: '20s', animationDuration: '38s' }}>
              <SharkSilhouette className="creature-silhouette text-blue-300" style={{ transform: 'scale(0.8)' }} />
            </div>
          </div>

          {/* Plesiosaur (Prehistoric): 800m - 2500m (7.273% to 22.727%) */}
          <div className="absolute left-0 w-full overflow-hidden" style={{ top: '7.273%', height: '15.455%' }}>
            <div className="swim-very-slow-right absolute" style={{ top: '35%', animationDelay: '40s' }}>
              <PlesiosaurSilhouette className="creature-silhouette text-blue-300" style={{ transform: 'scale(1.2)' }} />
            </div>
          </div>

          {/* Squids: 1000-6000m (9.091% to 54.545%) */}
          <div className="absolute left-0 w-full overflow-hidden" style={{ top: '9.091%', height: '45.454%' }}>
            <div className="swim-right absolute" style={{ top: '25%', animationDelay: '1s', animationDuration: '35s' }}>
              <SquidSilhouette className="creature-silhouette text-purple-400" style={{ transform: 'scale(1.1)' }} />
            </div>
            <div className="swim-left absolute" style={{ top: '65%', animationDelay: '15s', animationDuration: '40s' }}>
              <SquidSilhouette className="creature-silhouette text-purple-400" style={{ transform: 'scale(0.9) scaleX(-1)' }} />
            </div>
          </div>

          {/* Megalodon (Prehistoric): 1500m - 3500m (13.636% to 31.818%) */}
          <div className="absolute left-0 w-full overflow-hidden" style={{ top: '13.636%', height: '18.182%' }}>
            <div className="swim-very-slow-left absolute" style={{ top: '50%', animationDelay: '20s' }}>
              <MegalodonSilhouette className="creature-silhouette text-red-900" style={{ transform: 'scale(1.4) scaleX(-1)' }} />
            </div>
          </div>

          {/* Giant Squid: 2500m - 7500m (22.727% to 68.182%) */}
          <div className="absolute left-0 w-full overflow-hidden" style={{ top: '22.727%', height: '45.455%' }}>
            <div className="swim-left absolute" style={{ top: '40%', animationDelay: '8s', animationDuration: '55s' }}>
              <GiantSquidSilhouette className="creature-silhouette text-purple-300" style={{ transform: 'scale(1.2) scaleX(-1)' }} />
            </div>
          </div>

          {/* Deep Submersible: 3000m - 8000m (27.273% to 72.727%) */}
          <div className="absolute left-0 w-full overflow-hidden" style={{ top: '27.273%', height: '45.455%' }}>
            <div className="swim-right absolute" style={{ top: '60%', animationDelay: '15s', animationDuration: '60s' }}>
              <DeepSubmersibleSilhouette className="creature-silhouette text-slate-400" style={{ transform: 'scale(1.0)' }} />
            </div>
          </div>

          {/* Anglerfish: 6000-11000m (54.545% to 100%) */}
          <div className="absolute left-0 w-full overflow-hidden" style={{ top: '54.545%', height: '45.455%' }}>
            <div className="swim-left absolute" style={{ top: '30%', animationDelay: '3s', animationDuration: '22s' }}>
              <AnglerfishSilhouette className="creature-silhouette text-orange-400" style={{ transform: 'scale(0.7) scaleX(-1)' }} />
            </div>
            <div className="swim-right absolute" style={{ top: '70%', animationDelay: '12s', animationDuration: '26s' }}>
              <AnglerfishSilhouette className="creature-silhouette text-orange-400" style={{ transform: 'scale(0.6)' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Marine Snow Particles */}
      <div className="snow-container">
        {INITIAL_SNOW.map(snow => (
          <div
            key={snow.id}
            className={`snow-particle snow-${snow.size}`}
            style={{
              left: `${snow.left}%`,
              animationDelay: `${snow.delay}s`,
              animationDuration: `${snow.duration}s`,
              '--drift-x': `${snow.driftX}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Bubble Particles */}
      <div className="bubble-container">
        {bubbles.map(bubble => (
          <div
            key={bubble.id}
            className="bubble-wrapper"
            style={{
              left: `${bubble.left}%`,
              animationDelay: `${bubble.delay}s`,
              animationDuration: `${bubble.duration}s`,
            }}
          >
            <div
              className={`bubble-swayer bubble-${bubble.size}`}
              style={{
                animationDelay: `${bubble.swayDelay}s`,
                animationDuration: `${bubble.swayDuration}s`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Timeline Sidebar (hidden on mobile, floats left on desktop) */}
      <div className="fixed right-8 xl:right-12 2xl:right-16 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-6 p-4 rounded-full bg-black/30 backdrop-blur-md border border-white/10 py-8">
        <div className="absolute top-8 bottom-8 w-[2px] bg-white/10 -z-10" />
        {zones.map((zone) => {
          const isActive = activeZone === zone.id;
          return (
            <button
              key={zone.id}
              onClick={() => handleScrollToZone(zone)}
              className="group relative flex items-center justify-center w-4 h-4 cursor-pointer focus:outline-hidden"
              aria-label={`Scroll to ${zone.label}`}
            >
              {/* Tooltip */}
              <div className="absolute right-10 scale-0 group-hover:scale-100 transition-all origin-right duration-200 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex flex-col gap-0.5 shadow-xl pointer-events-none">
                <span className="text-white font-medium">{zone.label}</span>
                <span className="text-blue-400 font-mono text-[10px]">{zone.depth}m</span>
              </div>

              {/* Dot */}
              <motion.div
                animate={{
                  scale: isActive ? 1.25 : 1,
                  backgroundColor: isActive ? '#3b82f6' : 'rgba(255, 255, 255, 0.3)',
                }}
                className="w-3 h-3 rounded-full border border-white/20 transition-colors duration-300 group-hover:bg-blue-400 group-hover:scale-110"
              />

              {/* Active Ring */}
              {isActive && (
                <motion.div
                  layoutId="active-ring"
                  className="absolute -inset-1.5 rounded-full border border-blue-500/50"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Floating Category Filter Bar (bottom center on mobile, top center on desktop) */}
      <motion.div 
        initial={{ scale: 0.9, x: "-50%", opacity: 0 }}
        animate={{ scale: 1, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="fixed bottom-6 md:bottom-auto md:top-8 xl:top-12 2xl:top-16 left-1/2 z-50"
      >
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-1 md:p-1.5 rounded-2xl shadow-2xl flex items-center gap-1 md:gap-2 h-12">
          {(['all', 'biological', 'mythical', 'historical'] as const).map((cat) => {
            const isSelected = selectedCategory === cat;
            const getLabel = () => {
              switch (cat) {
                case 'all': return t[language].filterAll;
                case 'biological': return t[language].filterBio;
                case 'mythical': return t[language].filterMyth;
                case 'historical': return t[language].filterHist;
              }
            };
            const getIcon = () => {
              switch (cat) {
                case 'all': return <Waves className="w-3.5 h-3.5 md:w-4 md:h-4" />;
                case 'biological': return <Fish className="w-3.5 h-3.5 md:w-4 md:h-4" />;
                case 'mythical': return <Ghost className="w-3.5 h-3.5 md:w-4 md:h-4" />;
                case 'historical': return <Ship className="w-3.5 h-3.5 md:w-4 md:h-4" />;
              }
            };
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-1 md:gap-2 px-2 py-1 text-[11px] sm:text-xs md:px-3 md:py-1.5 md:text-sm rounded-xl font-semibold transition-all duration-300 relative cursor-pointer focus:outline-hidden ${
                  isSelected
                    ? 'text-white font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 font-normal'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="active-filter-bg"
                    className="absolute inset-0 bg-blue-500/20 border border-blue-500/40 rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                {getIcon()}
                <span>{getLabel()}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* HUD Telemetry Overlay (Always visible & compact pill) */}
      <div className="fixed top-4 right-4 md:top-8 md:right-8 xl:top-12 xl:right-12 2xl:top-16 2xl:right-16 z-50">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-5 rounded-full shadow-2xl flex items-center gap-3 md:gap-4 text-[11px] sm:text-xs md:text-sm text-slate-300 relative overflow-hidden h-12">
          {/* Depth */}
          <div className="flex items-center gap-1.5 font-bold text-white pr-2 md:pr-3 border-r border-white/15">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
              {language === 'es' ? 'Prof:' : 'Depth:'}
            </span>
            <span className="font-mono tracking-tight text-blue-400">
              {currentDepth.toLocaleString()}m
            </span>
          </div>

          {/* Pressure */}
          <div className="flex items-center gap-1.5">
            <span className="hidden sm:inline text-slate-400 font-semibold">{t[language].pressureLabel}:</span>
            <span className="font-mono text-slate-200">{pressure.toFixed(1)} atm</span>
          </div>

          {/* Temperature */}
          <div className="flex items-center gap-1.5 border-l border-white/10 pl-3">
            <span className="hidden sm:inline text-slate-400 font-semibold">{t[language].temperatureLabel}:</span>
            <span className="font-mono text-slate-200">{temperature.toFixed(1)}°C</span>
          </div>

          {/* Light */}
          <div className="flex items-center gap-1.5 border-l border-white/10 pl-3">
            <span className="hidden sm:inline text-slate-400 font-semibold">{t[language].lightLabel}:</span>
            <span className="font-mono text-slate-200">{light.toFixed(0)}%</span>
          </div>

          {/* Progress Bar (at the bottom of the pill) */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 overflow-hidden">
            <motion.div 
              style={{ scaleX: smoothProgress }} 
              className="h-full bg-blue-500 origin-left" 
            />
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-4 pt-20 md:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-black mb-6 tracking-tighter italic">
            OCEAN<span className="text-blue-500">DEPTHS</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 max-w-2xl mx-auto font-medium leading-relaxed">
            {t[language].heroSubtitle}
          </p>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-12 opacity-50 flex flex-col items-center gap-2"
          >
            <span className="text-sm font-bold uppercase tracking-widest">{t[language].heroScroll}</span>
            <Anchor size={32} />
          </motion.div>
        </motion.div>
      </section>

      {/* Contenido Principal */}
      <main className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-32 md:pt-32 md:pb-48">
        <div className="flex flex-col">
          <AnimatePresence mode="popLayout">
            {filteredData.map((item, index) => (
              <DepthCard 
                key={item.depth} 
                item={item} 
                index={index} 
                language={language}
                isExpanded={expandedCards.includes(item.depth)}
                onToggle={() => toggleCardExpansion(item.depth)}
              />
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer / Fondo Marino Final */}
      <section className="min-h-screen flex flex-col items-center justify-between text-center bg-gradient-to-b from-transparent via-cyan-950/20 to-black/95 relative pb-16 pt-32 px-4 z-45">
        <div />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center relative z-10"
        >
          <Waves className="text-cyan-400/80 mb-8 w-24 h-24 drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]" />
          <h2 className="text-4xl font-bold mb-4 text-white drop-shadow-md">{t[language].footerTitle}</h2>
          <p className="text-slate-400 font-medium max-w-md">{t[language].footerSubtitle}</p>
        </motion.div>

        <div className="relative mt-12 w-full max-w-xl z-10">
          {/* Bioluminescent Glow (A static, elegant light source) */}
          <div className="absolute inset-0 bg-cyan-400/20 blur-[120px] rounded-full -z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-blue-500/15 blur-[150px] rounded-full -z-10 pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full bg-cyan-950/20 backdrop-blur-3xl border border-cyan-400/40 rounded-3xl p-6 md:p-8 shadow-[0_0_60px_rgba(34,211,238,0.2)] relative overflow-hidden group hover:border-cyan-300/80 hover:shadow-[0_0_80px_rgba(34,211,238,0.4)] transition-all duration-500"
          >
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#08b6d4_1px,transparent_1px),linear-gradient(to_bottom,#08b6d4_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.04] pointer-events-none -z-10" />

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
              {/* Logo container */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-950/60 to-slate-900 border-2 border-cyan-400/40 p-1.5 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-105 hover:border-cyan-300 transition-all duration-300">
                  <img 
                    src={`${import.meta.env.BASE_URL}logo_patodev.webp`} 
                    alt="pato-dev logo" 
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left flex flex-col justify-between h-full">
                <div>
                  <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2.5">
                    <h3 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                      pato-dev
                    </h3>
                  </div>
                  <p className="text-xs text-cyan-300 font-semibold tracking-widest uppercase mt-1">Software Engineer</p>
                  
                  {/* Tagline */}
                  <p className="text-sm text-slate-300/90 mt-3 leading-relaxed max-w-md">
                    {t[language].devTagline}
                  </p>
                </div>
                
                {/* Social Links as rich pills */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-6">
                  <a 
                    href="https://github.com/p5patricio" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-950/40 hover:bg-cyan-500/30 text-slate-300 hover:text-white transition-all duration-300 border border-cyan-500/20 hover:border-cyan-400/50 shadow-xs cursor-pointer hover:-translate-y-0.5 text-xs font-semibold"
                    title="GitHub"
                  >
                    <Github size={14} />
                    <span>GitHub</span>
                  </a>
                  <a 
                    href="https://linkedin.com/in/p5patricio" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-950/40 hover:bg-cyan-500/30 text-slate-300 hover:text-white transition-all duration-300 border border-cyan-500/20 hover:border-cyan-400/50 shadow-xs cursor-pointer hover:-translate-y-0.5 text-xs font-semibold"
                    title="LinkedIn"
                  >
                    <Linkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                  <a 
                    href="https://patodev.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-950/40 hover:bg-cyan-500/30 text-slate-300 hover:text-white transition-all duration-300 border border-cyan-500/20 hover:border-cyan-400/50 shadow-xs cursor-pointer hover:-translate-y-0.5 text-xs font-semibold"
                    title="Portfolio"
                  >
                    <Globe size={14} />
                    <span>patodev.com</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default App;
