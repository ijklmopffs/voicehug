export const UNSPLASH_IMAGES = {
  heroSmileCall:
    "https://plus.unsplash.com/premium_photo-1681486194326-25a8fc528da6?auto=format&fit=crop&w=1000&q=80",
  womanPhonePortrait:
    "https://images.unsplash.com/photo-1530698060343-ae5da1a26d7f?auto=format&fit=crop&w=1000&q=80",
  studioMic:
    "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=1000&q=80",
  celebrationParty:
    "https://plus.unsplash.com/premium_photo-1661490665324-7d67c67be2a3?auto=format&fit=crop&w=1000&q=80",
  warmEmbrace:
    "https://plus.unsplash.com/premium_photo-1670588775988-ae6d15872e3c?auto=format&fit=crop&w=1000&q=80",
  milestoneWin:
    "https://plus.unsplash.com/premium_photo-1707155465551-0d2b570926d6?auto=format&fit=crop&w=1000&q=80",
  groupConversation:
    "https://plus.unsplash.com/premium_photo-1661490665324-7d67c67be2a3?auto=format&fit=crop&w=1000&q=80",
  avatarMaya:
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&h=400&q=80",
  avatarDaniel:
    "https://plus.unsplash.com/premium_photo-1674777843203-da3ebb9fbca0?auto=format&fit=crop&w=400&h=400&q=80",
  avatarAmara:
    "https://plus.unsplash.com/premium_photo-1683140621573-233422bfc7f1?auto=format&fit=crop&w=400&h=400&q=80",
};

export function formatNaira(amount) {
  return `₦${Number(amount || 0).toLocaleString("en-NG")}`;
}

export const CALL_TYPES = [
  {
    id: "regular",
    name: "Regular Call",
    localPrice: 3000,
    internationalPrice: 4000,
    description:
      "Connect warmly with a loved one for a heartfelt birthday wish, appreciation note, or spontaneous check-in. Call recording is included at no extra cost.",
  },
];

export const RECORDING_PRICE = 0;

export const COUNTRIES = [
  "Nigeria",
  "United Kingdom",
  "United States",
  "Canada",
  "Ghana",
  "South Africa",
  "Other International",
];

export const RELATIONSHIPS = [
  "Mother",
  "Father",
  "Daughter",
  "Son",
  "Brother",
  "Sister",
  "Wife",
  "Husband",
  "Girlfriend",
  "Boyfriend",
  "Best Friend",
  "Friend",
  "Colleague",
  "Mentor",
  "Other",
];

export const OCCASIONS = [
  {
    id: "birthday",
    label: "Birthday Surprise",
    tagline: "Joyful wishes, custom stories, and celebratory warmth.",
    badge: "Most Popular",
  },
  {
    id: "valentine",
    label: "Valentine's Day",
    tagline:
      "Sweet voice notes and heartfelt affection for your favorite person.",
    badge: "Sweet",
  },
  {
    id: "appreciation",
    label: "Thank You / Appreciation",
    tagline: "Let mentors, parents, or friends hear how deeply they matter.",
    badge: "Heartfelt",
  },
  {
    id: "celebration",
    label: "Milestone / Graduation",
    tagline: "Cheer loudly for graduations, new jobs, or big life wins.",
    badge: "Uplifting",
  },
  {
    id: "comfort",
    label: "Encouragement & Care",
    tagline: "A gentle, soothing check-in when someone needs warmth.",
    badge: "Gentle",
  },
  {
    id: "romantic",
    label: "Romantic Call",
    tagline:
      "Whispered admiration and thoughtful love words across any distance.",
    badge: "Love",
  },
  {
    id: "anniversary",
    label: "Anniversary & Love Note",
    tagline: "Celebrate your years together with a nostalgic voice dedication.",
    badge: "Romantic",
  },
  {
    id: "fathers-day",
    label: "Father's Day",
    tagline: "Honor Dad with gratitude, pride, and warm family wishes.",
    badge: "Family",
  },
  {
    id: "mothers-day",
    label: "Mother's Day",
    tagline:
      "Celebrate Mom with heartfelt appreciation for everything she does.",
    badge: "Family",
  },
  {
    id: "girlfriends-day",
    label: "Girlfriend's Day",
    tagline: "Make her smile effortlessly with a sweet surprise ring.",
    badge: "Special",
  },
  {
    id: "boyfriends-day",
    label: "Boyfriend's Day",
    tagline: "Let him hear how much he is appreciated and celebrated.",
    badge: "Special",
  },
];

