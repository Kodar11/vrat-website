import LegalPage, { type LegalSection } from '../components/LegalPage'
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED } from '../siteConfig'

const sections: LegalSection[] = [
  {
    id: 'introduction',
    heading: 'Introduction',
    body: (
      <>
        <p>
          This Privacy Policy explains how information is handled when you use
          the Vrat Android app ("Vrat" or the "app") and when you visit this
          website. Vrat is developed and maintained by an individual developer
          ("we", "us").
        </p>
        <p>
          The short version: your Vrat records — promises, workouts, sleep
          logs, and history — are stored on your device, not on servers operated by
          Vrat. Vrat does not require an account. Vrat does use third-party
          services to show ads to free users and to process the optional
          Lifetime purchase, and those services process limited technical and
          transaction information. This policy explains that distinction.
        </p>
      </>
    ),
  },
  {
    id: 'what-vrat-does',
    heading: 'What Vrat Does',
    body: (
      <p>
        Vrat is an app for making and keeping promises to yourself. You can
        also log workouts and sleep, and look back at your history. Vrat is
        free to use with occasional ads. An optional
        one-time Lifetime purchase removes Vrat's ads.
      </p>
    ),
  },
  {
    id: 'information-you-enter',
    heading: 'Information You Enter and Store Locally',
    body: (
      <>
        <p>
          As you use Vrat, you may create information such as:
        </p>
        <ul>
          <li>
            Promises, their small versions, their schedules and history, and
            any personal reasons you choose to add
          </li>
          <li>Reasons you give when a promise was not kept</li>
          <li>Amounts, timers, and notes</li>
          <li>Workouts, activities, and personal records</li>
          <li>Sleep logs, if you choose to record them</li>
          <li>Preferences and settings, such as theme and reminder settings</li>
          <li>Backup-related information</li>
        </ul>
        <p>
          You enter workout and sleep information yourself. It is not used for
          advertising.
        </p>
        <p>
          We refer to this as your <strong>Vrat records</strong>. Your Vrat
          records are stored primarily on your device and are used to provide
          the app's features to you. Vrat does not send your Vrat records to
          servers operated by Vrat, and does not provide them to the
          advertising or purchase services described below.
        </p>
        <p>
          If you choose to share something from the app — for example a share
          card image, an exported report, or a backup file — it
          goes wherever you send it using your device's share options. Vrat
          does not send these files anywhere itself. What happens to them after
          that depends on the destination you chose.
        </p>
        <p>
          <strong>Share with AI</strong> creates a report on your device.
          Nothing is sent until you copy or share it. If you paste the report
          into an AI service, that service's own privacy policy applies.
        </p>
      </>
    ),
  },
  {
    id: 'information-on-device',
    heading: 'Information Stored on Your Device',
    body: (
      <>
        <p>
          Vrat keeps your records in a local database on your device so the app
          can work and your history stays available to you. This database is
          encrypted using SQLCipher. The encryption key is generated randomly
          on your device when Vrat first runs and is kept in Android's secure
          key storage; it is not included in backups and is not sent to us.
          This is designed to help protect your records if someone gains access
          to the app's stored files, but it cannot protect against every risk —
          for example, someone who can unlock and use your device.
        </p>
        <p>
          Vrat also stores a small amount of app state locally, such as your
          settings, whether you have completed onboarding, a cached record of
          whether the Lifetime purchase is active on this device, and the date
          an ad was last shown (used to limit how often ads appear).
        </p>
      </>
    ),
  },
  {
    id: 'backups',
    heading: 'Backups',
    body: (
      <>
        <p>
          You can create a backup of your Vrat records at any time: open
          Profile and choose <strong>Save a backup</strong>. Vrat's backups are
          only created when you ask for one.
        </p>
        <ul>
          <li>
            Backup files are encrypted on your device before you save or share
            them.
          </li>
          <li>
            Each backup is protected by a 6-digit PIN that you choose. The PIN
            is used to derive the backup's encryption key; it is not stored in
            the backup file.
          </li>
          <li>
            You decide where the backup file is saved or sent, using your
            device's share and file options.
          </li>
          <li>
            Vrat does not provide Vrat-hosted cloud backup, and does not upload
            your backup files to Vrat-operated servers.
          </li>
          <li>
            Please remember your backup PIN. If you lose it, the encrypted
            backup may be impossible to open, and we cannot recover it for you.
          </li>
          <li>
            Backups include your Vrat records and portable preferences. They do
            not include the database encryption key, your Lifetime purchase
            status, or data held by the advertising and purchase services.
          </li>
          <li>
            <strong>Restore a backup</strong>, also in Profile, replaces
            everything currently in Vrat with the contents of the backup.
          </li>
          <li>
            You are responsible for keeping important backups, and their PINs,
            safe.
          </li>
        </ul>
        <p>
          Separately from Vrat's backups, Android may include limited app data
          in your phone's own backup if you have turned that on, for example
          settings and scheduled reminders, which can contain the words of a
          promise. That backup is managed by Google under your Google account,
          not by Vrat. Vrat's main database and its encryption key are not
          included. You can manage phone backup in your device settings.
        </p>
      </>
    ),
  },
  {
    id: 'information-processed-by-vrat',
    heading: 'Information Processed by Vrat',
    body: (
      <>
        <p>
          We (the developer) do not operate servers that receive your Vrat
          records, and we do not have an account system. That means we do not
          have access to your promises, workouts, sleep logs, or history.
        </p>
        <p>
          We may receive information that is made available to app developers
          by the third-party services described below — for example, aggregated
          advertising reports from Google AdMob, purchase records through
          RevenueCat and Google Play, and app statistics provided by Google
          Play. We also receive whatever you choose to send us when you contact
          us by email.
        </p>
      </>
    ),
  },
  {
    id: 'third-party-services',
    heading: 'Third-Party Services',
    body: (
      <>
        <p>Vrat uses the following third-party services:</p>
        <ul>
          <li>
            <strong>Google AdMob</strong> — to show ads to free users and to
            measure ad delivery.
          </li>
          <li>
            <strong>RevenueCat</strong> — to manage the Lifetime purchase and
            check whether it is active.
          </li>
          <li>
            <strong>Google Play</strong> — to distribute Vrat and process
            in-app purchases.
          </li>
        </ul>
        <p>
          These services do not receive your Vrat records. They may process
          technical, advertising, or transaction information needed to perform
          their functions, as described in the following sections. Each
          service handles information under its own privacy policy.
        </p>
      </>
    ),
  },
  {
    id: 'advertising',
    heading: 'Advertising and Google AdMob',
    body: (
      <>
        <p>
          If you use the free version of Vrat, you may see ads. Ads are
          provided by Google AdMob using the Google Mobile Ads SDK. Vrat
          intends to keep ads limited: the app is designed to show at most one
          full-screen ad per local calendar day, when the app starts. It is
          designed not to show an ad during the session in which you first set
          up the app, while a workout is in progress, or while a sheet or
          dialog is open. Whether an ad actually appears depends on ad
          availability and your consent choices, so you may not see one every
          day.
        </p>
        <p>
          If you have purchased Lifetime, Vrat does not request or show ads,
          and does not ask for advertising consent.
        </p>
        <p>
          To serve and measure ads, and to help prevent ad fraud, the Google
          Mobile Ads SDK automatically collects certain information from your
          device when ads are requested. Vrat configures the SDK to delay its
          measurement until the consent step described below has been handled.
          According to Google's documentation, the information collected can
          include:
        </p>
        <ul>
          <li>
            Your device's IP address, which may be used to estimate its general
            location.
          </li>
          <li>
            Device identifiers, such as the Android advertising ID and app set
            ID.
          </li>
          <li>
            Interactions with ads and the app, such as app launches, taps, and
            video views.
          </li>
          <li>
            Diagnostic and performance information, such as app launch time and
            SDK performance.
          </li>
        </ul>
        <p>
          This information is sent to Google, is encrypted in transit, and is
          handled under Google's policies. Google may use it for advertising,
          analytics, and fraud prevention. Google's partners and ad networks
          may also be involved in serving ads. Learn more in{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            How Google uses information from apps that use its services
          </a>{' '}
          and the{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>
          .
        </p>
        <h3>Your advertising choices</h3>
        <p>
          Vrat uses Google's User Messaging Platform (UMP) to handle
          advertising consent. Each time the app starts, it asks UMP whether
          consent is required where you are. Where it is (for example, in the
          European Economic Area or the United Kingdom), Google's consent form
          is shown before any ad is requested, and Vrat only requests ads if
          your choices allow it. Whether the ads you see are personalized
          depends on your choices, your region, and Google's policies; Vrat
          does not decide this itself.
        </p>
        <p>
          Where Google requires it, you can change your advertising choices at
          any time in the app: open Profile and tap{' '}
          <strong>Ad privacy choices</strong>, in the About section. This opens
          Google's form again. The option appears only if you use the free
          version and Google's rules require it where you are, and it needs an
          internet connection. If you expect to see it and don't, contact us.
        </p>
        <p>
          On Android, you can also reset or delete your advertising ID and
          manage ad personalization in your device settings. The exact location
          depends on your device. Settings on this website do not change
          advertising preferences in the app or on your device.
        </p>
      </>
    ),
  },
  {
    id: 'revenuecat',
    heading: 'Purchases and RevenueCat',
    body: (
      <>
        <p>
          Vrat uses RevenueCat to manage the optional Lifetime purchase and to
          check whether it is active on your device.
        </p>
        <ul>
          <li>
            Vrat does not require a Vrat account. RevenueCat assigns an
            anonymous, randomly generated identifier to the app installation;
            Vrat does not send your name, email address, or other contact
            details to RevenueCat, and does not attach custom attributes to
            that identifier.
          </li>
          <li>
            RevenueCat processes purchase-related information, such as purchase
            history and the Google Play purchase details needed to validate a
            purchase, along with basic technical information needed to operate
            its service, such as basic device and app information.
          </li>
          <li>
            Vrat asks RevenueCat whether the Lifetime entitlement is active and
            keeps a cached copy of the answer on your device, so the app still
            knows your status if RevenueCat cannot be reached.
          </li>
          <li>
            The app's <strong>Restore purchase</strong> option asks RevenueCat
            and Google Play to look up a previous Lifetime purchase made with
            the Google Play account on your device.
          </li>
          <li>
            RevenueCat is not used to store your promises, workouts, sleep logs, or
            other Vrat records, and Vrat does not send them to RevenueCat.
          </li>
        </ul>
        <p>
          See the{' '}
          <a
            href="https://www.revenuecat.com/privacy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            RevenueCat Privacy Policy
          </a>{' '}
          for details.
        </p>
      </>
    ),
  },
  {
    id: 'google-play-billing',
    heading: 'Google Play Billing',
    body: (
      <>
        <ul>
          <li>The Lifetime purchase is processed by Google Play.</li>
          <li>
            Google Play determines and displays the price, including any
            applicable taxes, before you confirm the purchase.
          </li>
          <li>
            Your payment details are handled by Google Play. Vrat does not
            receive or store your card or other payment credentials.
          </li>
          <li>
            Vrat receives only the information needed to determine whether
            Lifetime has been purchased.
          </li>
          <li>
            If you reinstall Vrat or change devices, you can use Restore
            purchase in the app to restore Lifetime, using the Google Play
            account you bought it with.
          </li>
          <li>
            Purchases, refunds, and payment disputes are handled under Google
            Play's processes and policies.
          </li>
        </ul>
        <p>
          Google Play's handling of your information is described in the{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: 'permissions',
    heading: 'Permissions',
    body: (
      <>
        <p>
          Vrat requests permissions only where needed for a feature. These may
          include:
        </p>
        <ul>
          <li>
            <strong>Internet access</strong> — used for ads and purchase
            processing.
          </li>
          <li>
            <strong>Notifications</strong> — for reminders you set up. Vrat's
            reminders are scheduled on your device.
          </li>
          <li>
            <strong>Photos / media storage</strong> — to save share card images
            to your photo library when you ask it to.
          </li>
          <li>
            <strong>Advertising ID</strong> — used by the Google Mobile Ads SDK,
            as described above.
          </li>
        </ul>
        <p>
          You can review and change app permissions at any time in your
          device's settings.
        </p>
      </>
    ),
  },
  {
    id: 'reminders',
    heading: 'Reminders and Notifications',
    body: (
      <>
        <p>
          Reminders are optional and are scheduled on your device. A reminder can
          show the words of your promise and, if you added one, your personal
          reason. Depending on your phone's settings, this may be visible on
          your lock screen. You can turn reminders off in Vrat or hide
          notification content in your phone's settings.
        </p>
      </>
    ),
  },
  {
    id: 'internet',
    heading: 'Internet Connectivity',
    body: (
      <>
        <p>
          The app is designed so that core personal records do not require a
          Vrat cloud account. Your Vrat records are read from and written to
          your device.
        </p>
        <p>However, network access is used for:</p>
        <ul>
          <li>Loading and displaying ads (free version).</li>
          <li>Purchasing, validating, and restoring the Lifetime purchase.</li>
          <li>The operation of the third-party services described above.</li>
        </ul>
        <p>
          Some of these functions will not work without a connection.
        </p>
      </>
    ),
  },
  {
    id: 'how-information-is-used',
    heading: 'How Information Is Used',
    body: (
      <ul>
        <li>
          <strong>Your Vrat records</strong> are used on your device to provide
          the app's features.
        </li>
        <li>
          <strong>Advertising information</strong> is used by Google AdMob to
          serve and measure ads and to help prevent fraud.
        </li>
        <li>
          <strong>Purchase information</strong> is used by Google Play and
          RevenueCat to process, validate, and restore the Lifetime purchase.
        </li>
        <li>
          <strong>Emails you send us</strong> are used to respond to you.
        </li>
      </ul>
    ),
  },
  {
    id: 'data-sharing',
    heading: 'Data Sharing',
    body: (
      <>
        <p>
          We do not sell your Vrat personal records, and we do not share them
          with advertisers or other third parties.
        </p>
        <p>It helps to think of the information in four groups:</p>
        <ul>
          <li>
            <strong>Your Vrat records</strong> — stored primarily on your
            device. Vrat does not send them to its own servers, AdMob, or
            RevenueCat. They leave your device when you choose to copy, share,
            or save something, and limited app data may be included in your
            phone's own backup if you have turned that on (see Backups).
          </li>
          <li>
            <strong>Technical information</strong> — processed by the
            third-party SDKs in the app so they can operate.
          </li>
          <li>
            <strong>Advertising information</strong> — such as device
            identifiers and ad interactions, processed by Google AdMob for free
            users.
          </li>
          <li>
            <strong>Transaction and entitlement information</strong> —
            processed by Google Play and RevenueCat for the Lifetime purchase.
          </li>
        </ul>
        <p>
          The third-party services built into the app receive the information
          they need to do their jobs, as described above:
        </p>
        <ul>
          <li>Advertising (Google AdMob).</li>
          <li>Fraud prevention (Google AdMob).</li>
          <li>Purchase processing (Google Play).</li>
          <li>Entitlement validation (RevenueCat).</li>
          <li>Technical operation of those services.</li>
        </ul>
        <p>
          We may also disclose information if required by law, though we
          generally do not hold your Vrat records to disclose.
        </p>
      </>
    ),
  },
  {
    id: 'international-processing',
    heading: 'International Processing',
    body: (
      <>
        <p>
          Google and RevenueCat may process information in countries other than
          yours. Their privacy policies explain the safeguards they use.
        </p>
      </>
    ),
  },
  {
    id: 'data-security',
    heading: 'Data Security',
    body: (
      <>
        <p>
          Vrat uses measures designed to help protect your information,
          including an encrypted local database and PIN-protected, encrypted
          backup files. The third-party services described above encrypt the
          information they transmit.
        </p>
        <p>
          No method of storage or transmission is completely secure, and we
          cannot guarantee absolute security. You play an important part too —
          for example, by using a screen lock on your device and keeping your
          backup PIN private.
        </p>
      </>
    ),
  },
  {
    id: 'data-retention',
    heading: 'Data Retention',
    body: (
      <ul>
        <li>
          <strong>Vrat records on your device</strong> remain until you delete
          them, clear the app's data, or uninstall the app.
        </li>
        <li>
          <strong>Backup files</strong> remain wherever you saved them until
          you delete them.
        </li>
        <li>
          <strong>Advertising information</strong> is retained by Google
          according to its own policies.
        </li>
        <li>
          <strong>Purchase and entitlement information</strong> is retained by
          RevenueCat and Google Play according to their own policies and
          applicable legal requirements, including after you uninstall Vrat.
          This is what allows a Lifetime purchase to be restored later.
        </li>
        <li>
          <strong>Emails you send us</strong> are kept in our email account for
          as long as needed to respond and to keep a record of support
          conversations.
        </li>
      </ul>
    ),
  },
  {
    id: 'data-deletion',
    heading: 'Data Deletion',
    body: (
      <>
        <p>You control deletion of your Vrat records:</p>
        <ul>
          <li>Delete individual entries within the app.</li>
          <li>
            Clear the app's storage in your device settings, which removes all
            local Vrat records.
          </li>
          <li>Uninstall the app, which also removes its local data.</li>
          <li>
            Delete any backup files from wherever you stored them — Vrat cannot
            do this for you.
          </li>
          <li>
            If your phone's own backup is turned on, manage or delete that
            backup in your device settings.
          </li>
        </ul>
        <p>
          Removing local data, or uninstalling Vrat, does not remove
          information held by third-party services, and we cannot delete
          information from systems we do not control. In particular:
        </p>
        <ul>
          <li>
            <strong>Advertising:</strong> you can reset or delete your Android
            advertising ID and manage ad personalization in your device
            settings.
          </li>
          <li>
            <strong>RevenueCat:</strong> you can contact us about
            purchase-related information held by RevenueCat, and we will help
            where the service allows it. Because Vrat has no accounts, please
            tell us roughly when you made the purchase.
          </li>
          <li>
            <strong>Google Play:</strong> transaction records are held by
            Google and are subject to Google's policies. Uninstalling Vrat does
            not cancel or remove a Lifetime purchase.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'childrens-privacy',
    heading: "Children's Privacy",
    body: (
      <p>
        Vrat is not directed to children under 13, and we do not knowingly
        collect personal information from children. Because the free version
        shows ads, Vrat is not intended for young children. If you believe a
        child has used Vrat in a way that raises a concern, please contact us.
      </p>
    ),
  },
  {
    id: 'your-choices',
    heading: 'Your Choices and Controls',
    body: (
      <ul>
        <li>Use Vrat without creating an account.</li>
        <li>Create, keep, or delete encrypted backups whenever you choose.</li>
        <li>Delete your local records at any time (see Data Deletion).</li>
        <li>
          Manage ad personalization and your advertising ID in your device
          settings.
        </li>
        <li>
          Change your advertising choices in the app under Profile → Ad privacy
          choices, where available.
        </li>
        <li>
          Turn reminders off in Vrat, or hide notification content in your
          phone's settings.
        </li>
        <li>Remove Vrat's ads with the one-time Lifetime purchase.</li>
        <li>Manage app permissions in your device settings.</li>
      </ul>
    ),
  },
  {
    id: 'your-privacy-rights',
    heading: 'Your Privacy Rights',
    body: (
      <>
        <p>
          Depending on where you live, you may have the right to ask for access
          to, correction of, or deletion of personal information, to object to
          or restrict its use, to withdraw consent, or to complain to your
          local data protection authority. Your Vrat records are on your
          device, so you can view and delete them yourself. For information we
          hold, such as emails you sent us, or for help with purchase
          information held by RevenueCat, contact us. We may need to confirm
          that a request comes from you. Google also provides its own tools for
          information it holds.
        </p>
        <p>
          Where the law requires a legal basis, we rely on your consent for
          advertising where consent is required, on providing the purchase you
          asked for, on our legitimate interest in answering messages and
          keeping the app working, and on legal obligations.
        </p>
        <p>
          Some laws treat sharing device identifiers for personalized advertising
          as a "sale" or "sharing" of personal information. You can limit this
          using the advertising choices described above.
        </p>
      </>
    ),
  },
  {
    id: 'this-website',
    heading: 'This Website',
    body: (
      <>
        <p>
          This website has no accounts, forms, advertising or analytics added by
          us. It is hosted by Vercel and loads its font from Google Fonts.
          These providers receive basic technical information, such as your IP
          address and browser type, in order to deliver the site.
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    heading: 'Changes to This Privacy Policy',
    body: (
      <p>
        We may update this Privacy Policy when the app changes or to reflect
        legal requirements. When we do, we will update the "Last updated" date
        at the top of this page. Please review it from time to time.
      </p>
    ),
  },
  {
    id: 'contact',
    heading: 'Contact',
    body: (
      <>
        <p>
          Contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{' '}
          for:
        </p>
        <ul>
          <li>General support.</li>
          <li>Questions about this Privacy Policy.</li>
          <li>Concerns about your data.</li>
          <li>Privacy or data deletion requests.</li>
          <li>Advertising or consent concerns.</li>
          <li>Purchase issues, or help restoring Lifetime.</li>
        </ul>
        <p>
          Please don't send payment card details, backup PINs, or backup files
          — we don't need them.
        </p>
      </>
    ),
  },
]

export default function Privacy() {
  return (
    <LegalPage
      seoTitle="Privacy Policy — Vrat"
      seoDescription="How the Vrat app and this website handle your information: promises, workouts and sleep logs stored in an encrypted database on your device, no Vrat account, and the third-party services used for ads (Google AdMob) and purchases (RevenueCat, Google Play)."
      title="Privacy Policy"
      lastUpdated={LEGAL_LAST_UPDATED}
      intro={
        <p>
          Vrat is local-first: your records are stored primarily on your
          device, and there is no Vrat account. This policy explains that, and the limited
          information processed by the services Vrat uses for ads and
          purchases. It covers both the Vrat app and this website.
        </p>
      }
      sections={sections}
    />
  )
}
