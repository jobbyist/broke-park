export const PRICE_USD = 9.99

/* ---------- Trailer ---------- */

export interface Chapter {
  /** Start time in seconds. Update these to match the final cut. */
  at: number
  title: string
  summary: string
}

export const trailer: {
  /** Path or URL of the finished film, e.g. '/video/trailer.mp4'. Null shows the "in production" state. */
  src: string | null
  captions: string | null
  chapters: Chapter[]
} = {
  src: null,
  captions: null,
  chapters: [
    { at: 0, title: 'East Rand, sunset', summary: 'A minibus taxi tears past the spaza and leaves the street in dust.' },
    { at: 4, title: 'Who runs the street', summary: 'Mama Thandi folds her arms. Bra G steps out of a black sedan.' },
    { at: 10, title: 'The trio', summary: 'Oga4 points at you. Skhathi frames the shot. Malo shakes his head.' },
    { at: 18, title: 'The neighbours', summary: 'General, Mbali, Kyle, Jessica and the Professor, all mid-argument.' },
    { at: 28, title: 'Everybody runs', summary: 'Alleys, cameras, consequences.' },
    { at: 34, title: 'The rooftop', summary: 'Three broke friends look out over the lights.' },
  ],
}

/* ---------- Extended scenes ---------- */

export interface Scene {
  id: string
  title: string
  episode: string
  teaser: string
  /** Cast ids seen behind the shutter. */
  cast: string[]
  tone: string
}

export const scenes: Scene[] = [
  {
    id: 'pitch',
    title: 'The full pitch',
    episode: 'Welcome to the Park',
    teaser: 'Oga4’s business plan, start to finish. The budget slide is where it falls apart.',
    cast: ['oga4'],
    tone: '#f2a63b',
  },
  {
    id: 'guest-list',
    title: 'Not on the list',
    episode: 'Table for Nobody',
    teaser: 'General explains the door policy to three men who were promised free entry.',
    cast: ['general'],
    tone: '#b8433a',
  },
  {
    id: 'borrowed',
    title: 'Everything is borrowed',
    episode: 'Soft Life',
    teaser: 'Mbali gives a tour of her luxury flat, and the owners start arriving.',
    cast: ['mbali'],
    tone: '#e8734a',
  },
  {
    id: 'freestyle',
    title: 'Kyle’s freestyle',
    episode: 'Not Our Tax Bracket',
    teaser: 'All sixteen bars. Nobody at the pool party asked for them.',
    cast: ['kyle'],
    tone: '#6e8fb8',
  },
  {
    id: 'free-food',
    title: 'Was there food?',
    episode: 'Youth of the Nation',
    teaser: 'Jessica debriefs the trio after the protest. Malo has one question.',
    cast: ['jessica'],
    tone: '#5d9a8b',
  },
  {
    id: 'bheki',
    title: 'Morning, Bheki',
    episode: 'Bra G at the spaza',
    teaser: 'Bra G wants a quiet cold drink. The Professor has other plans.',
    cast: ['bra-g'],
    tone: '#77739f',
  },
]

/* ---------- The neighbourhood ---------- */

export const places = [
  {
    id: 'spaza',
    name: 'Mama Thandi’s Spaza',
    text: 'The main meeting point and the gossip centre. Almost every storyline passes her counter, and she keeps a record of who paid.',
    regulars: 'Mama Thandi, Bra G, everybody who owes her',
  },
  {
    id: 'park',
    name: 'The Park',
    text: 'Where the trio hang out, argue and make the plans they will regret two scenes later.',
    regulars: 'Oga4, Skhathi, Malo',
  },
  {
    id: 'lounge',
    name: 'The Lifestyle Lounge',
    text: 'The local club, full of wannabe celebrities, rich kids, promoters and hustlers. Nobody in there can afford the table.',
    regulars: 'General, Mbali, Kyle',
  },
  {
    id: 'complex',
    name: 'The Complex',
    text: 'The middle-class suburban side, behind a boom gate, with its own pressures and pretensions.',
    regulars: 'Kyle and the residents’ association',
  },
  {
    id: 'corner',
    name: 'The Corner',
    text: 'Street politics, local businesses and informal deals. If it cannot be discussed anywhere else, it is discussed here.',
    regulars: 'General, the taxi operators, the Professor',
  },
] as const

export type PlaceId = (typeof places)[number]['id']

/* ---------- Merchandise (prices are proposals until confirmed) ---------- */

export const merch = [
  { id: 'tee', name: 'T-shirt', usd: 28 },
  { id: 'crew', name: 'Crew neck sweater', usd: 45 },
  { id: 'hoodie', name: 'Hoodie', usd: 55 },
  { id: 'case', name: 'Phone case', usd: 22 },
  { id: 'beanie', name: 'Beanie', usd: 20 },
  { id: 'cap', name: 'Baseball cap', usd: 24 },
] as const

export type MerchId = (typeof merch)[number]['id']

/* ---------- Production updates (the in-app notification list, newest first) ---------- */

export const updates: { id: string; date: string; title: string; body: string }[] = [
  {
    id: '2026-12-cast',
    date: '2026-12-25',
    title: 'Meet the ten people running this neighbourhood',
    body: 'Every main character is on the page, and you can hear what they sound like.',
  },
]
