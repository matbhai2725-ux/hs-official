export interface Program {
  id: string;
  title: string;
  description: string;
  duration: string;
  ageGroup: string;
  iconName: string;
  intensity: 'Elite' | 'Advanced' | 'Development' | 'All Levels';
}

export interface Coach {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  license: string;
  image: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatar: string;
}

export interface TournamentEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  status: 'Upcoming' | 'Active' | 'Completed';
  category: string;
  prizePool?: string;
  teamsCount?: number;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: 'Training' | 'Tournaments' | 'Youth' | 'Celebrations';
  description: string;
}
