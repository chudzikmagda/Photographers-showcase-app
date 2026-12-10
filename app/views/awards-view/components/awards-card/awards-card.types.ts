export interface Award {
  title: string;
  category: string;
  location?: string;
  date: string;
}

export interface AwardsCardProps {
  image: string;
  awardsCount: number;
  year: number;
  awards: Award[];
}
