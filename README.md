# RedCat Live

A complete live streaming platform built with Nuxt 3, featuring real-time streaming, HLS playback, and modern UI components.

## 🚀 Features

### Live Streaming
- **RTMP Input**: Stream from OBS Studio or any RTMP-compatible software
- **HLS Output**: Adaptive streaming for all devices and browsers
- **Real-time Updates**: Live viewer counts and stream status updates
- **Auto Recording**: Automatic recording of all live streams

### Frontend
- **Modern UI**: Built with Nuxt 3, Tailwind CSS, and TypeScript
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Data**: Server-Sent Events for live updates
- **Video Player**: Custom HTML5 video player with HLS.js support

### Backend
- **Stream Management**: RESTful API for stream metadata
- **Real-time Updates**: Server-Sent Events for live data
- **Notion Integration**: Optional database integration for stream storage
- **Webhook Support**: RTMP start/stop notifications

## 🏗️ Architecture

```
OBS Studio → RTMP → Nginx → HLS → Frontend
                ↓
            Notion DB ← API ← Frontend
                ↓
            Real-time Updates (SSE)
```

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose
- OBS Studio (for streaming)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd RedCat_live
   ```

2. **Run the test script**
   ```bash
   # Linux/Mac
   ./test_streaming.sh
   
   # Windows
   test_streaming.bat
   ```

3. **Configure OBS Studio**
   - Server: `rtmp://localhost:1935/live`
   - Stream Key: `test-stream`

4. **Start streaming and watch live!**
   - Open `http://localhost`
   - Your stream will appear in the "Present (Live)" section

## 📖 Documentation

- **[OBS Setup Guide](OBS_SETUP.md)** - Complete OBS Studio configuration
- **[Configuration Guide](CONFIGURATION.md)** - Environment setup and deployment
- **[API Documentation](server/api/)** - RESTful API endpoints

## 🛠️ Development

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Docker Development

```bash
# Build and start services
docker-compose up --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```bash
# Notion Integration (Optional)
NOTION_API_KEY=your_notion_api_key
NOTION_DATABASE_ID=your_notion_database_id

# Server Configuration
NUXT_HOST=0.0.0.0
NUXT_PORT=3000
NODE_ENV=production
```

### Notion Database Setup

1. Create a Notion database with the required properties
2. Get your API key and database ID
3. See [CONFIGURATION.md](CONFIGURATION.md) for detailed setup

## 📡 API Endpoints

- `GET /api/videos` - Get all videos
- `GET /api/streams` - Get live streams
- `POST /api/stream/start` - Stream start webhook
- `POST /api/stream/stop` - Stream stop webhook
- `GET /api/sse` - Server-Sent Events for real-time updates

## 🎥 Streaming

### OBS Studio Setup

1. **Stream Settings**
   - Service: Custom
   - Server: `rtmp://your-server:1935/live`
   - Stream Key: `your-stream-key`

2. **Recommended Settings**
   - Video Bitrate: 2500 Kbps
   - Audio Bitrate: 128 Kbps
   - Resolution: 1920x1080
   - FPS: 30

### Stream URLs

- **RTMP**: `rtmp://your-server:1935/live/your-stream-key`
- **HLS**: `http://your-server/hls/your-stream-key.m3u8`
- **DASH**: `http://your-server/dash/your-stream-key.mpd`

## 🚀 Production Deployment

### Security
- Change default stream keys
- Implement authentication
- Use HTTPS
- Set up proper firewall rules

### Performance
- Use CDN for HLS delivery
- Implement stream transcoding
- Add load balancing
- Monitor bandwidth usage

## 🐛 Troubleshooting

### Common Issues

1. **Stream not appearing**
   - Check nginx logs: `docker logs nginx-rtmp`
   - Verify RTMP server is running on port 1935
   - Check OBS connection status

2. **HLS not playing**
   - Verify HLS files are being generated
   - Check browser console for errors
   - Ensure HLS.js is loaded correctly

3. **Notion integration not working**
   - Verify API key and database ID
   - Check database permissions
   - Review server logs

### Logs

```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs nginx-rtmp
docker-compose logs nuxt-app
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:

1. Check the logs first
2. Review the documentation
3. Test with a simple stream
4. Check network connectivity
5. Verify all services are running

---

**Built with ❤️ using Nuxt 3, Tailwind CSS, and modern web technologies.**



