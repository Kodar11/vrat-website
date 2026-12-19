import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Logo from '../components/Logo'
import PlayLink from '../components/PlayLink'
import { CONTACT_EMAIL } from '../siteConfig'
import {
  PhonePreview,
  PromiseStack,
  SmallVersion,
  StatsCard,
  WorkoutCard,
} from '../components/AppVisuals'

const FEATURES = {
  promises: {
    title: 'Promises',
    body: 'Choose what you will do, what it comes after, which days, and for how long: 3, 7 or 14 days.',
  },
  hardDays: {
    title: 'Hard days',
    body: 'Give a promise a small version. Doing the small version still counts as kept.',
  },
  workouts: {
    title: 'Workouts',
    body: 'Log strength, timed holds, yoga and stretching, cardio, sports or classes, and see your personal records.',
  },
  stats: {
    title: 'Stats',
    body: 'See promises kept this month, time given, active days, workout days, average sleep, and a map of days kept.',
  },
}

const STEPS = [
  {
    title: 'Make a promise',
    body: 'Pick one thing to do, after something you already do.',
  },
  {
    title: 'Keep it, or make it smaller',
    body: 'On a hard day, the small version still counts.',
  },
  {
    title: 'Come back after a miss',
    body: 'No streak resets to zero. Just carry on.',
  },
  {
    title: 'Make it bigger',
    body: 'When the days are over, grow it, repeat it, shrink it, or let it go.',
  },
]

const NOT_BUILT_AROUND = [
  'Social feeds',
  'Followers',
  'Public accountability',
  'Endless notifications',
  'Attention loops',
]

const BUILT_AROUND = ['Personal', 'Focused', 'Private', 'Intentional']

