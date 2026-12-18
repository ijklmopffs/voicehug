export const UNSPLASH_IMAGES = {
  heroSmileCall:
    'https://images.unsplash.com/photo-1486403184395-fc4990866136?auto=format&fit=crop&w=1000&q=80',
  womanPhonePortrait:
    'https://images.unsplash.com/photo-1734122415676-9b461ea4eafc?auto=format&fit=crop&w=1000&q=80',
  warmTravelPhone:
    'https://images.unsplash.com/photo-1610130383669-95917c70ca20?auto=format&fit=crop&w=1000&q=80',
  studioMic:
    'https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=1000&q=80',
  celebrationParty:
    'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=80',
  friendsLaughing:
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80',
  warmEmbrace:
    'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=80',
  groupConversation:
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
  avatarMaya:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=400&q=80',
  avatarDaniel:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
  avatarAmara:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80',
  avatarChloe:
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&h=400&q=80',
};

export function formatNaira(amount) {
  return `₦${Number(amount || 0).toLocaleString('en-NG')}`;
}

export const CALL_TYPES = [
  {
    id: 'regular',
    name: 'Regular Call',
    localPrice: 8000,
    internationalPrice: 18000,
    description:
      'Connect warmly with a loved one for a heartfelt check-in, thank-you, or spontaneous smile. Fast, personal, and memorable.',
  },
  {
    id: 'special',
    name: 'Special Call',
    localPrice: 15000,
    internationalPrice: 25000,
    description:
      'Celebrate birthdays, anniversaries, and big milestones with a custom story plus an optional special song or dedication.',
  },
];

export const RECORDING_PRICE = 3000;

export const COUNTRIES = [
  'Nigeria',
  'United Kingdom',
  'United States',
  'Canada',
  'Ghana',
  'South Africa',
  'Other International',
];

export const RELATIONSHIPS = [
  'Mother',
  'Father',
  'Daughter',
  'Son',
  'Brother',
  'Sister',
  'Wife',
  'Husband',
  'Girlfriend',
  'Boyfriend',
  'Best Friend',
  'Friend',
  'Colleague',
  'Mentor',
  'Other',
];

export const OCCASIONS = [
  {
    id: 'birthday',
    label: 'Birthday Surprise',
    tagline: 'Joyful wishes, custom stories, or a live birthday serenade.',
    badge: 'Most Popular',
  },
  {
    id: 'appreciation',
    label: 'Thank You & Appreciation',
    tagline: 'Let mentors, parents, or friends hear how deeply they matter.',
    badge: 'Heartfelt',
  },
  {
    id: 'anniversary',
    label: 'Anniversary & Love Note',
    tagline: 'Bridge the miles with a romantic or nostalgic voice dedication.',
    badge: 'Romantic',
  },
  {
    id: 'celebration',
    label: 'Milestone & Graduation',
    tagline: 'Cheer loudly for new jobs, graduations, or big life wins.',
    badge: 'Uplifting',
  },
  {
    id: 'comfort',
    label: 'Encouragement & Care',
    tagline: 'A gentle, soothing check-in when someone needs warmth.',
    badge: 'Gentle',
  },
  {
    id: 'just-because',
    label: 'Just Because Hug',
    tagline: 'Turn an ordinary Tuesday into their favorite memory this month.',
    badge: 'Spontaneous',
  },
];

export const CALL_SAMPLES = [
  {
    id: 'sample-birthday',
    title: 'Birthday Morning Surprise',
    category: 'Birthday Call',
    durationLabel: '0:18 preview',
    image: UNSPLASH_IMAGES.celebrationParty,
    imageAlt: 'Colorful confetti and warm birthday celebration atmosphere',
    notes: [261.63, 329.63, 392.0, 523.25, 392.0, 440.0, 523.25],
    lines: [
      '“Good morning, Tolu! This isn’t a regular Tuesday call—your sister Maya sent a VoiceHug across the ocean…”',
      '“…She wanted you to hear how proud she is of your new studio, and asked us to kick off chapter 28 with a song!”',
    ],
  },
  {
    id: 'sample-appreciation',
    title: 'Thank You, Mom',
    category: 'Appreciation Call',
    durationLabel: '0:18 preview',
    image: UNSPLASH_IMAGES.warmEmbrace,
    imageAlt: 'Warm embrace between loved ones in soft golden light',
    notes: [293.66, 369.99, 440.0, 587.33, 493.88, 440.0, 369.99],
    lines: [
      '“Hi Mrs. Adeyemi, I’m calling from VoiceHug with a gratitude note from Daniel in Toronto…”',
      '“…He wrote: ‘Thank you for every late-night prayer and warm meal. I carry your kindness everywhere I go.’”',
    ],
  },
  {
    id: 'sample-milestone',
    title: 'Big Promotion Cheers',
    category: 'Celebration Call',
    durationLabel: '0:18 preview',
    image: UNSPLASH_IMAGES.friendsLaughing,
    imageAlt: 'Friends laughing and celebrating together outdoors',
    notes: [329.63, 415.3, 493.88, 659.25, 587.33, 493.88, 659.25],
    lines: [
      '“Hello Jordan! Surprise—your college crew pooled together a VoiceHug to celebrate your Senior Lead announcement!”',
      '“…They said you earned every ounce of this win and dinner is officially on them this Friday night.”',
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Maya Brooks',
    location: 'London → Lagos',
    occasion: 'Birthday Surprise',
    quote:
      'My little brother was speechless for the first ten seconds and then couldn’t stop laughing. Receiving the keepsake audio clip made me cry happy tears at work.',
    avatar: UNSPLASH_IMAGES.avatarMaya,
  },
  {
    id: 't2',
    name: 'Daniel Okafor',
    location: 'Toronto → Abuja',
    occasion: 'Appreciation Call',
    quote:
      'I booked a same-day call for my mom after her retirement week. The VoiceHug caller spoke with such genuine warmth that Mom still replays the recording every Sunday.',
    avatar: UNSPLASH_IMAGES.avatarDaniel,
  },
  {
    id: 't3',
    name: 'Amara Vance',
    location: 'Abuja → Port Harcourt',
    occasion: 'Just Because Hug',
    quote:
      'My best friend was going through a tough exam week. Scheduling an encouragement call took two minutes and completely lifted her spirits.',
    avatar: UNSPLASH_IMAGES.avatarAmara,
  },
];

export const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '04:00 PM',
  '06:00 PM',
  '07:30 PM',
  '09:00 PM',
];

export const FAQS = [
  {
    q: 'Are VoiceHug calls made by real people?',
    a: 'Yes! Every single VoiceHug call is delivered live by a trained human voice host—never an automated robocall—so your loved one feels genuine warmth and natural conversation.',
  },
  {
    q: 'How fast can a call be scheduled?',
    a: 'You can schedule weeks in advance or choose a same-day slot (with at least 3 hours notice) for last-minute birthdays and spontaneous check-ins.',
  },
  {
    q: 'What happens if the recipient does not pick up?',
    a: 'If they miss the first ring, our host tries again within 20 minutes and sends a polite text nudge asking them to expect a surprise delivery. You can also reschedule anytime from Manage Booking.',
  },
  {
    q: 'Can I keep a recording of their reaction?',
    a: 'Yes! You can add a downloadable call recording during booking for ₦3,000, sent right after the call is completed.',
  },
];
