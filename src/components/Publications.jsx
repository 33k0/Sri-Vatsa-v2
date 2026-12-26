import { ArrowUpRightIcon, StarFourIcon } from "@phosphor-icons/react";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import errPage from "../assets/papers/err.jpg";
import paladinPage from "../assets/papers/paladin.jpg";
import { PapersDoodle } from "./Doodles.jsx";
import "./Publications.css";

const ME = "Sri Vatsa Vuddanti";

// Citation counts are from Semantic Scholar, checked 25 Dec 2026. They are
// typed in by hand, so update them here when they change.
const PAPERS = [
  {
    title:
      "PALADIN: Self-Correcting Language Model Agents to Cure Tool-Failure Cases",
    href: "https://openreview.net/pdf?id=NVTtoO297p",
    preview: paladinPage,
    // Which part of the page image the thumbnail shows, and a slight zoom to
    // trim the screenshot's edges.
    previewFocus: "50% 30%",
    previewZoom: 1.05,
    short: "PALADIN",
    authors: [
      ME,
      "Aarav Shah",
      "Satwik Kumar Chittiprolu",
      "Tony Song",
      "Sunishchal Dev",
      "Kevin Zhu",
      "Maheep Chaudhary",
    ],
    venue: "AAAI 2026 LaMAS Workshop (oral)",
    citations: 30,
    summary:
      "A tool-call error recovery framework combining LoRA fine-tuning with inference-time retrieval, raising recovery rate from **32.8% to 89.7%**. Trained on **50K+ recovery-annotated trajectories** from a data-annotation pipeline whose GPT-5 auto-grader reached **κ=0.89** against human checks.",
    links: [
      { label: "PDF", href: "https://openreview.net/pdf?id=NVTtoO297p" },
      {
        label: "OpenReview",
        href: "https://openreview.net/forum?id=NVTtoO297p",
      },
      { label: "arXiv", href: "https://arxiv.org/abs/2509.25238" },
      {
        label: "Semantic Scholar",
        href: "https://www.semanticscholar.org/paper/9ae73fb066a4d577bce84c42ec285a05f0b24c46",
      },
    ],
  },
  {
    title:
      "Recoverability Has a Law: The ERR Measure for Tool-Augmented Agents",
    href: "https://arxiv.org/pdf/2601.22352",
    preview: errPage,
    previewFocus: "50% 0%",
    previewZoom: 1,
    short: "Recoverability Has a Law",
    authors: [ME, "Satwik Kumar Chittiprolu"],
    venue: "arXiv preprint, 2026",
    citations: 4,
    summary:
      "Derives a **linear scaling law** linking an agent's recovery regret to its efficiency, validated across **4 model backbones** (8B-32B) and **4 tool-use benchmarks** with predictions **within 5%** of observed.",
    links: [
      { label: "PDF", href: "https://arxiv.org/pdf/2601.22352" },
      { label: "arXiv", href: "https://arxiv.org/abs/2601.22352" },
      {
        label: "Semantic Scholar",
        href: "https://www.semanticscholar.org/paper/181737affc4b84829a032737aae32274050836de",
      },
    ],
  },
];

const ease = [0.16, 1, 0.3, 1];

// Summaries mark key facts with **double asterisks**; those parts are rendered
// in full ink at a slightly heavier weight, the rest in the softer text colour.
function withKeyFacts(text) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

// Hover preview: a small first-page thumbnail that trails the cursor.
const PREVIEW_WIDTH = 280;
const PREVIEW_HEIGHT = 252;
const PREVIEW_OFFSET = 22;
const follow = { stiffness: 320, damping: 32, mass: 0.6 };

