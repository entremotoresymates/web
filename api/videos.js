const YT_API = 'https://www.googleapis.com/youtube/v3'

export default async function handler(req, res) {
  const { YOUTUBE_API_KEY, YOUTUBE_CHANNEL_ID } = process.env

  if (!YOUTUBE_API_KEY || !YOUTUBE_CHANNEL_ID) {
    return res.status(500).json({ error: 'Missing API credentials' })
  }

  try {
    // 1. Obtener el ID del playlist de uploads del canal
    const channelRes = await fetch(
      `${YT_API}/channels?part=contentDetails&id=${YOUTUBE_CHANNEL_ID}&key=${YOUTUBE_API_KEY}`
    )
    const channelData = await channelRes.json()

    if (!channelData.items?.length) {
      return res.status(404).json({ error: 'Channel not found' })
    }

    const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads

    // 2. Obtener los últimos 6 videos del playlist
    const playlistRes = await fetch(
      `${YT_API}/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=6&key=${YOUTUBE_API_KEY}`
    )
    const playlistData = await playlistRes.json()
    const items = playlistData.items ?? []

    // 3. Obtener duración y vistas de cada video
    const videoIds = items.map(item => item.snippet.resourceId.videoId).join(',')
    const detailsRes = await fetch(
      `${YT_API}/videos?part=contentDetails,statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`
    )
    const detailsData = await detailsRes.json()

    const detailsMap = {}
    for (const v of detailsData.items ?? []) {
      detailsMap[v.id] = v
    }

    const videos = items.map(item => {
      const videoId = item.snippet.resourceId.videoId
      const details = detailsMap[videoId] ?? {}

      return {
        id: videoId,
        title: item.snippet.title,
        thumbnail:
          item.snippet.thumbnails?.maxres?.url ??
          item.snippet.thumbnails?.high?.url ??
          `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${videoId}`,
        duration: formatDuration(details.contentDetails?.duration ?? ''),
        views: formatViews(details.statistics?.viewCount ?? '0'),
        date: item.snippet.publishedAt,
      }
    })

    // Cache 1 hora en Vercel Edge, sirve stale mientras revalida
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400')
    return res.status(200).json(videos)
  } catch (err) {
    console.error('YouTube API error:', err)
    return res.status(500).json({ error: 'Failed to fetch videos' })
  }
}

function formatDuration(iso) {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return ''
  const h = parseInt(match[1] ?? 0)
  const m = parseInt(match[2] ?? 0)
  const s = parseInt(match[3] ?? 0)
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${m}:${String(s).padStart(2, '0')}`
}

function formatViews(count) {
  const n = parseInt(count)
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}
