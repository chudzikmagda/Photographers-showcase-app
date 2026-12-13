import type { Languages } from '~/contexts/types/languages.types';

import type { Award, AwardsCardProps } from './components/awards-card/awards-card.types';

type LocalizedText = Record<Languages, string>;

type AwardData = Omit<Award, 'title' | 'organizer' | 'result' | 'location'> & {
  title: LocalizedText;
  organizer: LocalizedText;
  result: LocalizedText;
  location?: LocalizedText;
};

export interface AwardsCardConfig extends AwardsCardProps {
  id: string;
}

export interface AwardRecord {
  id: string;
  images: string[];
  year: number;
  tagDescription: LocalizedText;
  awards: AwardData[];
}
