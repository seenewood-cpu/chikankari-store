const firstNames = [
  "Sarah", "Fatima", "Emma", "Priya", "Aisha", "Maya", "Leila", "Zara",
  "Olivia", "Sophia", "Amina", "Nadia", "Layla", "Yasmin", "Hana",
  "Mia", "Chloe", "Isabella", "Ella", "Scarlett", "Grace", "Lily",
  "Ava", "Charlotte", "Amelia", "Harper", "Evelyn", "Abigail", "Emily",
  "Ella", "Madison", "Victoria", "Aria", "Grace", "Chloe", "Penelope",
  "Layla", "Riley", "Zoey", "Nora", "Lily", "Eleanor", "Hannah",
  "Lillian", "Addison", "Aubrey", "Ellie", "Stella", "Natalie", "Zoe",
];

const lastInitials = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const comments = [
  "Absolutely love this piece!",
  "The embroidery is stunning.",
  "Worth every penny. Beautiful craftsmanship.",
  "Got so many compliments wearing this.",
  "The fabric quality is exceptional.",
  "Perfect for special occasions.",
  "Fits beautifully and looks elegant.",
  "The handwork detail is incredible.",
  "My new favorite outfit!",
  "Shipping was fast and the dress is gorgeous.",
  "Exceeded my expectations completely.",
  "The colors are even more beautiful in person.",
  "So comfortable yet so elegant.",
  "This is wearable art. Truly special.",
  "Bought this for a wedding and it was perfect.",
  "The attention to detail is remarkable.",
  "Soft fabric and flawless stitching.",
  "I feel like a queen in this!",
  "Already ordering another one in a different color.",
  "The craftsmanship shows in every stitch.",
  "Beautiful dress, true to size.",
  "This chikankari work is authentic and gorgeous.",
  "Elegant and timeless piece.",
  "The embroidery pattern is unique and lovely.",
  "Highly recommend for anyone who appreciates quality.",
  "Looks exactly like the photos. Very happy.",
  "The dress drapes perfectly.",
  "Customer service was great too.",
  "This is exactly what I was looking for.",
  "The quality is unmatched at this price.",
];

const usedCombos = new Set<string>();

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateReviews(productId: string, count?: number): {
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}[] {
  const reviewCount = count ?? randomInt(2, 4);
  const reviews: {
    author: string;
    rating: number;
    comment: string;
    date: string;
    verified: boolean;
  }[] = [];

  // Weighted ratings: heavily biased toward high ratings
  const ratingPool = [
    10, 10, 10, 10, 10, 10, 10, 10, 10, 10,
    9, 9, 9, 9, 9, 9, 9, 9,
    8, 8, 8, 8, 8, 8,
    7, 7, 7,
    6, 6,
    5,
  ];

  // Shuffle rating pool for this product
  const shuffledRatings = [...ratingPool].sort(() => Math.random() - 0.5);

  for (let i = 0; i < reviewCount; i++) {
    let author: string;
    let comboKey: string;

    // Ensure unique author+comment combo
    do {
      const firstName = pickRandom(firstNames);
      const lastInit = pickRandom(lastInitials.split(""));
      author = `${firstName} ${lastInit}.`;
      const comment = pickRandom(comments);
      comboKey = `${author}|${comment}`;
    } while (usedCombos.has(comboKey));
    usedCombos.add(comboKey);

    const rating = shuffledRatings[i % shuffledRatings.length];

    // Random date in last 6 months
    const daysAgo = randomInt(1, 180);
    const date = new Date(Date.now() - daysAgo * 86400000)
      .toISOString()
      .split("T")[0];

    reviews.push({
      author,
      rating,
      comment: pickRandom(comments),
      date,
      verified: true,
    });
  }

  return reviews;
}
