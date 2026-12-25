/** Hand-built scenery: flat cel tones, ink outlines, East Rand landmarks (mine dumps, cooling towers, overhead wires). */
const INK = '#1a1714'

function Pole({ x, top, scale = 1 }: { x: number; top: number; scale?: number }) {
  const w = 62 * scale
  return (
    <g stroke={INK} strokeWidth={3 * scale}>
      <path d={`M${x - 6 * scale} 640V${top}h${12 * scale}V640z`} fill="#4a3634" />
      <path d={`M${x - w} ${top + 26 * scale}h${w * 2}v${9 * scale}h-${w * 2}z`} fill="#5d4541" />
      <path d={`M${x - w * 0.7} ${top + 62 * scale}h${w * 1.4}v${8 * scale}h-${w * 1.4}z`} fill="#5d4541" />
      {[-0.85, -0.45, 0.45, 0.85].map((k) => (
        <path key={k} d={`M${x + w * k - 3} ${top + 26 * scale}v-${11 * scale}h6v${11 * scale}`} fill="#e9d6b0" />
      ))}
    </g>
  )
}

interface HouseProps {
  x: number
  y: number
  w: number
  h: number
  wall: string
  shade: string
  roof: string
  windows?: number[]
  door?: number
}

function House({ x, y, w, h, wall, shade, roof, windows = [], door }: HouseProps) {
  const ridges = Array.from({ length: Math.floor(w / 18) }, (_, i) => x + 4 + i * 18)
  return (
    <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d={`M${x} ${y}h${w}v${h}h-${w}z`} fill={wall} />
      <path d={`M${x + w * 0.72} ${y}h${w * 0.28}v${h}h-${w * 0.28}z`} fill={shade} stroke="none" />
      <path d={`M${x} ${y}h${w}v16h-${w}z`} fill={shade} stroke="none" />
      {windows.map((k) => (
        <g key={k}>
          <path d={`M${x + w * k} ${y + h * 0.32}h44v38h-44z`} fill="#ffcf6b" />
          <path d={`M${x + w * k + 22} ${y + h * 0.32}v38`} strokeWidth={3} />
        </g>
      ))}
      {door !== undefined && <path d={`M${x + w * door} ${y + h}v-${h * 0.68}h42v${h * 0.68}z`} fill="#3d5f6b" />}
      <path d={`M${x - 14} ${y + 4}l16-30h${w - 4}l16 30z`} fill={roof} />
      <path d={ridges.map((r) => `M${r} ${y - 24}l-4 24`).join('')} strokeWidth={2} opacity={0.55} />
      <path d={`M${x} ${y}h${w}v${h}h-${w}z`} fill="none" />
    </g>
  )
}

export function Taxi({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 250 120" aria-hidden="true">
      <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
        <path d="M8 92V36Q10 14 34 12H172q14 0 24 14l20 28q22 4 26 18v20z" fill="#f6ead0" />
        <path d="M8 74h234v18H8z" fill="#d9c49b" stroke="none" />
        <path d="M8 58h208l14 0q8 4 10 10H8z" fill="#e8542a" />
        <path d="M22 24h38v28H20V34q0-8 2-10zM68 24h42v28H68zM118 24h42v28h-42zM168 24h4q8 0 16 12l12 16h-32z" fill="#4b3f63" />
        <path d="M30 24l-6 28M78 24l-6 28M128 24l-6 28" stroke="#8f86b5" />
        <path d="M8 92V36Q10 14 34 12H172q14 0 24 14l20 28q22 4 26 18v20z" fill="none" />
        <path d="M230 66h12v10h-10z" fill="#ffcf6b" />
        <circle cx="54" cy="94" r="20" fill="#2a2224" />
        <circle cx="54" cy="94" r="8" fill="#d9c49b" />
        <circle cx="194" cy="94" r="20" fill="#2a2224" />
        <circle cx="194" cy="94" r="8" fill="#d9c49b" />
      </g>
    </svg>
  )
}