const PLANS = [
  {
    name: 'Free',
    note: 'Use Vrat for as long as you like.',
    items: [
      'Every Vrat feature',
      'Local-first data',
      'Encrypted backups',
      'No account required',
      'At most one full-screen ad per day',
    ],
  },
  {
    name: 'Lifetime',
    note: 'A one-time purchase through Google Play.',
    items: [
      'Everything in Free',
      'No Vrat advertisements',
      'One-time purchase',
      'No recurring subscription',
    ],
  },
]

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: 'What is a promise in Vrat?',
    a: (
      <p>
        A promise is one thing you decide to do, after something you already
        do, such as dinner. You choose which days it applies to and whether it
        lasts 3, 7 or 14 days. You can also add a small version for hard days
        and a personal reason.
      </p>
    ),
  },
  {
    q: 'What if I have a hard day?',
    a: (
      <p>
        Choose Make it smaller and do the small version of your promise. It
        still counts as kept. You can also choose Not today.
      </p>
    ),
  },
  {
    q: 'What happens if I miss a day?',
    a: (
      <p>
        You simply come back. No streak resets to zero, and there is no score.
      </p>
    ),
  },
  {
    q: 'Can I have more than one promise?',
    a: <p>Yes. One promise is in focus at a time.</p>,
  },
  {
    q: 'Can I use Vrat to build habits?',
    a: (
      <p>
        Yes. Each one is a promise. When its days are over, you can repeat it,
        make it bigger, make it smaller, or let it go.
      </p>
    ),
  },
  {
    q: 'What kinds of workouts can I log?',
    a: (
      <p>
        Strength, timed holds, yoga and stretching, cardio, and sports or
        classes, with personal records. You can also log sleep. You enter all
        of this yourself: Vrat does not track GPS, heart rate, calories, or
        diet.
      </p>
    ),
  },
  {
    q: 'Do I need an account or internet?',
    a: (
      <p>
        You don't need an account. Promises, workouts, and sleep logs work
        offline. Ads and purchases need an internet connection.
      </p>
    ),
  },
  {
    q: 'Can I turn reminders off?',
    a: (
      <p>
        Yes. Reminders are optional and scheduled on your device. You can turn
        them off in Vrat. Some can be answered straight from the notification.
      </p>
    ),
  },
  {
    q: 'Is Vrat available on iPhone?',
    a: <p>Vrat is currently for Android.</p>,
  },
  {
    q: 'Is Vrat free?',
    a: (
      <p>
        Yes. Vrat is free to download and use. Every feature is free, with no
        time limit.
      </p>
    ),
  },
  {
    q: 'Does Vrat show advertisements?',
    a: <p>The free version may show ads, provided by Google AdMob.</p>,
  },
  {
    q: 'How often might I see an ad?',
    a: (
      <p>
        Vrat is designed to show at most one full-screen ad per day, when the
        app starts — never during your first setup, while a workout is in
        progress, or while a sheet is open. Depending on ad availability and
        your consent choices, you may not see one every day.
      </p>
    ),
  },
  {
    q: 'How do I change my ad choices?',
    a: (
      <p>
        Where Google requires it, open Profile and tap Ad privacy choices in
        the About section. The option appears only in the free version, and it
        needs an internet connection. You can also manage ad personalization
        and your advertising ID in your device settings.{' '}
        <Link to="/privacy#advertising" className="link">
          More in the Privacy Policy
        </Link>
        .
      </p>
    ),
  },
  {
    q: 'Can I remove advertisements?',
    a: (
      <p>
        Yes. A one-time Lifetime purchase through Google Play removes Vrat's
        ads. Everything else stays the same.
      </p>
    ),
  },
  {
    q: 'Is Lifetime a subscription?',
    a: <p>No. It is a single payment with no renewals or recurring charges.</p>,
  },
  {
    q: 'How does the Lifetime purchase work?',
    a: (
      <p>
        Tap Remove ads in Profile. Google Play shows the price and handles
        the payment; Vrat never sees your card details. Once Google Play
        confirms the purchase, ads stop.
      </p>
    ),
  },
  {
    q: 'What happens if I reinstall Vrat?',
    a: (
      <p>
        Your records are stored only on your device, so uninstalling removes
        them. To bring them back, use Restore a backup in Profile with a backup
        you made earlier and its PIN. Your Lifetime purchase is not lost: use
        Restore purchase to get it back.
      </p>
    ),
  },
  {
    q: 'How do I back up or move to a new phone?',
    a: (
      <p>
        In Profile, tap Save a backup and choose a 6-digit PIN. Keep the
        encrypted file somewhere you can reach from the new phone. Install Vrat
        there, then tap Restore a backup in Profile. Restoring replaces
        everything currently in Vrat on that phone.
      </p>
    ),
  },
  {
    q: 'What if I forget my backup PIN?',
    a: (
      <p>
        It cannot be recovered, and the backup cannot be opened without it.
        Please keep the PIN somewhere safe. If you still have Vrat on your
        phone, you can save a new backup with a new PIN.
      </p>
    ),
  },
  {
    q: 'Can I restore my purchase?',
    a: (
      <p>
        Yes. Use Restore purchase in the app while signed in to the Google Play
        account you bought Lifetime with. An internet connection is needed.
      </p>
    ),
  },
  {
    q: 'Does Vrat upload my promises or workouts?',
    a: (
      <>
        <p>
          No. Your promises, workouts, sleep logs, and history are kept in an
          encrypted database on your device. Vrat does not send them to its own
          servers, AdMob, or RevenueCat. They leave your device when you choose
          to copy, share, or save something, such as a report or a backup.
        </p>
        <p>
          Separately, if you have turned on your phone's own backup, Android
          may include limited app data in it, such as settings and scheduled
          reminders, which can contain the words of a promise. Google manages
          that backup under your Google account. Vrat's main database and its
          encryption key are not included.
        </p>
      </>
    ),
  },
  {
    q: 'How does Share with AI work?',
    a: (
      <p>
        Vrat creates a report on your device. Nothing is sent until you copy or
        share it. If you paste it into an AI service, that service's own privacy
        policy applies, so check the report first.
      </p>
    ),
  },
  {
    q: 'What information do AdMob and RevenueCat process?',
    a: (
      <p>
        For free users, AdMob processes information such as device identifiers
        (including the advertising ID), IP address, ad interactions, and
        diagnostics, to serve and measure ads. RevenueCat processes an
        anonymous app identifier and purchase details to confirm Lifetime.{' '}
        <Link to="/privacy#third-party-services" className="link">
          Details in the Privacy Policy
        </Link>
        .
      </p>
    ),
  },
  {
    q: 'How can I delete my personal records?',
    a: (
      <p>
        Delete entries in the app, clear Vrat's storage in your device
        settings, or uninstall the app. Backup files you saved elsewhere need
        to be deleted from wherever you put them.
      </p>
    ),
  },
  {
    q: 'How can I contact support?',
    a: (
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or see
        the <Link to="/contact" className="link">Contact page</Link>.
      </p>
    ),
  },
]

