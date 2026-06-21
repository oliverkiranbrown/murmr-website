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

// Matches the Dart MurmrEvent.toExternalSummaryJson() schema — the
// intentionally-public subset of an event (title/schedule/location/RSVP
// count). Never includes invitee/accepted/declined lists, description,
// organisers, or the external link — those stay inside the full
// coop.murmr.event.type state event, which this site must not read.
export interface CoopMurmrEventSummary {
  version?: number
  title?: string
  location?: MurmrEventLocation | null
  startDate?: number | null       // ms since epoch
  startTime?: MurmrEventTime | null
  endDate?: number | null         // ms since epoch
  endTime?: MurmrEventTime | null
  hasEndTime?: boolean
  /**
   * Snapshot of accepted-attendee count at the time the mobile app last wrote
   * this summary. A web RSVP submitted via this site does not trigger a
   * rewrite, so this can lag behind actual web RSVPs until a mobile client
   * next syncs the room.
   */
  rsvpCount?: number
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

export interface ExternalRsvpContent {
  phoneNumber: string
  displayName: string
  status: "accepted" | "declined"
  rsvpAt: number
}

/**
 * Write a coop.murmr.event.external_rsvp state event to a Matrix room on behalf of
 * the hookshot bot, using the application service token.
 *
 * Returns true on success, throws on unexpected server error, returns false if
 * the room or token is invalid (4xx responses).
 */
export async function writeExternalRsvp(
  localpart: string,
  phone: string,
  displayName: string,
  status: "accepted" | "declined"
): Promise<boolean> {
  if (!isValidRoomLocalpart(localpart)) return false

  const token = process.env.HOOKSHOT_AS_TOKEN
  if (!token) throw new Error("HOOKSHOT_AS_TOKEN is not set")

  const serverName = process.env.MATRIX_SERVER_NAME ?? "murmr.coop"
  const botUserId = process.env.MATRIX_BOT_USER_ID ?? `@hookshot:${serverName}`
  const baseUrl = (process.env.SYNAPSE_ADMIN_URL ?? "https://matrix.murmr.coop").replace(/\/$/, "")

  const roomId = `!${localpart}:${serverName}`
  const encodedRoomId = encodeURIComponent(roomId)
  const encodedStateKey = encodeURIComponent(phone)
  const encodedUserId = encodeURIComponent(botUserId)

  const url = `${baseUrl}/_matrix/client/v3/rooms/${encodedRoomId}/state/coop.murmr.event.external_rsvp/${encodedStateKey}?user_id=${encodedUserId}`

  const content: ExternalRsvpContent = {
    phoneNumber: phone,
    displayName,
    status,
    rsvpAt: Date.now(),
  }

  const res = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(content),
  })

  if (res.status >= 500) {
    const text = await res.text()
    throw new Error(`Matrix homeserver error ${res.status}: ${text}`)
  }

  return res.ok
}

/**
 * Fetch the public summary of a coop.murmr.event room via the Synapse admin API.
 *
 * Accepts the bare room localpart (the part between ! and : in the full Matrix
 * room ID). The server name is inferred from MATRIX_SERVER_NAME (defaults to
 * "murmr.coop"), so the full room ID becomes !{localpart}:{serverName}.
 *
 * Uses SYNAPSE_ADMIN_URL (defaults to https://matrix.murmr.coop) so deployments
 * behind a reverse proxy can point this at an internal address, keeping the admin
 * API off the public internet entirely.
 *
 * Two checks gate what's returned:
 * 1. The organiser must have opted in via the `coop.murmr.event.public_link`
 *    state event (`{enabled: boolean}`) — absent or `false` means "not public".
 * 2. Only the `coop.murmr.event.external_summary` state event is read for
 *    content. The admin token can technically still see the full event's
 *    sensitive fields in the same API response — this function must never
 *    deserialise them, since application-code discipline is the actual
 *    privacy boundary here (not the admin API itself).
 *
 * Returns null if the room does not exist, the event hasn't opted in to a
 * public link, the summary is absent, or the localpart is invalid. Throws
 * only on unexpected server errors.
 */
export async function fetchMurmrEvent(
  localpart: string
): Promise<CoopMurmrEventSummary | null> {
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
    // This response backs an access-control decision (isPubliclyShared
    // below), not just display freshness — a privacy toggle that can take
    // up to a minute to take effect isn't really off yet. No caching.
    cache: "no-store",
  })

  if (!res.ok) return null

  const body = (await res.json()) as {
    state: Array<{ type: string; state_key: string; content: unknown }>
  }

  const publicLinkState = body.state.find(
    (e) =>
      e.type === "coop.murmr.event" &&
      e.state_key === "coop.murmr.event.public_link"
  )
  const isPubliclyShared =
    (publicLinkState?.content as { enabled?: boolean } | undefined)
      ?.enabled === true

  if (!isPubliclyShared) return null

  const summaryState = body.state.find(
    (e) =>
      e.type === "coop.murmr.event" &&
      e.state_key === "coop.murmr.event.external_summary"
  )

  if (!summaryState) return null

  return summaryState.content as CoopMurmrEventSummary
}

/**
 * Fetch all coop.murmr.event.external_rsvp state events from a Matrix room via the
 * Synapse admin API. Returns an array of accepted/declined web RSVPs.
 *
 * The admin API URL is the same as fetchMurmrEvent — Next.js deduplicates the
 * fetch within a single render, so calling both functions in parallel costs one
 * HTTP request.
 */
export async function fetchExternalRsvps(
  localpart: string
): Promise<ExternalRsvpContent[]> {
  if (!isValidRoomLocalpart(localpart)) return []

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
    next: { revalidate: 60 },
  })

  if (!res.ok) return []

  const body = (await res.json()) as {
    state: Array<{ type: string; state_key: string; content: unknown }>
  }

  return body.state
    .filter((e) => e.type === "coop.murmr.event.external_rsvp")
    .map((e) => e.content as ExternalRsvpContent)
    .filter((c) => c.phoneNumber && c.status)
}
