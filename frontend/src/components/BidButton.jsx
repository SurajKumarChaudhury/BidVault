import { useState, useCallback } from 'react';
import { useSocket } from '../context/SocketContext';
import './BidButton.css';

const BidButton = ({ itemId, currentBid, disabled, userId, userName }) => {
    const { socket, isConnected } = useSocket();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const bidAmount = currentBid + 10;

    const handleBid = useCallback(() => {
        if (!socket || !isConnected || disabled || isLoading) return;

        setIsLoading(true);
        setError(null);
        setSuccess(false);

        // Send bid to server
        socket.emit('BID_PLACED', {
            itemId,
            bidAmount,
            userId,
            userName
        });

        // Listen for response
        const handleSuccess = (data) => {
            if (data.itemId === itemId) {
                setIsLoading(false);
                setSuccess(true);
                setTimeout(() => setSuccess(false), 2000);
                socket.off('BID_SUCCESS', handleSuccess);
                socket.off('BID_ERROR', handleError);
            }
        };

        const handleError = (data) => {
            if (data.itemId === itemId) {
                setIsLoading(false);
                setError(data.error);
                setTimeout(() => setError(null), 3000);
                socket.off('BID_SUCCESS', handleSuccess);
                socket.off('BID_ERROR', handleError);
            }
        };

        socket.on('BID_SUCCESS', handleSuccess);
        socket.on('BID_ERROR', handleError);

        // Timeout after 5 seconds
        setTimeout(() => {
            setIsLoading(false);
            socket.off('BID_SUCCESS', handleSuccess);
            socket.off('BID_ERROR', handleError);
        }, 5000);

    }, [socket, isConnected, disabled, isLoading, itemId, bidAmount, userId, userName]);

    const buttonText = () => {
        if (!isConnected) return 'Connecting...';
        if (isLoading) return 'Placing Bid...';
        if (success) return '✓ Bid Placed!';
        if (disabled) return 'Auction Ended';
        return `Bid $${bidAmount.toLocaleString()}`;
    };

    return (
        <div className="bid-button-container">
            <button
                className={`bid-button ${isLoading ? 'loading' : ''} ${success ? 'success' : ''} ${error ? 'error' : ''} ${disabled ? 'disabled' : ''}`}
                onClick={handleBid}
                disabled={disabled || isLoading || !isConnected}
            >
                {isLoading && <span className="spinner"></span>}
                <span className="button-text">{buttonText()}</span>
            </button>
            {error && (
                <div className="bid-error">
                    <span className="error-icon">⚠️</span>
                    {error}
                </div>
            )}
        </div>
    );
};

export default BidButton;
