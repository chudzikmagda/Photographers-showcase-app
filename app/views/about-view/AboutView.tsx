import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import heroImage from '~/assets/images/template/photographer-magda-chudzik.webp';
import { ContentType } from '~/components/layout-elements/content/content.types';
import PageShell from '~/components/layout-elements/page-shell/PageShell';
import Breadcrumbs from '~/components/ui-elements/breadcrumbs/Breadcrumbs';
import type { BreadcrumbItem } from '~/components/ui-elements/breadcrumbs/breadcrumbs.types';
import { SocialMediaMenuVariant } from '~/components/ui-elements/social-media-menu/social-media-menu.types';
import SocialMediaMenu from '~/components/ui-elements/social-media-menu/SocialMediaMenu';
import { useBreadcrumbs } from '~/hooks/useBreadcrumbs/useBreadcrumbs';
import styles from '~/views/about-view/about-view.module.scss';
import AboutViewAwards from '~/views/about-view/components/about-view-awards/AboutViewAwards';

const AboutView: React.FC = () => {
  const { t } = useTranslation();
  const baseKey = 'AboutView';
  const breadcrumbItems: BreadcrumbItem[] = useBreadcrumbs(baseKey);

  return (
    <PageShell
      content={
        <>
          <div className={`${styles.wrapper} ${styles['about-me__breadcrumbs']}`}>
            <Breadcrumbs items={breadcrumbItems} />
          </div>
          <div className={styles.wrapper}>
            <img src={heroImage} className={styles['about-me__heroImage']} alt="Magda Chudzik" />
          </div>
          <div className={`${styles['wrapper-s']} ${styles['about-me__content']}`}>
            <h1>{t('AboutView.title')}</h1>
            <p className={styles['about-me__intro']}>
              <Trans
                t={t}
                i18nKey="AboutView.intro1"
                components={{
                  a: (
                    <a
                      href="https://dev.magdachudzik.pl"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  ),
                }}
              />
            </p>
            <p className={styles['about-me__intro']}>
              <Trans
                t={t}
                i18nKey="AboutView.intro2"
                components={{
                  a: (
                    <a
                      href="https://dev.magdachudzik.pl"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  ),
                }}
              />
            </p>
            <h2>{t('AboutView.beginningTitle')}</h2>
            <p>
              <Trans
                t={t}
                i18nKey="AboutView.beginning"
                components={{
                  a: <Link to="/landscape" />,
                  a2: <Link to="/city" />,
                }}
              />
            </p>
            <h2>{t('AboutView.styleTitle')}</h2>
            <p>{t('AboutView.style')}</p>
            <h2>{t('AboutView.challengesTitle')}</h2>
            <p>
              <Trans
                t={t}
                i18nKey="AboutView.challenges"
                components={{
                  a: <Link to="/landscape" />,
                  a2: <Link to="/city" />,
                  a3: <Link to="/projects" />,
                }}
              />
            </p>
            <h2>{t('AboutView.photographyTitle')}</h2>
            <p>{t('AboutView.photography')}</p>
            <h2>{t('AboutView.awardsTitle')}</h2>
            <p>{t('AboutView.awardsIntro')}</p>
            <AboutViewAwards />
            <h2>{t('AboutView.invitationTitle')}</h2>
            <p>{t('AboutView.invitation')}</p>
            <p>
              {`${t('AboutView.contact')} `}
              <SocialMediaMenu variant={SocialMediaMenuVariant.TEXT} />
            </p>
          </div>
        </>
      }
      contentType={ContentType.GRID}
    />
  );
};

export default AboutView;
