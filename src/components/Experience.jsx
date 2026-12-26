import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { ChecklistDoodle, ClockDoodle } from './Doodles.jsx'
import './Experience.css'

const ROLES = [
  {
    title: 'Controls Team Member',
    org: 'Spartan Racing, SJSU Formula SAE',
    dates: 'Aug 2026 - Present',
    details: ['Part-time, on-site', 'San Jose, California'],
    points: [
      'Designed and built a skidpad simulator with a pure-pursuit driver that runs the VCU in the loop, with an EKF fusing IMU + dual GPS; adopted by the controls team to validate firmware changes without the physical car',
      "Simulated an electronic differential on FWD and RWD layouts and demonstrated improved cornering stability over an open differential, informing the team's decision to adopt an e-diff",
      'Contributed to designing a PID yaw controller for corrective yaw moment, analyzing trade-offs at each gain stage',
    ],
  },
  {
    title: 'Research Collaborator',
    org: 'University of California, Berkeley Sky Computing Lab',
    dates: 'Jan 2026 - Jun 2026',
    details: ['Remote'],
    points: [
      "Designed 30+ MCP tool-fallback scenarios for the Berkeley Function Calling Leaderboard's (BFCL) 218-scenario failing-tools benchmark",
      'Derived six failure-source categories (FM1-FM6) from model behavior analysis on evaluation traces',
    ],
  },
  {
    title: 'Software Developer (volunteer), Hindu Heritage Hall',
    org: 'Shiva-Vishnu Temple, Livermore',
    dates: 'Sep 2024 - May 2026',
    details: ['On-site', 'Livermore, California'],
    points: [
      'Built interactive web exhibits for information displays serving 200+ weekly visitors, pulling live content from Google Sheets so the history team can update text without a developer; maintained for 2 years',
      'Collaborated with the history team to extend the Sheets integration with new sections and audio support, enabling staff to publish both live without a code change',
      'Onboarded new volunteers to update and maintain the displays',
    ],
  },
]

const ease = [0.16, 1, 0.3, 1]

function Experience() {
  const reduceMotion = useReducedMotion()
  const listRef = useRef(null)

  // The rail draws itself downward as the list scrolls through the screen.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 80%', 'end 55%'],
  })

  // Each block fades up once, the first time it scrolls into view.
  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.7, delay, ease },
  })

  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      {/* Doodles sit loosely in the side lanes on wide screens (see CSS). */}
      <motion.div className="experience__doodle experience__doodle--checklist" {...reveal()}>
        <ChecklistDoodle />
      </motion.div>
      <motion.div className="experience__doodle experience__doodle--clock" {...reveal()}>
        <ClockDoodle />
      </motion.div>

      <div className="experience__inner">
        <motion.h2 className="experience__title" id="experience-title" {...reveal()}>
          Experience
        </motion.h2>

        <ol className="experience__timeline" ref={listRef}>
          <motion.span
            className="experience__rail"
            aria-hidden="true"
            style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
          />
          {ROLES.map((role, i) => (
            <motion.li className="experience__role" key={role.title} {...reveal(0.05)}>
              <div className="experience__meta">
                <p className="experience__dates">{role.dates}</p>
                {role.details.map((detail) => (
                  <p key={detail}>{detail}</p>
                ))}
              </div>
              <span className="experience__dot" data-current={i === 0} aria-hidden="true" />
              <div className="experience__body">
                <h3 className="experience__role-title">{role.title}</h3>
                <p className="experience__org">{role.org}</p>
                <ul className="experience__points">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