function Publications() {
  const reduceMotion = useReducedMotion();
  const [previewing, setPreviewing] = useState(null);

  // Cursor position lives in motion values, so moving the mouse never
  // re-renders the list.
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const springX = useSpring(targetX, follow);
  const springY = useSpring(targetY, follow);

  const place = (event, snap) => {
    const x = Math.min(
      event.clientX + PREVIEW_OFFSET,
      window.innerWidth - PREVIEW_WIDTH - 16,
    );
    const y = Math.min(
      event.clientY + PREVIEW_OFFSET,
      window.innerHeight - PREVIEW_HEIGHT - 16,
    );
    targetX.set(x);
    targetY.set(y);
    if (snap) {
      springX.jump(x);
      springY.jump(y);
    }
  };

  // The preview can't be clicked (it moves with the cursor), so a mouse click
  // anywhere on the entry opens the PDF. Clicks on the entry's own links, or
  // ones that finish a text selection, are left alone.
  const openPdf = (event, href) => {
    if (event.nativeEvent.pointerType !== "mouse") return;
    if (event.target.closest("a")) return;
    if (window.getSelection()?.toString()) return;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  // Mouse only: touch and pen have no hover to preview on.
  const previewHandlers = (index) => ({
    onPointerEnter: (event) => {
      if (event.pointerType !== "mouse") return;
      place(event, true);
      setPreviewing(index);
    },
    onPointerMove: (event) => {
      if (event.pointerType === "mouse") place(event, false);
    },
    onPointerLeave: () => setPreviewing(null),
  });

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section
      className="publications"
      id="publications"
      aria-labelledby="publications-title"
    >
      {/* Floats in the right-hand lane on wide screens (see CSS). */}
      <motion.div className="publications__doodle" {...reveal()}>
        <PapersDoodle />
        <StarFourIcon
          className="publications__doodle-star"
          weight="fill"
          aria-hidden="true"
        />
      </motion.div>

      <AnimatePresence>
        {previewing !== null && (
          <motion.div
            className="paper-preview"
            aria-hidden="true"
            style={{
              x: reduceMotion ? targetX : springX,
              y: reduceMotion ? targetY : springY,
              width: PREVIEW_WIDTH,
              height: PREVIEW_HEIGHT,
            }}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.22, delay: 0.12 } }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
          >
            <div className="paper-preview__page">
              <img
                src={PAPERS[previewing].preview}
                alt=""
                style={{
                  objectPosition: PAPERS[previewing].previewFocus,
                  transform: `scale(${PAPERS[previewing].previewZoom})`,
                }}
              />
            </div>
            <p className="paper-preview__bar">
              <span>{PAPERS[previewing].short}</span>
              <span className="paper-preview__hint">
                Click to open PDF
                <ArrowUpRightIcon size={14} weight="bold" />
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="publications__inner">
        <motion.h2
          className="publications__title"
          id="publications-title"
          {...reveal()}
        >
          Publications
          <span className="publications__stars" aria-hidden="true">
            <StarFourIcon
              className="publications__star publications__star--big"
              weight="fill"
            />
            <StarFourIcon
              className="publications__star publications__star--small"
              weight="fill"
            />
          </span>
        </motion.h2>

        <ol className="publications__list">
          {PAPERS.map((paper, index) => (
            <motion.li
              className="paper"
              key={paper.title}
              {...reveal(0.05)}
              {...previewHandlers(index)}
              onClick={(event) => openPdf(event, paper.href)}
            >
              <h3 className="paper__title">
                <a href={paper.href} target="_blank" rel="noreferrer">
                  {paper.title}
                </a>
              </h3>
              <p className="paper__authors">
                {paper.authors.map((author, i) => (
                  <span key={author}>
                    {author === ME ? <strong>{author}</strong> : author}
                    {i < paper.authors.length - 1 && ", "}
                  </span>
                ))}
              </p>
              <p className="paper__venue">
              {paper.venue}
              <span className="paper__citations">{paper.citations} citations</span>
            </p>
              <p className="paper__summary">{withKeyFacts(paper.summary)}</p>
              <p className="paper__links">
                {paper.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Publications;
