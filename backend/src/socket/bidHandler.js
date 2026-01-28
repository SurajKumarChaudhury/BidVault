import { getItemById, updateItemBid } from '../data/auctionItems.js';
import { bidLock } from '../utils/bidLock.js';

/**
 * Handle all bid-related socket events
 * @param {Object} io - Socket.io server instance
 * @param {Object} socket - Individual socket connection
 */
export const setupBidHandlers = (io, socket) => {

    /**
     * BID_PLACED event handler
     * 
     * Expected payload:
     * {
     *   itemId: string,
     *   bidAmount: number,
     *   userId: string,
     *   userName: string
     * }
     */
    socket.on('BID_PLACED', async (data) => {
        const { itemId, bidAmount, userId, userName } = data;

        console.log(`[BID_PLACED] User ${userName} (${userId}) bidding $${bidAmount} on item ${itemId}`);

        // Validate required fields
        if (!itemId || !bidAmount || !userId) {
            socket.emit('BID_ERROR', {
                success: false,
                error: 'Missing required fields',
                itemId
            });
            return;
        }

        // Acquire lock for this item - this is where race condition is handled!
        const release = await bidLock.acquire(itemId);

        try {
            // Get current item state (AFTER acquiring lock)
            const item = getItemById(itemId);

            if (!item) {
                socket.emit('BID_ERROR', {
                    success: false,
                    error: 'Item not found',
                    itemId
                });
                return;
            }

            // Check if auction has ended
            if (new Date(item.auctionEndTime) < new Date()) {
                socket.emit('BID_ERROR', {
                    success: false,
                    error: 'Auction has ended',
                    itemId
                });
                return;
            }

            // Check if bid is higher than current bid
            if (bidAmount <= item.currentBid) {
                socket.emit('BID_ERROR', {
                    success: false,
                    error: 'Outbid! Someone placed a higher bid',
                    itemId,
                    currentBid: item.currentBid
                });
                return;
            }

            // Store previous highest bidder for notification
            const previousBidderId = item.highestBidderId;

            // Update the bid
            updateItemBid(itemId, bidAmount, userId, userName);

            console.log(`[BID_PLACED] Success! Item ${itemId} new bid: $${bidAmount} by ${userName}`);

            // Notify the bidder of success
            socket.emit('BID_SUCCESS', {
                success: true,
                itemId,
                newBid: bidAmount,
                message: 'Your bid was placed successfully!'
            });

            // Broadcast UPDATE_BID to ALL connected clients (including sender)
            io.emit('UPDATE_BID', {
                itemId,
                currentBid: bidAmount,
                highestBidderId: userId,
                highestBidderName: userName,
                timestamp: Date.now()
            });

            // If there was a previous bidder and it's not the same person, notify them
            if (previousBidderId && previousBidderId !== userId) {
                io.emit('OUTBID_NOTIFICATION', {
                    itemId,
                    previousBidderId,
                    newBid: bidAmount,
                    newBidderName: userName
                });
            }

        } finally {
            // Always release the lock
            release();
        }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
        console.log(`[Socket] Client disconnected: ${socket.id}`);
    });
};

export default setupBidHandlers;
