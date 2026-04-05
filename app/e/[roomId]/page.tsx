import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { fetchMurmrEvent, type CoopMurmrEventContent } from "@/lib/matrix"

interface Props {
  params: Promise<{ roomId: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { roomId } = await params
  const event = await fetchMurmrEvent(roomId)
  if (!event) return { title: "Event not found — Murmr" }
  return {
    title: event.title ? `${event.title} — Murmr` : "Murmr Event",
    description: event.description,
  }
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
  })
}

export default async function EventPage({ params }: Props) {
  const { roomId } = await params
  const event: CoopMurmrEventContent | null = await fetchMurmrEvent(roomId)

  if (!event) notFound()

  // notFound() throws internally; this cast satisfies the type checker when
  // Next.js type declarations are not resolvable in the current environment.
  const { title, description, start_time, end_time, location } =
    event as CoopMurmrEventContent

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-24 gap-6 max-w-2xl mx-auto">

      {title && (
        <h1 className="font-serif-regular text-4xl sm:text-5xl text-black text-center">
          {title}
        </h1>
      )}

      {start_time && (
        <p className="font-sans-regular text-zinc-500 text-base sm:text-lg text-center">
          {formatDate(start_time)}
          {end_time && (
            <> &ndash; {formatDate(end_time)}</>
          )}
        </p>
      )}

      {location && (
        <p className="font-sans-regular text-zinc-600 text-base sm:text-lg text-center">
          {location}
        </p>
      )}

      {description && (
        <p className="font-sans-regular text-zinc-700 text-base leading-relaxed text-center whitespace-pre-line">
          {description}
        </p>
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
