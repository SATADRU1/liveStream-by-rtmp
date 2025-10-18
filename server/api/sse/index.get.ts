export default defineEventHandler(async (event) => {
  // Proper SSE headers
  setHeader(event, 'Content-Type', 'text/event-stream')
  setHeader(event, 'Cache-Control', 'no-cache')
  setHeader(event, 'Connection', 'keep-alive')
  setHeader(event, 'Access-Control-Allow-Origin', '*')

  const res = event.node.res

  const send = (data: any) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`)
  }

  // demo data
  const streamViewCounts = new Map<string, number>([
    ['stream-1', 42],
    ['stream-2', 15],
    ['stream-3', 8]
  ])

  // initial event
  send({
    type: 'view_counts',
    data: Object.fromEntries(streamViewCounts)
  })

  // periodic updates
  const updates = setInterval(() => {
    for (const [id, n] of streamViewCounts.entries()) {
      const change = Math.floor(Math.random() * 3) - 1
      streamViewCounts.set(id, Math.max(0, n + change))
    }
    send({
      type: 'view_counts',
      data: Object.fromEntries(streamViewCounts),
      timestamp: new Date().toISOString()
    })
  }, 5000)

  // keep-alive ping so proxies don’t close the stream
  const pings = setInterval(() => {
    res.write(': ping\n\n')
  }, 15000)

  // cleanup on disconnect
  event.node.req.on('close', () => {
    clearInterval(updates)
    clearInterval(pings)
    res.end()
  })
})