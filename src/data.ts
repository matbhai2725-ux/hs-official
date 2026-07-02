import { Program, Coach, Testimonial, TournamentEvent, GalleryItem } from './types';

export const programs: Program[] = [
  {
    id: 'prog-1',
    title: 'Football Coaching',
    description: 'Pro-level technical drills, ball mastery, position-specific training, and intensive high-tempo tactical drills under UEFA & AFC licensed coaches.',
    duration: 'Ongoing',
    ageGroup: 'U8 - U21',
    iconName: 'Dribbling',
    intensity: 'Elite'
  },
  {
    id: 'prog-2',
    title: 'Youth Development',
    description: 'Nurturing young football talent from grassroots. We build fundamental mechanics, sportsmanship, confidence, and path-to-pro academy structures.',
    duration: '4-Month Semesters',
    ageGroup: 'U6 - U14',
    iconName: 'Users',
    intensity: 'Development'
  },
  {
    id: 'prog-3',
    title: 'Professional Training',
    description: 'Immersive full-time training tailored for high-potential athletes preparing for national selections, state leagues, or international club trials.',
    duration: '6 Months',
    ageGroup: 'U16+',
    iconName: 'Zap',
    intensity: 'Elite'
  },
  {
    id: 'prog-4',
    title: 'Tournament Management',
    description: 'End-to-end elite tournament organization, league operations, schedule structures, professional referee coordination, and fully digitised statistics tracking.',
    duration: 'Seasonal',
    ageGroup: 'All Ages',
    iconName: 'Trophy',
    intensity: 'All Levels'
  },
  {
    id: 'prog-5',
    title: 'Sports Events & Scouting',
    description: 'Scouting showcases, corporate championships, exhibition matches, and trial opportunities with leading national and global football representatives.',
    duration: 'Flexible',
    ageGroup: 'Corporate & Pro',
    iconName: 'Calendar',
    intensity: 'Advanced'
  },
  {
    id: 'prog-6',
    title: 'Fitness & Conditioning',
    description: 'Sports-science backed plans for explosive speed, multi-directional agility, muscular endurance, core strength, and professional injury prevention protocols.',
    duration: 'Ongoing',
    ageGroup: 'U12 - Pro',
    iconName: 'Activity',
    intensity: 'Advanced'
  }
];

export const coaches: Coach[] = [
  {
    id: 'coach-1',
    name: 'Stanislaus "Stan" D\'Souza',
    role: 'Chief Director & Elite Pro Coach',
    specialty: 'Tactical Formations & Technical Brilliance',
    experience: '15+ Years Coaching',
    license: 'UEFA A License & Former National Representative',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
    bio: 'Stan established HailStan Sports in 2018 in Chanakyapuri to introduce European-standard coaching to Delhi. Having played at the professional and national level, Stan oversees the senior performance and tactical syllabus.'
  },
  {
    id: 'coach-2',
    name: 'Aman "Hail" Sharma',
    role: 'Head of Youth Academy Development',
    specialty: 'Player Psychology, Ball Mastery & Motor Skills',
    experience: '10+ Years Coaching',
    license: 'AFC Pro License & Grassroots Expert',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
    bio: 'Aman specializes in the mental and physical transitions from grassroots youth to competitive elite. His curriculum focuses heavily on high repetition touch work and situational speed.'
  },
  {
    id: 'coach-3',
    name: 'Coach Sarah Malik',
    role: 'Head of Athletic Performance',
    specialty: 'Strength, Plyometrics, Agility & Injury Rehab',
    experience: '8+ Years Conditioning',
    license: 'Certified Strength & Conditioning Specialist (CSCS)',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop',
    bio: 'Sarah leads athletic profiling, applying sports science measurements to monitor player power-to-weight, speed outputs, and recovery. She ensures players are always at peak physical readiness.'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Rahul Sen',
    role: 'Parent of U15 Academy Captain',
    rating: 5,
    quote: 'HailStan Sports has completely transformed my son\'s game. The tactical analysis, position-specific training, and discipline taught by Coach Stan helped him secure state team selection this season!',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-2',
    name: 'Vikramjit Singh',
    role: 'Director, Delhi Corporate Soccer Cup',
    rating: 5,
    quote: 'Their tournament management is absolutely world-class. From digital live tracking and fixture coordination to the premium turf preparation, HailStan executed our corporate championship flawlessly.',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-3',
    name: 'Kabir Mehta',
    role: 'U21 Elite Performance Athlete',
    rating: 5,
    quote: 'The professional training program is grueling but incredibly rewarding. The conditioning workouts with Coach Sarah and technical drills with Aman gave me the sharpness to get selected for pro academy trials in Europe.',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop'
  }
];

export const events: TournamentEvent[] = [
  {
    id: 'ev-1',
    title: 'HailStan Summer Elite Cup 2026',
    date: 'July 15 - 19, 2026',
    location: 'Chanakyapuri Sports Hub, Delhi',
    status: 'Upcoming',
    category: 'Under-19 Boys League',
    prizePool: '₹2,50,000 INR',
    teamsCount: 16
  },
  {
    id: 'ev-2',
    title: 'Delhi Pro Scouting & Trials Showcase',
    date: 'August 05, 2026',
    location: 'Chanakyapuri Sports Turf Arena',
    status: 'Upcoming',
    category: 'Open Age (Professional Scouts)',
    teamsCount: 8
  },
  {
    id: 'ev-3',
    title: 'Chanakyapuri Corporate Monsoon League',
    date: 'June 10 - 24, 2026',
    location: 'Delhi Central National Sports Turf',
    status: 'Completed',
    category: 'Corporate 7v7 Championship',
    prizePool: '₹1,50,000 INR',
    teamsCount: 12
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/src/assets/images/hailstan_hero_1782988451059.jpg',
    title: 'Golden Hour Match Simulation',
    category: 'Training',
    description: 'High-intensity match simulation preparing the Elite squad for upcoming regional trials.'
  },
  {
    id: 'gal-2',
    src: '/src/assets/images/hailstan_youth_team_1782988469278.jpg',
    title: 'Chanakyapuri Cup Champions',
    category: 'Celebrations',
    description: 'The triumphant youth squad celebrating their historic gold cup win.'
  },
  {
    id: 'gal-3',
    src: '/src/assets/images/hailstan_training_drill_1782988485362.jpg',
    title: 'Tactical Agility Circuits',
    category: 'Training',
    description: 'Stretching and core agility training preparing the kids for advanced ball manipulation drills.'
  },
  {
    id: 'gal-4',
    src: '/src/assets/images/hailstan_personal_session_1782988507018.jpg',
    title: 'Youth Elite Ball Mastery',
    category: 'Youth',
    description: 'Focused grassroots training session centering on close control, dribbling, and speed.'
  },
  {
    id: 'gal-5',
    src: '/src/assets/images/hailstan_kids_certificates_1782988531288.jpg',
    title: 'Junior Academy Graduation',
    category: 'Youth',
    description: 'Our junior academy athletes receiving their seasonal graduation certificates.'
  }
];
