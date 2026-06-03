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
  /** Matrix user IDs of the event organiser(s). Added in app version 2. */
  organisers?: string[]
}

export interface MurmrEventResult {
  event: CoopMurmrEventContent
  /** Resolved display names for the organiser(s), ready to render. */
  organiserNames: string[]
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
): Promise<MurmrEventResult | null> {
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

  if (!eventState) return null

  const event = eventState.content as CoopMurmrEventContent

  // Resolve organiser Matrix IDs to display names.
  // Prefer the `organisers` field added in app v2; fall back to the
  // `creator` field in the immutable m.room.create event for older rooms.
  let organiserIds: string[] = []
  if (Array.isArray(event.organisers) && event.organisers.length > 0) {
    organiserIds = event.organisers
  } else {
    const createEvent = body.state.find((e) => e.type === "m.room.create")
    const creator = (createEvent?.content as { creator?: string } | undefined)
      ?.creator
    if (creator) organiserIds = [creator]
  }

  // Look up each organiser's display name from their m.room.member state event.
  // The organiser is always a joined member so their state event is present.
  const memberMap = new Map(
    body.state
      .filter((e) => e.type === "m.room.member")
      .map((e) => [
        e.state_key,
        (e.content as { displayname?: string }).displayname,
      ])
  )

  const organiserNames = organiserIds.map(
    (id) => memberMap.get(id) ?? id // fall back to raw Matrix ID if no displayname
  )

  return { event, organiserNames }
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
