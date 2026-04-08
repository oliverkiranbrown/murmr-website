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

// ── Date formatting ──────────────────────────────────────────────────────────

function formatDateTime(dateMs: number, time?: MurmrEventTime | null) {
  const d = new Date(dateMs)
  const datePart = d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
  if (!time) return datePart
  const h = String(time.hour).padStart(2, "0")
  const m = String(time.minute).padStart(2, "0")
  return `${datePart} at ${h}:${m}`
}

function osmUrl(loc: MurmrEventLocation) {
  return `https://www.openstreetmap.org/?mlat=${encodeURIComponent(loc.lat)}&mlon=${encodeURIComponent(loc.lng)}&zoom=17`
}

// ── Static map tile ──────────────────────────────────────────────────────────
// Renders a 3×3 grid of CartoDB Voyager tiles translated so the pin sits at
// the centre of the container. All math runs server-side; no JS needed.

function StaticMapTile({ lat, lng, zoom = 15 }: { lat: number; lng: number; zoom?: number }) {
  const tx = lon2tileX(lng, zoom)
  const ty = lat2tileY(lat, zoom)
  const pinX = (tileXFrac(lng, zoom) - (tx - 1)) * 256
  const pinY = (tileYFrac(lat, zoom) - (ty - 1)) * 256

  return (
    <div style={{ position: "relative", width: "100%", height: 180, overflow: "hidden" }}>
      {/* 3×3 tile grid — left/top use calc(50% …) which resolves against the container */}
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
                /* CartoDB Voyager @2x — warm, modern basemap; 512 px image at 256 px logical */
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

      {/* Radial vignette — fades edges into the card background (#fdedce) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(253,237,206,0.65) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Pin — brand orange dot with white ring */}
      <div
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
          boxShadow: "0 2px 8px rgba(0,0,0,0.28)",
          pointerEvents: "none",
        }}
      />
    </div>
  )
}

// ── Shared UI primitives ─────────────────────────────────────────────────────

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono-regular text-[11px] uppercase tracking-[0.09em] text-alabaster-grey-500 mb-2.5">
      {children}
    </p>
  )
}

function EventCard({
  children,
  noPad = false,
}: {
  children: ReactNode
  noPad?: boolean
}) {
  return (
    <div
      className={`bg-soft-peach-100 border border-soft-peach-200 rounded-[14px] w-full overflow-hidden ${
        noPad ? "" : "p-5"
      }`}
    >
      {children}
    </div>
  )
}

function Pill({ name, borderColor }: { name: string; borderColor: string }) {
  return (
    <span
      className="font-sans-regular text-[13px] text-alabaster-grey-900 px-3 py-1 rounded-full"
      style={{ border: `1px solid ${borderColor}`, display: "inline-block" }}
    >
      {name}
    </span>
  )
}

