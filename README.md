# Live Bidding Platform

A real-time auction platform where users compete to buy items in the final seconds. Built with Node.js, Socket.io, and React.

![Live Auctions](https://images.unsplash.com/photo-1573612664822-d7d347da7b80?w=800&h=400&fit=crop)

## Features

### Backend (Node.js + Socket.io)
- **REST API**: `GET /items` returns auction items with real-time data
- **Real-Time Events**: 
  - `BID_PLACED` - Client submits a bid
  - `UPDATE_BID` - Server broadcasts new highest bid to all clients
  - `BID_SUCCESS` / `BID_ERROR` - Feedback to bidding client
- **Race Condition Handling**: Mutex-based locking ensures only one bid is processed at a time per item

### Frontend (React)
- **Dashboard**: Grid of auction items with real-time updates
- **Live Countdown Timer**: Server-synced to prevent client manipulation
- **Bid +$10 Button**: One-click bidding with instant feedback
- **Visual Feedback**:
  - 🟢 Green flash on new bids
  - 👑 "Winning" badge when you're the highest bidder
  - 🔴 "Outbid" indicator when someone outbids you
  - ⏱️ Urgency colors when auction is ending

## Quick Start

### Prerequisites
- Node.js 18+ or Docker

### Option 1: Run with Docker (Recommended)

```bash
# Clone the repository
git clone <repo-url>
cd project

# Start with Docker Compose
docker-compose up --build

# Open http://localhost in your browser
```

### Option 2: Run Locally

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
# Server runs on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:5173
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/items` | GET | List all auction items |
| `/api/items/:id` | GET | Get single item details |
| `/api/time` | GET | Server time for sync |
| `/api/health` | GET | Health check |

## Socket Events

### Client → Server
```javascript
socket.emit('BID_PLACED', {
  itemId: '1',
  bidAmount: 5010,
  userId: 'user-uuid',
  userName: 'SwiftBidder42'
});
```

### Server → Client
```javascript
// Broadcast to all clients
socket.on('UPDATE_BID', (data) => {
  // { itemId, currentBid, highestBidderId, highestBidderName }
});

// Direct to bidder
socket.on('BID_SUCCESS', (data) => { /* success */ });
socket.on('BID_ERROR', (data) => { /* error message */ });
```

## Race Condition Handling

When two users bid at the exact same millisecond:

```
User A: Bid $100 ──┐
                   ├──► Lock acquired by A ──► A wins, bid = $100
User B: Bid $100 ──┘                       ├──► B waits for lock
                                           ├──► B gets lock, but $100 ≤ current
                                           └──► B receives "Outbid" error
```

This is achieved using a per-item mutex in `backend/src/utils/bidLock.js`.

## Timer Synchronization

Client timers are synced with server time to prevent manipulation:

```javascript
// Client calculates offset on load
const serverOffset = serverTime - Date.now();

// All countdown calculations use adjusted time
const adjustedNow = Date.now() + serverOffset;
const remaining = auctionEndTime - adjustedNow;
```

## Project Structure

```
project/
├── backend/
│   ├── src/
│   │   ├── server.js           # Express + Socket.io server
│   │   ├── routes/items.js     # REST API routes
│   │   ├── socket/bidHandler.js # Real-time bid handling
│   │   ├── data/auctionItems.js # In-memory data store
│   │   └── utils/bidLock.js    # Mutex for race conditions
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuctionCard.jsx
│   │   │   ├── CountdownTimer.jsx
│   │   │   └── BidButton.jsx
│   │   ├── context/SocketContext.jsx
│   │   ├── hooks/useServerTime.js
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
└── README.md
```

## Deployment

### Backend (Render)
1. Create new Web Service
2. Connect to GitHub repo
3. Set root directory to `backend`
4. Build command: `npm install`
5. Start command: `node src/server.js`
6. Add environment variable: `FRONTEND_URL=https://your-frontend.vercel.app`

### Frontend (Vercel)
1. Import GitHub repo
2. Set root directory to `frontend`
3. Framework: Vite
4. Add environment variables:
   - `VITE_API_URL=https://your-backend.render.com`
   - `VITE_SOCKET_URL=https://your-backend.render.com`

## Tech Stack

- **Backend**: Node.js, Express, Socket.io
- **Frontend**: React, Vite, Socket.io-client
- **Styling**: Vanilla CSS with glassmorphism design
- **Infrastructure**: Docker, Nginx

## License

MIT
