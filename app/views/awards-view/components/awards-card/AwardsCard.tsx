import { useTranslation } from 'react-i18next';

import Badge from '~/components/ui-elements/badge/Badge';

import styles from './awards-card.module.scss';
import type { AwardsCardProps } from './awards-card.types';
import AwardsCardCarousel from './AwardsCardCarousel';

const AwardsCard: React.FC<AwardsCardProps> = ({
  images,
  awardsCount,
  year,
  tagDescription,
  awards,
  eagerLoadFirstImage = false,
}) => {
  const { t } = useTranslation();
  const imageAlt = awards.map(({ title, result }) => `${title} - ${result}`).join('; ');
  const hasMultiple = images.length > 1;

  return (
    <article className={styles['awards-card']}>
      <div className={styles['awards-card__image-wrapper']}>
        {hasMultiple ? (
          <AwardsCardCarousel
            images={images}
            imageAlt={imageAlt}
            eagerLoadFirstImage={eagerLoadFirstImage}
          />
        ) : (
          images[0] && (
            <img
              src={images[0]}
              alt={imageAlt}
              className={styles['awards-card__image']}
              loading={eagerLoadFirstImage ? 'eager' : 'lazy'}
            />
          )
        )}
        <span className={styles['awards-card__tag']}>
          <Badge>
            {tagDescription || t('AwardsView.awardCount', { count: awardsCount, year })}
          </Badge>
        </span>
      </div>

      <div className={styles['awards-card__content']}>
        <ul className={styles['awards-card__list']}>
          {awards.map((award, index) => (
            <li key={index} className={styles['awards-card__item']}>
              <div className={styles['awards-card__header']}>
                <h3 className={styles['awards-card__award-title']}>{award.title}</h3>
                <span className={styles['awards-card__date']}>{award.date}</span>
              </div>
              {award.organizer && (
                <p className={styles['awards-card__award-organizer']}>{award.organizer}</p>
              )}
              <p className={styles['awards-card__award-category']}>
                {award.result}
                {award.location && ` - ${award.location}`}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default AwardsCard;