export const CALL_SAMPLES = [
  {
    id: "sample-birthday",
    title: "Birthday Morning Surprise",
    category: "Birthday Call",
    durationLabel: "0:18 preview",
    image: UNSPLASH_IMAGES.celebrationParty,
    imageAlt: "Happy Nigerian family celebrating and smiling outdoors",
    notes: [261.63, 329.63, 392.0, 523.25, 392.0, 440.0, 523.25],
    lines: [
      "“Good morning, Tolu! This isn’t a regular Tuesday call—your sister Maya sent a VoiceHug across Lagos…”",
      "“…She wanted you to hear how proud she is of your new studio, and asked us to kick off chapter 28 with joy!”",
    ],
  },
  {
    id: "sample-appreciation",
    title: "Thank You, Mom",
    category: "Appreciation Call",
    durationLabel: "0:18 preview",
    image: UNSPLASH_IMAGES.warmEmbrace,
    imageAlt: "Warm embrace between loved ones in soft natural light",
    notes: [293.66, 369.99, 440.0, 587.33, 493.88, 440.0, 369.99],
    lines: [
      "“Hi Mrs. Adeyemi, I’m calling from VoiceHug with a gratitude note from Daniel in Abuja…”",
      "“…He wrote: ‘Thank you for every late-night prayer and warm meal. I carry your kindness everywhere I go.’”",
    ],
  },
  {
    id: "sample-milestone",
    title: "Big Promotion Cheers",
    category: "Celebration Call",
    durationLabel: "0:18 preview",
    image: UNSPLASH_IMAGES.womanPhonePortrait,
    imageAlt:
      "Young Nigerian woman smiling while checking her phone in a cozy cafe",
    notes: [329.63, 415.3, 493.88, 659.25, 587.33, 493.88, 659.25],
    lines: [
      "“Hello Jordan! Surprise—your university crew pooled together a VoiceHug to celebrate your Senior Lead announcement!”",
      "“…They said you earned every ounce of this win and dinner is officially on them this Friday night.”",
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Maya Adeyemi",
    location: "London → Lagos",
    occasion: "Birthday Surprise",
    quote:
      "My little brother was speechless for the first ten seconds and then couldn’t stop laughing. Receiving the keepsake audio clip made me cry happy tears at work.",
    avatar: UNSPLASH_IMAGES.avatarMaya,
  },
  {
    id: "t2",
    name: "Daniel Okafor",
    location: "Lagos → Abuja",
    occasion: "Appreciation Call",
    quote:
      "I booked a same-day call for my mom after her retirement week. The VoiceHug caller spoke with such genuine warmth that Mom still replays the recording every Sunday.",
    avatar: UNSPLASH_IMAGES.avatarDaniel,
  },
  {
    id: "t3",
    name: "Amara Nwosu",
    location: "Abuja → Port Harcourt",
    occasion: "Encouragement & Care",
    quote:
      "My best friend was going through a tough exam week. Scheduling an encouragement call took two minutes and completely lifted her spirits.",
    avatar: UNSPLASH_IMAGES.avatarAmara,
  },
];

export const TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
  "07:30 PM",
  "09:00 PM",
];

export const FAQS = [
  {
    q: "Are VoiceHug calls made by real people?",
    a: "Yes! Every single VoiceHug call is delivered live by a trained human voice host—never an automated robocall—so your loved one feels genuine warmth and natural conversation.",
  },
  {
    q: "How fast can a call be scheduled?",
    a: "You can schedule weeks in advance or choose a same-day slot (with at least 3 hours notice) for last-minute birthdays and spontaneous check-ins.",
  },
  {
    q: "What happens if the recipient does not pick up?",
    a: "If they miss the first ring, our host tries again within 20 minutes and sends a polite text nudge asking them to expect a surprise delivery. You can also reschedule anytime from Manage Booking.",
  },
  {
    q: "Can I keep a recording of their reaction?",
    a: "Yes! Call recording is included in your original call price at no extra fee—just select Yes when booking.",
  },
];
