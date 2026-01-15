import Script from 'next/script';

/**
 * Optional analytics:
 * - Plausible: set NEXT_PUBLIC_PLAUSIBLE_DOMAIN and (optionally) NEXT_PUBLIC_PLAUSIBLE_SRC
 * - Umami: set NEXT_PUBLIC_UMAMI_WEBSITE_ID and NEXT_PUBLIC_UMAMI_SRC
 */
export function Analytics() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const plausibleSrc = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || 'https://plausible.io/js/script.js';

  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC || 'https://umami.is/script.js';

  return (
    <>
      {plausibleDomain ? (
        <Script defer data-domain={plausibleDomain} src={plausibleSrc} />
      ) : null}

      {umamiWebsiteId ? (
        <Script defer data-website-id={umamiWebsiteId} src={umamiSrc} />
      ) : null}
    </>
  );
}
