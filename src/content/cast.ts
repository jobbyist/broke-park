/**
 * The cast, in page order. Copy comes from the series concept document.
 *
 * voice is a sample clip and its caption. The clips are AI voices and the page says so.
 */
export interface Voice {
  src: string
  line: string
}

export interface CastMember {
  id: string
  name: string
  title: string
  age: string
  role: string
  hook: string
  bio: string
  comedy: string
  flaw: string
  ties: { who: string; what: string }[]
  /** Two flat tones behind the figure, light then shade. */
  tones: [string, string]
  /** Full-length cutouts, 2:5. A waist-up crop of each is at /cast/<id>.webp. */
  art: { card: string; full: string }
  /** Null shows a "clip coming" state. */
  voice: Voice | null
}

const art = (id: string) => ({ card: `/cast/${id}-card.webp`, full: `/cast/${id}-full.webp` })

export const cast: CastMember[] = [
  {
    id: 'oga4',
    name: 'Oga4',
    title: 'The Hustler',
    age: '23',
    role: 'Nigerian musician and entrepreneur',
    hook: 'Can sell anything to anybody, including ideas he has not worked out yet.',
    bio: 'Oga4 believes money is everywhere; you just have to know where to look. He is confident, persuasive and street-smart, and he wants to make it as an independent artist and entrepreneur. The entertainment and events brand he pitches to his friends is what sets the whole season off.',
    comedy: 'He speaks like a millionaire while his bank account is fighting for its life.',
    flaw: 'He always wants the shortcut.',
    ties: [
      { who: 'Skhathi', what: 'thinks Oga4 has no principles.' },
      { who: 'Kyle', what: 'is his rival over music, money and status.' },
      { who: 'Bra G', what: 'likes his ambition and thinks he talks too much.' },
    ],
    tones: ['#f2a63b', '#dd7f24'],
    art: art('oga4'),
    voice: {
      src: '/audio/oga4.mp3',
      line: 'My guy, hear me well. I no dey broke. I dey pre-rich! Nna, the money is coming. It is just stuck in traffic.',
    },
  },
  {
    id: 'skhathi',
    name: 'Skhathi',
    title: 'The Dreamer',
    age: '22',
    role: 'South African photographer and videographer',
    hook: 'Has a camera, a vision and very little money to execute either.',
    bio: 'Skhathi sees potential in everything. He wants to be a respected filmmaker in a place where nobody takes creative careers seriously. He is funny, observant, stubborn and loyal, and he keeps trying to pull the other two into his projects.',
    comedy: 'He wants to shoot a documentary about society but cannot get clients to pay him.',
    flaw: 'He dreams faster than he can fund it.',
    ties: [
      { who: 'Oga4', what: 'thinks he dreams too much.' },
      { who: 'Malo', what: 'ends up on every shoot while claiming he wants nothing to do with it.' },
      { who: 'Bra G', what: 'dislikes being recorded without permission.' },
    ],
    tones: ['#e8734a', '#c9532f'],
    art: art('skhathi'),
    voice: {
      src: '/audio/skhathi.mp3',
      line: 'Eish, bafethu, nobody move. The light is perfect. One day, this documentary is going to change this whole country. I just need one client who pays in money. Not exposure. Money.',
    },
  },
  {
    id: 'malo',
    name: 'Malo',
    title: 'The Realist',
    age: '22',
    role: 'South African, still finding himself',
    hook: 'Often the only one making sense. Nobody listens, because of the things he says.',
    bio: 'Malo does not believe in motivational speakers, government promises or overnight success. He is not lazy; he refuses to take part in things he thinks are stupid. His theories run from sharp political observation to ridiculous explanations for everyday problems.',
    comedy: 'The most sensible person in the room is also its loudest conspiracy theorist.',
    flaw: 'He would rather be right about the system than try to beat it.',
    ties: [
      { who: 'Oga4 and Skhathi', what: 'are both idiots, in his opinion. He still shows up.' },
      { who: 'The Professor', what: 'debates the economy with him until the whole street joins in.' },
      { who: 'Bra G', what: 'finds him amusing, because Malo speaks his mind.' },
    ],
    tones: ['#8f86b5', '#6f6699'],
    art: art('malo'),
    voice: {
      src: '/audio/malo.mp3',
      line: 'The moon landing was fake. Your loyalty card is a tracking device. And this plan of yours? It ends in court. But sharp. Nobody listens to Malo.',
    },
  },
  {
    id: 'bra-g',
    name: 'Bra G',
    title: 'The Undisputed',
    age: '42',
    role: 'Businessman. Nobody knows exactly what kind',
    hook: 'When he walks in, conversations get quieter and phones disappear.',
    bio: 'Bheki Dlamini owns property, knows politicians and has friends among the taxi operators. He never shouts and never makes public threats. He is intelligent, calm and calculated, with an unusual sense of humour, and his reputation does most of the talking.',
    comedy: 'Everyone who insists they are not afraid of him finds a reason to leave when he arrives.',
    flaw: 'He is losing touch with the younger generation and the neighbourhood he helped shape.',
    ties: [
      { who: 'Mama Thandi', what: 'has known him for years and is not easily intimidated.' },
      { who: 'The Professor', what: 'calls him Bheki, in public. Nobody understands their history.' },
      { who: 'General', what: 'suddenly remembers somewhere else he needs to be.' },
    ],
    tones: ['#b8433a', '#93302c'],
    art: art('bra-g'),
    voice: {
      src: '/audio/bra-g.mp3',
      line: 'I don’t threaten people, mfana. Threats are for men who are still negotiating. Now. Put the camera down. And finish your tea.',
    },
  },
  {
    id: 'mbali',
    name: 'Mbali',
    title: 'The Hood Celebrity',
    age: '22',
    role: 'Aspiring influencer and professional partygoer',
    hook: 'Her socials look like Dubai. She is waiting outside Chicken Licken for an eWallet.',
    bio: 'Mbali is loud, street-smart and knows everybody. She has expensive taste, questionable finances and a gift for ending up around wealthy men. Do not mistake her appearance for stupidity: she reads people and understands status better than anyone.',
    comedy: 'The luxury is online. Almost everything in the photo is borrowed.',
    flaw: 'She is building an image faster than the business behind it.',
    ties: [
      { who: 'Bra G', what: 'makes her uneasy. He seems to know things about everybody.' },
      { who: 'Skhathi', what: 'lands a documentary. She wants to be the main character.' },
    ],
    tones: ['#f0b94a', '#dc9a2b'],
    art: art('mbali'),
    voice: {
      src: '/audio/mbali.mp3',
      line: 'Hey my loves! Just living soft here in Dubai. Haibo, driver, don’t hoot, I’m filming! Babe, send the money now now, my data is finishing.',
    },
  },
  {
    id: 'mama-thandi',
    name: 'Mama Thandi',
    title: 'The Neighbourhood Boss',
    age: '48',
    role: 'Owner of the spaza shop',
    hook: 'Remembers every cent anybody owes her, even ten years later.',
    bio: 'Her spaza is the unofficial information centre: she knows everyone’s business, everyone’s debt and everyone’s secrets. She has survived political transitions, economic crises, three husbands and countless young men promising to pay her back.',
    comedy: 'Loud, ruthless and protective, usually in the same sentence.',
    flaw: 'Nothing said in her shop stays in her shop.',
    ties: [
      { who: 'Everybody', what: 'owes her money.' },
      { who: 'Bra G', what: 'gets a cold drink at her counter, and no special treatment.' },
    ],
    tones: ['#5d9a8b', '#437a6d'],
    art: art('mama-thandi'),
    voice: {
      src: '/audio/mama-thandi.mp3',
      line: 'I buried three husbands, and every one of them died owing me nothing. You? Fourteen rand fifty. Twenty sixteen. Half a loaf and one loose cigarette. I don’t forget, my boy. I charge interest.',
    },
  },
  {
    id: 'general',
    name: 'General',
    title: 'The Local Connector',
    age: '27',
    role: 'Hustler with a number for everything',
    hook: 'Calls every questionable arrangement a legitimate corporate partnership.',
    bio: 'General knows taxi bosses, club owners, politicians, security companies and people nobody wants to meet. He is calculated, charming and territorial, and he operates like a businessman in a world where the rules are negotiable.',
    comedy: 'Boardroom language for things that should never reach a boardroom.',
    flaw: 'He can help the trio one day and put them in trouble the next.',
    ties: [
      { who: 'Bra G', what: 'has his respect. There are lines General will not cross.' },
      { who: 'Oga4', what: 'negotiates deals through him that he does not understand.' },
    ],
    tones: ['#d98a3d', '#b96a26'],
    art: art('general'),
    voice: {
      src: '/audio/general.mp3',
      line: 'Relax, my bra. It’s not stolen. It’s pre-owned, without the paperwork. What we have here is a legitimate corporate partnership. You bring the money. I bring the people.',
    },
  },
  {
    id: 'kyle',
    name: 'Kyle',
    title: 'The Privileged Kid',
    age: '24',
    role: 'Suburban rapper, self-made on his parents’ money',
    hook: 'Drives a car he did not buy and talks about being self-made.',
    bio: 'Kyle wants to be a rapper and believes his parents do not understand his artistic vision. He tries to fit into street culture without understanding how it works, and he is arrogant and insecure in equal parts.',
    comedy: 'He uses American street slang incorrectly and thinks expensive sneakers make him street-certified.',
    flaw: 'He has never been told no by anyone who was not on the payroll.',
    ties: [
      { who: 'Oga4', what: 'is the rival he measures himself against.' },
      { who: 'Bra G', what: 'knows his family. Kyle is desperate to impress him.' },
    ],
    tones: ['#6e8fb8', '#52729b'],
    art: art('kyle'),
    voice: {
      src: '/audio/kyle.mp3',
      line: 'Yo, I’m self-made, dawg. Straight from the bottom! Okay, the bottom of the estate. By the golf course. But the struggle was real, bru. My dad nearly cancelled my petrol card.',
    },
  },
  {
    id: 'jessica',
    name: 'Jessica',
    title: 'The Activist',
    age: '23',
    role: 'Unemployed graduate and organiser',
    hook: 'Criticises capitalism. Would also like a comfortable lifestyle.',
    bio: 'Jessica graduated into unemployment, corruption and a shortage of everything except advice. She is intelligent, confrontational and principled, and she challenges the trio on class, xenophobia and identity whether or not they asked.',
    comedy: 'She can turn any ordinary conversation into a political debate.',
    flaw: 'She does not always live by the rules she sets for everyone else.',
    ties: [
      { who: 'The trio', what: 'join her protest: one for change, one for content, one for free food.' },
      { who: 'Bra G', what: 'has business connections she finds politically questionable.' },
    ],
    tones: ['#e9995a', '#cc7638'],
    art: art('jessica'),
    voice: {
      src: '/audio/jessica.mp3',
      line: 'You think that’s a loaf of bread? That is capitalism, sliced! We must dismantle the entire system! But after Thursday. I have an interview at the bank.',
    },
  },
  {
    id: 'professor',
    name: 'The Professor',
    title: 'The Homeless Genius',
    age: 'About 60',
    role: 'Resident of the shopping centre pavement',
    hook: 'Can explain an African economic crisis. Cannot find his shoes.',
    bio: 'Nobody knows his real name. He sleeps outside the bottle store and argues with security guards, yet economics, politics, engineering, psychology and history are all in his wheelhouse. His past may connect him to academia, politics or business.',
    comedy: 'He says something so intelligent that the whole conversation stops.',
    flaw: 'He is brutally honest with everyone except himself.',
    ties: [
      { who: 'Malo', what: 'is his favourite opponent.' },
      { who: 'Bra G', what: 'goes by his first name when the Professor is around.' },
    ],
    tones: ['#77739f', '#5a5682'],
    art: art('professor'),
    voice: {
      src: '/audio/professor.mp3',
      line: 'The debt is not the crisis, my child. The debt is the leash! They sold us the rope, and then they sent the invoice. Now. Who has seen my shoes?',
    },
  },
]

export const castById = (id: string) => cast.find((c) => c.id === id)
