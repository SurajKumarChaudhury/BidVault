import { useCallback, useRef } from 'react';

/**
 * Custom hook for playing hover sound effects
 * Uses Web Audio API for low-latency sound playback
 */
export const useHoverSound = () => {
    const audioContextRef = useRef(null);
    const lastPlayedRef = useRef(0);

    const playHoverSound = useCallback(() => {
        // Throttle: Don't play if less than 100ms since last play
        const now = Date.now();
        if (now - lastPlayedRef.current < 100) return;
        lastPlayedRef.current = now;

        try {
            // Create or reuse AudioContext
            if (!audioContextRef.current) {
                audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
            }

            const ctx = audioContextRef.current;

            // Resume context if suspended (browser autoplay policy)
            if (ctx.state === 'suspended') {
                ctx.resume();
            }

            // Create oscillator for a soft "pop" sound
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            // Configure sound - soft, high-pitched pop
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, ctx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05);
            oscillator.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.1);

            // Volume envelope - quick fade in and out
            gainNode.gain.setValueAtTime(0, ctx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

            // Play the sound
            oscillator.start(ctx.currentTime);
            oscillator.stop(ctx.currentTime + 0.15);

        } catch (error) {
            // Silently fail if audio is not supported
            console.log('Audio not supported:', error);
        }
    }, []);

    return { playHoverSound };
};

export default useHoverSound;
