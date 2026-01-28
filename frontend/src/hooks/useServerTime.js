import { useState, useEffect, useCallback } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Custom hook for syncing client time with server time
 * This prevents users from manipulating the countdown timer
 */
export const useServerTime = () => {
    const [timeOffset, setTimeOffset] = useState(0);
    const [isSynced, setIsSynced] = useState(false);
    const [syncError, setSyncError] = useState(null);

    // Sync with server on mount
    useEffect(() => {
        const syncTime = async () => {
            try {
                const clientTimeBeforeRequest = Date.now();
                const response = await fetch(`${API_URL}/api/time`);
                const clientTimeAfterRequest = Date.now();
                const data = await response.json();

                // Calculate round-trip time and estimate server time
                const roundTripTime = clientTimeAfterRequest - clientTimeBeforeRequest;
                const estimatedServerTime = data.serverTime + (roundTripTime / 2);

                // Calculate offset between server and client
                const offset = estimatedServerTime - clientTimeAfterRequest;

                setTimeOffset(offset);
                setIsSynced(true);
                setSyncError(null);

                console.log(`[TimeSync] Offset: ${offset}ms, RTT: ${roundTripTime}ms`);
            } catch (error) {
                console.error('[TimeSync] Failed to sync with server:', error);
                setSyncError(error.message);
                setIsSynced(false);
            }
        };

        syncTime();

        // Re-sync every 5 minutes to account for drift
        const interval = setInterval(syncTime, 5 * 60 * 1000);

        return () => clearInterval(interval);
    }, []);

    /**
     * Get the current server-adjusted time
     */
    const getServerTime = useCallback(() => {
        return Date.now() + timeOffset;
    }, [timeOffset]);

    /**
     * Calculate remaining time until a target date
     */
    const getRemainingTime = useCallback((targetTime) => {
        const serverNow = getServerTime();
        const target = new Date(targetTime).getTime();
        return Math.max(0, target - serverNow);
    }, [getServerTime]);

    return {
        getServerTime,
        getRemainingTime,
        timeOffset,
        isSynced,
        syncError
    };
};

export default useServerTime;
