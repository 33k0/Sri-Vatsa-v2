import { useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, PlayIcon } from '@phosphor-icons/react'
import { useInView, useReducedMotion } from 'motion/react'
import './ProjectPreview.css'

// How long each shot of the clip stays on screen.
const SHOT_MS = 5000

// A camera position is [x, y, zoom]: the point of the screenshot to centre on
// (0 to 1 across and down) and how far to zoom in. The result is clamped so
// the picture always fills the frame.
function camera([x, y, zoom]) {
  const shift = (at) => Math.min(0, Math.max(1 - zoom, 0.5 - at * zoom)) * 100
  return `translate(${shift(x)}%, ${shift(y)}%) scale(${zoom})`
}

// A small app window that plays an edited clip of the project: each shot is a
// real capture of the app that opens wide, pushes in on the feature it is
// about, then cuts to the next. Projects with a live site also get a
// "Try it live" button that swaps the clip for the running site.
function ProjectPreview({ name, address, shots, liveUrl, size = [1512, 739] }) {
  const reduceMotion = useReducedMotion()
  const stageRef = useRef(null)
  const inView = useInView(stageRef, { amount: 0.5 })
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [live, setLive] = useState(false)
  const [scale, setScale] = useState(0.5)
  const [width, height] = size

  const playing = inView && !hovered && !live
  const shot = shots[index]

  // Keep the live site scaled to the frame's current width, so it looks like
  // the full desktop app in miniature instead of a phone layout.
  useEffect(() => {
    if (!live) return
    const stage = stageRef.current
    const fit = () => setScale(stage.clientWidth / width)
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [live, width])

  // The camera move is a CSS animation, so the next cut is simply "when the
  // current move finishes". Pausing the animation pauses the whole clip.
  const cutToNext = (event) => {
    if (event.animationName === 'preview-camera') setIndex((i) => (i + 1) % shots.length)
  }

  return (
    <figure
      className="preview"
      data-playing={playing}
      style={{ '--shot-ms': `${SHOT_MS}ms` }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div className="preview__bar">
        <span className="preview__lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="preview__address">{address}</span>
        {liveUrl &&
          (live ? (
            <button type="button" className="preview__toggle" onClick={() => setLive(false)}>
              <ArrowLeftIcon size={14} weight="bold" aria-hidden="true" />
              Back to clip
            </button>
          ) : (
            <button type="button" className="preview__toggle" onClick={() => setLive(true)}>
              <PlayIcon size={13} weight="fill" aria-hidden="true" />
              Try it live
            </button>
          ))}
      </div>

      <div className="preview__stage" ref={stageRef} style={{ aspectRatio: `${width} / ${height}` }}>
        {live ? (
          <iframe
            className="preview__live"
            title={`${name}, running live`}
            src={liveUrl}
            loading="lazy"
            style={{ width, height, transform: `scale(${scale})` }}
          />
        ) : (
          <>
            {shots.map((item, i) => (
              <img
                key={item.title}
                className="preview__shot"
                data-active={i === index}
                src={item.src}
                alt={i === index ? `${name}: ${item.caption}` : ''}
                decoding="async"
                style={{ '--from': camera(item.from), '--to': camera(item.to) }}
                onAnimationEnd={i === index && !reduceMotion ? cutToNext : undefined}
              />
            ))}
            <p className="preview__headline" key={index} aria-hidden="true">
              <span className="preview__count">{String(index + 1).padStart(2, '0')}</span>
              {shot.title}
            </p>
          </>
        )}
      </div>

      <figcaption className="preview__caption">
        <span>{live ? 'This is the real site. Click around.' : shot.caption}</span>
        {!live && shots.length > 1 && (
          <span className="preview__steps">
            {shots.map((item, i) => (
              <button
                key={item.title}
                type="button"
                className="preview__step"
                data-state={i < index ? 'done' : i === index ? 'active' : 'ahead'}
                aria-label={`Show shot ${i + 1} of ${shots.length}: ${item.title}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  )
}

export default ProjectPreview
