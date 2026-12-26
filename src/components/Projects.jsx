import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'motion/react'
import ProjectPreview from './ProjectPreview.jsx'
import citylensAnalytics from '../assets/projects/citylens-analytics.jpg'
import citylensDraw from '../assets/projects/citylens-draw.jpg'
import citylensMap from '../assets/projects/citylens-map.jpg'
import citylensRegion from '../assets/projects/citylens-region.jpg'
import citylensUnderheard from '../assets/projects/citylens-underheard.jpg'
import pomodoroStats from '../assets/projects/pomodoro-stats.jpg'
import pomodoroTasks from '../assets/projects/pomodoro-tasks.jpg'
import pomodoroThemes from '../assets/projects/pomodoro-themes.jpg'
import pomodoroTimer from '../assets/projects/pomodoro-timer.jpg'
import postmatchHabits from '../assets/projects/postmatch-habits.jpg'
import postmatchReport from '../assets/projects/postmatch-report.jpg'
import postmatchRound from '../assets/projects/postmatch-round.jpg'
import './Projects.css'

const PROJECTS = [
  {
    name: 'CityLens',
    context: 'SpartHill 2026 hackathon at SJSU, team Civics',
    tagline: 'Shows San José council staff who they are hearing from, and who they are not.',
    summary:
      'Maps public comments, 311 reports and police calls by census tract, compares them with who lives there, and flags neighborhoods that report many problems but rarely write in. An assistant answers questions about the data with a source on every claim.',
    stack: 'React, TypeScript, MapLibre, D3, Python, IBM AI Fairness 360',
    links: [
      { label: 'Live site', href: 'https://city-lens-livid.vercel.app', desktopOnly: true },
      { label: 'GitHub', href: 'https://github.com/33k0/CityLens' },
    ],
    preview: {
      address: 'city-lens-livid.vercel.app',
      // Each shot: the capture, a headline, a caption, and the camera move as
      // [x, y, zoom] from the opening framing to the close-up.
      shots: [
        {
          src: citylensMap,
          title: 'See who gets heard',
          caption: 'Every census tract, shaded by comments per 1,000 residents',
          from: [0.5, 0.5, 1],
          to: [0.5, 0.68, 1.7],
        },
        {
          src: citylensDraw,
          title: 'Draw any region',
          caption: 'Click points on the map to outline the area you care about',
          from: [0.47, 0.5, 1.12],
          to: [0.49, 0.5, 1.9],
        },
        {
          src: citylensRegion,
          title: 'Get its numbers at once',
          caption: 'Residents, comments, top issue and 311 reports for just that area',
          from: [0.48, 0.45, 1.05],
          to: [0.38, 0.42, 1.45],
        },
        {
          src: citylensAnalytics,
          title: 'Open analytics for it',
          caption: 'Is the region heard in proportion to who lives there?',
          from: [0.34, 0.4, 1.5],
          to: [0.36, 0.5, 2],
        },
        {
          src: citylensUnderheard,
          title: 'Find the underheard',
          caption: 'Neighborhoods that report many problems but rarely write in',
          from: [0.5, 0.5, 1],
          to: [0.44, 0.6, 1.6],
        },
      ],
    },
  },
  {
    name: 'Post Match',
    context: 'Desktop app, in development',
    tagline: 'An AI coach for Valorant that reviews your match once it ends.',
    summary:
      "Reads the replay file the game writes for every match, turns it into a structured event log, and has a language model reason over it. Every claim in the report points to a round and timestamp. Along the way I contributed six merged pull requests to the open-source replay parser it's built on.",
    stack: 'Tauri, React, TypeScript, Python, C#',
    links: [
      {
        label: 'Parser contributions',
        href: 'https://github.com/michel-giehl/ValorantReplayParser/pulls?q=is%3Apr+author%3A33k0',
      },
    ],
    preview: {
      address: 'Post Match, desktop app',
      size: [1512, 810],
      shots: [
        {
          src: postmatchReport,
          title: 'A coach report for every match',
          caption: 'Written from the replay file, with every round on one strip',
          from: [0.5, 0.5, 1],
          to: [0.5, 0.12, 1.6],
        },
        {
          src: postmatchRound,
          title: 'Receipts for every claim',
          caption: 'Pick a round and the report highlights the exact moment it cites',
          from: [0.5, 0.3, 1.25],
          to: [0.5, 0.42, 1.9],
        },
        {
          src: postmatchHabits,
          title: 'Habits, not one-off mistakes',
          caption: 'Patterns that repeat across matches, each with its moments listed',
          from: [0.58, 0.4, 1.2],
          to: [0.58, 0.33, 1.75],
        },
        {
          src: postmatchReport,
          title: 'Trends you can watch',
          caption: 'Each habit is tracked match to match, so you can see it fade',
          from: [0.75, 0.5, 1.3],
          to: [0.92, 0.66, 2.6],
        },
      ],
    },
  },
  {
    name: 'Kairo Pomodoro',
    context: 'Web app',
    tagline: 'A focus timer that makes staying on task feel like progress.',
    summary:
      'A Pomodoro timer with a task list, ambient sounds, Spotify and YouTube players, and themes. Focus time earns XP, levels and streaks, with stats to look back on.',
    stack: 'React, Tailwind CSS, Supabase, Motion',
    links: [{ label: 'Live site', href: 'https://pomodoro-6hnq.vercel.app', desktopOnly: true }],
    preview: {
      address: 'pomodoro-6hnq.vercel.app',
      shots: [
        {
          src: pomodoroTimer,
          title: 'A calm place to focus',
          caption: 'Timer, topic and daily goal over a scene you choose',
          from: [0.5, 0.5, 1],
          to: [0.5, 0.4, 1.6],
        },
        {
          src: pomodoroTasks,
          title: 'Tasks beside the timer',
          caption: "Today's list, filtered to the topic you are working on",
          from: [0.4, 0.5, 1.1],
          to: [0.2, 0.5, 1.6],
        },
        {
          src: pomodoroStats,
          title: 'See where the time went',
          caption: 'Focus time by topic, against your weekly goal',
          from: [0.5, 0.5, 1.1],
          to: [0.5, 0.48, 1.7],
        },
        {
          src: pomodoroThemes,
          title: 'Pick your scene',
          caption: 'Swap the backdrop, or upload your own',
          from: [0.5, 0.5, 1.05],
          to: [0.5, 0.55, 1.3],
        },
      ],
    },
  },
]

const ease = [0.16, 1, 0.3, 1]

function Projects() {
  const reduceMotion = useReducedMotion()

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, delay, ease },
  })

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <motion.h2 className="projects__title" id="projects-title" {...reveal()}>
        Projects
      </motion.h2>

      <div className="projects__list">
        {PROJECTS.map((project) => (
          <motion.article className="project" key={project.name} {...reveal(0.05)}>
            <div className="project__text">
              <p className="project__context">{project.context}</p>
              <h3 className="project__name">{project.name}</h3>
              <p className="project__tagline">{project.tagline}</p>
              <p className="project__summary">{project.summary}</p>
              <p className="project__stack">{project.stack}</p>
              <ul className="project__links">
                {project.links.map((link) => (
                  <li key={link.label} className={link.desktopOnly ? 'project__link-item--desktop' : undefined}>
                    <a className="project__link" href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                      <ArrowUpRightIcon size={16} weight="bold" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ProjectPreview name={project.name} {...project.preview} />
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Projects
