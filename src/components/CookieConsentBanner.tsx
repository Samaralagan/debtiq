import { useEffect, useState } from 'react';
import CookieConsent from 'react-cookie-consent';

export const CookieConsentBanner = () => {
  const [isClient, setIsClient] = useState(false);

  // This effect ensures the component only renders on the client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <CookieConsent
      location="bottom"
      buttonText="I understand"
      cookieName="debtiq-cookie-consent"
      style={{
        background: 'rgba(10, 25, 41, 0.95)',
        color: '#E0F7FF',
        padding: '1.5rem',
        fontSize: '1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
      }}
      buttonStyle={{
        background: '#00D9FF',
        color: '#0A1929',
        fontSize: '0.9rem',
        padding: '0.5rem 1.5rem',
        borderRadius: '0.25rem',
        fontWeight: 'bold',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
      }}
      buttonHoverStyle={{
        background: '#00F0FF',
        transform: 'translateY(-1px)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
      }}
      expires={365}
    >
      <span className="mr-2">
        We use cookies to enhance your experience on our website. By continuing to browse, you agree to our use of cookies.
      </span>
    </CookieConsent>
  );
};

export default CookieConsentBanner;