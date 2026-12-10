import { useTranslation } from 'react-i18next';

import styles from './awards-card.module.scss';
import type { AwardsCardProps } from './awards-card.types';

const AwardsCard: React.FC<AwardsCardProps> = ({ image, awardsCount, year, awards }) => {
  const { t } = useTranslation();

  return (
    <article className={styles['awards-card']}>
      <div className={styles['awards-card__image-wrapper']}>
        <img src={image} alt="Award winning photo" className={styles['awards-card__image']} />
        <span className={styles['awards-card__tag']}>
          {t('AwardsView.awardCount', { count: awardsCount, year })}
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
              <p className={styles['awards-card__award-category']}>
                {award.category}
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
