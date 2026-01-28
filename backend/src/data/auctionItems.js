// In-memory auction items store
// End times are calculated relative to server start

const getEndTime = (minutesFromNow) => {
  return new Date(Date.now() + minutesFromNow * 60 * 1000).toISOString();
};

const auctionItems = [
  {
    id: '1',
    title: 'Vintage Rolex Submariner',
    description: 'Rare 1960s Rolex Submariner in excellent condition. Original box and papers included.',
    imageUrl: 'https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=400&h=300&fit=crop',
    startingPrice: 5000,
    currentBid: 5000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(2880), // 2 days
    status: 'active'
  },
  {
    id: '2',
    title: 'MacBook Pro M3 Max',
    description: 'Brand new Apple MacBook Pro 16" with M3 Max chip, 64GB RAM, 1TB SSD.',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
    startingPrice: 2500,
    currentBid: 2500,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(3600), // 2.5 days
    status: 'active'
  },
  {
    id: '3',
    title: 'Original Banksy Print',
    description: 'Authenticated Banksy "Girl with Balloon" limited edition print, 50/150.',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=300&fit=crop',
    startingPrice: 15000,
    currentBid: 15000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(4320), // 3 days
    status: 'active'
  },
  {
    id: '4',
    title: 'Tesla Model S Plaid',
    description: '2024 Tesla Model S Plaid, Pearl White, Full Self-Driving, only 500 miles.',
    imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400&h=300&fit=crop',
    startingPrice: 80000,
    currentBid: 80000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(2160), // 1.5 days
    status: 'active'
  },
  {
    id: '5',
    title: 'Signed Michael Jordan Jersey',
    description: 'Authentic Chicago Bulls #23 jersey signed by Michael Jordan. PSA/DNA certified.',
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop',
    startingPrice: 3000,
    currentBid: 3000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(3960), // 2.75 days
    status: 'active'
  },
  {
    id: '6',
    title: 'Rare Pokemon Card Collection',
    description: 'Complete first edition Base Set, including Charizard. All cards PSA 9-10 graded.',
    imageUrl: 'https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=400&h=300&fit=crop',
    startingPrice: 50000,
    currentBid: 50000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(4320), // 3 days
    status: 'active'
  },
  {
    id: '7',
    title: 'Hermès Birkin Bag 35',
    description: 'Brand new Hermès Birkin 35 in Togo leather, Gold hardware. Rare orange color.',
    imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=300&fit=crop',
    startingPrice: 25000,
    currentBid: 25000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(3240), // 2.25 days
    status: 'active'
  },
  {
    id: '8',
    title: 'Vintage Gibson Les Paul 1959',
    description: 'Holy Grail guitar! All-original 1959 Gibson Les Paul Standard in Sunburst.',
    imageUrl: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=400&h=300&fit=crop',
    startingPrice: 350000,
    currentBid: 350000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(2520), // 1.75 days
    status: 'active'
  },
  {
    id: '9',
    title: 'Rare Digital Art Collection',
    description: 'Exclusive digital art collection with full IP rights. Highly sought after by collectors.',
    imageUrl: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=400&h=300&fit=crop',
    startingPrice: 75000,
    currentBid: 75000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(3780), // 2.6 days
    status: 'active'
  },
  {
    id: '10',
    title: 'Patek Philippe Nautilus 5711',
    description: 'Discontinued Patek Philippe Nautilus 5711/1A. Brand new, sealed, 2024 production.',
    imageUrl: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=300&fit=crop',
    startingPrice: 180000,
    currentBid: 180000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(4140), // 2.9 days
    status: 'active'
  },
  {
    id: '11',
    title: 'Rare First Edition Harry Potter',
    description: 'First edition, first print Harry Potter and the Philosopher\'s Stone. Near mint.',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop',
    startingPrice: 45000,
    currentBid: 45000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(2700), // 1.9 days
    status: 'active'
  },
  {
    id: '12',
    title: 'Lamborghini Aventador SVJ',
    description: '2023 Lamborghini Aventador SVJ in Verde Mantis. Only 900 miles, garage kept.',
    imageUrl: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop',
    startingPrice: 550000,
    currentBid: 550000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(4320), // 3 days
    status: 'active'
  },
  {
    id: '13',
    title: 'Beeple Digital Artwork',
    description: 'Original Beeple "Everydays" series digital artwork. Authenticated with COA.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
    startingPrice: 120000,
    currentBid: 120000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(3000), // 2.1 days
    status: 'active'
  },
  {
    id: '14',
    title: 'Vintage Leica M3 Camera',
    description: '1954 Leica M3 in pristine condition. Matching serial numbers, original leather case.',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop',
    startingPrice: 8500,
    currentBid: 8500,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(2640), // 1.8 days
    status: 'active'
  },
  {
    id: '15',
    title: 'Supreme x Louis Vuitton Trunk',
    description: 'Extremely rare 2017 Supreme x Louis Vuitton collaboration trunk. 1 of 100 made.',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
    startingPrice: 95000,
    currentBid: 95000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(3420), // 2.4 days
    status: 'active'
  },
  {
    id: '16',
    title: 'Signed Kobe Bryant Sneakers',
    description: 'Game-worn Nike Kobe 6 signed by Kobe Bryant. PSA authenticated, includes case.',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
    startingPrice: 42000,
    currentBid: 42000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(3900), // 2.7 days
    status: 'active'
  },
  {
    id: '17',
    title: 'Steinway Model D Grand Piano',
    description: '2020 Steinway Model D Concert Grand. Polished ebony finish, barely played.',
    imageUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=300&fit=crop',
    startingPrice: 175000,
    currentBid: 175000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(4200), // 2.9 days
    status: 'active'
  },
  {
    id: '18',
    title: 'Rare Wine Collection',
    description: 'Collection of 12 bottles: 1982 Chateau Lafite, Petrus, and Romanee-Conti.',
    imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop',
    startingPrice: 85000,
    currentBid: 85000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(2340), // 1.6 days
    status: 'active'
  },
  {
    id: '19',
    title: 'Cartier Diamond Necklace',
    description: 'Vintage Cartier 18K white gold necklace with 15 carats of VVS diamonds.',
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop',
    startingPrice: 225000,
    currentBid: 225000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(3660), // 2.5 days
    status: 'active'
  },
  {
    id: '20',
    title: 'SpaceX Flight Suit',
    description: 'Authentic SpaceX crew flight suit. Worn on Inspiration4 mission. With certificate.',
    imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=300&fit=crop',
    startingPrice: 350000,
    currentBid: 350000,
    highestBidderId: null,
    highestBidderName: null,
    auctionEndTime: getEndTime(4080), // 2.8 days
    status: 'active'
  }
];

// Get all items
export const getAllItems = () => {
  return auctionItems.map(item => ({
    ...item,
    status: new Date(item.auctionEndTime) < new Date() ? 'ended' : 'active'
  }));
};

// Get single item by ID
export const getItemById = (id) => {
  const item = auctionItems.find(item => item.id === id);
  if (item) {
    return {
      ...item,
      status: new Date(item.auctionEndTime) < new Date() ? 'ended' : 'active'
    };
  }
  return null;
};

// Update item bid
export const updateItemBid = (id, newBid, bidderId, bidderName) => {
  const item = auctionItems.find(item => item.id === id);
  if (item) {
    item.currentBid = newBid;
    item.highestBidderId = bidderId;
    item.highestBidderName = bidderName;
    return true;
  }
  return false;
};

export default auctionItems;
