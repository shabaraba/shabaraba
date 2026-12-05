import Script from 'next/script';

export function GoogleAdSense() {
  return (
    <Script
      id="google-adsense"
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1981741527756003"
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
