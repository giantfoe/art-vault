// ===================================================================
// ARTS VAULT — Mock Data Layer
// Authentic Sierra Leonean art marketplace data
// ===================================================================

export const artists = [
  {
    id: "artist-1",
    name: "Ibrahim Kamara",
    artistName: "Ibrahim Kamara",
    bio: "Redefining the boundary between traditional textile artistry and contemporary expression. Kamara's work exists as a bridge between Freetown's heritage and the modern art world, drawing from the rich patterns of gara dyeing and the geometric precision of Mende textile traditions.",
    location: "Freetown, Sierra Leone",
    photo: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1400&h=600&fit=crop",
    medium: ["Textiles & Fabrics", "Mixed Media"],
    socialMedia: { instagram: "@ibrahimkamara_art", twitter: "@ikamara" },
    verified: true,
    tier: "Vault Certified",
    totalSales: 47,
    rating: 4.9,
    joinedDate: "2024-03-15",
    quote: "Art is the only historical record that remains honest when the empire fails."
  },
  {
    id: "artist-2",
    name: "Aminata Conteh",
    artistName: "Aminata Conteh",
    bio: "A visionary painter whose canvases capture the kinetic energy of Freetown's streets — the market women, the fishermen of Aberdeen, the children playing in the Cotton Tree's shadow. Her palette is drawn from Sierra Leone's sunsets and earth.",
    location: "Freetown, Sierra Leone",
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1400&h=600&fit=crop",
    medium: ["Paintings & Drawings"],
    socialMedia: { instagram: "@aminata_art" },
    verified: true,
    tier: "Established",
    totalSales: 18,
    rating: 4.7,
    joinedDate: "2024-06-20",
    quote: "Every brushstroke carries the weight of those who walked before us."
  },
  {
    id: "artist-3",
    name: "Mohamed Bangura",
    artistName: "Mo Bangura",
    bio: "Master woodcarver working in the tradition of the Temne and Mende peoples. Bangura transforms local hardwoods into contemporary sculptures that speak to themes of identity, migration, and cultural memory.",
    location: "Bo, Sierra Leone",
    photo: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1400&h=600&fit=crop",
    medium: ["Sculpture & Carvings"],
    socialMedia: { instagram: "@mobangura_sculpt" },
    verified: true,
    tier: "Vault Certified",
    totalSales: 32,
    rating: 4.8,
    joinedDate: "2024-01-10",
    quote: "The wood already knows its shape. I simply free it."
  },
  {
    id: "artist-4",
    name: "Fatmata Sesay",
    artistName: "Fatmata Sesay",
    bio: "Documentary photographer whose lens explores the intersection of tradition and modernity in Sierra Leone. Her series 'The New Freetown' has been exhibited across West Africa and Europe.",
    location: "Freetown, Sierra Leone",
    photo: "https://images.unsplash.com/photo-1531123414780-f74242c2b052?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1400&h=600&fit=crop",
    medium: ["Photography"],
    socialMedia: { instagram: "@fatmata_lens" },
    verified: false,
    tier: "Emerging",
    totalSales: 4,
    rating: 4.6,
    joinedDate: "2025-01-05",
    quote: "Through the lens, ordinary moments become monuments."
  },
  {
    id: "artist-5",
    name: "Abdulai Koroma",
    artistName: "Abdulai K.",
    bio: "Digital artist and illustrator blending traditional Temne motifs with futuristic aesthetics. His 'Afrofuturism Sierra Leone' series reimagines Freetown as a technological utopia grounded in ancestral wisdom.",
    location: "Makeni, Sierra Leone",
    photo: "https://images.unsplash.com/photo-1506803682981-6e718a9dd3ee?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1634017839464-5c339ebe3579?w=1400&h=600&fit=crop",
    medium: ["Digital Art & Prints", "Mixed Media"],
    socialMedia: { instagram: "@abdulai_digital" },
    verified: true,
    tier: "Established",
    totalSales: 12,
    rating: 4.5,
    joinedDate: "2024-09-01",
    quote: "The future of Africa begins in the patterns of our past."
  },
  {
    id: "artist-6",
    name: "Isatu Kargbo",
    artistName: "Isatu Kargbo",
    bio: "A master of gara tie-dye and batik, Kargbo elevates traditional Sierra Leonean textile craft into contemporary wall art. Each piece requires weeks of meticulous hand-dyeing using natural indigo and kola nut extracts.",
    location: "Kenema, Sierra Leone",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1604871000636-074fa5117945?w=1400&h=600&fit=crop",
    medium: ["Textiles & Fabrics"],
    socialMedia: { instagram: "@isatu_gara" },
    verified: true,
    tier: "Vault Certified",
    totalSales: 28,
    rating: 4.9,
    joinedDate: "2024-02-28",
    quote: "My grandmother's hands live in every fold of fabric I create."
  }
];

export const categories = [
  "Paintings & Drawings",
  "Sculpture & Carvings",
  "Photography",
  "Textiles & Fabrics",
  "Digital Art & Prints",
  "Mixed Media & Installations",
];

