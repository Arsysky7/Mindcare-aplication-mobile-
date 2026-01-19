/**
 * App Data Constants
 */

export const MOODS = [
  {
    id: 'great',
    emoji: '😊',
    label: 'Great',
    color: '#10B981',
  },
  {
    id: 'good',
    emoji: '😐',
    label: 'Good',
    color: '#3B82F6',
  },
  {
    id: 'sad',
    emoji: '😔',
    label: 'Sad',
    color: '#8B5CF6',
  },
  {
    id: 'anxious',
    emoji: '😰',
    label: 'Anxious',
    color: '#F59E0B',
  },
  {
    id: 'tired',
    emoji: '😴',
    label: 'Tired',
    color: '#6B7280',
  },
];

export const MOOD_TAGS = [
  { id: 'work', emoji: '💼', label: 'Work' },
  { id: 'exercise', emoji: '🏋️', label: 'Exercise' },
  { id: 'family', emoji: '👨‍👩‍👧', label: 'Family' },
  { id: 'sleep', emoji: '💤', label: 'Sleep' },
  { id: 'food', emoji: '🍔', label: 'Food' },
  { id: 'social', emoji: '👥', label: 'Social' },
  { id: 'health', emoji: '🏥', label: 'Health' },
  { id: 'hobby', emoji: '🎨', label: 'Hobby' },
];

export const COUNSELOR_SPECIALTIES = [
  { id: 'all', label: 'All' },
  { id: 'psychologist', label: 'Psychologist' },
  { id: 'psychiatrist', label: 'Psychiatrist' },
  { id: 'counselor', label: 'Counselor' },
];

export const CONSULTATION_METHODS = [
  { id: 'chat', icon: '💬', label: 'Chat', price: 100000 },
  { id: 'voice', icon: '📞', label: 'Voice Call', price: 120000 },
  { id: 'video', icon: '📹', label: 'Video Call', price: 150000 },
];

export const PAYMENT_METHODS = [
  { id: 'bank', label: 'Bank Transfer', icon: '🏦' },
  { id: 'gopay', label: 'GoPay', icon: '💳' },
  { id: 'ovo', label: 'OVO', icon: '💳' },
  { id: 'dana', label: 'DANA', icon: '💳' },
  { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
  { id: 'va', label: 'Virtual Account', icon: '🏦' },
];

// Sample Counselors Data
export const SAMPLE_COUNSELORS = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialty: 'Clinical Psychologist',
    avatar: '👩‍⚕️',
    rating: 4.9,
    reviewCount: 127,
    price: 150000,
    methods: ['chat', 'video', 'voice'],
    isOnline: true,
    about: 'Experienced clinical psychologist specializing in anxiety, depression, and stress management. 10+ years of practice.',
    education: [
      'Ph.D. in Clinical Psychology - University of Indonesia',
      'Licensed Clinical Psychologist - HIMPSI',
    ],
    experience: '10+ years',
    languages: ['Indonesian', 'English'],
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialty: 'Anxiety Specialist',
    avatar: '👨‍⚕️',
    rating: 4.8,
    reviewCount: 98,
    price: 200000,
    methods: ['chat', 'video'],
    isOnline: true,
    about: 'Specialist in anxiety disorders, panic attacks, and phobias. Cognitive Behavioral Therapy (CBT) expert.',
    education: [
      'M.D. Psychiatry - Universitas Gadjah Mada',
      'CBT Certification - Beck Institute',
    ],
    experience: '8 years',
    languages: ['Indonesian', 'English', 'Mandarin'],
  },
  {
    id: '3',
    name: 'Dr. Amanda Lee',
    specialty: 'Depression Expert',
    avatar: '👩‍⚕️',
    rating: 5.0,
    reviewCount: 84,
    price: 180000,
    methods: ['chat', 'video', 'voice'],
    isOnline: true,
    about: 'Specializing in depression, bipolar disorder, and mood disorders. Compassionate and patient-centered approach.',
    education: [
      'M.Psi., Psikolog - Universitas Indonesia',
      'Advanced Training in Depression Treatment',
    ],
    experience: '12 years',
    languages: ['Indonesian', 'English'],
  },
  {
    id: '4',
    name: 'Dr. James Wong',
    specialty: 'Family Counselor',
    avatar: '👨‍⚕️',
    rating: 4.7,
    reviewCount: 156,
    price: 175000,
    methods: ['chat', 'voice'],
    isOnline: false,
    about: 'Family and relationship counselor. Helping families navigate challenges and strengthen bonds.',
    education: [
      'M.A. in Family Therapy - UI',
      'Certified Family Therapist',
    ],
    experience: '15 years',
    languages: ['Indonesian', 'English'],
  },
];

// Sample Journal Entries
export const SAMPLE_JOURNALS = [
  {
    id: '1',
    mood: 'great',
    title: 'Feeling Great!',
    note: 'Had a productive day at work. Finished all my tasks and received positive feedback from my manager. Feeling accomplished!',
    tags: ['work'],
    date: new Date(),
    timestamp: new Date().toISOString(),
  },
  {
    id: '2',
    mood: 'good',
    title: 'Bit Stressed',
    note: 'Work deadline is coming up. Need to manage time better. But overall feeling okay after evening walk.',
    tags: ['work', 'exercise'],
    date: new Date(Date.now() - 86400000), // Yesterday
    timestamp: new Date(Date.now() - 86400000).toISOString(),
  },
];

// Sample Appointments
export const SAMPLE_APPOINTMENTS = [
  {
    id: '1',
    counselor: SAMPLE_COUNSELORS[0],
    date: new Date(),
    time: '14:00',
    method: 'video',
    status: 'upcoming',
    notes: 'First consultation session',
    paymentStatus: 'paid',
  },
];

export const ONBOARDING_SLIDES = [
  {
    id: '1',
    title: 'Track Your Daily Mood',
    description: 'Monitor your emotional wellbeing every day with simple mood check-ins',
    illustration: '📊',
    backgroundColor: '#E0F2FE',
  },
  {
    id: '2',
    title: 'Connect with Professionals',
    description: 'Book sessions with licensed psychologists and counselors anytime',
    illustration: '👥',
    backgroundColor: '#F3E8FF',
  },
  {
    id: '3',
    title: 'Join Supportive Community',
    description: 'Share experiences and get support from people who understand',
    illustration: '🤝',
    backgroundColor: '#D1FAE5',
  },
];

export default {
  MOODS,
  MOOD_TAGS,
  COUNSELOR_SPECIALTIES,
  CONSULTATION_METHODS,
  PAYMENT_METHODS,
  SAMPLE_COUNSELORS,
  SAMPLE_JOURNALS,
  SAMPLE_APPOINTMENTS,
  ONBOARDING_SLIDES,
};
