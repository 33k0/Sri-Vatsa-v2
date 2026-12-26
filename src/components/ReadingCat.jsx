import './ReadingCat.css'

// Hand-drawn blob of a black cat, looking down at a book lying open on the
// floor. Shapes are deliberately lopsided, and a light displacement filter
// roughens every edge so nothing looks ruler-straight.
// Ink parts use currentColor; eyes, whiskers and pages use the page colour.
function ReadingCat({ className = '' }) {
  return (
    <svg
      className={`reading-cat ${className}`}
      viewBox="0 0 300 246"
      role="img"
      aria-label="A round black cat reading a book that lies open on the floor"
    >
      <defs>
        <filter id="reading-cat-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g filter="url(#reading-cat-rough)">
        {/* tail, resting on the floor */}
        <path
          d="M224 197 C 254 202, 277 191, 273 172 C 271 162, 261 161, 258 170"
          fill="none"
          stroke="currentColor"
          strokeWidth="13"
          strokeLinecap="round"
        />

        {/* head and body as one blob */}
        <path
          fill="currentColor"
          d="M78 96
             C 73 78, 79 52, 89 40
             C 93 35, 98 37, 101 44
             C 107 57, 115 67, 127 70
             C 146 63, 168 66, 185 73
             C 194 62, 203 48, 213 41
             C 218 37, 224 40, 224 48
             C 224 65, 221 82, 227 98
             C 245 122, 251 160, 236 188
             C 228 204, 212 212, 196 209
             C 188 208, 184 215, 175 213
             C 166 212, 162 206, 152 208
             C 140 210, 136 217, 124 214
             C 112 212, 108 205, 98 205
             C 75 204, 57 186, 54 160
             C 51 136, 62 112, 78 96 Z"
        />

        {/* eyes, looking down at the page */}
        <g fill="none" stroke="var(--bg)" strokeWidth="2.8" strokeLinecap="round">
          <ellipse cx="117" cy="119" rx="17.5" ry="15" transform="rotate(-8 117 119)" />
          <ellipse cx="176" cy="121" rx="18" ry="15.5" transform="rotate(6 176 121)" />
        </g>
        <g fill="var(--bg)">
          <ellipse cx="121" cy="127" rx="4.6" ry="5" />
          <ellipse cx="178" cy="129.5" rx="4.6" ry="5" />
        </g>

        {/* whiskers */}
        <g fill="none" stroke="var(--bg)" strokeWidth="2.6" strokeLinecap="round">
          <path d="M94 141 q -12 -5 -23 -6" />
          <path d="M95 150 q -10 1 -20 5" />
          <path d="M201 143 q 11 -6 23 -7" />
          <path d="M201 152 q 10 0 21 4" />
        </g>

        {/* book, open flat on the floor */}
        <g fill="var(--bg)" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
          <path d="M150 215 C 132 207, 108 206, 89 212 L 78 234 C 102 227, 128 228, 149 238 Z" />
          <path d="M150 215 C 168 207, 191 206, 211 211 L 223 233 C 198 227, 173 228, 151 238 Z" />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.55">
          <path d="M100 217 q 18 -4 37 3" />
          <path d="M95 225 q 19 -4 41 4" />
          <path d="M163 220 q 12 -6 22 -5" />
          <path d="M164 228 q 20 -7 45 -2" />
        </g>

        {/* one paw holding the page down */}
        <path
          fill="currentColor"
          d="M186 211 C 186 203, 205 202, 207 210 C 208 218, 198 221, 192 219 C 188 218, 186 215, 186 211 Z"
        />
      </g>
    </svg>
  )
}

export default ReadingCat
