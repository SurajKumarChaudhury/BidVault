/**
 * BidLock - Mutex implementation for handling race conditions in bidding
 * 
 * This ensures that when two users bid at the exact same millisecond,
 * only one bid is processed at a time per item. The second bidder
 * will wait for the first to complete, then get an "Outbid" error
 * if their bid is no longer valid.
 */

class BidLock {
    constructor() {
        // Map of itemId -> { locked: boolean, queue: Promise[] }
        this.locks = new Map();
    }

    /**
     * Acquire a lock for a specific item
     * @param {string} itemId - The auction item ID
     * @returns {Promise<Function>} - Resolves with a release function when lock is acquired
     */
    async acquire(itemId) {
        if (!this.locks.has(itemId)) {
            this.locks.set(itemId, {
                locked: false,
                queue: []
            });
        }

        const lock = this.locks.get(itemId);

        return new Promise((resolve) => {
            const tryAcquire = () => {
                if (!lock.locked) {
                    // Lock is free, acquire it
                    lock.locked = true;
                    console.log(`[BidLock] Lock acquired for item ${itemId}`);

                    // Return a release function
                    resolve(() => {
                        lock.locked = false;
                        console.log(`[BidLock] Lock released for item ${itemId}`);

                        // Process next in queue if any
                        if (lock.queue.length > 0) {
                            const next = lock.queue.shift();
                            next();
                        }
                    });
                } else {
                    // Lock is held, add to queue
                    console.log(`[BidLock] Lock busy for item ${itemId}, queuing...`);
                    lock.queue.push(tryAcquire);
                }
            };

            tryAcquire();
        });
    }

    /**
     * Check if an item is currently locked
     * @param {string} itemId - The auction item ID
     * @returns {boolean}
     */
    isLocked(itemId) {
        const lock = this.locks.get(itemId);
        return lock ? lock.locked : false;
    }

    /**
     * Get queue length for an item
     * @param {string} itemId - The auction item ID
     * @returns {number}
     */
    getQueueLength(itemId) {
        const lock = this.locks.get(itemId);
        return lock ? lock.queue.length : 0;
    }
}

// Export singleton instance
export const bidLock = new BidLock();
export default bidLock;
