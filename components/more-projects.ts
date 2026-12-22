import type { Text } from "@/lib/i18n"

// Projects beyond the featured ones: hackathon builds, prototypes and tools.
// Used by the "More projects" list and by the projects carousel.
export type MoreProject = {
  slug: string
  title: Text
  description: Text
  /** Where the code lives. */
  href: string
  /** A running version, when the repository names one. */
  live?: string
  cover: string
  coverAlt: Text
}

export const moreProjects: MoreProject[] = [
  {
    slug: "passpay",
    title: "Passpay",
    description: {
      en: "Charge in pesos, save in dollars: connects Argentina's Transferencias 3.0 QR payments to settlement in USDC or XLM on Stellar.",
      es: "Cobrás en pesos, ahorrás en dólares: conecta los pagos con QR de Transferencias 3.0 de Argentina con la liquidación en USDC o XLM en Stellar.",
    },
    href: "https://github.com/Bitcoindefi/Passpay",
    live: "https://passpay-one.vercel.app",
    cover: "/images/more/passpay.webp",
    coverAlt: { en: "Screenshot of Passpay.", es: "Captura de Passpay." },
  },
  {
    slug: "human-vs-bots",
    title: "Human vs Bots",
    description: {
      en: "Turn-based strategy game on a hex map, with a Web3-ready flow on Stellar.",
      es: "Juego de estrategia por turnos sobre un mapa hexagonal, con un flujo preparado para Web3 en Stellar.",
    },
    href: "https://github.com/Bitcoindefi/Human-vs-bots",
    live: "https://human-vs-bots.vercel.app",
    cover: "/images/more/human-vs-bots.webp",
    coverAlt: { en: "Screenshot of Human vs Bots.", es: "Captura de Human vs Bots." },
  },
  {
    slug: "martiall",
    title: "Martiall",
    description: {
      en: "Web app to learn and train martial arts with an animated coach. The phone camera follows your body and scores each technique, across 17 disciplines.",
      es: "App web para aprender y entrenar artes marciales con un coach animado. La cámara del teléfono sigue tu cuerpo y puntúa cada técnica, en 17 disciplinas.",
    },
    href: "https://github.com/Bitcoindefi/martiall",
    live: "https://martiall.vercel.app",
    cover: "/images/more/martiall.webp",
    coverAlt: {
      en: "Martiall training screen: the animated coach throws a jab, shown from the diagonal and from the front.",
      es: "Pantalla de entrenamiento de Martiall: el coach animado tira un jab, visto en diagonal y de frente.",
    },
  },
  {
    slug: "open-stellar-passport",
    title: "Open Stellar Passport",
    description: {
      en: "A zero-knowledge passport that lets AI agents pay without exposing their owner or their balance. Built for Stellar Hacks: Real-World ZK.",
      es: "Un pasaporte de conocimiento cero que permite a los agentes de IA pagar sin exponer a su dueño ni su saldo. Hecho para Stellar Hacks: Real-World ZK.",
    },
    href: "https://github.com/Bitcoindefi/open-stellar-passport",
    live: "https://bitcoindefi.github.io/open-stellar-passport/",
    cover: "/images/more/open-stellar-passport.webp",
    coverAlt: { en: "Screenshot of Open Stellar Passport.", es: "Captura de Open Stellar Passport." },
  },
  {
    slug: "tralalero-contracts",
    title: "Tralalero Contracts",
    description: {
      en: "Visual smart-contract builder: snap blocks together and deploy to Stellar (Soroban) or to EVM chains. As Tralala Contracts it was Top 5 at Meridian Rio.",
      es: "Constructor visual de contratos inteligentes: se encastran bloques y se despliega en Stellar (Soroban) o en redes EVM. Como Tralala Contracts, quedó en el Top 5 de Meridian Rio.",
    },
    href: "https://github.com/Bitcoindefi/tralalero-contracts",
    live: "https://tralala-contracts-gray.vercel.app",
    cover: "/images/more/tralalero-contracts.webp",
    coverAlt: { en: "Screenshot of Tralalero Contracts.", es: "Captura de Tralalero Contracts." },
  },
  {
    slug: "platanpay",
    title: "PlatanPay",
    description: {
      en: "Agentic-commerce prototype: users delegate purchases to AI agents, with approval flows. Team project at Platanus Hack 26, Buenos Aires.",
      es: "Prototipo de comercio con agentes: el usuario delega compras en agentes de IA, con flujos de aprobación. Proyecto en equipo en Platanus Hack 26, Buenos Aires.",
    },
    href: "https://github.com/Bitcoindefi/Platan-pay",
    cover: "/images/more/platanpay.webp",
    coverAlt: { en: "Screenshot of PlatanPay's sign-in page.", es: "Captura de la página de ingreso de PlatanPay." },
  },
  {
    slug: "refinance",
    title: "ReFinance",
    description: {
      en: "Programmable transparency for NGOs through decentralized financial flows. 1st place at the Stellar Give Hackathon.",
      es: "Transparencia programable para ONG mediante flujos financieros descentralizados. 1.er puesto en el Stellar Give Hackathon.",
    },
    href: "https://github.com/leocagli/frontend-refinance",
    live: "https://v0-frontend-refinance.vercel.app",
    cover: "/images/more/refinance.webp",
    coverAlt: { en: "Screenshot of ReFinance.", es: "Captura de ReFinance." },
  },
  {
    slug: "sereno",
    title: "Sereno",
    description: {
      en: "Private remittance rails with accountable edges, on Midnight Network. Built at the MLH Midnight Hackathon, July 2026.",
      es: "Remesas privadas con rendición de cuentas en los extremos, sobre Midnight Network. Hecho en el MLH Midnight Hackathon, julio de 2026.",
    },
    href: "https://github.com/Bitcoindefi/sereno",
    live: "https://sereno-kappa-eight.vercel.app",
    cover: "/images/more/sereno.webp",
    coverAlt: { en: "Screenshot of Sereno.", es: "Captura de Sereno." },
  },
  {
    slug: "arkivgate",
    title: "ArkivGate",
    description: {
      en: "Policy gateway for AI agents: checks prompt risk, x402 payment intent and wallet threat intelligence, then writes auditable evidence to Arkiv.",
      es: "Control de políticas para agentes de IA: revisa el riesgo del prompt, la intención de pago x402 y las amenazas conocidas de cada wallet, y deja evidencia auditable en Arkiv.",
    },
    href: "https://github.com/Bitcoindefi/arkivgate",
    live: "https://arkivgate.vercel.app",
    cover: "/images/more/arkivgate.webp",
    coverAlt: { en: "Screenshot of ArkivGate.", es: "Captura de ArkivGate." },
  },
  {
    slug: "nomos-data",
    title: "Nomos Data",
    description: {
      en: "Marketplace of AI agents, cloud and local: give it a goal and it splits the work into subtasks, sends each one to the cheapest agent that can do it well (a hosted Claude model or an open model on a phone or laptop), and stores every run on Arkiv as verifiable receipts.",
      es: "Marketplace de agentes de IA, en la nube y locales: le das un objetivo, divide el trabajo en subtareas, manda cada una al agente más barato que pueda hacerla bien (un modelo Claude en la nube o un modelo abierto en un teléfono o una notebook) y guarda cada ejecución en Arkiv como comprobantes verificables.",
    },
    href: "https://github.com/Bitcoindefi/nomos-data",
    live: "https://nomos-data.vercel.app",
    cover: "/images/more/nomos-data.webp",
    coverAlt: {
      en: "Nomos Data home page, with the agent marketplace and recent runs.",
      es: "Página principal de Nomos Data, con el marketplace de agentes y las últimas ejecuciones.",
    },
  },
  {
    slug: "liberators",
    title: "Liberators",
    description: {
      en: "Command center for self-evolving AI agents whose full state can be backed up, owned and revived from Arkiv.",
      es: "Centro de comando para agentes de IA que evolucionan solos, con un estado completo que se puede respaldar, poseer y revivir desde Arkiv.",
    },
    href: "https://github.com/Bitcoindefi/Liberators",
    live: "https://v0-liberators.vercel.app",
    cover: "/images/more/liberators.webp",
    coverAlt: { en: "Title card for Liberators.", es: "Portada de Liberators." },
  },
  {
    slug: "agente-smith",
    title: "Agente Smith",
    description: {
      en: "AI legal assistant for Argentine law, built on Claude Code: opens a case, confirms the jurisdiction, searches case law and computes deadlines.",
      es: "Asistente legal con IA para el derecho argentino, hecho sobre Claude Code: abre un caso, confirma la jurisdicción, busca jurisprudencia y calcula plazos.",
    },
    href: "https://github.com/Bitcoindefi/agente-smith",
    cover: "/images/more/agente-smith.webp",
    coverAlt: { en: "Title card for Agente Smith.", es: "Portada de Agente Smith." },
  },
  {
    slug: "groklaude",
    title: "Groklaude",
    description: {
      en: "Adversarial code review from Claude Code with Grok as the reviewer, built so the \"it is clean\" signal can be verified.",
      es: "Revisión de código adversarial desde Claude Code, con Grok como revisor, hecha para que el “está limpio” se pueda verificar.",
    },
    href: "https://github.com/Bitcoindefi/Groklaude",
    cover: "/images/more/groklaude.webp",
    coverAlt: { en: "Title card for Groklaude.", es: "Portada de Groklaude." },
  },
  {
    slug: "tienda-blue",
    title: "Tienda Blue",
    description: {
      en: "E-commerce platform that runs third-party apps, with separate trust boundaries so outside code cannot slow the storefront or touch the checkout.",
      es: "Plataforma de e-commerce que ejecuta apps de terceros, con límites de confianza separados para que el código externo no pueda frenar la tienda ni tocar el checkout.",
    },
    href: "https://github.com/Bitcoindefi/tienda-blue",
    cover: "/images/more/tienda-blue.webp",
    coverAlt: { en: "Title card for Tienda Blue.", es: "Portada de Tienda Blue." },
  },
  {
    slug: "enfoco",
    title: "EnFoco",
    description: {
      en: "One task, one light on: a prototype for adults with ADHD. Built in a team of two at Portugal Tech Week's Hackathon for a Cause.",
      es: "Una tarea, una luz prendida: un prototipo para adultos con TDAH. Hecho en un equipo de dos en Hackathon for a Cause, de Portugal Tech Week.",
    },
    href: "https://github.com/Bitcoindefi/foco-tdah",
    live: "https://enfoco-nine.vercel.app",
    cover: "/images/more/enfoco.webp",
    coverAlt: { en: "Screenshot of EnFoco.", es: "Captura de EnFoco." },
  },
  {
    slug: "en-masa",
    title: "En Masa",
    description: {
      en: "B2B food-supply MVP with agentic AI, reorder mandates and an x402 payments demo. Hackathon project.",
      es: "MVP B2B de abastecimiento de alimentos con agentes de IA, mandatos de reposición y una demo de pagos x402. Proyecto de hackathon.",
    },
    href: "https://github.com/Bitcoindefi/en-masa-hackathon",
    cover: "/images/more/en-masa.webp",
    coverAlt: { en: "Screenshot of En Masa.", es: "Captura de En Masa." },
  },
  {
    slug: "previate",
    title: "Previate",
    description: {
      en: "Social Web3 app that connects people through events and parties, with identity on ENS. 3rd place in the Yellow Track at ETHGlobal Buenos Aires.",
      es: "App social Web3 que conecta personas a través de eventos y fiestas, con identidad en ENS. 3.er puesto en el track Yellow de ETHGlobal Buenos Aires.",
    },
    href: "https://github.com/leocagli/previate-esta-hackaton",
    cover: "/images/more/previate.webp",
    coverAlt: { en: "Screenshot of Previate.", es: "Captura de Previate." },
  },
  {
    slug: "arkiv-notas",
    title: "Arkiv Notas",
    description: {
      en: "Notes app on Arkiv with public reads, wallet-signed writes and legal analysis of PDF and text documents.",
      es: "App de notas en Arkiv con lectura pública, escritura firmada con wallet y análisis legal de documentos PDF y de texto.",
    },
    href: "https://github.com/Bitcoindefi/arkiv-notes-mvp",
    cover: "/images/more/arkiv-notas.webp",
    coverAlt: { en: "Screenshot of Arkiv Notas.", es: "Captura de Arkiv Notas." },
  },
  {
    slug: "catto-donation-system",
    title: "Catto Donation System",
    description: {
      en: "Digital passports for animals on Sui, with escrowed donations released by milestones.",
      es: "Pasaportes digitales para animales en Sui, con donaciones en escrow que se liberan por hitos.",
    },
    href: "https://github.com/Bitcoindefi/Catto_Donation_System",
    cover: "/images/more/catto-donation-system.webp",
    coverAlt: { en: "Title card for Catto Donation System.", es: "Portada de Catto Donation System." },
  },
  {
    slug: "world-cup-2026",
    title: { en: "World Cup 2026 prediction", es: "Predicción del Mundial 2026" },
    description: {
      en: "Machine-learning model that forecasts World Cup 2026 matches as home win, draw or away win, weighted towards recent form.",
      es: "Modelo de machine learning que pronostica los partidos del Mundial 2026 (gana el local, empate o gana el visitante), con más peso en los resultados recientes.",
    },
    href: "https://github.com/Bitcoindefi/prediccion-mundial-2026-ml",
    cover: "/images/more/world-cup-2026.webp",
    coverAlt: { en: "Screenshot of World Cup 2026 prediction.", es: "Captura de Predicción del Mundial 2026." },
  },
  {
    slug: "gold-price-simulation",
    title: { en: "Gold price simulation", es: "Simulación del precio del oro" },
    description: {
      en: "Monte Carlo simulation of the gold price, with a drift adjusted by public interest measured on Google Trends.",
      es: "Simulación de Monte Carlo del precio del oro, con una tendencia ajustada según el interés del público medido en Google Trends.",
    },
    href: "https://github.com/Bitcoindefi/Simulacion_Oro_Gtrends",
    cover: "/images/more/gold-price-simulation.webp",
    coverAlt: {
      en: "Chart produced by the gold price simulation.",
      es: "Gráfico generado por la simulación del precio del oro.",
    },
  },
  {
    slug: "cobertura",
    title: "Cobertura",
    description: {
      en: "Interactive page that explains a crypto hedging strategy with tokenized metals, with live prices.",
      es: "Página interactiva que explica una estrategia de cobertura cripto con metales tokenizados, con precios en vivo.",
    },
    href: "https://github.com/Bitcoindefi/Cobertura",
    cover: "/images/more/cobertura.webp",
    coverAlt: { en: "Title card for Cobertura.", es: "Portada de Cobertura." },
  },
  {
    slug: "airlock",
    title: "Airlock",
    description: {
      en: "A local firewall between an AI agent and the model: every tool result and MCP tool definition is inspected, by origin, before the model reads it.",
      es: "Un firewall local entre un agente de IA y el modelo: cada resultado de herramienta y cada definición de herramienta MCP se inspecciona, según su origen, antes de que el modelo la lea.",
    },
    href: "https://github.com/leocagli/airlock",
    cover: "/images/more/airlock.webp",
    coverAlt: {
      en: "Terminal output of Airlock's offline demo, redacting an injected instruction.",
      es: "Salida en la terminal de la demo offline de Airlock, que tacha una instrucción inyectada.",
    },
  },
  {
    slug: "orbita",
    title: "Órbita",
    description: {
      en: "Educational app for teenagers and their families facing online betting. It offers a pause with information instead of a block, a summary for the adult and a path to professional help.",
      es: "App educativa para adolescentes y sus familias frente a las apuestas online. Ofrece una pausa con información en lugar de un bloqueo, un resumen para el adulto y un camino hacia la ayuda profesional.",
    },
    href: "https://github.com/leocagli/orbita",
    cover: "/images/more/orbita.webp",
    coverAlt: { en: "Screenshot of Órbita.", es: "Captura de Órbita." },
  },
  {
    slug: "jujuy-pay",
    title: "Jujuy Pay",
    description: {
      en: "WhatsApp chatbot for tourists in Jujuy to buy bus tickets, tours and event tickets, paying with Mercado Pago, a foreign card, USDC on Stellar or PIX. Built at the Cursor hackathon in Jujuy.",
      es: "Chatbot de WhatsApp para que los turistas en Jujuy compren pasajes de colectivo, excursiones y entradas a eventos, y paguen con Mercado Pago, tarjeta extranjera, USDC en Stellar o PIX. Hecho en el hackathon de Cursor en Jujuy.",
    },
    href: "https://github.com/leocagli/jujuy-pay",
    cover: "/images/more/jujuy-pay.webp",
    coverAlt: {
      en: "Screenshot of the Jujuy Pay chat simulator listing tours and prices.",
      es: "Captura del simulador de chat de Jujuy Pay con una lista de excursiones y precios.",
    },
  },
  {
    slug: "de-a-dos",
    title: "De a dos",
    description: {
      en: "A portal of games that open from a link on the phone. All can be played alone; some are for two, each player seeing a different half of the problem.",
      es: "Un portal de juegos que se abren desde un enlace en el teléfono. Todos se pueden jugar solo; algunos son de a dos, y cada jugador ve una mitad distinta del problema.",
    },
    href: "https://github.com/leocagli/de-a-dos",
    cover: "/images/more/de-a-dos.webp",
    coverAlt: {
      en: "Screenshot of De a dos, with its list of games.",
      es: "Captura de De a dos, con su lista de juegos.",
    },
  },
  {
    slug: "privatepay-wallet-desk",
    title: "PrivatePay Wallet Desk",
    description: {
      en: "Wallet for Stellar Private Payments: shielded balances, private transfers and selective disclosure, with proofs generated in the browser. Built for a GrantFox Stellar Builder Summit bounty.",
      es: "Wallet para Stellar Private Payments: saldos protegidos, transferencias privadas y divulgación selectiva, con pruebas generadas en el navegador. Hecha para un bounty de GrantFox en Stellar Builder Summit.",
    },
    href: "https://github.com/leocagli/privatepay-wallet-desk",
    cover: "/images/more/privatepay-wallet-desk.webp",
    coverAlt: { en: "Screenshot of PrivatePay Wallet Desk.", es: "Captura de PrivatePay Wallet Desk." },
  },
  {
    slug: "auditline-treasury",
    title: "AuditLine Treasury",
    description: {
      en: "Policy-gated confidential treasury desk on Stellar: operators send confidential payments while a public observer sees only commitments and policy hashes.",
      es: "Mesa de tesorería confidencial en Stellar, regida por políticas: los operadores envían pagos confidenciales y un observador público solo ve compromisos criptográficos y hashes de las políticas.",
    },
    href: "https://github.com/leocagli/auditline-treasury",
    cover: "/images/more/auditline-treasury.webp",
    coverAlt: { en: "Screenshot of AuditLine Treasury.", es: "Captura de AuditLine Treasury." },
  },
  {
    slug: "stellar-rwa-holder-cap",
    title: "Stellar RWA Holder Cap",
    description: {
      en: "Compliance module for OpenZeppelin RWA tokens on Stellar that enforces a maximum number of distinct investors on-chain.",
      es: "Módulo de cumplimiento para tokens RWA de OpenZeppelin en Stellar que aplica on-chain un máximo de inversores distintos.",
    },
    href: "https://github.com/leocagli/stellar-rwa-holder-cap",
    cover: "/images/more/stellar-rwa-holder-cap.webp",
    coverAlt: { en: "Screenshot of Stellar RWA Holder Cap.", es: "Captura de Stellar RWA Holder Cap." },
  },
  {
    slug: "pollar-commerce",
    title: "Pollar Commerce Template",
    description: {
      en: "Base e-commerce template that charges in USDC with Pollar on Stellar testnet, with a reusable commerce core and swappable storefronts.",
      es: "Plantilla base de e-commerce que cobra en USDC con Pollar en la testnet de Stellar, con un núcleo de comercio reutilizable y tiendas intercambiables.",
    },
    href: "https://github.com/leocagli/pollar-commerce-template-leocagli",
    cover: "/images/more/pollar-commerce.webp",
    coverAlt: { en: "Title card for Pollar Commerce Template.", es: "Portada de Pollar Commerce Template." },
  },
  {
    slug: "open-vinito",
    title: "Open Vinito",
    description: {
      en: "Game-like app for on-chain interaction across BNB Chain, Stellar and Hedera, set in a city of AI agents inspired by Mendoza's grape harvest.",
      es: "App con formato de juego para interactuar on-chain en BNB Chain, Stellar y Hedera, ambientada en una ciudad de agentes de IA inspirada en la vendimia de Mendoza.",
    },
    href: "https://github.com/leocagli/open-vinito-test",
    live: "https://v0-open-vinito.vercel.app/",
    cover: "/images/more/open-vinito.webp",
    coverAlt: { en: "Screenshot of Open Vinito.", es: "Captura de Open Vinito." },
  },
  {
    slug: "bitcoin-defi",
    title: "bitcoin.defi",
    description: {
      en: "Web3 risk-management platform that aims to give retail investors the indicators, coverage terminals and hedging playbooks that market makers use.",
      es: "Plataforma Web3 de gestión de riesgo que busca dar a los inversores minoristas los indicadores, las terminales de cobertura y las estrategias de hedging que usan los market makers.",
    },
    href: "https://github.com/leocagli/bitcoin.defi",
    live: "https://bitcoin-defi.vercel.app",
    cover: "/images/more/bitcoin-defi.webp",
    coverAlt: { en: "Screenshot of bitcoin.defi.", es: "Captura de bitcoin.defi." },
  },
  {
    slug: "spear",
    title: "Spear",
    description: {
      en: "Decentralized freelance platform with smart-contract escrow and payments released by milestones.",
      es: "Plataforma freelance descentralizada con escrow en contratos inteligentes y pagos que se liberan por hitos.",
    },
    href: "https://github.com/leocagli/spear",
    live: "https://leocagli.github.io/spear/",
    cover: "/images/more/spear.webp",
    coverAlt: { en: "Screenshot of Spear.", es: "Captura de Spear." },
  },
  {
    slug: "arbok",
    title: "Arbok",
    description: {
      en: "TypeScript library for decentralized identity and social features on Arkiv: on-chain profiles and a social graph shared between apps.",
      es: "Librería de TypeScript para identidad descentralizada y funciones sociales en Arkiv: perfiles on-chain y un grafo social compartido entre apps.",
    },
    href: "https://github.com/leocagli/arbok",
    cover: "/images/more/arbok.webp",
    coverAlt: { en: "Title card for Arbok.", es: "Portada de Arbok." },
  },
  {
    slug: "portfolio-risk-manager",
    title: "Portfolio Risk Manager",
    description: {
      en: "A CoinMarketCap strategy skill, submitted to BNB Hack: AI Trading Agent Edition.",
      es: "Una skill de estrategia para CoinMarketCap, presentada en BNB Hack: AI Trading Agent Edition.",
    },
    href: "https://github.com/leocagli/bnb-hackathon-portfolio-risk-manager",
    cover: "/images/more/portfolio-risk-manager.webp",
    coverAlt: {
      en: "Frame from the Portfolio Risk Manager demo video.",
      es: "Fotograma del video demo de Portfolio Risk Manager.",
    },
  },
  {
    slug: "stellar-game-studio",
    title: "Stellar Game Studio",
    description: {
      en: "Fork of the Stellar Game Studio toolkit for building web3 games on Stellar.",
      es: "Fork del toolkit Stellar Game Studio para crear juegos web3 en Stellar.",
    },
    href: "https://github.com/Bitcoindefi/Stellar-Game-Studio",
    cover: "/images/more/stellar-game-studio.webp",
    coverAlt: { en: "Screenshot of the Stellar Game Studio site.", es: "Captura del sitio de Stellar Game Studio." },
  },
]