export function Sky() {
  return (
    <svg className="sky" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b3f63" />
          <stop offset=".24" stopColor="#8a5a72" />
          <stop offset=".46" stopColor="#dd7446" />
          <stop offset=".66" stopColor="#f59f3c" />
          <stop offset=".84" stopColor="#ffcf6b" />
        </linearGradient>
      </defs>
      <path d="M0 0h1600v900H0z" fill="url(#sky)" />
      <circle cx="1180" cy="560" r="150" fill="#ffe39a" />
      <g fill="#ffb45c" transform="translate(0 80)">
        <path d="M40 170q60-44 130-20 40-48 118-22 70-16 104 26 92-6 128 30-170 24-300 8-120 14-180-22z" />
        <path d="M980 120q80-40 150-10 60-34 130-4 90-20 160 24 70-4 110 22-180 26-330 10-140 12-220-42z" />
        <path d="M600 330q60-28 120-8 60-26 120 2 76-8 110 22-160 18-240 6-70 4-110-22z" />
      </g>
      <g fill="#e2693f" transform="translate(0 80)">
        <path d="M40 170q90 26 210 14 150 18 270 0-170 24-300 8-120 14-180-22z" />
        <path d="M980 120q110 34 250 24 160 14 300 8-180 26-330 10-140 12-220-42z" />
      </g>
    </svg>
  )
}

export function Street() {
  return (
    <svg className="street" viewBox="0 0 1600 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {/* Mine dumps, cooling towers and the far city */}
      <path d="M0 430L70 330H420l80 100zM1060 430l70-84h270l90 84z" fill="#c9824a" />
      <path d="M0 430L70 330h70l-60 100zM1060 430l70-84h60l-50 84z" fill="#a9623d" />
      <g fill="#8a5a5f">
        <path d="M560 430q18-60 8-130h70q-10 70 8 130zM660 430q18-60 8-130h70q-10 70 8 130z" />
        <path d="M790 430v-70h34v-44h40v114zM880 430v-90h28v90zM920 430v-54h50v54zM1500 430v-96h36v-30h30v126z" />
      </g>
      <path d="M0 420h1600v220H0z" fill="#9c5a3c" />

      <House x={150} y={330} w={210} h={130} wall="#c98f5c" shade="#a56a45" roof="#8c4a3c" windows={[0.14]} door={0.52} />
      <House x={1270} y={322} w={230} h={138} wall="#d8a878" shade="#b17e58" roof="#5f4a56" windows={[0.12, 0.46]} />

      {/* Spaza on the left */}
      <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <path d="M-20 300h230v250H-20z" fill="#3f7d72" />
        <path d="M160 300h50v250h-50z" fill="#2f6058" stroke="none" />
        <path d="M-20 300h230v250H-20z" fill="none" />
        <path d="M10 372h140v96H10z" fill="#ffcf6b" />
        <path d="M10 402h140M10 434h140" strokeWidth={3} />
        <path
          d="M22 384h12v18H22zM42 380h10v22H42zM62 386h16v16H62zM88 382h12v20H88zM112 386h20v16h-20zM24 416h18v18H24zM54 412h10v22H54zM78 418h22v16H78zM112 414h12v20h-12z"
          strokeWidth={2}
          fill="#c9532f"
        />
        <path d="M-30 340h260l-18-34H-20z" fill="#e8542a" />
        <path d="M-20 252h222v52H-20z" fill="#f6ead0" />
      </g>
      <text x="92" y="292" textAnchor="middle" fontFamily="Barlow Condensed" fontWeight={800} fontSize="38" fill="#b8433a">
        SPAZA
      </text>

      {/* Suburb wall on the right: the other half of the neighbourhood */}
      <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <path d="M1390 410h230v140h-230z" fill="#e3cba4" />
        <path d="M1390 510h230v40h-230z" fill="#bb9c76" stroke="none" />
        <path d="M1390 410h230v140h-230z" fill="none" />
        <path d="M1378 396h250v20h-250z" fill="#f6ead0" />
        <path d="M1400 396v-34M1450 396v-34M1500 396v-34M1550 396v-34M1392 382h220M1392 368h220" strokeWidth={3} />
      </g>

      <Pole x={420} top={90} />
      <Pole x={1215} top={60} scale={1.1} />
      <g className="wires" fill="none" stroke={INK} strokeWidth={3}>
        <path d="M-20 60Q200 190 368 108Q800 250 1150 82Q1420 200 1620 40" />
        <path d="M-20 96Q200 214 392 108Q800 282 1184 82Q1420 226 1620 74" />
        <path d="M-20 150Q210 240 448 108Q800 306 1248 82Q1440 250 1620 120" />
      </g>
      <g fill={INK}>
        <path d="M640 186q8-16 20-8l10-4-6 10q-4 10-16 8zM674 190q8-16 20-8l10-4-6 10q-4 10-16 8zM980 158q8-16 20-8l10-4-6 10q-4 10-16 8z" />
      </g>

      {/* Road */}
      <path d="M0 540q400-14 800-8t800 8v100H0z" fill="#6b4238" />
      <path d="M0 556q400-14 800-8t800 8v84H0z" fill="#53332f" />
    </svg>
  )
}

