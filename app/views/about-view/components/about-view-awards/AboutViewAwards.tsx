import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router';

import Badge from '~/components/ui-elements/badge/Badge';
import { BadgeVariant } from '~/components/ui-elements/badge/badge.types';
import Button from '~/components/ui-elements/button/Button';
import { ButtonApperance } from '~/components/ui-elements/button/button.types';

import styles from './about-view-awards.module.scss';

const AboutViewAwards: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const awards = [
    {
      id: 'national-geographic',
      image: '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-003.webp',
      badge: t('AboutView.awardsList.nationalGeographic.badge'),
      title: t('AboutView.awardsList.nationalGeographic.title'),
      category: t('AboutView.awardsList.nationalGeographic.category'),
    },
    {
      id: 'px3',
      image: '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-001.webp',
      badge: t('AboutView.awardsList.px3.badge'),
      title: t('AboutView.awardsList.px3.title'),
      category: t('AboutView.awardsList.px3.category'),
    },
    {
      id: 'pspa',
      image: '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-004.webp',
      badge: t('AboutView.awardsList.pspa.badge'),
      title: t('AboutView.awardsList.pspa.title'),
      category: t('AboutView.awardsList.pspa.category'),
    },
    {
      id: 'glimpses-of-podlasie',
      image: '/images/awards/magda-chudzik-krol-biebrzy-3.webp',
      badge: t('AboutView.awardsList.glimpsesOfPodlasie.badge'),
      title: t('AboutView.awardsList.glimpsesOfPodlasie.title'),
      category: t('AboutView.awardsList.glimpsesOfPodlasie.category'),
    },
    {
      id: 'art-of-nature',
      image: '/images/awards/magda-chudzik-landscape-photography-05.webp',
      badge: t('AboutView.awardsList.artOfNature.badge'),
      title: t('AboutView.awardsList.artOfNature.title'),
      category: t('AboutView.awardsList.artOfNature.category'),
    },
  ];

  return (
    <section className={styles['about-awards']} aria-label={t('AboutView.awardsTitle')}>
      <header className={styles['about-awards__header']}>
        <span className={styles['about-awards__label']}>{t('AboutView.awardsList.selected')}:</span>
      </header>
      <ul className={styles['about-awards__list']}>
        {awards.map((award) => (
          <li key={award.id} className={styles['about-awards__item']}>
            <Link
              to="/awards"
              className={styles['about-awards__link']}
              aria-label={`${award.title}${award.badge ? ` - ${award.badge}` : ''} - ${award.category}`}
            >
              <img
                src={award.image}
                alt=""
                className={styles['about-awards__logo']}
                loading="lazy"
              />
              <span className={styles['about-awards__content']}>
                <span className={styles['about-awards__title-row']}>
                  <span className={styles['about-awards__title']}>{award.title}</span>
                  {award.badge && <Badge variant={BadgeVariant.COMPACT}>{award.badge}</Badge>}
                </span>
                <span className={styles['about-awards__category']}>{award.category}</span>
              </span>
              <span className={styles['about-awards__meta']}>
                <svg
                  className={styles['about-awards__arrow']}
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 3l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles['about-awards__all']}>
        <Button
          apperance={ButtonApperance.PRIMARY_SOLID}
          cta={t('AboutView.awardsList.all')}
          onClick={() => navigate('/awards')}
        />
      </div>
    </section>
  );
};

export default AboutViewAwards;
