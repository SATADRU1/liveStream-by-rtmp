import type { StreamMetadata } from '../../../types'
import { updateStreamInNotion } from '../../utils/notion'

// In-memory storage for active streams
const activeStreams = new Map<string, StreamMetadata>()

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { name, addr, app, flashver, swfurl, tcurl, pageurl } = body

    // Generate stream ID from the stream name
    const streamId = name || `stream-${Date.now()}`
    
    // Get the stream metadata
    const streamMetadata = activeStreams.get(streamId)
    
    if (streamMetadata) {
      // Update stream status to offline
      streamMetadata.status = 'offline'
      streamMetadata.endTime = new Date().toISOString()
      
      // Update in Notion DB
      try {
        await updateStreamInNotion(streamId, {
          status: 'offline',
          endTime: streamMetadata.endTime
        })
        console.log(`Stream metadata updated in Notion: ${streamId}`)
      } catch (error) {
        console.error('Failed to update Notion, continuing with in-memory storage:', error)
      }
      
      console.log(`Stream stopped: ${streamId}`)
      
      // In production, you would also:
      // 1. Send webhook to CDN
      // 2. Process recording
      // 3. Update analytics
      // 4. Send notifications to subscribers
    }

    return { success: true, streamId }
  } catch (error) {
    console.error('Error stopping stream:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to stop stream'
    })
  }
})
