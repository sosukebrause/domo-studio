export type PageId = 'home' | 'about' | 'experiences' | 'blog' | 'contact';

export interface ExpertDestination {
  id: string;
  name: string;
  japaneseName: string;
  prefecture: string;
  regionLabel: string;
  placesQuery: string;
  specialty: string;
  summary: string;
  bestSeasons: string;
  signatureExperiences: string[];
  recommendedJourneyId: string;
}

export interface ServiceOffering {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  featuredIn: string;
}

export interface JourneyDay {
  day: number;
  title: string;
  location: string;
  summary: string;
}

export interface MultiDayJourney {
  id: string;
  title: string;
  duration: string;
  daysCount: number;
  regions: string[];
  pace: string;
  season: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  highlights: string[];
  inclusions: string[];
  itinerary: JourneyDay[];
}

export interface BlogPost {
  id: number;
  slug: string;
  date: string;
  displayDate: string;
  category:
    | 'History & Heritage'
    | 'Destinations & Day Trips'
    | 'Culture & Craft'
    | 'Food & Drink'
    | 'People & Interviews';
  title: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
}

export interface ArtisanPartner {
  name: string;
  category: string;
  location: string;
  description: string;
}

export interface ResolvedPlaceLocation {
  id: string;
  placeId: string;
  displayName: string;
  formattedAddress: string;
  lat: number;
  lng: number;
}
