/**
 * Illustrative product visuals, drawn in HTML/CSS after the Vrat app: a
 * promise card with its moment and actions, the small version for hard days,
 * workout set rows, the map of days kept and the bottom tab bar. They use
 * sample entries, so every one is marked decorative with a plain-language
 * label for screen readers.
 */
import type { CSSProperties } from 'react'

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12l4 4 10-10"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function PromiseCard({ when, text, meta }: { when: string; text: string; meta: string }) {
  return (
    <div className="ui-promise">
      <p className="ui-promise__when">{when}</p>
      <p className="ui-promise__text">{text}</p>
      <p className="ui-promise__meta">
        <ClockIcon />
        {meta}
      </p>
    </div>
  )
}

/* Deterministic sample pattern for the map of days kept. */
function keptDays(weeks: number): boolean[][] {
  let seed = 7
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  return Array.from({ length: weeks }, () =>
    Array.from({ length: 7 }, () => rand() < 0.68),
  )
}

/** Map of days kept: 13 columns of weeks, 7 rows of days. */
function DaysKeptMap({ animate = false }: { animate?: boolean }) {
  return (
    <div className={`ui-heat${animate ? ' ui-heat--animate' : ''}`}>
      {keptDays(13).map((week, w) =>
        week.map((kept, d) => (
          <span
            key={`${w}-${d}`}
            className={`ui-heat__cell${kept ? ' is-kept' : ''}`}
            style={{ '--i': w } as CSSProperties}
          />
        )),
      )}
    </div>
  )
}

function TabIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const TABS = [
  { label: 'Today', d: 'M22 12h-4l-3 9L9 3l-3 9H2' },
  { label: 'Promises', d: 'M5 12l4 4 10-10' },
  { label: 'Workout', d: 'M6.5 6.5l11 11M4 9l2-2m14 8l-2 2M8 4l2 2M14 18l2 2' },
  { label: 'Profile', d: 'M12 12a4 4 0 100-8 4 4 0 000 8zM5 20a7 7 0 0114 0' },
]

/** Phone-framed glimpse of Vrat, used in the hero. */
export function PhonePreview() {
  return (
    <div className="phone">
      <div className="phone__screen">
        <div className="phone__status">
          <span>9:41</span>
          <span className="phone__notch" />
          <span className="phone__signal" />
        </div>

        <div className="phone__head">
          <p className="phone__eyebrow">Today</p>
          <p className="phone__title">Your promise</p>
        </div>

        <div className="ui-promise">
          <p className="ui-promise__when">After dinner</p>
          <p className="ui-promise__text">Walk for 30 minutes</p>
          <div className="ui-actions">
            <span className="ui-action ui-action--primary">I did it</span>
            <span className="ui-action">Make it smaller</span>
            <span className="ui-action">Not today</span>
          </div>
        </div>

        <div className="ui-card phone__heat">
          <div className="ui-card__row">
            <p className="ui-card__label">Days kept</p>
            <p className="ui-card__value">13 weeks</p>
          </div>
          <DaysKeptMap animate />
        </div>

        <div className="phone__tabs">
          {TABS.map((t, i) => (
            <span key={t.label} className={i === 0 ? 'is-active' : undefined}>
              <TabIcon d={t.d} />
              {t.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Promise feature visual: what, when, which days and for how long. */
export function PromiseStack() {
  return (
    <div className="ui-stack">
      <PromiseCard when="After dinner" text="Walk for 30 minutes" meta="Every day · 7 days" />
      <PromiseCard when="After morning coffee" text="Read 10 pages" meta="Weekdays · 14 days" />
      <PromiseCard when="After waking up" text="Stretch for 10 minutes" meta="Every day · 3 days" />
    </div>
  )
}

/** Hard-day visual: a promise next to its small version. */
export function SmallVersion() {
  return (
    <div className="ui-card ui-small">
      <p className="ui-card__label">Your promise</p>
      <p className="ui-card__title">Walk for 30 minutes</p>
      <div className="ui-small__row">
        <div>
          <p className="ui-card__label">On a hard day</p>
          <p className="ui-card__title">Walk for 5 minutes</p>
        </div>
        <span className="ui-badge">
          <CheckIcon />
          Kept
        </span>
      </div>
    </div>
  )
}

/** Stats visual: the 13-week map beside a few sample totals. */
export function StatsCard() {
  const stats = [
    ['Kept this month', '24'],
    ['Workout days', '9'],
    ['Average sleep', '7 h 20 min'],
  ]
  return (
    <div className="ui-card ui-stats">
      <div className="ui-stats__map">
        <div className="ui-card__row">
          <p className="ui-card__label">Days kept</p>
          <p className="ui-card__value">13 weeks</p>
        </div>
        <DaysKeptMap />
      </div>
      <ul>
        {stats.map(([label, value]) => (
          <li key={label}>
            <span className="ui-card__label">{label}</span>
            <span className="ui-card__title">{value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Workout feature visual: one exercise with logged sets. */
export function WorkoutCard() {
  const sets = [
    { n: 1, w: '60 kg', r: '8', done: true },
    { n: 2, w: '60 kg', r: '8', done: true },
    { n: 3, w: '62.5 kg', r: '6', done: false },
  ]
  return (
    <div className="ui-card ui-workout">
      <div className="ui-card__row">
        <p className="ui-card__title">Squat</p>
        <p className="ui-card__value">3 sets</p>
      </div>
      <ul>
        {sets.map((s) => (
          <li key={s.n} className={s.done ? 'is-done' : undefined}>
            <span className="ui-workout__n">{s.n}</span>
            <span>{s.w}</span>
            <span className="ui-workout__x">×</span>
            <span>{s.r}</span>
            <span className="ui-workout__check">{s.done && <CheckIcon />}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