/* ---------- Buildings for the neighbourhood section ---------- */

export function Building({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 320 250" aria-hidden="true">
      <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
        {id === 'spaza' && (
          <>
            <path d="M40 90h240v150H40z" fill="#3f7d72" />
            <path d="M230 90h50v150h-50z" fill="#2f6058" stroke="none" />
            <path className="glow" d="M60 130h130v66H60z" />
            <path d="M60 152h130M60 174h130M104 130v66M148 130v66" strokeWidth={3} />
            <path className="glow" d="M208 134h48v106h-48z" />
            <path d="M28 124h264l-20-32H48z" fill="#e8542a" />
            <path d="M94 124l6-32M160 124v-32M226 124l-6-32" strokeWidth={3} />
            <path d="M70 46h180v46H70z" fill="#f6ead0" />
            <text
              x="160"
              y="79"
              textAnchor="middle"
              fontFamily="Barlow Condensed"
              fontWeight={800}
              fontSize="26"
              fill="#b8433a"
              stroke="none"
            >
              MAMA THANDI’S
            </text>
            <path d="M50 240v-22h30v22zM84 240v-22h30v22zM66 218v-22h30v22z" fill="#c9532f" />
          </>
        )}
        {id === 'park' && (
          <>
            <path d="M20 240q140-26 280 0z" fill="#3f6b4e" />
            <path d="M232 236V120h12v116z" fill="#5d4541" />
            <path d="M238 34q46-6 54 34 26 20 4 48-26 24-58 14-34 10-56-14-22-30 6-48 10-36 50-34z" fill="#4f8a5b" />
            <path
              d="M238 130q32 10 58-14 16-20 4-36-20 30-62 26-30 2-50-10 0 14 -6 20 22 24 56 14z"
              fill="#38694a"
              stroke="none"
            />
            <path d="M52 236l28-122h10l28 122M66 178h40M84 114h84l26 122M168 114l-22 122" fill="none" strokeWidth={7} />
            <path d="M112 116v66M134 116v66M106 184h34" fill="none" />
            <path d="M22 236v-86M22 150q0-18 20-18" fill="none" strokeWidth={6} />
            <path className="glow" d="M34 128h26l6 14H30z" />
          </>
        )}
        {id === 'lounge' && (
          <>
            <path d="M36 70h248v170H36z" fill="#5b3560" />
            <path d="M236 70h48v170h-48z" fill="#432646" stroke="none" />
            <path d="M24 56h272v18H24z" fill="#8a5a8c" />
            <path className="glow" d="M62 92h196v44H62z" />
            <text
              x="160"
              y="124"
              textAnchor="middle"
              fontFamily="Barlow Condensed"
              fontWeight={800}
              fontSize="25"
              fill="#5b3560"
              stroke="none"
            >
              LIFESTYLE
            </text>
            <path d="M128 240v-82h64v82z" fill="#2a2224" />
            <path d="M160 158v82" />
            <path
              d="M88 240v-32M112 240v-32M88 212q12 14 24 0M208 240v-32M232 240v-32M208 212q12 14 24 0"
              fill="none"
              stroke="#b8433a"
              strokeWidth={5}
            />
          </>
        )}
        {id === 'complex' && (
          <>
            <path d="M70 96h90v110H70zM180 96h90v110h-90z" fill="#d8b894" />
            <path d="M136 96h24v110h-24zM246 96h24v110h-24z" fill="#b08d6e" stroke="none" />
            <path d="M58 100l57-46 57 46zM168 100l57-46 57 46z" fill="#7a4a44" />
            <path className="glow" d="M88 118h36v30H88zM198 118h36v30h-36z" />
            <path d="M106 118v30M216 118v30" strokeWidth={3} />
            <path d="M20 178h200v62H20z" fill="#f0dfc0" />
            <path d="M20 218h200v22H20z" fill="#cbb390" stroke="none" />
            <path d="M20 178h200v62H20zM12 168h216v12H12z" fill="none" />
            <path
              d="M30 168v-18M66 168v-18M102 168v-18M138 168v-18M174 168v-18M210 168v-18M22 158h200"
              strokeWidth={3}
              fill="none"
            />
            <path d="M232 240v-44h20v44z" fill="#e8542a" />
            <path d="M242 206l66-18 2 9-66 18z" fill="#f6ead0" />
          </>
        )}
        {id === 'corner' && (
          <>
            <path d="M30 84h150v156H30z" fill="#b5654a" />
            <path d="M144 84h36v156h-36z" fill="#8f4a38" stroke="none" />
            <path d="M22 72h166v16H22z" fill="#d98a5a" />
            <path className="glow" d="M48 110h40v36H48zM100 110h32v36h-32z" />
            <path d="M48 164h84v76H48z" fill="#77739f" />
            <path d="M48 178h84M48 192h84M48 206h84M48 220h84" strokeWidth={2} />
            <path d="M216 240V60h10v180z" fill="#4a3634" />
            <path d="M190 64h64v36h-64z" fill="#3f7d72" />
            <text
              x="222"
              y="89"
              textAnchor="middle"
              fontFamily="Barlow Condensed"
              fontWeight={800}
              fontSize="20"
              fill="#f6ead0"
              stroke="none"
            >
              TAXI
            </text>
            <path d="M206 240v-44q2-14 18-14h50l20 26v32z" fill="#f6ead0" />
            <path className="glow" d="M218 192h24v18h-24zM250 192h20l12 18h-32z" />
            <circle cx="226" cy="238" r="11" fill="#2a2224" />
            <circle cx="276" cy="238" r="11" fill="#2a2224" />
          </>
        )}
      </g>
    </svg>
  )
}

