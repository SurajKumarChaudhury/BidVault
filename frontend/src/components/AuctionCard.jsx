import { useState, useEffect, useCallback } from 'react';
import CountdownTimer from './CountdownTimer';
import BidButton from './BidButton';
import { useServerTime } from '../hooks/useServerTime';
import { useHoverSound } from '../hooks/useHoverSound';
import './AuctionCard.css';

const AuctionCard = ({ item, userId, userName, onBidUpdate }) => {
    const { getRemainingTime } = useServerTime();
    const { playHoverSound } = useHoverSound();
    const [isFlashing, setIsFlashing] = useState(false);
    const [previousBid, setPreviousBid] = useState(item.currentBid);
    const [isEnded, setIsEnded] = useState(false);

    const isWinning = item.highestBidderId === userId;
    const wasOutbid = previousBid === item.currentBid && item.highestBidderId && item.highestBidderId !== userId && previousBid !== item.startingPrice;
    const justOutbid = !isWinning && item.highestBidderId !== null && previousBid < item.currentBid && previousBid !== item.startingPrice;

    // Check if auction has ended
    useEffect(() => {
        const remaining = getRemainingTime(item.auctionEndTime);
        setIsEnded(remaining === 0);
    }, [item.auctionEndTime, getRemainingTime]);

    // Flash animation when bid updates
    useEffect(() => {
        if (item.currentBid !== previousBid) {
            setIsFlashing(true);
            const timer = setTimeout(() => {
                setIsFlashing(false);
                setPreviousBid(item.currentBid);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [item.currentBid, previousBid]);

    const handleAuctionEnd = useCallback(() => {
        setIsEnded(true);
    }, []);

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(price);
    };

    return (
        <div
            className={`auction-card ${isFlashing ? 'flash' : ''} ${isWinning ? 'winning' : ''} ${justOutbid ? 'outbid' : ''} ${isEnded ? 'ended' : ''}`}
            onMouseEnter={playHoverSound}
        >
            {/* Status Badge */}
            {isWinning && !isEnded && (
                <div className="status-badge winning-badge">
                    <span className="badge-icon">👑</span>
                    <span>You're Winning!</span>
                </div>
            )}
            {justOutbid && !isEnded && (
                <div className="status-badge outbid-badge">
                    <span className="badge-icon">⚡</span>
                    <span>You've Been Outbid!</span>
                </div>
            )}
            {isEnded && isWinning && (
                <div className="status-badge won-badge">
                    <span className="badge-icon">🏆</span>
                    <span>You Won!</span>
                </div>
            )}
            {isEnded && !isWinning && item.highestBidderId && (
                <div className="status-badge lost-badge">
                    <span className="badge-icon">😔</span>
                    <span>Auction Ended</span>
                </div>
            )}

            {/* Item Image */}
            <div className="card-image-container">
                <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="card-image"
                    loading="lazy"
                />
                <div className="image-overlay"></div>
            </div>

            {/* Card Content */}
            <div className="card-content">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-description">{item.description}</p>

                {/* Price Section */}
                <div className="price-section">
                    <div className="current-bid">
                        <span className="price-label">Current Bid</span>
                        <span className={`price-value ${isFlashing ? 'animate' : ''}`}>
                            {formatPrice(item.currentBid)}
                        </span>
                    </div>
                    {item.highestBidderName && (
                        <div className="highest-bidder">
                            <span className="bidder-label">Highest Bidder</span>
                            <span className="bidder-name">
                                {item.highestBidderId === userId ? 'You' : item.highestBidderName}
                            </span>
                        </div>
                    )}
                </div>

                {/* Timer */}
                <CountdownTimer
                    endTime={item.auctionEndTime}
                    onEnd={handleAuctionEnd}
                />

                {/* Bid Button */}
                <BidButton
                    itemId={item.id}
                    currentBid={item.currentBid}
                    disabled={isEnded}
                    userId={userId}
                    userName={userName}
                />
            </div>
        </div>
    );
};

export default AuctionCard;
