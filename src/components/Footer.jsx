import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from '@phosphor-icons/react'
import './Footer.css'

const EMAIL = 'srivatsa.vuddanti@sjsu.edu'
const YEAR = new Date().getFullYear()

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'publications', label: 'Publications' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const ELSEWHERE = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sri-vatsa-vuddanti-a81b68336/',
    Icon: LinkedinLogoIcon,
  },
  { label: 'GitHub', href: 'https://github.com/33k0/', Icon: GithubLogoIcon },
]

// A cat asleep on the footer's rule, next to the ball of yarn it gave up on.
// Drawn in the page colour, the reverse of the ink cat in the hero.
function SleepingCat() {
  return (
    <svg className="footer__cat" viewBox="0 0 430 152" aria-hidden="true">
      <defs>
        <filter id="footer-cat-rough" x="-4%" y="-8%" width="108%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#footer-cat-rough)" strokeLinecap="round" strokeLinejoin="round">
        {/* yarn and its loose thread */}
        <g fill="none" stroke="currentColor" strokeWidth="4.5">
          <circle cx="66" cy="118" r="27" />
          <path d="M44 106 C 58 96, 78 98, 90 110 M41 122 C 58 110, 80 114, 92 128 M52 138 C 62 128, 76 128, 84 140" />
          <path d="M40 126 C 22 132, 30 146, 4 142" />
        </g>
        {/* the cat: tail, body, head, ears */}
        <g fill="currentColor" stroke="currentColor" strokeWidth="4">
          <path d="M392 118 C 412 146, 300 148, 250 138" fill="none" strokeWidth="17" />
          <ellipse cx="290" cy="104" rx="106" ry="43" />
          <ellipse cx="200" cy="100" rx="47" ry="41" />
          <path d="M163 80 L160 40 L192 62 Z" />
          <path d="M208 62 L234 36 L240 76 Z" />
        </g>
        {/* sleeping face */}
        <g fill="none" stroke="var(--ink)" strokeWidth="4">
          <path d="M176 100 q 9 8 18 0 M208 100 q 9 8 18 0" />
          <path d="M201 110 l -4 -4 h 8 z" fill="var(--ink)" strokeWidth="2" />
        </g>
        {/* z z */}
        <g fill="none" stroke="currentColor" strokeWidth="4">
          <path d="M258 40 h 15 l -15 17 h 15" />
          <path d="M288 12 h 11 l -11 13 h 11" />
        </g>
      </g>
    </svg>
  )
}

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__about">
            <p className="footer__name">Sri Vatsa Vuddanti</p>
            <p className="footer__blurb">
              Software developer and computer science student at San Jose State University.
            </p>
            <a className="footer__email" href={`mailto:${EMAIL}`}>
              <EnvelopeSimpleIcon size={18} weight="bold" aria-hidden="true" />
              {EMAIL}
            </a>
          </div>

          <nav className="footer__group" aria-label="Quick links">
            <h2 className="footer__label">Quick links</h2>
            <ul>
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    className="footer__link"
                    href={`#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      onNavigate(link.id)
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__group">
            <h2 className="footer__label">Elsewhere</h2>
            <ul>
              {ELSEWHERE.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a className="footer__link" href={href} target="_blank" rel="noreferrer">
                    <Icon size={18} weight="fill" aria-hidden="true" />
                    {label}
                    <ArrowUpRightIcon size={14} weight="bold" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__ground">
          <SleepingCat />
        </div>

        <div className="footer__bottom">
          <p>© {YEAR} Sri Vatsa Vuddanti</p>
          <button type="button" className="footer__top-link" onClick={() => onNavigate('home')}>
            Back to top
            <ArrowUpIcon size={15} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