const CONTROLS = [
  {
    title: 'Local-first storage',
    body: 'Records are kept on your device.',
    icon: 'M5 4h14v16H5zM9 18h6',
  },
  {
    title: 'Encrypted database',
    body: 'Designed to help protect data at rest.',
    icon: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  },
  {
    title: 'Encrypted backups',
    body: 'Backup files are encrypted.',
    icon: 'M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8zM14 3v5h5M9.5 14.5h5v4h-5zM10.5 14.5V13a1.5 1.5 0 013 0v1.5',
  },
  {
    title: 'PIN-protected',
    body: 'Each backup uses a PIN you choose.',
    icon: 'M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 017 0v3',
  },
  {
    title: 'Export your data',
    body: 'Create a backup file whenever you want.',
    icon: 'M12 15V4m0 0L8 8m4-4l4 4M5 14v5h14v-5',
  },
  {
    title: 'Delete your data',
    body: 'Remove entries, clear app data, or uninstall.',
    icon: 'M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13',
  },
]

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12l4 4 10-10"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Feature({
  title,
  body,
  visual,
  className = '',
  delay = 0,
}: {
  title: string
  body: string
  visual: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <article
      className={`feature ${className}`}
      data-reveal
      style={{ '--d': delay } as CSSProperties}
    >
      <div className="feature__copy">
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
      <div className="feature__visual" aria-hidden="true">
        {visual}
      </div>
    </article>
  )
}

