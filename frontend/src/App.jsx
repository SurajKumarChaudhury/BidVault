import { useState, useEffect, useCallback } from 'react';
import { SocketProvider, useSocket } from './context/SocketContext';
import AuctionCard from './components/AuctionCard';
import Logo from './components/Logo';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Generate or retrieve user ID
const getUserId = () => {
  let userId = localStorage.getItem('userId');
  if (!userId) {
    userId = crypto.randomUUID();
    localStorage.setItem('userId', userId);
  }
  return userId;
};
// Generate a realistic human-like name
const generateUserName = () => {
  const firstNames = [
    'James', 'Emma', 'Oliver', 'Sophia', 'William', 'Ava', 'Benjamin', 'Isabella',
    'Lucas', 'Mia', 'Henry', 'Charlotte', 'Alexander', 'Amelia', 'Sebastian',
    'Harper', 'Jack', 'Evelyn', 'Aiden', 'Abigail', 'Owen', 'Emily', 'Samuel',
    'Elizabeth', 'Ryan', 'Sofia', 'Nathan', 'Avery', 'Leo', 'Ella', 'Daniel',
    'Scarlett', 'Matthew', 'Grace', 'David', 'Chloe', 'Joseph', 'Victoria',
    'Carter', 'Riley', 'Michael', 'Aria', 'Jayden', 'Lily', 'Dylan', 'Aurora',
    'Ethan', 'Zoey', 'Noah', 'Hannah', 'Liam', 'Nora', 'Mason', 'Layla'
  ];
  const lastInitials = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'V', 'W'];

  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastInitial = lastInitials[Math.floor(Math.random() * lastInitials.length)];

  return `${firstName} ${lastInitial}.`;
};

const getUserName = () => {
  // Set the username to Suraj Chy
  const userName = 'Suraj Chy';
  localStorage.setItem('userName', userName);
  return userName;
};

function AuctionDashboard() {
  const { socket, isConnected } = useSocket();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId] = useState(getUserId);
  const [userName] = useState(getUserName);

  // Fetch initial items
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(`${API_URL}/api/items`);
        const data = await response.json();
        if (data.success) {
          setItems(data.items);
        } else {
          setError('Failed to load auction items');
        }
      } catch (err) {
        setError('Unable to connect to server. Please make sure the backend is running.');
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  // Listen for real-time bid updates
  useEffect(() => {
    if (!socket) return;

    const handleBidUpdate = (data) => {
      console.log('[Socket] Bid update received:', data);
      setItems(prevItems =>
        prevItems.map(item =>
          item.id === data.itemId
            ? {
              ...item,
              currentBid: data.currentBid,
              highestBidderId: data.highestBidderId,
              highestBidderName: data.highestBidderName
            }
            : item
        )
      );
    };

    socket.on('UPDATE_BID', handleBidUpdate);

    return () => {
      socket.off('UPDATE_BID', handleBidUpdate);
    };
  }, [socket]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading auctions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Connection Error</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <Logo />
          <div className="user-info">
            <div className="connection-status">
              <span className={`status-dot ${isConnected ? 'connected' : ''}`}></span>
              <span>{isConnected ? 'Live' : 'Connecting...'}</span>
            </div>
            <div className="user-badge">
              <span className="user-icon">👤</span>
              <span>{userName}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="items-grid">
          {items.map(item => (
            <AuctionCard
              key={item.id}
              item={item}
              userId={userId}
              userName={userName}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>© 2026 Suraj Kumar Chaudhury</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <SocketProvider>
      <AuctionDashboard />
    </SocketProvider>
  );
}

export default App;
