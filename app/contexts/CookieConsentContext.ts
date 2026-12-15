import { createContext } from 'react';

const CookieConsentContext = createContext<() => void>(() => {});

export default CookieConsentContext;