const uniqueArtworks = [
  // 20 Buy Now Artworks
  { title: "Freetown Market Morning", category: "Paintings & Drawings", type: "buy_now", image: "/images/artworks/freetown_market_painting.png", desc: "A vibrant oil painting capturing the bustling energy of the Freetown market as the sun rises." },
  { title: "The Cotton Tree's Shadow", category: "Paintings & Drawings", type: "buy_now", image: "/images/artworks/cotton_tree_painting.png", desc: "Acrylic study of Sierra Leone's iconic historical landmark under the midday sun." },
  { title: "Lumley Beach Sunset", category: "Photography", type: "buy_now", image: "/images/artworks/lumley_beach_sunset.png", desc: "A sweeping wide-angle capture of the Atlantic ocean meeting the shores of Lumley Beach." },
  { title: "Mende Ancestor Mask", category: "Sculpture & Carvings", type: "buy_now", image: "/images/artworks/mende_ancestor_mask.png", desc: "Hand-carved ebony wood mask representing the ancestral spirits of the Mende people." },
  { title: "Gara Dyed Tapestry", category: "Textiles & Fabrics", type: "buy_now", image: "/images/artworks/gara_dyed_tapestry.png", desc: "Traditional gara tie-dye fabric crafted with natural indigo and kola nut." },
  { title: "Streets of Bo", category: "Photography", type: "buy_now", image: "/images/artworks/streets_of_bo.png", desc: "Documentary-style black and white photography of daily life in Bo City." },
  { title: "Fishermen of Aberdeen", category: "Paintings & Drawings", type: "buy_now", image: "/images/artworks/fishermen_of_aberdeen.png", desc: "Thick impasto painting showing local fishermen pulling in their morning catch." },
  { title: "Krio Heritage", category: "Mixed Media & Installations", type: "buy_now", image: "/images/artworks/krio_heritage_art.png", desc: "A collage layered with historical documents and traditional Krio print dresses." },
  { title: "Sierra Leonean Savanna", category: "Paintings & Drawings", type: "buy_now", image: "/images/artworks/sierra_savanna_painting.png", desc: "An impressionist view of the golden savanna stretching across the northern provinces." },
  { title: "Diamond in the Rough", category: "Sculpture & Carvings", type: "buy_now", image: "/images/artworks/diamond_rough_sculpture.png", desc: "A raw soapstone carving reflecting the complex mining history of the nation." },
  { title: "Rhythms of the Bubu", category: "Digital Art & Prints", type: "buy_now", image: "/images/artworks/rhythms_of_bubu.png", desc: "A rhythmic digital illustration honoring the traditional Bubu music." },
  { title: "Kenema Gold", category: "Paintings & Drawings", type: "buy_now", image: "/images/artworks/kenema_gold_painting.png", desc: "Golden hues dominate this abstract piece depicting the wealth of Kenema's agriculture." },
  { title: "The Lion Mountain", category: "Photography", type: "buy_now", image: "/images/artworks/lion_mountain_photo.png", desc: "A striking long-exposure photograph of the sprawling mountains shielding Freetown." },
  { title: "Temne Patterns", category: "Textiles & Fabrics", type: "buy_now", image: "/images/artworks/temne_patterns_fabric.png", desc: "Intricate geometric weaves showcasing the aesthetic mastery of the Temne." },
  { title: "Makeni Traders", category: "Paintings & Drawings", type: "buy_now", image: "/images/artworks/makeni_traders.png", desc: "A stylized illustration of resilient market women in Makeni." },
  { title: "Afrofuturist Freetown", category: "Digital Art & Prints", type: "buy_now", image: "/images/artworks/afrofuturist_freetown.png", desc: "Sci-fi inspired rendering of Freetown centuries from now." },
  { title: "The Gola Forest", category: "Photography", type: "buy_now", image: "/images/artworks/gola_forest_photo.png", desc: "Lush, dense greenery captured deep inside the ancient Gola Rainforest." },
  { title: "Nomoli Guardian", category: "Sculpture & Carvings", type: "buy_now", image: "/images/artworks/nomoli_guardian.png", desc: "Contemporary recreation of the sacred Nomoli stone figures." },
  { title: "Visions of Bonthe", category: "Mixed Media & Installations", type: "buy_now", image: "/images/artworks/visions_of_bonthe.png", desc: "Mixed media incorporating sand, shell, and acrylic to depict Bonthe Island." },
  { title: "Sherbro Island Life", category: "Paintings & Drawings", type: "buy_now", image: "/images/artworks/sherbro_island_watercolor.png", desc: "A quiet, serene watercolor piece showing the tranquil waters of Sherbro Island." },

  // 10 Auction Artworks
  { title: "Ancestral Voices", category: "Sculpture & Carvings", type: "auction", image: "/images/artworks/ancestral_voices_sculpture.png", desc: "A masterwork wood carving embodying the whispers of the ancestral plane. Featured in numerous local galleries." },
  { title: "The Independence Flame", category: "Paintings & Drawings", type: "auction", image: "/images/artworks/independence_flame_art.png", desc: "A soaring abstract piece reflecting the fiery passion of Sierra Leone's 1961 independence." },
  { title: "Sunset over the Rokel", category: "Photography", type: "auction", image: "/images/artworks/sunset_rokel.png", desc: "Large-format limited print capturing the majestic Rokel River entirely bathed in late evening gold." },
  { title: "Lungi's Horizon", category: "Paintings & Drawings", type: "auction", image: "/images/artworks/lungi_horizon.png", desc: "Minimalist horizons painted from the shores of Lungi looking towards the capital peninsula." },
  { title: "Midnight Gara", category: "Textiles & Fabrics", type: "auction", image: "/images/artworks/midnight_gara.png", desc: "A deep, almost black indigo tapestry displaying rare starry patterns, taking over a year to dye." },
  { title: "The Poro Society Mask", category: "Sculpture & Carvings", type: "auction", image: "/images/artworks/poro_society_mask.png", desc: "An authentic replica mask symbolizing the deeply secretive and powerful Poro society." },
  { title: "Futa Jallon Echoes", category: "Digital Art & Prints", type: "auction", image: "/images/artworks/futa_jallon_echoes.png", desc: "Spectacular vector illustration combining West African highlands with cosmic phenomena." },
  { title: "Salone Rain", category: "Mixed Media & Installations", type: "auction", image: "/images/artworks/salone_rain.png", desc: "Textured canvas adorned with reclaimed metal, representing the heavy, life-giving rainy season." },
  { title: "Crown of the Paramount Chief", category: "Mixed Media & Installations", type: "auction", image: "/images/artworks/crown_paramount_chief.png", desc: "Repurposed beads, gold leaf, and traditional fabric united into a monumental homage to chiefdoms." },
  { title: "Ode to the Women of Sierra Leone", category: "Paintings & Drawings", type: "auction", image: "/images/artworks/ode_women_sierra_leone.png", desc: "A moving, heavily layered oil portrait sequence dedicated to the matriarchs of the nation." },
];