function RsvpGroup({
  label,
  users,
  labelColor,
  pillBorder,
}: {
  label: string
  users: MurmrProfile[]
  labelColor: string
  pillBorder: string
}) {
  if (users.length === 0) return null
  return (
    <div>
      <p
        className="font-mono-regular text-[11px] font-semibold uppercase tracking-[0.07em] mb-2"
        style={{ color: labelColor }}
      >
        {label} ({users.length})
      </p>
      <div className="flex flex-wrap gap-2">
        {users.map((u, i) => (
          <Pill
            key={u.userId || i}
            name={u.displayName || u.userId || "Unknown"}
            borderColor={pillBorder}
          />
        ))}
      </div>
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

  const startLabel = startDate != null ? formatDateTime(startDate, startTime) : null
  const endLabel =
    hasEndTime && endDate != null ? formatDateTime(endDate, endTime) : null

  const mapLat = location ? parseFloat(location.lat) : null
  const mapLng = location ? parseFloat(location.lng) : null
  const showMap =
    location !== null &&
    location !== undefined &&
    mapLat !== null &&
    mapLng !== null &&
    !isNaN(mapLat) &&
    !isNaN(mapLng)

  const webAccepted: MurmrProfile[] = externalRsvps
    .filter((r) => r.status === "accepted")
    .map((r) => ({ userId: r.phoneNumber, displayName: r.displayName || r.phoneNumber }))

  const allAccepted = [...acceptedUsers, ...webAccepted]

  const hasRsvp =
    allAccepted.length > 0 || invitedUsers.length > 0 || declinedUsers.length > 0

  return (
    <main className="min-h-screen bg-soft-peach-50">
      <div className="w-full max-w-lg mx-auto px-4 pt-20 pb-16 flex flex-col gap-6">

        {/* Eyebrow */}
        <p className="font-mono-regular text-[11px] uppercase tracking-[0.12em] text-alabaster-grey-400 text-center">
          You&rsquo;re invited
        </p>

        {/* Title */}
        {title && (
          <h1 className="font-serif-regular text-4xl sm:text-5xl text-alabaster-grey-900 text-center leading-tight">
            {title}
          </h1>
        )}

        {/* Organiser */}
        {organiserNames.length > 0 && (
          <p className="font-sans-regular text-sm text-alabaster-grey-400 text-center">
            Organised by {organiserNames.join(", ")}
          </p>
        )}

        {/* Description */}
        {description && (
          <p className="font-sans-regular text-base text-alabaster-grey-600 text-center leading-relaxed whitespace-pre-line">
            {description}
          </p>
        )}

        <hr className="border-soft-peach-200" />

        {/* When */}
        {startLabel && (
          <section>
            <SectionHeading>When</SectionHeading>
            <EventCard>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <span className="font-mono-regular text-[11px] uppercase tracking-wide text-alabaster-grey-400 pt-px shrink-0 w-10">
                    Start
                  </span>
                  <span className="font-sans-regular text-sm text-alabaster-grey-900 leading-snug">
                    {startLabel}
                  </span>
                </div>
                {endLabel && (
                  <div className="flex items-start gap-3">
                    <span className="font-mono-regular text-[11px] uppercase tracking-wide text-alabaster-grey-400 pt-px shrink-0 w-10">
                      End
                    </span>
                    <span className="font-sans-regular text-sm text-alabaster-grey-900 leading-snug">
                      {endLabel}
                    </span>
                  </div>
                )}
              </div>
            </EventCard>
          </section>
        )}

        {/* Where */}
        {showMap && location && (
          <section>
            <SectionHeading>Where</SectionHeading>
            <EventCard noPad>
              <div className="px-5 pt-5 pb-4">
                <p className="font-sans-regular text-sm font-semibold text-alabaster-grey-900">
                  {location.displayName.split(",")[0].trim()}
                </p>
                {location.displayName.includes(",") && (
                  <p className="font-sans-regular text-xs text-alabaster-grey-400 mt-0.5 line-clamp-2">
                    {location.displayName}
                  </p>
                )}
              </div>
              <a
                href={osmUrl(location)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open location in OpenStreetMap"
              >
                <StaticMapTile lat={mapLat!} lng={mapLng!} />
              </a>
            </EventCard>
          </section>
        )}

        {/* Who's coming */}
        {hasRsvp && (
          <section>
            <SectionHeading>Who&rsquo;s Coming</SectionHeading>
            <EventCard>
              <div className="flex flex-col gap-5">
                <RsvpGroup
                  label="Going"
                  users={allAccepted}
                  labelColor="#e48a1b"
                  pillBorder="#eaa148"
                />
                <RsvpGroup
                  label="Invited"
                  users={invitedUsers}
                  labelColor="#797d86"
                  pillBorder="#c9cbcf"
                />
                {rsvpVisibility && (
                  <RsvpGroup
                    label="Can't make it"
                    users={declinedUsers}
                    labelColor="#b04040"
                    pillBorder="#e0a0a0"
                  />
                )}
              </div>
            </EventCard>
          </section>
        )}

        {/* External link */}
        {linkUrl && (
          <a
            href={linkUrl}
            className="font-sans-regular text-sm text-alabaster-grey-400 underline underline-offset-4 hover:text-alabaster-grey-900 transition-colors text-center"
            rel="noopener noreferrer"
            target="_blank"
          >
            {linkLabel ?? linkUrl}
          </a>
        )}

        {/* RSVP */}
        <hr className="border-soft-peach-200" />
        <EventRsvpSection rsvpAction={rsvpEvent.bind(null, roomId)} />

        {/* Back */}
        <div className="flex justify-center pt-4">
          <a
            href="/"
            className="font-mono-regular text-[11px] uppercase tracking-[0.1em] text-alabaster-grey-300 hover:text-alabaster-grey-600 transition-colors"
          >
            ← Back to Murmr
          </a>
        </div>

      </div>
    </main>
  )
}
