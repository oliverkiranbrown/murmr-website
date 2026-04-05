import { fetchMurmrEvent } from "@/lib/matrix"

/**
 * GET /api/event/[roomId]
 *
 * Server-side proxy for the Synapse admin API.
 * Returns the coop.murmr.event content for the given room as JSON.
 *
 * The SYNAPSE_ADMIN_TOKEN never leaves the server — it is used here in a
 * server-to-server call to Synapse and is never included in any response
 * sent to the browser.
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ roomId: string }> }
) {
  const { roomId } = await params

  try {
    const content = await fetchMurmrEvent(roomId)
    if (content === null) {
      return Response.json(null, { status: 404 })
    }
    return Response.json(content)
  } catch {
    // Do not leak internal error details to the caller
    return Response.json(null, { status: 500 })
  }
}
