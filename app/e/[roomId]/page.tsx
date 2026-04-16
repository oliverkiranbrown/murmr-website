import type { ReactNode } from "react"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import {
  fetchMurmrEvent,
  fetchExternalRsvps,
  type ExternalRsvpContent,
  type MurmrEventTime,
  type MurmrEventLocation,
  type MurmrProfile,
  type MurmrEventResult,
} from "@/lib/matrix"
import { rsvpEvent } from "@/app/actions/rsvp_event"
import EventRsvpSection from "@/components/EventRsvpSection"

// ── Tile math (Web Mercator) ─────────────────────────────────────────────────

function lon2tileX(lon: number, zoom: number) {
  return Math.floor(((lon + 180) / 360) * (1 << zoom))
}
function lat2tileY(lat: number, zoom: number) {
  const r = (lat * Math.PI) / 180
  return Math.floor(
    ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * (1 << zoom)
  )
}
function tileXFrac(lon: number, zoom: number) {
  return ((lon + 180) / 360) * (1 << zoom)
}
function tileYFrac(lat: number, zoom: number) {
  const r = (lat * Math.PI) / 180
  return (
    ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * (1 << zoom)
  )
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(t: MurmrEventTime) {
  return `${String(t.hour).padStart(2, "0")}:${String(t.minute).padStart(2, "0")}`
}

function osmUrl(loc: MurmrEventLocation) {
  return `https://www.openstreetmap.org/?mlat=${encodeURIComponent(loc.lat)}&mlon=${encodeURIComponent(loc.lng)}&zoom=17`
}

// ── Static map tile ──────────────────────────────────────────────────────────

function StaticMapTile({ lat, lng, zoom = 15 }: { lat: number; lng: number; zoom?: number }) {
  const tx = lon2tileX(lng, zoom)
  const ty = lat2tileY(lat, zoom)
  const pinX = (tileXFrac(lng, zoom) - (tx - 1)) * 256
  const pinY = (tileYFrac(lat, zoom) - (ty - 1)) * 256

  return (
    <div style={{ position: "relative", width: "100%", height: 220, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 768,
          height: 768,
          left: `calc(50% - ${pinX}px)`,
          top: `calc(50% - ${pinY}px)`,
          display: "flex",
          flexDirection: "column",
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        {[ty - 1, ty, ty + 1].map((row) => (
          <div key={row} style={{ display: "flex" }}>
            {[tx - 1, tx, tx + 1].map((col) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={col}
                src={`https://a.basemaps.cartocdn.com/rastertiles/voyager/${zoom}/${col}/${row}@2x.png`}
                width={256}
                height={256}
                alt=""
                style={{ display: "block" }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Vignette — blends into soft-peach-50 (#fef6e7) page background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 28%, rgba(254,246,231,0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Pin — pulses gently via .map-pin CSS class */}
      <div
        className="map-pin"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "#e48a1b",
          border: "2.5px solid white",
          pointerEvents: "none",
        }}
      />
    </div>
  )
}

// ── UI primitives ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="flex-1 border-t border-alabaster-grey-600" />
      <p className="font-sans-regular text-[11px] uppercase tracking-[0.14em] text-sandy-clay-600 shrink-0">
        {children}
      </p>
      <div className="flex-1 border-t border-alabaster-grey-600" />
    </div>
  )
}

// ── Who's Coming helpers ─────────────────────────────────────────────────────

const AVATAR_TONES = [
  { bg: "#fae8d1", text: "#895310" },
  { bg: "#fbda9d", text: "#624104" },
  { bg: "#f9e09f", text: "#5b370b" },
  { bg: "#f4d0a4", text: "#895310" },
  { bg: "#f9c86c", text: "#312102" },
]

function getInitials(name: string): string {
  const trimmed = name.trim()
  if (!trimmed || /^\+?\d/.test(trimmed)) return "?"
  const words = trimmed.split(/\s+/)
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return (words[0][0] + words[words.length - 1][0]).toUpperCase()
}

function naturalJoin(names: string[]): string {
  if (names.length === 0) return ""
  if (names.length === 1) return names[0]
  if (names.length === 2) return `${names[0]} and ${names[1]}`
  if (names.length <= 5) {
    return names.slice(0, -1).join(", ") + ", and " + names[names.length - 1]
  }
  return names.slice(0, 4).join(", ") + `, and ${names.length - 4} more`
}

function InitialAvatar({
  name,
  index,
  overlap = false,
}: {
  name: string
  index: number
  overlap?: boolean
}) {
  const tone = AVATAR_TONES[index % AVATAR_TONES.length]
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center font-sans-regular text-[11px] font-semibold shrink-0"
      style={{
        background: tone.bg,
        color: tone.text,
        border: "2.5px solid var(--color-soft-peach-50)",
        marginLeft: overlap ? "-10px" : undefined,
      }}
    >
      {getInitials(name)}
    </div>
  )
}

function GoingSection({ users }: { users: MurmrProfile[] }) {
  if (users.length === 0) return null
  const MAX_SHOWN = 6
  const shown = users.slice(0, MAX_SHOWN)
  const overflow = users.length - MAX_SHOWN
  const names = users.map((u) => u.displayName || u.userId || "Someone")

  return (
    <div>
      <p className="font-sans-regular text-[11px] uppercase tracking-[0.12em] text-sandy-clay-600 mb-4">
        Going · {users.length}
      </p>
      <div className="flex mb-4">
        {shown.map((u, i) => (
          <InitialAvatar
            key={u.userId || i}
            name={u.displayName || u.userId || "?"}
            index={i}
            overlap={i > 0}
          />
        ))}
        {overflow > 0 && (
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-mono-regular text-[10px] text-alabaster-grey-500 shrink-0"
            style={{
              background: "#f2f2f3",
              border: "2.5px solid var(--color-soft-peach-50)",
              marginLeft: "-10px",
            }}
          >
            +{overflow}
          </div>
        )}
      </div>
      <p className="font-sans-regular text-sm text-alabaster-grey-700 leading-relaxed">
        {naturalJoin(names)}
      </p>
    </div>
  )
}

function InvitedSection({
  label,
  users,
  muted = false,
}: {
  label: string
  users: MurmrProfile[]
  muted?: boolean
}) {
  if (users.length === 0) return null
  const names = users.map((u) => u.displayName || u.userId || "Someone")
  return (
    <div>
      <p
        className="font-sans-regular text-[11px] uppercase tracking-[0.12em] mb-3"
        style={{ color: muted ? "#afb1b6" : "#94979e" }}
      >
        {label} · {users.length}
      </p>
      <p
        className="font-sans-regular text-sm leading-relaxed"
        style={{ color: muted ? "#afb1b6" : "#797d86" }}
      >
        {naturalJoin(names)}
      </p>
    </div>
  )
}

// ── Metadata ─────────────────────────────────────────────────────────────────

interface Props {
  params: Promise<{ roomId: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { roomId } = await params
  const result = await fetchMurmrEvent(roomId)
  if (!result) return { title: "Event not found — Murmr" }
  return {
    title: result.event.title ? `${result.event.title} — Murmr` : "Murmr Event",
    description: result.event.description ?? undefined,
  }
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function EventPage({ params }: Props) {
  const { roomId } = await params
  const [result, externalRsvps]: [MurmrEventResult | null, ExternalRsvpContent[]] =
    await Promise.all([fetchMurmrEvent(roomId), fetchExternalRsvps(roomId)])

  if (!result) notFound()

  const { event, organiserNames } = result

  const {
    title,
    description,
    location,
    startDate,
    startTime,
    endDate,
    endTime,
    hasEndTime,
    invitedUsers = [],
    acceptedUsers = [],
    declinedUsers = [],
    linkUrl,
    linkLabel,
    rsvpVisibility,
  } = event

  // ── Date display strings ────────────────────────────────────────────────────
  const startDateObj = startDate != null ? new Date(startDate) : null

  const startTimeStr = startTime ? formatTime(startTime) : null

  const endDetail = (() => {
    if (!hasEndTime || endDate == null || endTime == null) return null
    const endD = new Date(endDate)
    const endTimeStr = formatTime(endTime)
    const isSameDay = startDateObj && endD.toDateString() === startDateObj.toDateString()
    if (isSameDay) return `– ${endTimeStr}`
    return `– ${endD.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })} ${endTimeStr}`
  })()

  // ── Map ─────────────────────────────────────────────────────────────────────
  const mapLat = location ? parseFloat(location.lat) : null
  const mapLng = location ? parseFloat(location.lng) : null
  const showMap =
    location !== null &&
    location !== undefined &&
    mapLat !== null &&
    mapLng !== null &&
    !isNaN(mapLat) &&
    !isNaN(mapLng)

  // ── RSVP data ────────────────────────────────────────────────────────────────
  const webAccepted: MurmrProfile[] = externalRsvps
    .filter((r) => r.status === "accepted")
    .map((r) => ({ userId: r.phoneNumber, displayName: r.displayName || r.phoneNumber }))

  const allAccepted = [...acceptedUsers, ...webAccepted]

  const hasRsvp =
    allAccepted.length > 0 || invitedUsers.length > 0 || declinedUsers.length > 0

  // ── Calendar-page date parts ─────────────────────────────────────────────
  const weekdayStr = startDateObj
    ? startDateObj.toLocaleDateString("en-GB", { weekday: "long" })
    : null
  const dayNum = startDateObj ? startDateObj.getDate() : null
  const monthYearStr = startDateObj
    ? startDateObj.toLocaleDateString("en-GB", { month: "long", year: "numeric" })
    : null

  return (
    <main className="min-h-screen" style={{ background: 'linear-gradient(to bottom, #fdedce 0%, #fef6e7 32%)' }}>
      <div className="w-full max-w-lg mx-auto px-8 pb-16 flex flex-col gap-14" style={{ paddingTop: '2rem' }}>

        {/* ── Invitation header ──────────────────────────────────────────────── */}
        <header className="text-center">
          <p className="event-enter-1 font-mono-regular text-[11px] uppercase tracking-[0.18em] text-soft-peach-400 mb-9">
            ✦&ensp;You&rsquo;re invited&ensp;✦
          </p>
          {title && (
            <h1
              className="event-enter-2 font-serif-regular text-alabaster-grey-900 leading-[1.08] tracking-tight"
              style={{ fontSize: "clamp(2.25rem, 8vw, 3.75rem)" }}
            >
              {title}
            </h1>
          )}
          {organiserNames.length > 0 && (
            <p className="event-enter-3 font-sans-regular text-sm text-alabaster-grey-400 mt-7">
              Organised by {organiserNames.join(", ")}
            </p>
          )}
        </header>

        {/* ── Description ────────────────────────────────────────────────────── */}
        {description && (
          <div className="event-enter-4 text-center max-w-sm mx-auto">
            <p className="font-sans-regular text-base text-alabaster-grey-600 leading-relaxed whitespace-pre-line">
              {description}
            </p>
          </div>
        )}

        {/* ── Ornamental divider ─────────────────────────────────────────────── */}
        <div className="event-enter-5 flex items-center justify-center gap-3">
          <div className="w-6" style={{ height: '1px', background: 'var(--color-soft-peach-300)' }} />
          <span className="font-serif-regular text-soft-peach-400 text-xs leading-none">✦</span>
          <div className="w-6" style={{ height: '1px', background: 'var(--color-soft-peach-300)' }} />
        </div>

        {/* ── When ───────────────────────────────────────────────────────────── */}
        {startDateObj && (
          <section className="event-enter-6 pt-6 text-center">
            <SectionLabel>When</SectionLabel>
            <div className="inline-flex flex-col items-center gap-0.5">
              {weekdayStr && (
                <p className="font-mono-regular text-[10px] uppercase tracking-[0.22em] text-sandy-clay-600">
                  {weekdayStr}
                </p>
              )}
              {dayNum !== null && (
                <p
                  className="font-serif-regular text-alabaster-grey-900 leading-none"
                  style={{ fontSize: 'clamp(3.5rem, 14vw, 6rem)' }}
                >
                  {dayNum}
                </p>
              )}
              {monthYearStr && (
                <p className="font-sans-regular text-sm text-alabaster-grey-500 leading-snug">
                  {monthYearStr}
                </p>
              )}
              {startTimeStr && (
                <p className="font-mono-regular text-xs text-alabaster-grey-400 tracking-wider mt-2">
                  {startTimeStr}{endDetail}
                </p>
              )}
            </div>
          </section>
        )}

        {/* ── Where ──────────────────────────────────────────────────────────── */}
        {showMap && location && (
          <section className="event-enter-7 pt-6 text-center">
            <SectionLabel>Where</SectionLabel>
            <p className="font-serif-regular text-xl text-alabaster-grey-900 leading-snug">
              {location.displayName.split(",")[0].trim()}
            </p>
            {location.displayName.includes(",") && (
              <p className="font-sans-regular text-sm text-alabaster-grey-400 mt-2 line-clamp-2">
                {location.displayName}
              </p>
            )}
            <a
              href={osmUrl(location)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open location in OpenStreetMap"
              className="block mt-6 rounded-2xl overflow-hidden hover:opacity-90 transition-opacity duration-200"
            >
              <StaticMapTile lat={mapLat!} lng={mapLng!} />
            </a>
          </section>
        )}

        {/* ── Who's Coming ───────────────────────────────────────────────────── */}
        {hasRsvp && (
          <section className="event-enter-8 pt-6">
            <SectionLabel>Who&rsquo;s Coming</SectionLabel>
            <div className="flex flex-col gap-8">
              <GoingSection users={allAccepted} />
              <InvitedSection label="Invited" users={invitedUsers} />
              {rsvpVisibility && (
                <InvitedSection label="Can&rsquo;t make it" users={declinedUsers} muted />
              )}
            </div>
          </section>
        )}

        {/* ── External link ──────────────────────────────────────────────────── */}
        {linkUrl && (
          <a
            href={linkUrl}
            className="event-enter-9 font-sans-regular text-sm text-sandy-clay-600 underline underline-offset-4 hover:text-sandy-clay-800 transition-colors"
            rel="noopener noreferrer"
            target="_blank"
          >
            {linkLabel ?? linkUrl}
          </a>
        )}

        {/* ── RSVP divider ───────────────────────────────────────────────────── */}
        <div className="event-enter-9 w-8 border-t border-soft-peach-400 mx-auto" />

        {/* ── RSVP ───────────────────────────────────────────────────────────── */}
        <div className="event-enter-10">
          <EventRsvpSection rsvpAction={rsvpEvent.bind(null, roomId)} />
        </div>

        {/* ── Back link ──────────────────────────────────────────────────────── */}
        <div className="flex justify-center">
          <a
            href="/"
            className="font-mono-regular text-[10px] uppercase tracking-[0.14em] text-alabaster-grey-300 hover:text-alabaster-grey-600 transition-colors"
          >
            ← Murmr
          </a>
        </div>

      </div>
    </main>
  )
}
