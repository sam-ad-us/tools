'use client';

import { useEffect } from 'react';

// Extend the Window interface to include adsbygoogle
declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}

interface AdBannerProps {
  'data-ad-client': string;
  'data-ad-slot': string;
  'data-ad-format'?: string;
  'data-full-width-responsive'?: string;
  style?: React.CSSProperties;
}

export const AdBanner = ({
  'data-ad-client': dataAdClient,
  'data-ad-slot': dataAdSlot,
  'data-ad-format': dataAdFormat = 'auto',
  'data-full-width-responsive': dataFullWidthResponsive = 'true',
  style = { display: 'block' },
}: AdBannerProps) => {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={style}
      data-ad-client={dataAdClient}
      data-ad-slot={dataAdSlot}
      data-ad-format={dataAdFormat}
      data-full-width-responsive={dataFullWidthResponsive}
    ></ins>
  );
};
