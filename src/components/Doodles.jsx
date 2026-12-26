import './Doodles.css'

// Small hand-drawn graphics in the same style as the reading cat: lopsided
// shapes, with a displacement filter roughening the edges.
function Rough({ id }) {
  return (
    <defs>
      <filter id={id} x="-6%" y="-6%" width="112%" height="112%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  )
}

export function ChecklistDoodle({ className = '' }) {
  const rows = [66, 90, 114, 138]
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 170 190" aria-hidden="true">
      <Rough id="doodle-rough-checklist" />
      <g
        filter="url(#doodle-rough-checklist)"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="rotate(20 85 95)"
      >
        {/* offset copy behind the board gives the heavier right and bottom edge */}
        <rect x="35" y="36" width="104" height="130" rx="7" fill="currentColor" strokeWidth="4" />
        <rect x="30" y="30" width="104" height="130" rx="7" fill="var(--bg)" strokeWidth="4" />
        {/* clip with its round knob */}
        <path
          d="M56 20 H 73 a 9 9 0 0 1 18 0 H 108 V 41 H 56 Z"
          fill="var(--bg)"
          strokeWidth="4"
        />
        <g fill="none" strokeWidth="4.2">
          {rows.map((y) => (
            <path key={y} d={`M43 ${y - 5} l 5 8 l 13 -8 M71 ${y} H 120`} />
          ))}
        </g>
      </g>
    </svg>
  )
}

export function ClockDoodle({ className = '' }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 150 156" aria-hidden="true">
      <Rough id="doodle-rough-clock" />
      <g
        filter="url(#doodle-rough-clock)"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="rotate(6 75 80)"
      >
        {/* bells and feet */}
        <ellipse cx="38" cy="33" rx="14" ry="12" fill="currentColor" transform="rotate(-35 38 33)" />
        <ellipse cx="112" cy="33" rx="14" ry="12" fill="currentColor" transform="rotate(35 112 33)" />
        <path d="M42 124 L 31 142" fill="none" strokeWidth="6" />
        <path d="M108 124 L 119 142" fill="none" strokeWidth="6" />
        {/* face */}
        <ellipse cx="75" cy="82" rx="54" ry="52" fill="var(--bg)" strokeWidth="6" />
        <g fill="none" strokeWidth="3.4">
          <path d="M75 39 v 7" />
          <path d="M118 82 h -7" />
          <path d="M75 125 v -7" />
          <path d="M32 82 h 7" />
        </g>
        {/* hands */}
        <path d="M75 82 L 76 52" fill="none" strokeWidth="5" />
        <path d="M75 82 L 97 93" fill="none" strokeWidth="6" />
        <circle cx="75" cy="82" r="5" fill="currentColor" />
      </g>
    </svg>
  )
}

export function PapersDoodle({ className = '' }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <Rough id="doodle-rough-papers" />
      <g
        filter="url(#doodle-rough-papers)"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* back sheet */}
        <rect
          x="58"
          y="28"
          width="100"
          height="132"
          rx="6"
          fill="var(--bg)"
          strokeWidth="4"
          transform="rotate(9 108 94)"
        />
        {/* front sheet with a title bar and lines of text */}
        <g transform="rotate(-7 92 104)">
          <rect x="42" y="38" width="100" height="132" rx="6" fill="var(--bg)" strokeWidth="4" />
          <path d="M56 60 H 104" fill="none" strokeWidth="6.5" />
          <g fill="none" strokeWidth="3.6">
            <path d="M56 82 H 128" />
            <path d="M56 97 H 124" />
            <path d="M56 112 H 128" />
            <path d="M56 127 H 110" />
            <path d="M56 142 H 92" />
          </g>
        </g>
        {/* pencil resting across the corner */}
        <g transform="translate(112 176) rotate(-42)">
          <rect x="0" y="-7" width="64" height="14" rx="2" fill="var(--bg)" strokeWidth="4" />
          <rect x="0" y="-7" width="11" height="14" rx="2" fill="currentColor" strokeWidth="4" />
          <path d="M64 -7 L 82 0 L 64 7 Z" fill="currentColor" strokeWidth="4" />
        </g>
      </g>
    </svg>
  )
}

// A paper plane climbing to the upper right, its keel cross-hatched, with the
// dashed loop of its flight path trailing underneath.
export function PaperPlaneDoodle({ className = '' }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 300 336" aria-hidden="true">
      <Rough id="doodle-rough-plane" />
      <defs>
        <pattern id="doodle-plane-hatch" width="13" height="13" patternUnits="userSpaceOnUse">
          <path d="M0 0 L13 13 M13 0 L0 13" stroke="currentColor" strokeWidth="1.8" />
        </pattern>
      </defs>
      <g
        filter="url(#doodle-rough-plane)"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="7"
      >
        {/* far wing */}
        <path d="M207 17 Q 200 96 190 172 Q 160 150 135 139 Z" fill="var(--bg)" />
        {/* keel, hatched */}
        <path d="M207 17 L104 121 Q 103 144 109 161 Z" fill="var(--bg)" />
        <path d="M207 17 L104 121 Q 103 144 109 161 Z" fill="url(#doodle-plane-hatch)" />
        {/* near wing */}
        <path d="M207 17 Q 128 46 57 84 Q 82 104 104 121 Z" fill="var(--bg)" />
        {/* the little fold where the keel meets the far wing */}
        <path d="M109 161 Q 124 158 135 139" fill="none" />
        <path
          d="M101 178 C 80 214, 60 250, 72 282 C 86 318, 152 332, 182 314 C 208 298, 200 262, 170 250"
          fill="none"
          strokeDasharray="19 23"
        />
      </g>
    </svg>
  )
}

// An open envelope with a letter sliding out of it.
export function EnvelopeDoodle({ className = '' }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 264 252" aria-hidden="true">
      <Rough id="doodle-rough-envelope" />
      <g
        filter="url(#doodle-rough-envelope)"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="7"
      >
        {/* back of the envelope and its open flap */}
        <path
          d="M30 112 L132 40 L232 110 Q 240 168 238 224 q 0 9 -9 9 L38 236 q -9 0 -9 -9 Q 26 168 30 112 Z"
          fill="var(--bg)"
        />
        {/* the letter */}
        <g transform="rotate(-5 130 100)">
          <path d="M74 180 V 38 q 0 -16 16 -16 H 172 q 16 0 16 16 V 180 Z" fill="var(--bg)" />
          <path
            d="M131 98 C 106 85, 104 60, 119 58 C 127 57, 131 65, 131 68 C 131 65, 136 57, 144 58 C 158 60, 156 85, 131 98 Z"
            fill="currentColor"
            strokeWidth="3"
          />
          <path d="M102 122 H 160 M108 142 H 154" fill="none" />
        </g>
        {/* front pocket, drawn over the bottom of the letter */}
        <path
          d="M30 112 L114 174 L132 158 L150 174 L232 110 Q 240 168 238 224 q 0 9 -9 9 L38 236 q -9 0 -9 -9 Q 26 168 30 112 Z"
          fill="var(--bg)"
        />
        <path d="M114 174 L36 232 M150 174 L232 229" fill="none" />
      </g>
    </svg>
  )
}
