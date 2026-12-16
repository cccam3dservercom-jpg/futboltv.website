export type Channel = {
  name: string;
  slug: string;
  short: string;
  color: string;
  /** Local channel logo (in /public/img/channels) */
  image: string;
  category: string;
  tagline: string;
  embed: string;
  /** Meta description (SEO) */
  description: string;
  /** Intro paragraph on the channel page */
  intro: string;
  /** Programming highlights list */
  sports: { name: string; detail: string }[];
  note: string;
};

export const CHANNELS: Channel[] = [
  {
    name: "ESPN 1",
    slug: "espn-1",
    short: "ES",
    color: "#b91c1c",
    image: "/img/channels/espn-1.webp",
    category: "Deportes",
    tagline: "Deportes en vivo",
    embed: "https://la18hd.su/vivo/canal.php?stream=espnmx",
    description:
      "Ver ESPN 1 México en vivo por internet. Fútbol, Liga MX, UEFA Champions League, NBA, MLB y NFL en calidad HD.",
    intro:
      "ESPN (México) es uno de los principales canales de televisión deportiva del país. Forma parte de la cadena ESPN, una de las más importantes a nivel mundial, ofreciendo una cobertura completa de eventos deportivos, análisis y programas de debate.",
    sports: [
      { name: "Fútbol", detail: "Transmisiones de la Liga MX, UEFA Champions League y LaLiga." },
      { name: "Baloncesto", detail: "Cobertura de la NBA con análisis y entrevistas exclusivas." },
      { name: "Béisbol", detail: "Juegos de la MLB y la Serie del Caribe." },
      { name: "NFL y otros deportes", detail: "Seguimiento detallado de la NFL, tenis, golf y automovilismo." },
    ],
    note: "ESPN no solo transmite eventos deportivos, sino que también ofrece contenido digital a través de ESPN Play, disponible en cualquier dispositivo.",
  },
  {
    name: "ESPN 2",
    slug: "espn-2",
    short: "ES",
    color: "#b91c1c",
    image: "/img/channels/espn-2.webp",
    category: "Deportes",
    tagline: "Deportes en vivo",
    embed: "https://la18hd.su/vivo/canal.php?stream=espn2mx",
    description:
      "Ver ESPN 2 México en vivo por internet. Más deporte en directo: Liga MX, NFL, boxeo y programas de análisis en calidad HD.",
    intro:
      "ESPN 2 México ofrece una programación complementaria a ESPN, con más deportes en vivo, eventos internacionales y contenidos exclusivos para los aficionados mexicanos.",
    sports: [
      { name: "Fútbol", detail: "Liga MX, copas internacionales y fútbol europeo." },
      { name: "NFL", detail: "Seguimiento de la temporada de la NFL." },
      { name: "Boxeo", detail: "Veladas de boxeo nacional e internacional." },
      { name: "Tenis y golf", detail: "Torneos del circuito ATP y golf de élite." },
    ],
    note: "Disponible en vivo y en directo por internet, en calidad HD.",
  },
  {
    name: "ESPN 3",
    slug: "espn-3",
    short: "ES",
    color: "#b91c1c",
    image: "/img/channels/espn-3.webp",
    category: "Deportes",
    tagline: "Deportes en vivo",
    embed: "https://la18hd.su/vivo/canal.php?stream=espn3mx",
    description:
      "Ver ESPN 3 México en vivo por internet. Fútbol mexicano, basquetbol y eventos deportivos en directo en calidad HD.",
    intro:
      "ESPN 3 México amplía la cobertura deportiva con fútbol, básquetbol y otros deportes en vivo, complementando la oferta de ESPN y ESPN 2.",
    sports: [
      { name: "Fútbol", detail: "Liga MX, Liga de Expansión y fútbol internacional." },
      { name: "Básquetbol", detail: "NBA y basquetbol FIBA." },
      { name: "Deportes universitarios", detail: "Eventos deportivos universitarios de EE. UU." },
      { name: "Otros deportes", detail: "Tenis, golf y deportes de combate." },
    ],
    note: "Míralo en vivo y en directo por internet, con calidad según la fuente disponible.",
  },
  {
    name: "FOX Sports 1",
    slug: "fox-sports-1",
    short: "FS",
    color: "#1d4ed8",
    image: "/img/channels/fox-sports-1.webp",
    category: "Fútbol",
    tagline: "Fútbol y deportes",
    embed: "https://la18hd.su/vivo/canal.php?stream=foxsportsmx",
    description:
      "Ver FOX Sports 1 México en vivo por internet. Liga MX, fútbol europeo, boxeo y deportes en directo en calidad HD.",
    intro:
      "FOX Sports 1 es uno de los canales deportivos más vistos en México, con cobertura de la Liga MX, las principales ligas europeas, boxeo y UFC.",
    sports: [
      { name: "Fútbol", detail: "Liga MX, Bundesliga y fútbol internacional." },
      { name: "Boxeo y UFC", detail: "Las mejores veladas de boxeo y artes marciales mixtas." },
      { name: "NFL", detail: "Transmisiones y análisis de la temporada NFL." },
      { name: "Béisbol", detail: "MLB y la Serie del Caribe." },
    ],
    note: "En vivo y en directo por internet, con calidad HD.",
  },
  {
    name: "FOX Sports 2",
    slug: "fox-sports-2",
    short: "FS",
    color: "#1d4ed8",
    image: "/img/channels/fox-sports-2.webp",
    category: "Fútbol",
    tagline: "Fútbol y deportes",
    embed: "https://la18hd.su/vivo/canal.php?stream=foxsports2mx",
    description:
      "Ver FOX Sports 2 México en vivo por internet. Más fútbol, deportes de motor y eventos en directo en calidad HD.",
    intro:
      "FOX Sports 2 ofrece una programación con deportes de motor, fútbol y otros contenidos deportivos para complementar FOX Sports 1.",
    sports: [
      { name: "Automovilismo", detail: "Fórmula 1, NASCAR y deportes de motor." },
      { name: "Fútbol", detail: "Liga MX y fútbol internacional." },
      { name: "Tenis", detail: "Torneos internacionales de tenis." },
      { name: "Otros deportes", detail: "Golf, pesca y deportes extremos." },
    ],
    note: "Míralo en vivo y en directo por internet en calidad HD.",
  },
  {
    name: "FOX Sports 3",
    slug: "fox-sports-3",
    short: "FS",
    color: "#1d4ed8",
    image: "/img/channels/fox-sports-3.webp",
    category: "Fútbol",
    tagline: "Fútbol y deportes",
    embed: "https://la18hd.su/vivo/canal.php?stream=foxsports3mx",
    description:
      "Ver FOX Sports 3 México en vivo por internet. Fútbol, UFC, boxeo y deportes en directo en calidad HD.",
    intro:
      "FOX Sports 3 se enfoca en deportes de contacto, fútbol y contenidos para la afición deportiva mexicana.",
    sports: [
      { name: "UFC y MMA", detail: "Eventos de UFC y artes marciales mixtas." },
      { name: "Boxeo", detail: "Veladas de boxeo profesional." },
      { name: "Fútbol", detail: "Liga MX y fútbol internacional." },
      { name: "Lucha libre", detail: "Programas de lucha libre y entretenimiento deportivo." },
    ],
    note: "Disponible en vivo y en directo por internet, en calidad HD.",
  },
  {
    name: "FOX Sports Premium",
    slug: "fox-sports-premium",
    short: "FP",
    color: "#166534",
    image: "/img/channels/fox-sports-premium.webp",
    category: "Fútbol",
    tagline: "Fútbol premium",
    embed: "https://la18hd.su/vivo/canal.php?stream=foxsportspremium",
    description:
      "Ver FOX Sports Premium México en vivo por internet. Liga MX, liguilla y eventos especiales en calidad HD.",
    intro:
      "FOX Sports Premium es el canal de pago por evento de FOX Sports, con la mejor cobertura de la Liga MX, liguillas y eventos especiales.",
    sports: [
      { name: "Liga MX", detail: "Temporada regular, liguilla y finales." },
      { name: "Eventos especiales", detail: "Partidos exclusivos y estelares." },
      { name: "Fútbol internacional", detail: "Amistosos y copas internacionales." },
    ],
    note: "En vivo y en directo por internet, con calidad HD premium.",
  },
  {
    name: "TUDN",
    slug: "tudn-mx",
    short: "TU",
    color: "#7c3aed",
    image: "/img/channels/tudn-mx.webp",
    category: "Fútbol",
    tagline: "Liga MX en vivo",
    embed: "https://la18hd.su/vivo/canal.php?stream=tudn_mx",
    description:
      "Ver TUDN México en vivo por internet. Liga MX, Selección Mexicana, Concacaf y Liga MX Femenil en calidad HD.",
    intro:
      "TUDN es el canal de Univision dedicado al deporte en México, con la transmisión de la Liga MX, los partidos de la Selección Mexicana y la Concacaf.",
    sports: [
      { name: "Liga MX", detail: "Todos los partidos de la Liga MX en vivo." },
      { name: "Selección Mexicana", detail: "Partidos amistosos y eliminatorias." },
      { name: "Concacaf", detail: "Liga de Campeones de la Concacaf." },
      { name: "Liga MX Femenil", detail: "Cobertura completa del fútbol femenil." },
    ],
    note: "Míralo en vivo y en directo por internet, en calidad HD.",
  },
];

export function getChannelBySlug(slug: string): Channel | undefined {
  return CHANNELS.find((c) => c.slug === slug);
}
