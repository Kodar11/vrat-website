import type { CSSProperties } from 'react'
import Seo from '../components/Seo'
import { CONTACT_EMAIL } from '../siteConfig'

const TOPICS = [
  'General support',
  'Privacy questions',
  'Data or privacy concerns',
  'Privacy or data deletion requests',
  'Advertising or consent concerns',
  'Purchase issues or restoring Lifetime',
  'Feedback and ideas',
]

export default function Contact() {
  return (
    <div className="page container">
      <Seo
        title="Contact — Vrat"
        description="Contact the developer of Vrat for support, privacy questions, data deletion requests, purchase or Lifetime access issues, and feedback."
      />

      <div className="contact">
        <header className="contact__intro" data-reveal>
          <span className="eyebrow">Get in touch</span>
          <h1>Contact</h1>
          <a className="email-pill" href={`mailto:${CONTACT_EMAIL}`}>
            <span className="email-pill__icon">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M4 7l8 6 8-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            {CONTACT_EMAIL}
          </a>
        </header>

        <div className="contact__card" data-reveal style={{ '--d': 1 } as CSSProperties}>
          <p className="contact__lead">You can contact the developer of Vrat about:</p>
          <ul className="contact-topics">
            {TOPICS.map((t) => (
              <li key={t}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t}
              </li>
            ))}
          </ul>
          <p className="contact-note">
            For purchase issues, it helps to mention roughly when you bought
            Lifetime. Please don’t send payment card details, backup files, or
            backup PINs — they aren’t needed. Vrat is maintained by an individual developer, so replies may
            take a little time.
          </p>
        </div>
      </div>
    </div>
  )
}
