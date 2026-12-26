import {
  GithubLogoIcon,
  LinkedinLogoIcon,
  StarFourIcon,
} from "@phosphor-icons/react";
import LiquidScene from "./LiquidScene.jsx";
import ReadingCat from "./ReadingCat.jsx";
import "./Hero.css";

const LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sri-vatsa-vuddanti-a81b68336/",
    Icon: LinkedinLogoIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/33k0/",
    Icon: GithubLogoIcon,
  },
];

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__inner">
        <div className="hero__card">
          <span className="hero__stars" aria-hidden="true">
            <StarFourIcon
              className="hero__star hero__star--big"
              weight="fill"
            />
            <StarFourIcon
              className="hero__star hero__star--small"
              weight="fill"
            />
          </span>
          <LiquidScene />
          <h1 className="hero__name">Sri Vatsa Vuddanti</h1>
          <ul className="hero__links">
            {LINKS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  className="hero__link"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={18} weight="fill" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__intro">
          <p className="hero__role">Software Developer</p>
          <p className="hero__school">
            Computer Science student at San Jose State University
          </p>
          <p className="hero__line">
            Passionate about creating unique and engaging user experiences.
          </p>
          {/* Bottom corner of the screen on desktop, beside the role on phones. */}
          <ReadingCat className="hero__cat" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
