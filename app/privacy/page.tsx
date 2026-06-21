function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100 text-2xl sm:text-3xl">
        {title}
      </h2>
      <div className="font-sans-regular text-zinc-700 dark:text-zinc-300 leading-relaxed flex flex-col gap-3">
        {children}
      </div>
    </section>
  )
}

const linkClass =
  "underline underline-offset-2 hover:text-black dark:hover:text-zinc-100 transition-colors"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 pt-24 sm:pt-36 pb-20">
      <article className="max-w-2xl mx-auto flex flex-col gap-10">

        {/* Header */}
        <header className="flex flex-col items-center text-center gap-3">
          <h1 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100 text-4xl sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="font-mono-regular text-sm text-zinc-400">
            Last updated 20 June 2026
          </p>
        </header>

        {/* Intro */}
        <div className="font-sans-regular text-zinc-700 dark:text-zinc-300 leading-relaxed flex flex-col gap-3 text-center">
          <p>
            If you&apos;re reading this, you care about privacy. So do we. murmr is built on{" "}
            <a href="https://matrix.org" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Matrix
            </a>
            , an open protocol, and run on our own{" "}
            <a href="https://element.io/en/server-suite/community" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Element Server Suite
            </a>{" "}
            deployment at <span className="font-mono-regular">murmr.coop</span> — not a third party&apos;s. We won&apos;t lock you in, surveil you, or monetise your friendships.
          </p>
          <p>
            Questions:{" "}
            <a href="mailto:contact@murmr.coop" className={linkClass}>
              contact@murmr.coop
            </a>
          </p>
        </div>

        {/* Beta status callout */}
        <div className="bg-white border border-soft-peach-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-2">
          <h2 className="font-mono-bold text-xs sm:text-sm uppercase tracking-wide text-soft-peach-600">
            Current status: closed beta
          </h2>
          <p className="font-sans-regular text-zinc-700 text-sm sm:text-base leading-relaxed">
            murmr is in early development. This policy describes how the app works <strong>right now</strong>, for the small group of people testing it, not a finished public product. The Encryption section below covers a limitation we are fixing before public launch.
          </p>
        </div>

        <Section title="Information we collect">
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li><strong>Account info</strong>: your phone number, display name, and avatar.</li>
            <li><strong>Friend groups</strong>: names, descriptions, and member lists (including phone numbers of contacts who don&apos;t have murmr yet, if you add them).</li>
            <li><strong>Events</strong>: title, description, date/time, location, link, and attendee list.</li>
            <li>
              <strong>Location searches</strong>: the text you type when setting an event location is sent to OpenStreetMap&apos;s Nominatim service to look up the place. We never send your device&apos;s GPS location, only what you type.
            </li>
            <li><strong>Photos</strong>: any avatar or group photo you upload.</li>
          </ul>
          <p>
            All of this is stored on our own Matrix homeserver. We don&apos;t run analytics, ad tracking, or anything that profiles you.
          </p>
        </Section>

        <Section title="Information we don't collect">
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>We don&apos;t upload your phone contacts. They&apos;re read on your device, locally, so you can find friends who use murmr. Only the specific people you add to a group or event get sent to our server.</li>
            <li>We don&apos;t read or upload your calendar. Adding an event to it stays on your device.</li>
            <li>We don&apos;t collect advertising identifiers.</li>
            <li>We don&apos;t sell or share your data with anyone.</li>
          </ul>
        </Section>

        <Section title="Encryption">
          <div className="bg-soft-peach-50 border border-soft-peach-200 rounded-2xl p-5 sm:p-6 flex flex-col gap-3">
            <p>
              <strong>Right now, during closed beta:</strong> group and event data (member lists, descriptions, locations, attendee lists) is stored unencrypted on our server. We can technically read it. It is not exposed to any other server — murmr isn&apos;t federated with the wider Matrix network yet.
            </p>
            <p>
              <strong>Before public launch:</strong> this data will be fully end-to-end encrypted, so we won&apos;t be able to read it either. This is a committed roadmap item, not a maybe. Until then, please don&apos;t put anything you&apos;d consider sensitive in event or group descriptions.
            </p>
          </div>
        </Section>

        <Section title="Public event links">
          <p>
            Creating a public link for an event is opt-in, per event — off by default. If you make one, anyone with the link can see that event&apos;s title, time, location, and RSVP count. Not the guest list, not phone numbers.
          </p>
          <p>
            You have the option to self-host both your Matrix backend and our external RSVP service. Self-hosting changes who&apos;s running that server, but public links are public links.
          </p>
        </Section>

        <Section title="Third parties">
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              <strong>OpenStreetMap Nominatim</strong> — receives your location search text only. See{" "}
              <a href="https://wiki.osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer" className={linkClass}>
                their privacy policy
              </a>
              .
            </li>
          </ul>
        </Section>

        <Section title="Data retention and deletion">
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Leaving a group or event removes your membership going forward.</li>
            <li>
              Want your account deleted? Email{" "}
              <a href="mailto:contact@murmr.coop" className={linkClass}>
                contact@murmr.coop
              </a>
              .
            </li>
            <li>Leaving a room doesn&apos;t retroactively delete data you already shared with people still in that room.</li>
          </ul>
        </Section>

        <Section title="Security">
          <p>
            We use TLS for everything in transit. No system is perfectly secure, and we can&apos;t guarantee it — but we&apos;ll tell you if something goes wrong.
          </p>
        </Section>

        <Section title="Children">
          <p>
            murmr isn&apos;t for children under 16. We don&apos;t knowingly collect data from them.
          </p>
        </Section>

        <Section title="Changes">
          <p>
            We&apos;ll update this page as soon as we ship a change to the architecture described above — in particular, when we fully encrypt event details.
          </p>
        </Section>

      </article>

      <a
        href="/"
        className="block text-center text-sm text-zinc-400 hover:text-black dark:hover:text-zinc-100 transition-colors mt-12"
      >
        ← Back to home
      </a>
    </main>
  )
}
