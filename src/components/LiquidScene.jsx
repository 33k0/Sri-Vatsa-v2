import './LiquidScene.css'

// Decorative only: a few ink drops drifting slowly and merging, using the same
// "goo" trick as the nav indicator so the two feel related.
const DROPS = [
  { size: 46, x: 14, y: 30, dx: 9, dy: -7, time: 26 },
  { size: 30, x: 50, y: 12, dx: -12, dy: 16, time: 31 },
  { size: 24, x: 64, y: 54, dx: -16, dy: -12, time: 23 },
  { size: 15, x: 36, y: 66, dx: 14, dy: -18, time: 19 },
  { size: 10, x: 82, y: 26, dx: -20, dy: 10, time: 28 },
]

function LiquidScene() {
  return (
    <div className="liquid-scene" aria-hidden="true">
      <svg className="liquid-scene__defs" focusable="false">
        <defs>
          <filter id="liquid-scene-goo" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="blur" />
            <feColorMatrix
              in="blur"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"
            />
          </filter>
        </defs>
      </svg>
      <div className="liquid-scene__goo">
        {DROPS.map((drop, i) => (
          <span
            key={i}
            className="liquid-scene__drop"
            style={{
              width: `${drop.size}%`,
              left: `${drop.x}%`,
              top: `${drop.y}%`,
              '--dx': `${drop.dx}cqw`,
              '--dy': `${drop.dy}cqw`,
              animationDuration: `${drop.time}s`,
              animationDelay: `${-drop.time * 0.37 * (i + 1)}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default LiquidScene
