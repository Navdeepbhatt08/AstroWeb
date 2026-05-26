import profileImage from "../components/image.jpg";

// ==================== CUSTOMIZE YOUR ASTROLOGER DETAILS HERE ====================
export const astrologerDetails = {
  id: 1,
  name: "Pt. Dilip Semwal",
  title: "Renowned Vedic Astrologer", // Your title
  expertise: ["Vedic Astrology", "Kundli Matching", "Remedies","Marriage Compatability"], // Your expertise areas
  experience: 20, // Years of experience
  rating: 4.9,
  reviews: 1050,
  pricePerMinute: 25, // Your consultation rate
  languages: ["Hindi", "English", "Sanskrit"], // Languages you speak
  image: profileImage, // Your profile image URL
  isOnline: true,
  description:
    "Expert Vedic astrologer with 20+ years of experience. Specialized in career guidance, marriage compatibility, and life predictions. Providing accurate remedies and spiritual guidance to transform lives.",
  availability: "Mon-Sat, 9AM-9PM", // Your availability
  qualifications: "Ph.D. in Vedic Astrology, Jyotish Visharad", // Your qualifications
  location: "Dehradun, India", // Your location
  phone: "+91 9930304506", // Your phone number
  email: "dilipsemwal2015@gmail.com", // Your email
  whatsapp: "+91 9930304506", // Your WhatsApp number
  social: {},
  about:
    "With over 20 years of experience in Vedic Astrology, I have helped thousands of individuals find clarity and direction in their lives. My approach combines ancient wisdom with modern understanding to provide practical solutions for career, relationships, health, and spiritual growth.",
};

// For compatibility with existing components
export const mockAstrologers = [astrologerDetails];

// Enhanced services with detailed information
export const astrologerServices = [
  {
    id: 1,
    title: "Palm Reading",
    description: "Detailed analysis of your palm lines to reveal your personality, life path, and future possibilities.",
    icon: "🖐️",
    price: "₹300/session",
    duration: "30 mins",
    details: "Comprehensive palm reading including life line, heart line, and destiny indicators"
  },
  {
    id: 2,
    title: "Kundali Analysis",
    description: "In-depth analysis of your birth chart, planetary alignments, and planetary periods (Dashas).",
    icon: "📊",
    price: "₹500/session",
    duration: "45 mins",
    details: "Complete birth chart analysis with planetary positions, aspects, and timing predictions"
  },
  {
    id: 3,
    title: "Marriage Compatibility",
    description: "Kundli matching and compatibility analysis for couples to ensure a harmonious marriage.",
    icon: "💑",
    price: "₹800/session",
    duration: "60 mins",
    details: "36-guna matching, doshas analysis, and remedies for incompatibilities"
  },
  {
    id: 4,
    title: "Remedial Solutions",
    description: "Personalized gemstone recommendations, sacred mantra guidance, and ritual performance instructions for planetary peace.",
    icon: "💎",
    price: "₹600/session",
    duration: "45 mins",
    details: "Gemstones recommendation, sacred mantras, and ritual performances for planetary peace."
  },
  {
    id: 5,
    title: "Vastu Consultation",
    description: "Harmonize your living or working space with ancient Vastu Shastra principles for peace, health, and prosperity.",
    icon: "🏠",
    price: "₹700/session",
    duration: "60 mins",
    details: "Complete Vastu analysis with recommendations for home and office spaces"
  },
  {
    id: 6,
    title: "Electional Astrology (Muhurth)",
    description: "Finding the most auspicious cosmic timing for weddings, business launches, and important new beginnings.",
    icon: "⏰",
    price: "₹500/session",
    duration: "30 mins",
    details: "Calculate optimal timing for weddings, business launches, and important ceremonies"
  },
  {
    id: 7,
    title: "Annual Solar Return (Varshphal)",
    description: "Yearly predictions and guidance based on your solar return chart to plan and navigate the year ahead.",
    icon: "🌞",
    price: "₹400/session",
    duration: "30 mins",
    details: "Annual horoscope with detailed predictions for all life areas"
  }
];

