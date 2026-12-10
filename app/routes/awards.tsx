import i18n from '~/i18n';
import { SITE_URL } from '~/shared/types/site.types';
import { getLanguageLocale } from '~/shared/utils/getLanguage.utils';
import seoMeta from '~/shared/utils/seoUtils';
import AwardsView from '~/views/awards-view/AwardsView';

export const meta = () => {
  return seoMeta({
    title: i18n.t('AwardsView.seo.title'),
    description: i18n.t('AwardsView.seo.description'),
    url: `${SITE_URL}/awards`,
    imageUrl: `${SITE_URL}/images/seo/photographer-magda-chudzik.webp`,
    imageAlt: i18n.t('AwardsView.seo.title'),
    imageWidth: '1200',
    imageHeight: '630',
    imageType: 'image/webp',
    keywords: i18n.t('AwardsView.seo.keywords'),
    type: 'website',
    siteName: i18n.t('AwardsView.seo.title'),
    locale: getLanguageLocale(),
  });
};

const Awards = () => {
  return <AwardsView />;
};

export default Awards;