/** Where Vrat data lives — a plain diagram of the local-first model. */
function DataDiagram() {
  return (
    <figure className="diagram" data-reveal style={{ '--d': 1 } as CSSProperties}>
      <figcaption className="sr-only">
        Your promises, workouts, and sleep logs are stored on your device in an
        encrypted database. When you want a copy, you create an encrypted
        backup protected by a PIN you choose, and you decide where that file is
        kept. There is no Vrat account and no Vrat-operated cloud.
      </figcaption>

      <div className="diagram__device" aria-hidden="true">
        <p className="diagram__label">Your device</p>
        <div className="diagram__db">
          <span className="diagram__icon">
            <Icon d="M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 017 0v3" />
          </span>
          <div>
            <p className="diagram__title">Encrypted database</p>
            <p className="diagram__sub">Promises · Workouts · Sleep</p>
          </div>
        </div>
      </div>

      <div className="diagram__flow" aria-hidden="true">
        <span className="diagram__line" />
        <span className="diagram__flowlabel">When you want a copy</span>
      </div>

      <div className="diagram__backup" aria-hidden="true">
        <span className="diagram__icon">
          <Icon d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8zM14 3v5h5" />
        </span>
        <div>
          <p className="diagram__title">Encrypted backup</p>
          <p className="diagram__sub">PIN you choose · Kept where you decide</p>
        </div>
      </div>

      <ul className="diagram__none" aria-hidden="true">
        <li>No Vrat account</li>
        <li>No Vrat-operated cloud</li>
      </ul>
    </figure>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        title="Vrat — Make a promise. Keep it. Make it bigger."
        description="Vrat is a calm Android app for making and keeping promises to yourself, with workout and sleep logging. No account needed. Free with occasional ads; a one-time purchase removes them."
      />

      {/* Hero */}
      <section className="hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="hero__brand hero__enter" style={{ '--d': 0 } as CSSProperties}>
              <Logo className="hero__mark" alt="Vrat logo" />
              <span>Vrat</span>
            </p>
            <h1 className="hero__enter" style={{ '--d': 1 } as CSSProperties}>
              Make a promise. <br />
              Keep it. <br />
              Make it bigger.
            </h1>
            <p className="hero__lede hero__enter" style={{ '--d': 2 } as CSSProperties}>
              Vrat is a quiet Android app for keeping promises to yourself.
              Start small, make it smaller on a hard day, and come back after a
              miss. No account needed — your records are stored on your device.
            </p>
            <div className="hero__actions hero__enter" style={{ '--d': 3 } as CSSProperties}>
              <PlayLink className="btn btn--primary btn--lg" />
              <a href="#how-it-works" className="btn btn--ghost btn--lg">
                Learn how Vrat works
              </a>
            </div>
            <p className="hero__sub hero__enter" style={{ '--d': 4 } as CSSProperties}>
              <Link to="/privacy" className="link">
                How Vrat handles your data
              </Link>
            </p>
          </div>

          <div
            className="hero__visual"
            role="img"
            aria-label="Illustration of the Vrat app: a promise to walk for 30 minutes after dinner, with the choices I did it, Make it smaller and Not today, and a 13-week map of days kept."
          >
            <div className="hero__phone">
              <PhonePreview />
            </div>
            <div className="hero__float" aria-hidden="true">
              <SmallVersion />
            </div>
          </div>
        </div>
      </section>

      {/* What is Vrat */}
      <section className="section" id="what-is-vrat">
        <div className="container">
          <div className="section__head section__head--split" data-reveal>
            <div>
              <span className="eyebrow">What is Vrat</span>
              <h2>A quiet way to keep your word to yourself</h2>
            </div>
            <p>
              In Vrat, everything is a promise: one clear thing you will do,
              and when. Workouts, sleep, and simple stats sit alongside it, in
              one calm, personal space.
            </p>
          </div>

          <div className="bento">
            <Feature
              {...FEATURES.promises}
              className="feature--wide feature--row"
              visual={<PromiseStack />}
            />
            <Feature {...FEATURES.hardDays} delay={1} visual={<SmallVersion />} />
            <Feature {...FEATURES.workouts} visual={<WorkoutCard />} />
            <Feature
              {...FEATURES.stats}
              className="feature--wide feature--row"
              delay={1}
              visual={<StatsCard />}
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--anchor" id="how-it-works">
        <div className="container">
          <div className="section__head section__head--center" data-reveal>
            <span className="eyebrow">How it works</span>
            <h2>Four simple steps, repeated</h2>
          </div>

          <ol className="steps" data-reveal>
            {STEPS.map((s, i) => (
              <li className="step" key={s.title} style={{ '--i': i } as CSSProperties}>
                <span className="step__num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why Vrat */}
      <section className="section">
        <div className="container why">
          <div className="why__head" data-reveal>
            <span className="eyebrow">Why Vrat</span>
            <h2>Built for you, not for an audience</h2>
            <p>
              Keeping your word to yourself is personal. Vrat is designed to
              stay out of the way and let you focus on following through.
            </p>
          </div>

          <div className="contrast" data-reveal style={{ '--d': 1 } as CSSProperties}>
            <div className="contrast__col contrast__col--muted">
              <h3>Vrat isn’t built around</h3>
              <ul>
                {NOT_BUILT_AROUND.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="contrast__col">
              <h3>Instead, it’s</h3>
              <ul>
                {BUILT_AROUND.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy / local-first + security & control */}
      <section className="band" id="privacy-approach">
        <div className="container">
          <div className="privacy">
            <div className="privacy__copy" data-reveal>
              <span className="eyebrow">Private by design</span>
              <h2>Your records stay with you</h2>
              <p>
                There is no Vrat account and nothing to sign in to. Your promises,
                workouts, and sleep logs are stored on your device in an encrypted
                database — not in a Vrat-operated cloud. When you want a copy, you
                create an encrypted backup protected by a PIN you choose, and you
                decide where that file is kept.
              </p>
              <div className="callout">
                <p>
                  Vrat does not send your records to its own servers, AdMob, or
                  RevenueCat. If you use your phone's own backup, Android may
                  include limited app data in it, such as settings and
                  scheduled reminders. Vrat also uses third-party services for advertising and purchase
                  processing; those services may process limited information
                  required for those functions.{' '}
                  <Link to="/privacy" className="link">
                    Read the Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>

            <DataDiagram />
          </div>

          <div className="controls-wrap">
            <div className="section__head section__head--split" data-reveal>
              <div>
                <span className="eyebrow">Security &amp; control</span>
                <h2>Your data, under your control</h2>
              </div>
              <p>
                Vrat is designed to help protect your records and to keep you in
                charge of them.
              </p>
            </div>

            <ul className="controls">
              {CONTROLS.map((c, i) => (
                <li key={c.title} data-reveal style={{ '--d': i % 3 } as CSSProperties}>
                  <span className="controls__icon">
                    <Icon d={c.icon} />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Free vs Lifetime */}
      <section className="section section--flush">
        <div className="container">
          <div className="section__head section__head--center" data-reveal>
            <span className="eyebrow">Pricing</span>
            <h2>Free to use. Ad-free when you want it.</h2>
            <p>
              Use Vrat for free, for as long as you want. Free users may see
              occasional ads. A one-time lifetime purchase removes them.
            </p>
          </div>

          <div className="plans">
            {PLANS.map((p, i) => (
              <div
                className={`plan${i === 1 ? ' plan--lifetime' : ''}`}
                key={p.name}
                data-reveal
                style={{ '--d': i } as CSSProperties}
              >
                <div className="plan__head">
                  <h3>{p.name}</h3>
                  <p className="plan__note">{p.note}</p>
                </div>
                <ul>
                  {p.items.map((item) => (
                    <li key={item}>
                      <Check />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="plans__foot">
            The Lifetime price is shown in Google Play before you buy. Restore
            it any time with the same Google Play account.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--flush" id="faq">
        <div className="container">
          <div className="section__head section__head--center" data-reveal>
            <span className="eyebrow">FAQ</span>
            <h2>Common questions</h2>
          </div>

          <div className="faq" data-reveal>
            {FAQ.map((item) => (
              <details className="faq__item" key={item.q}>
                <summary>
                  <span>{item.q}</span>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M6 9l6 6 6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>
                <div className="faq__answer">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA + closing */}
      <section className="section section--flush">
        <div className="container">
          <div className="cta" data-reveal>
            <div className="cta__glow" aria-hidden="true" />
            <Logo className="cta__mark" />
            <h2>Start keeping your word</h2>
            <p>Vrat is available for Android. Free to download and use.</p>
            <PlayLink className="btn btn--primary btn--lg" />
          </div>

          <div className="closing" data-reveal>
            <h2 className="closing__title">Your commitments are personal.</h2>
            <p>Vrat should feel the same way.</p>
            <div className="closing__links">
              <Link to="/privacy" className="link">Privacy Policy</Link>
              <Link to="/terms" className="link">Terms of Service</Link>
              <Link to="/contact" className="link">Contact</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
