// Projects beyond the featured ones: hackathon builds, prototypes and tools.
// Used by the "More projects" list and by the projects carousel.
export type MoreProject = {
  slug: string
  title: string
  description: string
  /** Where the code lives. */
  href: string
  /** A running version, when the repository names one. */
  live?: string
  cover: string
  coverAlt: string
}

export const moreProjects: MoreProject[] = [
  {
    slug: "passpay",
    title: "Passpay",
    description:
      "Charge in pesos, save in dollars: connects Argentina's Transferencias 3.0 QR payments to settlement in USDC or XLM on Stellar.",
    href: "https://github.com/Bitcoindefi/Passpay",
    live: "https://passpay-one.vercel.app",
    cover: "/images/more/passpay.webp",
    coverAlt: "Screenshot of Passpay.",
  },
  {
    slug: "human-vs-bots",
    title: "Human vs Bots",
    description:
      "Turn-based strategy game on a hex map, with a Web3-ready flow on Stellar.",
    href: "https://github.com/Bitcoindefi/Human-vs-bots",
    live: "https://human-vs-bots.vercel.app",
    cover: "/images/more/human-vs-bots.webp",
    coverAlt: "Screenshot of Human vs Bots.",
  },
  {
    slug: "martiall",
    title: "Martiall",
    description:
      "Web app to learn and train martial arts with an animated coach. The phone camera follows your body and scores each technique, across 17 disciplines.",
    href: "https://github.com/Bitcoindefi/martiall",
    live: "https://martiall.vercel.app",
    cover: "/images/more/martiall.webp",
    coverAlt: "Martiall training screen: the animated coach throws a jab, shown from the diagonal and from the front.",
  },
  {
    slug: "open-stellar-passport",
    title: "Open Stellar Passport",
    description:
      "A zero-knowledge passport that lets AI agents pay without exposing their owner or their balance. Built for Stellar Hacks: Real-World ZK.",
    href: "https://github.com/Bitcoindefi/open-stellar-passport",
    live: "https://bitcoindefi.github.io/open-stellar-passport/",
    cover: "/images/more/open-stellar-passport.webp",
    coverAlt: "Screenshot of Open Stellar Passport.",
  },
  {
    slug: "tralalero-contracts",
    title: "Tralalero Contracts",
    description:
      "Visual smart-contract builder: snap blocks together and deploy to Stellar (Soroban) or to EVM chains. As Tralala Contracts it was Top 5 at Meridian Rio.",
    href: "https://github.com/Bitcoindefi/tralalero-contracts",
    live: "https://tralala-contracts-gray.vercel.app",
    cover: "/images/more/tralalero-contracts.webp",
    coverAlt: "Screenshot of Tralalero Contracts.",
  },
  {
    slug: "platanpay",
    title: "PlatanPay",
    description:
      "Agentic-commerce prototype: users delegate purchases to AI agents, with approval flows. Team project at Platanus Hack 26, Buenos Aires.",
    href: "https://github.com/Bitcoindefi/Platan-pay",
    cover: "/images/more/platanpay.webp",
    coverAlt: "Screenshot of PlatanPay's sign-in page.",
  },
  {
    slug: "refinance",
    title: "ReFinance",
    description:
      "Programmable transparency for NGOs through decentralized financial flows. 1st place at the Stellar Give Hackathon.",
    href: "https://github.com/leocagli/frontend-refinance",
    live: "https://v0-frontend-refinance.vercel.app",
    cover: "/images/more/refinance.webp",
    coverAlt: "Screenshot of ReFinance.",
  },
  {
    slug: "sereno",
    title: "Sereno",
    description:
      "Private remittance rails with accountable edges, on Midnight Network. Built at the MLH Midnight Hackathon, July 2026.",
    href: "https://github.com/Bitcoindefi/sereno",
    live: "https://sereno-kappa-eight.vercel.app",
    cover: "/images/more/sereno.webp",
    coverAlt: "Screenshot of Sereno.",
  },
  {
    slug: "arkivgate",
    title: "ArkivGate",
    description:
      "Policy gateway for AI agents: checks prompt risk, x402 payment intent and wallet threat intelligence, then writes auditable evidence to Arkiv.",
    href: "https://github.com/Bitcoindefi/arkivgate",
    live: "https://arkivgate.vercel.app",
    cover: "/images/more/arkivgate.webp",
    coverAlt: "Screenshot of ArkivGate.",
  },
  {
    slug: "nomos-data",
    title: "Nomos Data",
    description:
      "Marketplace of AI agents, cloud and local: give it a goal and it splits the work into subtasks, sends each one to the cheapest agent that can do it well (a hosted Claude model or an open model on a phone or laptop), and stores every run on Arkiv as verifiable receipts.",
    href: "https://github.com/Bitcoindefi/nomos-data",
    live: "https://nomos-data.vercel.app",
    cover: "/images/more/nomos-data.webp",
    coverAlt: "Nomos Data home page, with the agent marketplace and recent runs.",
  },
  {
    slug: "liberators",
    title: "Liberators",
    description:
      "Command center for self-evolving AI agents whose full state can be backed up, owned and revived from Arkiv.",
    href: "https://github.com/Bitcoindefi/Liberators",
    live: "https://v0-liberators.vercel.app",
    cover: "/images/more/liberators.webp",
    coverAlt: "Title card for Liberators.",
  },
  {
    slug: "agente-smith",
    title: "Agente Smith",
    description:
      "AI legal assistant for Argentine law, built on Claude Code: opens a case, confirms the jurisdiction, searches case law and computes deadlines.",
    href: "https://github.com/Bitcoindefi/agente-smith",
    cover: "/images/more/agente-smith.webp",
    coverAlt: "Title card for Agente Smith.",
  },
  {
    slug: "groklaude",
    title: "Groklaude",
    description:
      "Adversarial code review from Claude Code with Grok as the reviewer, built so the \"it is clean\" signal can be verified.",
    href: "https://github.com/Bitcoindefi/Groklaude",
    cover: "/images/more/groklaude.webp",
    coverAlt: "Title card for Groklaude.",
  },
  {
    slug: "tienda-blue",
    title: "Tienda Blue",
    description:
      "E-commerce platform that runs third-party apps, with separate trust boundaries so outside code cannot slow the storefront or touch the checkout.",
    href: "https://github.com/Bitcoindefi/tienda-blue",
    cover: "/images/more/tienda-blue.webp",
    coverAlt: "Title card for Tienda Blue.",
  },
  {
    slug: "enfoco",
    title: "EnFoco",
    description:
      "One task, one light on: a prototype for adults with ADHD. Built in a team of two at Portugal Tech Week's Hackathon for a Cause.",
    href: "https://github.com/Bitcoindefi/foco-tdah",
    live: "https://enfoco-nine.vercel.app",
    cover: "/images/more/enfoco.webp",
    coverAlt: "Screenshot of EnFoco.",
  },
  {
    slug: "en-masa",
    title: "En Masa",
    description:
      "B2B food-supply MVP with agentic AI, reorder mandates and an x402 payments demo. Hackathon project.",
    href: "https://github.com/Bitcoindefi/en-masa-hackathon",
    cover: "/images/more/en-masa.webp",
    coverAlt: "Screenshot of En Masa.",
  },
  {
    slug: "previate",
    title: "Previate",
    description:
      "Social Web3 app that connects people through events and parties, with identity on ENS. 3rd place in the Yellow Track at ETHGlobal Buenos Aires.",
    href: "https://github.com/leocagli/previate-esta-hackaton",
    cover: "/images/more/previate.webp",
    coverAlt: "Screenshot of Previate.",
  },
  {
    slug: "arkiv-notas",
    title: "Arkiv Notas",
    description:
      "Notes app on Arkiv with public reads, wallet-signed writes and legal analysis of PDF and text documents.",
    href: "https://github.com/Bitcoindefi/arkiv-notes-mvp",
    cover: "/images/more/arkiv-notas.webp",
    coverAlt: "Screenshot of Arkiv Notas.",
  },
  {
    slug: "catto-donation-system",
    title: "Catto Donation System",
    description:
      "Digital passports for animals on Sui, with escrowed donations released by milestones.",
    href: "https://github.com/Bitcoindefi/Catto_Donation_System",
    cover: "/images/more/catto-donation-system.webp",
    coverAlt: "Title card for Catto Donation System.",
  },
  {
    slug: "world-cup-2026",
    title: "World Cup 2026 prediction",
    description:
      "Machine-learning model that forecasts World Cup 2026 matches as home win, draw or away win, weighted towards recent form.",
    href: "https://github.com/Bitcoindefi/prediccion-mundial-2026-ml",
    cover: "/images/more/world-cup-2026.webp",
    coverAlt: "Screenshot of World Cup 2026 prediction.",
  },
  {
    slug: "gold-price-simulation",
    title: "Gold price simulation",
    description:
      "Monte Carlo simulation of the gold price, with a drift adjusted by public interest measured on Google Trends.",
    href: "https://github.com/Bitcoindefi/Simulacion_Oro_Gtrends",
    cover: "/images/more/gold-price-simulation.webp",
    coverAlt: "Chart produced by the gold price simulation.",
  },
  {
    slug: "cobertura",
    title: "Cobertura",
    description:
      "Interactive page that explains a crypto hedging strategy with tokenized metals, with live prices.",
    href: "https://github.com/Bitcoindefi/Cobertura",
    cover: "/images/more/cobertura.webp",
    coverAlt: "Title card for Cobertura.",
  },
  {
    slug: "airlock",
    title: "Airlock",
    description:
      "A local firewall between an AI agent and the model: every tool result and MCP tool definition is inspected, by origin, before the model reads it.",
    href: "https://github.com/leocagli/airlock",
    cover: "/images/more/airlock.webp",
    coverAlt: "Terminal output of Airlock's offline demo, redacting an injected instruction.",
  },
  {
    slug: "orbita",
    title: "Órbita",
    description:
      "Educational app for teenagers and their families facing online betting. It offers a pause with information instead of a block, a summary for the adult and a path to professional help.",
    href: "https://github.com/leocagli/orbita",
    cover: "/images/more/orbita.webp",
    coverAlt: "Screenshot of Órbita.",
  },
  {
    slug: "jujuy-pay",
    title: "Jujuy Pay",
    description:
      "WhatsApp chatbot for tourists in Jujuy to buy bus tickets, tours and event tickets, paying with Mercado Pago, a foreign card, USDC on Stellar or PIX. Built at the Cursor hackathon in Jujuy.",
    href: "https://github.com/leocagli/jujuy-pay",
    cover: "/images/more/jujuy-pay.webp",
    coverAlt: "Screenshot of the Jujuy Pay chat simulator listing tours and prices.",
  },
  {
    slug: "de-a-dos",
    title: "De a dos",
    description:
      "A portal of games that open from a link on the phone. All can be played alone; some are for two, each player seeing a different half of the problem.",
    href: "https://github.com/leocagli/de-a-dos",
    cover: "/images/more/de-a-dos.webp",
    coverAlt: "Screenshot of De a dos, with its list of games.",
  },
  {
    slug: "privatepay-wallet-desk",
    title: "PrivatePay Wallet Desk",
    description:
      "Wallet for Stellar Private Payments: shielded balances, private transfers and selective disclosure, with proofs generated in the browser. Built for a GrantFox Stellar Builder Summit bounty.",
    href: "https://github.com/leocagli/privatepay-wallet-desk",
    cover: "/images/more/privatepay-wallet-desk.webp",
    coverAlt: "Screenshot of PrivatePay Wallet Desk.",
  },
  {
    slug: "auditline-treasury",
    title: "AuditLine Treasury",
    description:
      "Policy-gated confidential treasury desk on Stellar: operators send confidential payments while a public observer sees only commitments and policy hashes.",
    href: "https://github.com/leocagli/auditline-treasury",
    cover: "/images/more/auditline-treasury.webp",
    coverAlt: "Screenshot of AuditLine Treasury.",
  },
  {
    slug: "stellar-rwa-holder-cap",
    title: "Stellar RWA Holder Cap",
    description:
      "Compliance module for OpenZeppelin RWA tokens on Stellar that enforces a maximum number of distinct investors on-chain.",
    href: "https://github.com/leocagli/stellar-rwa-holder-cap",
    cover: "/images/more/stellar-rwa-holder-cap.webp",
    coverAlt: "Screenshot of Stellar RWA Holder Cap.",
  },
  {
    slug: "pollar-commerce",
    title: "Pollar Commerce Template",
    description:
      "Base e-commerce template that charges in USDC with Pollar on Stellar testnet, with a reusable commerce core and swappable storefronts.",
    href: "https://github.com/leocagli/pollar-commerce-template-leocagli",
    cover: "/images/more/pollar-commerce.webp",
    coverAlt: "Title card for Pollar Commerce Template.",
  },
  {
    slug: "open-vinito",
    title: "Open Vinito",
    description:
      "Game-like app for on-chain interaction across BNB Chain, Stellar and Hedera, set in a city of AI agents inspired by Mendoza's grape harvest.",
    href: "https://github.com/leocagli/open-vinito-test",
    live: "https://v0-open-vinito.vercel.app/",
    cover: "/images/more/open-vinito.webp",
    coverAlt: "Screenshot of Open Vinito.",
  },
  {
    slug: "bitcoin-defi",
    title: "bitcoin.defi",
    description:
      "Web3 risk-management platform that aims to give retail investors the indicators, coverage terminals and hedging playbooks that market makers use.",
    href: "https://github.com/leocagli/bitcoin.defi",
    live: "https://bitcoin-defi.vercel.app",
    cover: "/images/more/bitcoin-defi.webp",
    coverAlt: "Screenshot of bitcoin.defi.",
  },
  {
    slug: "spear",
    title: "Spear",
    description:
      "Decentralized freelance platform with smart-contract escrow and payments released by milestones.",
    href: "https://github.com/leocagli/spear",
    live: "https://leocagli.github.io/spear/",
    cover: "/images/more/spear.webp",
    coverAlt: "Screenshot of Spear.",
  },
  {
    slug: "arbok",
    title: "Arbok",
    description:
      "TypeScript library for decentralized identity and social features on Arkiv: on-chain profiles and a social graph shared between apps.",
    href: "https://github.com/leocagli/arbok",
    cover: "/images/more/arbok.webp",
    coverAlt: "Title card for Arbok.",
  },
  {
    slug: "portfolio-risk-manager",
    title: "Portfolio Risk Manager",
    description:
      "A CoinMarketCap strategy skill, submitted to BNB Hack: AI Trading Agent Edition.",
    href: "https://github.com/leocagli/bnb-hackathon-portfolio-risk-manager",
    cover: "/images/more/portfolio-risk-manager.webp",
    coverAlt: "Frame from the Portfolio Risk Manager demo video.",
  },
  {
    slug: "stellar-game-studio",
    title: "Stellar Game Studio",
    description:
      "Fork of the Stellar Game Studio toolkit for building web3 games on Stellar.",
    href: "https://github.com/Bitcoindefi/Stellar-Game-Studio",
    cover: "/images/more/stellar-game-studio.webp",
    coverAlt: "Screenshot of the Stellar Game Studio site.",
  },
]
