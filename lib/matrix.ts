/**
 * Server-side only. Never import this from client components.
 * SYNAPSE_ADMIN_TOKEN is a secret and must not be exposed to the browser.
 */

// Matches the Dart MurmrEvent.toJson() schema from the mobile app.
export interface MurmrEventTime {
  hour: number
  minute: number
}

export interface MurmrEventLocation {
  displayName: string
  lat: string   // stored as string — Matrix event content forbids JSON floats
  lng: string
  osmId?: string
}

export interface MurmrProfile {
  userId: string
  displayName?: string | null
  avatarUrl?: string | null
}

export interface CoopMurmrEventContent {
  version?: number
  title?: string
  description?: string
  location?: MurmrEventLocation | null
  startDate?: number | null       // ms since epoch
  startTime?: MurmrEventTime | null
  endDate?: number | null         // ms since epoch
  endTime?: MurmrEventTime | null
  hasEndTime?: boolean
  invitedUsers?: MurmrProfile[]
  acceptedUsers?: MurmrProfile[]
  declinedUsers?: MurmrProfile[]
  linkUrl?: string | null
  linkLabel?: string | null
  rsvpVisibility?: boolean | null
}

/**
 * Validate a Matrix room localpart to prevent SSRF.
 * The localpart is the opaque string between ! and : in a Matrix room ID.
 * Reject anything with whitespace, control chars, path-traversal, or structural
 * Matrix characters (! and :).
 */
function isValidRoomLocalpart(localpart: string): boolean {
  if (localpart.length < 1 || localpart.length > 200) return false
  return /^[A-Za-z0-9._~$&'()*+,;=@%-]+$/.test(localpart)
}

/**
 * Fetch the coop.murmr.event state from a Matrix room via the Synapse admin API.
 *
 * Accepts the bare room localpart (the part between ! and : in the full Matrix
 * room ID). The server name is inferred from MATRIX_SERVER_NAME (defaults to
 * "murmr.coop"), so the full room ID becomes !{localpart}:{serverName}.
 *
 * Uses SYNAPSE_ADMIN_URL (defaults to https://matrix.murmr.coop) so deployments
 * behind a reverse proxy can point this at an internal address, keeping the admin
 * API off the public internet entirely.
 *
 * Returns null if the room does not exist, the event is absent, or the localpart
 * is invalid. Throws only on unexpected server errors.
 */
export async function fetchMurmrEvent(
  localpart: string
): Promise<CoopMurmrEventContent | null> {
  if (!isValidRoomLocalpart(localpart)) return null

  const serverName = process.env.MATRIX_SERVER_NAME ?? "murmr.coop"
  const decoded = `!${localpart}:${serverName}`

  const token = process.env.SYNAPSE_ADMIN_TOKEN
  if (!token) throw new Error("SYNAPSE_ADMIN_TOKEN is not set")

  const baseUrl =
    (process.env.SYNAPSE_ADMIN_URL ?? "https://matrix.murmr.coop").replace(
      /\/$/,
      ""
    )

  const url = `${baseUrl}/_synapse/admin/v1/rooms/${encodeURIComponent(decoded)}/state`

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    // Cache the result for 60 seconds so event updates propagate reasonably quickly
    // without hammering the admin API on every page view.
    next: { revalidate: 60 },
  })

  if (!res.ok) return null

  const body = (await res.json()) as {
    state: Array<{ type: string; state_key: string; content: unknown }>
  }

  const eventState = body.state.find(
    (e) =>
      e.type === "coop.murmr.event" &&
      e.state_key === "coop.murmr.event.type"
  )

  return (eventState?.content as CoopMurmrEventContent) ?? null
}
