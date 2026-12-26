import { useState } from "react";
import { StarFourIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { EnvelopeDoodle, PaperPlaneDoodle } from "./Doodles.jsx";
import "./Contact.css";

// The form sends through Web3Forms, the same service the CVGCA site uses. It
// delivers to whichever inbox the access key was created for, which should be
// CONTACT_EMAIL. The key is meant to be public, so it is fine to keep here.
// Until a key is filled in, the form falls back to opening the visitor's own
// mail app with the message addressed to CONTACT_EMAIL.
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "f6d8afa8-5f09-4f46-8143-473294211730";
const CONTACT_EMAIL = "srivatsa.vuddanti@sjsu.edu";

const STATUS_TEXT = {
  sending: "Sending...",
  sent: "Thanks, your message is on its way.",
  mail: "Your mail app should have opened with the message ready to send.",
  failed: `That did not go through. You can email me at ${CONTACT_EMAIL} instead.`,
};

const FIELDS = [
  {
    name: "first_name",
    label: "First Name",
    type: "text",
    autoComplete: "given-name",
  },
  {
    name: "last_name",
    label: "Last Name",
    type: "text",
    autoComplete: "family-name",
  },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
];

const ease = [0.16, 1, 0.3, 1];

function Contact() {
  const reduceMotion = useReducedMotion();
  const [status, setStatus] = useState(null);

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, delay, ease },
  });

  const send = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = `${data.get("first_name")} ${data.get("last_name")}`.trim();
    const subject = `Portfolio message from ${name}`;

    if (!WEB3FORMS_ACCESS_KEY) {
      const body = `${data.get("message")}\n\n${name}\n${data.get("email")}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }

    setStatus("sending");
    data.append("access_key", WEB3FORMS_ACCESS_KEY);
    data.append("subject", subject);
    data.append("from_name", name);
    try {
      const response = await fetch(WEB3FORMS_URL, { method: "POST", body: data });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <PaperPlaneDoodle className="contact__plane" />

      <div className="contact__inner">
        <motion.header className="contact__header" {...reveal()}>
          <h2 className="contact__title" id="contact-title">
            Always Happy to Talk
            <span className="contact__stars" aria-hidden="true">
              <StarFourIcon weight="fill" />
              <StarFourIcon weight="fill" />
            </span>
          </h2>
          <p className="contact__lede">
            Feel free to reach out with any questions.
          </p>
        </motion.header>

        <motion.div className="contact__body" {...reveal(0.05)}>
          <EnvelopeDoodle className="contact__envelope" />

          <div className="contact__card">
            <div className="contact__intro">
              <h3 className="contact__heading">
                Fill out this form and tell me what you have in mind
              </h3>
              <p className="contact__note">
                I usually reply within a few days.
              </p>
            </div>

            <form className="contact__form" onSubmit={send}>
              {FIELDS.map((field) => (
                <input
                  key={field.name}
                  className="contact__field"
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  placeholder={field.label}
                  aria-label={field.label}
                  required
                />
              ))}
              <textarea
                className="contact__field contact__field--message"
                name="message"
                rows={4}
                placeholder="Your Message"
                aria-label="Your Message"
                required
              />
              {/* Left empty by people; Web3Forms drops submissions that tick it. */}
            <input
              className="contact__trap"
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <button
              type="submit"
              className="contact__submit"
              disabled={status === "sending"}
            >
                Send Message
              </button>
              {status && (
              <p className="contact__status" role="status">
                {STATUS_TEXT[status]}
              </p>
            )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
