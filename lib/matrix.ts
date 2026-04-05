/**
 * Server-side only. Never import this from client components.
 * SYNAPSE_ADMIN_TOKEN is a secret and must not be exposed to the browser.
 */

export interface CoopMurmrEventContent {
  title?: string
  description?: string
  start_time?: string   // ISO 8601
  end_time?: string     // ISO 8601
  location?: string
}

/**
 * Validate a Matrix room ID to prevent SSRF.
 * Format: !<opaque_localpart>:<server_name>
 * Reject anything with whitespace, control chars, or path-traversal sequences.
 */
function isValidRoomId(roomId: string): boolean {
  if (roomId.length < 3 || roomId.length > 255) return false
  // Must start with !, then localpart, colon, server name (hostname + optional port)
  return /^![A-Za-z0-9._~!$&'()*+,;=@%:-]+:[A-Za-z0-9.-]+(:\d{1,5})?$/.test(roomId)
}

/**
 * Fetch the coop.murmr.event state from a Matrix room via the Synapse admin API.
 *
 * Uses SYNAPSE_ADMIN_URL (defaults to https://matrix.murmr.coop) so deployments
 * behind a reverse proxy can point this at an internal address, keeping the admin
 * API off the public internet entirely.
 *
 * Returns null if the room does not exist, the event is absent, or the roomId
 * is invalid. Throws only on unexpected server errors.
 */
export async function fetchMurmrEvent(
  roomId: string
): Promise<CoopMurmrEventContent | null> {
  if (!isValidRoomId(roomId)) return null

  const token = process.env.SYNAPSE_ADMIN_TOKEN
  if (!token) throw new Error("SYNAPSE_ADMIN_TOKEN is not set")

  const baseUrl =
    (process.env.SYNAPSE_ADMIN_URL ?? "https://matrix.murmr.coop").replace(
      /\/$/,
      ""
    )

  const url = `${baseUrl}/_synapse/admin/v1/rooms/${encodeURIComponent(roomId)}/state`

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
