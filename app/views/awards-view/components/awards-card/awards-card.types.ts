export interface Award {
  title: string;
  organizer: string;
  result: string;
  location?: string;
  date: string;
}

export interface AwardsCardProps {
  images: string[];
  awardsCount: number;
  year: number;
  tagDescription: string;
  awards: Award[];
  eagerLoadFirstImage?: boolean;
}