/* ---------- Merchandise sample shapes (shown blurred) ---------- */

export function Garment({ id }: { id: string }) {
  const print = (x: number, y: number, size: number, fill: string) => (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily="Barlow Condensed"
      fontWeight={800}
      fontSize={size}
      fill={fill}
      stroke="none"
    >
      <tspan x={x}>BROKE</tspan>
      <tspan x={x} dy={size * 0.86}>
        PARK
      </tspan>
    </text>
  )
  const body = 'M70 40q30 22 60 0l44 22 20 56-30 12-10-22v98H46v-98l-10 22-30-12 20-56z'
  const long = 'M70 40q30 22 60 0l40 20 26 126-26 6-24-86v100H54V106l-24 86-26-6 26-126z'
  return (
    <svg viewBox="0 0 200 230" aria-hidden="true">
      <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
        {id === 'tee' && (
          <>
            <path d={body} fill="#f6ead0" />
            {print(100, 112, 34, '#b8433a')}
          </>
        )}
        {id === 'crew' && (
          <>
            <path d={long} fill="#12563b" />
            {print(100, 112, 30, '#ffcf6b')}
          </>
        )}
        {id === 'hoodie' && (
          <>
            <path d={long} fill="#2f282b" />
            <path d="M66 42q34-44 68 0-14 34-34 34T66 42z" fill="#453b3f" />
            <path d="M70 158h60l10 36H60z" fill="#453b3f" />
            {print(100, 112, 26, '#e8542a')}
          </>
        )}
        {id === 'case' && (
          <>
            <rect x="52" y="20" width="96" height="190" rx="18" fill="#e8542a" />
            <rect x="62" y="30" width="36" height="44" rx="10" fill="#2f282b" />
            {print(100, 130, 30, '#1a1714')}
          </>
        )}
        {id === 'beanie' && (
          <>
            <path d="M36 150Q30 50 100 46t64 104z" fill="#4b3f63" />
            <rect x="26" y="142" width="148" height="44" rx="12" fill="#6f6699" />
            <text
              x="100"
              y="172"
              textAnchor="middle"
              fontFamily="Barlow Condensed"
              fontWeight={800}
              fontSize="22"
              fill="#f6ead0"
              stroke="none"
            >
              BROKE PARK
            </text>
          </>
        )}
        {id === 'cap' && (
          <>
            <path d="M34 140Q34 66 100 64t62 76z" fill="#b8433a" />
            <path d="M34 140h128q34 6 34 26-80-22-162-4z" fill="#8c2f2a" />
            {print(94, 102, 24, '#f6ead0')}
          </>
        )}
      </g>
    </svg>
  )
}

export function Lock() {
  return (
    <svg className="lock" viewBox="0 0 40 48" aria-hidden="true">
      <path d="M10 22v-8a10 10 0 0120 0v8" fill="none" stroke={INK} strokeWidth="8" />
      <path d="M10 22v-8a10 10 0 0120 0v8" fill="none" stroke="#d9d2c4" strokeWidth="3.5" />
      <rect x="4" y="20" width="32" height="25" rx="4" fill="#f5a623" stroke={INK} strokeWidth="3" />
      <path d="M5.500 37h29v6h-29z" fill="#dd8f24" />
      <path d="M20 28v8" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
