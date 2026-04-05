import { notFound } from "next/navigation"
import type { Metadata } from "next"
import {
  fetchMurmrEvent,
  type CoopMurmrEventContent,
  type MurmrEventTime,
  type MurmrEventLocation,
} from "@/lib/matrix"

interface Props {
  params: Promise<{ roomId: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { roomId } = await params
  const event = await fetchMurmrEvent(roomId)
  if (!event) return { title: "Event not found — Murmr" }
  return {
    title: event.title ? `${event.title} — Murmr` : "Murmr Event",
    description: event.description ?? undefined,
  }
}

/**
 * Combine a date (ms since epoch) with an optional {hour, minute} time object
 * into a human-readable string. The time object stores local wall-clock time,
 * so we apply hour/minute directly rather than relying on the epoch timestamp's
 * time component.
 */
function formatEventDateTime(
  dateMs: number,
  time?: MurmrEventTime | null
): string {
  const date = new Date(dateMs)
  const datePart = date.toLocaleDateString("en-GB", {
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

function locationName(loc: MurmrEventLocation | null | undefined): string | null {
  if (!loc) return null
  return loc.name ?? null
}

export default async function EventPage({ params }: Props) {
  const { roomId } = await params
  const event: CoopMurmrEventContent | null = await fetchMurmrEvent(roomId)

  if (!event) notFound()

  // notFound() throws internally; this cast satisfies the type checker when
  // Next.js type declarations are not resolvable in the current environment.
  const {
    title,
    description,
    location,
    startDate,
    startTime,
    endDate,
    endTime,
    hasEndTime,
    linkUrl,
    linkLabel,
  } = event as CoopMurmrEventContent

  const locName = locationName(location)
  const startLabel = startDate != null ? formatEventDateTime(startDate, startTime) : null
  const endLabel =
    hasEndTime && endDate != null ? formatEventDateTime(endDate, endTime) : null

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-24 gap-6 max-w-2xl mx-auto">

      {title && (
        <h1 className="font-serif-regular text-4xl sm:text-5xl text-black text-center">
          {title}
        </h1>
      )}

      {startLabel && (
        <p className="font-sans-regular text-zinc-500 text-base sm:text-lg text-center">
          {startLabel}
          {endLabel && <> &ndash; {endLabel}</>}
        </p>
      )}

      {locName && (
        <p className="font-sans-regular text-zinc-600 text-base sm:text-lg text-center">
          {locName}
        </p>
      )}

      {description && (
        <p className="font-sans-regular text-zinc-700 text-base leading-relaxed text-center whitespace-pre-line">
          {description}
        </p>
      )}

      {linkUrl && (
        <a
          href={linkUrl}
          className="font-sans-regular text-sm text-zinc-500 underline hover:text-black transition-colors text-center"
          rel="noopener noreferrer"
          target="_blank"
        >
          {linkLabel ?? linkUrl}
        </a>
      )}

      <a
        href="/"
        className="text-sm text-zinc-400 hover:text-black transition-colors mt-4"
      >
        ← Back to Murmr
      </a>

    </main>
  )
}
