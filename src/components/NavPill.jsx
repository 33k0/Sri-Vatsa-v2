import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { animate as animateValue, motion, useMotionValue, useReducedMotion } from 'motion/react'
import './NavPill.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'publications', label: 'Publications' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact Me' },
]

// The indicator is three blobs chasing the same target at different speeds.
// The SVG "goo" filter fuses them, so the shape stretches, necks and snaps
// back together like a droplet being pulled across the bar.
const HEAD = { stiffness: 420, damping: 17, mass: 0.8 } // darts ahead
const NECK = { stiffness: 210, damping: 13, mass: 1 } // thin bridge
const TAIL = { stiffness: 85, damping: 7.4, mass: 1.1 } // lags, then wobbles in

// Longer jumps play slower so the stretch has time to read. A short hop keeps
// the base springs; the farthest jump takes about SLOWDOWN_MAX times as long.
const SHORT_HOP = 110
const LONG_JUMP = 380
const SLOWDOWN_MAX = 2.2
// Overall pace of every transition; 1 is the base springs, higher is slower.
// It stretches time only, so the amount of bounce stays the same.
const PACE = 1.65
// How much faster the bounce plays than the travel. Each blob travels at the
// normal pace, then from the moment it first reaches its target the rest of
// its motion (overshoot, swing back, settle) runs this many times faster.
// The size of the bounce is unchanged; 1 turns this off.
const BOUNCE_SPEED = 2.2
// Size of the bounce (overshoot and swing back) relative to the springs'
// natural amount. 1 is the full bounce; lower is calmer.
const BOUNCE_SIZE = 0.75

// Stretching time by f while keeping the same bounce: stiffness / f^2, damping / f.
function slowed(config, f) {
  return {
    type: 'spring',
    stiffness: config.stiffness / (f * f),
    damping: config.damping / f,
    mass: config.mass,
  }
}

// Runs `value` to `target` at travel pace, then swaps to a faster spring on
// arrival. Velocity is scaled up by the same ratio at the handoff, which is
// what keeps the overshoot the same size while it plays out quicker.
// Returns a function that cancels the pending handoff.
function travelThenBounce(value, target, config, f) {
  const dir = Math.sign(target - value.get())
  animateValue(value, target, slowed(config, f))
  if (dir === 0 || BOUNCE_SPEED === 1) return () => {}
  const stop = value.on('change', (latest) => {
    if ((latest - target) * dir < 0) return
    stop()
    animateValue(value, target, {
      ...slowed(config, f / BOUNCE_SPEED),
      velocity: value.getVelocity() * BOUNCE_SPEED * BOUNCE_SIZE,
    })
  })
  return stop
}

function useBlob() {
  const x = useMotionValue(0)
  const width = useMotionValue(0)
  return { x, width }
}

function NavPill({ items = NAV_ITEMS, active, onChange }) {
  const reduceMotion = useReducedMotion()
  const listRef = useRef(null)
  const itemRefs = useRef({})
  const activeRef = useRef(active)
  const placed = useRef(false)

  const head = useBlob()
  const neck = useBlob()
  const tail = useBlob()
  const blobs = useRef([
    [head, HEAD],
    [neck, NECK],
    [tail, TAIL],
  ])
  const handoffs = useRef([])

  const moveTo = useCallback((id, animate) => {
    const el = itemRefs.current[id]
    if (!el) return
    for (const cancel of handoffs.current) cancel()
    handoffs.current = []
    if (!animate) {
      for (const [blob] of blobs.current) {
        blob.x.jump(el.offsetLeft)
        blob.width.jump(el.offsetWidth)
      }
      return
    }
    const distance = Math.abs(el.offsetLeft - head.x.get())
    const t = Math.min(1, Math.max(0, (distance - SHORT_HOP) / (LONG_JUMP - SHORT_HOP)))
    const f = PACE * (1 + t * (SLOWDOWN_MAX - 1))
    const pending = []
    for (const [blob, config] of blobs.current) {
      pending.push(travelThenBounce(blob.x, el.offsetLeft, config, f))
      pending.push(travelThenBounce(blob.width, el.offsetWidth, config, f))
    }
    handoffs.current = pending
  }, [head.x])

  useLayoutEffect(() => {
    activeRef.current = active
    moveTo(active, placed.current && !reduceMotion)
    placed.current = true
  }, [active, reduceMotion, moveTo])

  // Fonts loading or the viewport changing shifts item sizes: snap, don't animate.
  useEffect(() => {
    const observer = new ResizeObserver(() => moveTo(activeRef.current, false))
    observer.observe(listRef.current)
    return () => observer.disconnect()
  }, [moveTo])

  return (
    <nav className="nav-pill" aria-label="Primary">
      <svg className="nav-pill__defs" aria-hidden="true" focusable="false">
        <defs>
          <filter
            id="nav-pill-goo"
            x="-20%"
            y="-50%"
            width="140%"
            height="200%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
            />
          </filter>
        </defs>
      </svg>

      <div className="nav-pill__track" ref={listRef}>
        <div className="nav-pill__goo" aria-hidden="true">
          <motion.span className="nav-pill__blob" style={tail} />
          <motion.span className="nav-pill__blob nav-pill__blob--neck" style={neck} />
          <motion.span className="nav-pill__blob" style={head} />
        </div>

        <ul className="nav-pill__list">
          {items.map((item) => {
            const isActive = item.id === active
            return (
              <li key={item.id}>
                <button
                  type="button"
                  ref={(el) => {
                    itemRefs.current[item.id] = el
                  }}
                  className="nav-pill__item"
                  data-active={isActive}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onChange?.(item.id)}
                >
                  <span className="nav-pill__label">{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

export default NavPill
