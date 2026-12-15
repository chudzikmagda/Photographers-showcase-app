import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';

import Button from '~/components/ui-elements/button/Button';
import { ButtonApperance } from '~/components/ui-elements/button/button.types';
import CookieConsentContext from '~/contexts/CookieConsentContext';
import { initAnalytics, isAnalyticsInitialized } from '~/shared/utils/analytics.utils';
import {
  type AnalyticsConsent,
  clearAnalyticsCookies,
  getAnalyticsConsent,
  saveAnalyticsConsent,
  subscribeConsent,
} from '~/shared/utils/cookies.utils';

import styles from './cookie-consent.module.scss';

const getServerSnapshot = () => undefined;

const CookieConsent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useTranslation();
  const consent = useSyncExternalStore<AnalyticsConsent | null | undefined>(
    subscribeConsent,
    getAnalyticsConsent,
    getServerSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState(false);

  const shouldShowBanner = consent !== undefined && (consent === null || isOpen);

  useEffect(() => {
    if (consent === 'accepted') {
      initAnalytics();
    } else if (consent === 'rejected' || consent === null) {
      clearAnalyticsCookies();
      if (isAnalyticsInitialized()) window.location.reload();
    }
  }, [consent]);

  const openConsent = useCallback(() => setIsOpen(true), []);

  const chooseConsent = (choice: AnalyticsConsent) => {
    try {
      saveAnalyticsConsent(choice);
    } catch (err) {
      console.error('Unable to save analytics consent:', err);
      setError(true);
      return;
    }
    setError(false);
    setIsOpen(false);
  };

  return (
    <CookieConsentContext.Provider value={openConsent}>
      {children}
      {shouldShowBanner && (
        <section
          className={styles.banner}
          aria-labelledby="cookie-consent-title"
          aria-describedby="cookie-consent-description"
        >
          <h2 id="cookie-consent-title">{t('CookieConsent.title')}</h2>
          <p id="cookie-consent-description">{t('CookieConsent.description')}</p>
          {error && <p role="alert">{t('CookieConsent.error')}</p>}
          <div className={styles.actions}>
            <Button
              apperance={ButtonApperance.PRIMARY_OUTLINE}
              cta={t('CookieConsent.reject')}
              onClick={() => chooseConsent('rejected')}
            />
            <Button cta={t('CookieConsent.accept')} onClick={() => chooseConsent('accepted')} />
          </div>
        </section>
      )}
    </CookieConsentContext.Provider>
  );
};

export default CookieConsent;
