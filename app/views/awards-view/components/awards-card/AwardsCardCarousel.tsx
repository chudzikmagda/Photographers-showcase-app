import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './awards-card-carousel.module.scss';

interface AwardsCardCarouselProps {
  images: string[];
  imageAlt: string;
  eagerLoadFirstImage: boolean;
}

const AwardsCardCarousel: React.FC<AwardsCardCarouselProps> = ({
  images,
  imageAlt,
  eagerLoadFirstImage,
}) => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const total = images.length;

  const goTo = (index: number) => setActiveIndex((index + total) % total);

  return (
    <div className={styles['awards-card-carousel__image-wrapper']}>
      <div
        className={styles['awards-card-carousel__track']}
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={imageAlt}
            aria-hidden={index !== activeIndex}
            className={styles['awards-card-carousel__image']}
            loading={eagerLoadFirstImage && index === 0 ? 'eager' : 'lazy'}
          />
        ))}
      </div>
      <span className={styles['awards-card-carousel__counter']} role="status" aria-live="polite">
        {activeIndex + 1} / {total}
      </span>
      <button
        type="button"
        className={`${styles['awards-card-carousel__arrow']} ${styles['awards-card-carousel__arrow--prev']}`}
        onClick={() => goTo(activeIndex - 1)}
        aria-label={t('AwardsView.previousPhoto')}
      >
        ‹
      </button>
      <button
        type="button"
        className={`${styles['awards-card-carousel__arrow']} ${styles['awards-card-carousel__arrow--next']}`}
        onClick={() => goTo(activeIndex + 1)}
        aria-label={t('AwardsView.nextPhoto')}
      >
        ›
      </button>
      <div className={styles['awards-card-carousel__dots']}>
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`${styles['awards-card-carousel__dot']} ${
              index === activeIndex ? styles['awards-card-carousel__dot--active'] : ''
            }`}
            onClick={() => goTo(index)}
            aria-label={t('AwardsView.goToPhoto', { number: index + 1 })}
            aria-current={index === activeIndex ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  );
};

export default AwardsCardCarousel;
