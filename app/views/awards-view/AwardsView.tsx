import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ContentType } from '~/components/layout-elements/content/content.types';
import PageShell from '~/components/layout-elements/page-shell/PageShell';
import Breadcrumbs from '~/components/ui-elements/breadcrumbs/Breadcrumbs';
import type { BreadcrumbItem } from '~/components/ui-elements/breadcrumbs/breadcrumbs.types';
import { Languages } from '~/contexts/types/languages.types';
import { useBreadcrumbs } from '~/hooks/useBreadcrumbs/useBreadcrumbs';
import { getAwardsCards } from '~/views/awards-view/awards-view.data';
import styles from '~/views/awards-view/awards-view.module.scss';
import AwardsCard from '~/views/awards-view/components/awards-card/AwardsCard';

const AwardsView: React.FC = () => {
  const { t, i18n } = useTranslation();
  const baseKey = 'AwardsView';
  const breadcrumbItems: BreadcrumbItem[] = useBreadcrumbs(baseKey);
  const language = i18n.resolvedLanguage === Languages.PL ? Languages.PL : Languages.EN;
  const awardsCards = getAwardsCards(language);
  const years = [...new Set(awardsCards.map(({ year }) => year))].sort(
    (firstYear, secondYear) => secondYear - firstYear
  );
  const [expandedYears, setExpandedYears] = useState<number[]>(() => years.slice(0, 1));

  const toggleYear = (year: number) => {
    setExpandedYears((currentYears) =>
      currentYears.includes(year)
        ? currentYears.filter((currentYear) => currentYear !== year)
        : [...currentYears, year]
    );
  };

  return (
    <PageShell
      content={
        <>
          <div className={`${styles.wrapper} ${styles['awards__breadcrumbs']}`}>
            <Breadcrumbs items={breadcrumbItems} />
          </div>
          <div className={styles['wrapper']}>
            <h1>{t('AwardsView.title')}</h1>
          </div>
          <div className={`${styles.wrapper} ${styles['awards__years']}`}>
            {years.map((year) => (
              <section key={year} className={styles['awards__year-section']}>
                <h2 className={styles['awards__year']}>
                  <span className={styles['awards__year-label']}>{year}</span>
                  <button
                    type="button"
                    className={styles['awards__year-toggle']}
                    aria-expanded={expandedYears.includes(year)}
                    onClick={() => toggleYear(year)}
                  >
                    {year}
                    <svg
                      className={styles['awards__year-icon']}
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d={expandedYears.includes(year) ? 'M6 12h12' : 'M6 12h12M12 6v12'}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </h2>
                <div
                  className={`${styles['awards__year-content']} ${
                    expandedYears.includes(year) ? '' : styles['awards__year-content--collapsed']
                  }`}
                >
                  <div className={styles['awards__year-content-inner']}>
                    <div className={styles.awards}>
                      {awardsCards
                        .filter((card) => card.year === year)
                        .map(({ id, ...cardProps }, index) => (
                          <AwardsCard
                            key={id}
                            {...cardProps}
                            eagerLoadFirstImage={year === years[0] && index === 0}
                          />
                        ))}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </>
      }
      contentType={ContentType.GRID}
    />
  );
};

export default AwardsView;
