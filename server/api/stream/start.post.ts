import type { StreamMetadata } from '../../../types'
import { createStreamInNotion } from '../../utils/notion'

// In-memory storage for active streams
const activeStreams = new Map<string, StreamMetadata>()

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { name, addr, app, flashver, swfurl, tcurl, pageurl } = body

    const config = useRuntimeConfig()
    const base = (config.public?.streamBaseUrl || 'http://localhost').replace(/\/$/, '')

    // Generate stream ID from the stream name
    const streamId = name || `stream-${Date.now()}`
    
    // Create stream metadata
    const streamMetadata: StreamMetadata = {
      streamId,
      title: `Live Stream - ${streamId}`,
      description: 'Live streaming session',
      creator: 'Streamer',
      status: 'live',
      startTime: new Date().toISOString(),
      viewerCount: 0,
      hlsUrl: `${base}/hls/${streamId}.m3u8`,
      dashUrl: `${base}/dash/${streamId}.mpd`,
      thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
      isRecording: true,
      recordingUrl: `${base}/recordings/${streamId}.flv`
    }

    // Store the stream metadata in memory
    activeStreams.set(streamId, streamMetadata)

    // Save to Notion DB
    try {
      await createStreamInNotion(streamMetadata)
      console.log(`Stream metadata saved to Notion: ${streamId}`)
    } catch (error) {
      console.error('Failed to save to Notion, continuing with in-memory storage:', error)
    }

    console.log(`Stream started: ${streamId}`)
    
    // In production, you would also:
    // 1. Send webhook to CDN
    // 2. Update real-time view count system
    // 3. Send notifications to subscribers

    return { success: true, streamId }
  } catch (error) {
    console.error('Error starting stream:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to start stream'
    })
  }
})