const getRandomPrice = () => Math.floor(Math.random() * (200000 - 1000 + 1) + 1000);

export const artworks = uniqueArtworks.map((item, index) => {
  const artistId = artists[index % artists.length].id;
  
  return {
    id: `art-${index + 1}`,
    artistId,
    title: item.title,
    description: item.desc,
    price: getRandomPrice(),
    medium: item.category,
    dimensions: { 
      width: Math.floor(Math.random() * 80) + 40, 
      height: Math.floor(Math.random() * 80) + 40, 
      unit: "cm" 
    },
    weight: (Math.random() * 4 + 1).toFixed(1),
    yearCreated: 2024 + Math.floor(Math.random() * 2),
    images: [item.image],
    category: item.category,
    tags: item.title.toLowerCase().split(" ").filter(w => w.length > 3),
    listingType: item.type,
    status: "available",
    featured: Math.random() > 0.7,
    views: Math.floor(Math.random() * 2000),
    favorites: Math.floor(Math.random() * 200),
    createdAt: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
  };
});

export const auctions = artworks.filter(a => a.listingType === "auction").map((artwork, index) => {
  const reservePrice = Math.floor(artwork.price * 0.8);
  const buyNowPrice = Math.floor(artwork.price * 1.5);
  const currentBid = reservePrice + Math.floor(Math.random() * (artwork.price - reservePrice));

  return {
    id: `auction-${index + 1}`,
    artworkId: artwork.id,
    startTime: new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + (Math.random() * 5 + 1) * 24 * 60 * 60 * 1000).toISOString(),
    reservePrice,
    buyNowPrice,
    currentBid,
    totalBids: Math.floor(Math.random() * 20),
    status: "active",
    bids: [
      { id: `bid-${index}-1`, bidderId: `Bidder${Math.floor(Math.random()*1000)}`, amount: reservePrice, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
      { id: `bid-${index}-2`, bidderId: `Bidder${Math.floor(Math.random()*1000)}`, amount: currentBid, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
    ],
  };
});

// Helper functions
export function getArtistById(id) {
  return artists.find((a) => a.id === id);
}

export function getArtworkById(id) {
  return artworks.find((a) => a.id === id);
}

export function getArtworksByArtist(artistId) {
  return artworks.filter((a) => a.artistId === artistId);
}

export function getAuctionByArtworkId(artworkId) {
  return auctions.find((a) => a.artworkId === artworkId);
}

export function getFeaturedArtworks() {
  return artworks.filter((a) => a.featured);
}

export function getActiveAuctions() {
  return auctions.filter((a) => a.status === "active");
}

export function formatPrice(price) {
  return `NLe ${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
  }).format(price)}`;
}

export function getTimeRemaining(endTime) {
  const total = new Date(endTime) - new Date();
  if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);
  return { days, hours, minutes, seconds, total };
}

export function getBidIncrement(currentBid) {
  if (currentBid < 10000) return 500;
  if (currentBid < 50000) return 2500;
  if (currentBid < 100000) return 5000;
  return 10000;
}
