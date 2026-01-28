import { useState, useEffect, useMemo } from 'react';
import { useServerTime } from '../hooks/useServerTime';
import './CountdownTimer.css';

const CountdownTimer = ({ endTime, onEnd }) => {
    const { getRemainingTime, isSynced } = useServerTime();
    const [remaining, setRemaining] = useState(() => getRemainingTime(endTime));

    useEffect(() => {
        const updateTimer = () => {
            const newRemaining = getRemainingTime(endTime);
            setRemaining(newRemaining);

            if (newRemaining === 0 && onEnd) {
                onEnd();
            }
        };

        // Update immediately
        updateTimer();

        // Update every 100ms for smooth countdown
        const interval = setInterval(updateTimer, 100);

        return () => clearInterval(interval);
    }, [endTime, getRemainingTime, onEnd]);

    const timeDisplay = useMemo(() => {
        const totalSeconds = Math.floor(remaining / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        if (hours > 0) {
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, [remaining]);

    const isUrgent = remaining < 60000; // Less than 1 minute
    const isEnding = remaining < 10000; // Less than 10 seconds
    const hasEnded = remaining === 0;

    return (
        <div
            className={`countdown-timer ${isUrgent ? 'urgent' : ''} ${isEnding ? 'ending' : ''} ${hasEnded ? 'ended' : ''}`}
        >
            <div className="timer-icon">⏱️</div>
            <div className="timer-content">
                {!isSynced && <span className="sync-indicator">Syncing...</span>}
                {hasEnded ? (
                    <span className="timer-ended">AUCTION ENDED</span>
                ) : (
                    <>
                        <span className="timer-label">Ends in</span>
                        <span className="timer-value">{timeDisplay}</span>
                    </>
                )}
            </div>
        </div>
    );
};

export default CountdownTimer;