export const mockHoroscopes = {
  aries: {
    sign: "Aries",
    icon: "♈",
    date: "Mar 21 - Apr 19",
    daily:
      "Today is a great day to take initiative in your career. Your confidence will help you overcome obstacles.",
    weekly:
      "This week brings new opportunities for growth. Stay focused on your goals.",
    luckyNumber: 7,
    luckyColor: "Red",
    element: "Fire",
  },
  taurus: {
    sign: "Taurus",
    icon: "♉",
    date: "Apr 20 - May 20",
    daily:
      "Financial matters look positive today. Avoid impulsive spending and focus on long-term investments.",
    weekly:
      "A stable week ahead. Good time for planning and organizing your finances.",
    luckyNumber: 6,
    luckyColor: "Green",
    element: "Earth",
  },
  gemini: {
    sign: "Gemini",
    icon: "♊",
    date: "May 21 - Jun 20",
    daily:
      "Communication is key today. Express your ideas clearly and you'll find support from unexpected places.",
    weekly:
      "Social connections will bring new opportunities. Network and stay open to collaborations.",
    luckyNumber: 5,
    luckyColor: "Yellow",
    element: "Air",
  },
  cancer: {
    sign: "Cancer",
    icon: "♋",
    date: "Jun 21 - Jul 22",
    daily:
      "Focus on home and family today. Emotional matters need your attention and care.",
    weekly:
      "A nurturing week ahead. Good time for domestic improvements and family bonding.",
    luckyNumber: 2,
    luckyColor: "Silver",
    element: "Water",
  },
  leo: {
    sign: "Leo",
    icon: "♌",
    date: "Jul 23 - Aug 22",
    daily:
      "Your creative energy is at its peak. Use this time to pursue artistic projects or express yourself.",
    weekly:
      "Recognition for your hard work is coming. Stay confident and showcase your talents.",
    luckyNumber: 1,
    luckyColor: "Gold",
    element: "Fire",
  },
  virgo: {
    sign: "Virgo",
    icon: "♍",
    date: "Aug 23 - Sep 22",
    daily:
      "Attention to detail will pay off today. Focus on completing pending tasks efficiently.",
    weekly:
      "Productivity week ahead. Organize your schedule and tackle important projects.",
    luckyNumber: 5,
    luckyColor: "Navy",
    element: "Earth",
  },
  libra: {
    sign: "Libra",
    icon: "♎",
    date: "Sep 23 - Oct 22",
    daily:
      "Balance is key today. Find harmony between work and personal life for optimal well-being.",
    weekly:
      "Relationships take center stage. Strengthen bonds and resolve conflicts diplomatically.",
    luckyNumber: 6,
    luckyColor: "Pink",
    element: "Air",
  },
  scorpio: {
    sign: "Scorpio",
    icon: "♏",
    date: "Oct 23 - Nov 21",
    daily:
      "Your intuition is strong today. Trust your instincts in decision-making processes.",
    weekly:
      "Transformation week ahead. Embrace change and let go of what no longer serves you.",
    luckyNumber: 8,
    luckyColor: "Black",
    element: "Water",
  },
  sagittarius: {
    sign: "Sagittarius",
    icon: "♐",
    date: "Nov 22 - Dec 21",
    daily:
      "Adventure calls today. Be open to new experiences and learning opportunities.",
    weekly:
      "Expansion week ahead. Travel or education could bring positive changes.",
    luckyNumber: 9,
    luckyColor: "Purple",
    element: "Fire",
  },
  capricorn: {
    sign: "Capricorn",
    icon: "♑",
    date: "Dec 22 - Jan 19",
    daily:
      "Career focus today. Your hard work and dedication will be recognized by superiors.",
    weekly:
      "Professional growth week. Set ambitious goals and work systematically toward them.",
    luckyNumber: 4,
    luckyColor: "Brown",
    element: "Earth",
  },
  aquarius: {
    sign: "Aquarius",
    icon: "♒",
    date: "Jan 20 - Feb 18",
    daily:
      "Innovation is your strength today. Think outside the box for creative solutions.",
    weekly:
      "Networking week. Connect with like-minded individuals and share your unique ideas.",
    luckyNumber: 7,
    luckyColor: "Blue",
    element: "Air",
  },
  pisces: {
    sign: "Pisces",
    icon: "♓",
    date: "Feb 19 - Mar 20",
    daily:
      "Your empathy is heightened today. Use it to help others and strengthen relationships.",
    weekly:
      "Spiritual growth week. Focus on meditation, creativity, and emotional healing.",
    luckyNumber: 3,
    luckyColor: "Sea Green",
    element: "Water",
  },
};

export const mockReviews = [
  {
    id: 1,
    astrologerId: 1,
    userName: "Rahul M.",
    rating: 5,
    comment:
      "Amazing consultation! Dr. Rajesh predicted everything accurately. Highly recommended!",
    date: "2024-01-10",
  },
  {
    id: 2,
    astrologerId: 1,
    userName: "Sneha P.",
    rating: 5,
    comment:
      "Very knowledgeable and patient. Took time to explain everything in detail.",
    date: "2024-01-08",
  },
  {
    id: 3,
    astrologerId: 2,
    userName: "Amit K.",
    rating: 4,
    comment:
      "Great tarot reading. Priya has a wonderful energy and provides clear guidance.",
    date: "2024-01-12",
  },
];

export const mockServices = [
  {
    id: 1,
    title: "Vedic Astrology",
    description:
      "Ancient Indian astrology system for accurate life predictions",
    icon: "🔮",
  },
  {
    id: 2,
    title: "Tarot Reading",
    description: "Card-based guidance for love, career, and personal growth",
    icon: "🃏",
  },
  {
    id: 3,
    title: "Numerology",
    description: "Number-based analysis for life path and destiny",
    icon: "🔢",
  },
  {
    id: 4,
    title: "Palmistry",
    description: "Hand reading for insights into personality and future",
    icon: "✋",
  },
  {
    id: 5,
    title: "Kundli Matching",
    description: "Compatibility analysis for marriage and relationships",
    icon: "💑",
  },
  {
    id: 6,
    title: "Vastu Consultation",
    description: "Space harmonization for peace and prosperity",
    icon: "🏠",
  },
];
