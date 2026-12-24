'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

type Consent = 'granted' | 'denied';
const consentKey = 'ladoipasideit-analytics-consent';

export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(consentKey);
      if (saved === 'granted' || saved === 'denied') {
        setConsent(saved);
        return;
      }
    } catch {
      // Visitors can still choose when browser storage is unavailable.
    }
    setShowSettings(true);
  }, []);

  function choose(next: Consent) {
    Object.assign(window, { [`ga-disable-${measurementId}`]: next === 'denied' });

    try {
      localStorage.setItem(consentKey, next);
    } catch {
      // Keep the choice for this page even if storage is unavailable.
    }
    if (consent === 'granted' && next === 'denied') {
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if (name === '_ga' || name.startsWith('_ga_')) {
          for (const domain of ['', location.hostname, '.ladoipasideit.ro']) {
            document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '');
          }
        }
      }
    }
    setConsent(next);
    setShowSettings(false);
  }

  return (
    <>
      {consent === 'granted' && (
        <>
          <Script id="google-analytics-config" strategy="afterInteractive">{
            'window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} ' +
            'gtag("consent", "default", {analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"}); ' +
            'gtag("js", new Date()); gtag("config", ' + JSON.stringify(measurementId) +
            ', {allow_google_signals:false,allow_ad_personalization_signals:false});'
          }</Script>
          <Script src={'https://www.googletagmanager.com/gtag/js?id=' + measurementId} strategy="afterInteractive" />
        </>
      )}
      <button type="button" className="mx-auto mt-4 block text-xs text-gray-400 underline underline-offset-4 hover:text-white" onClick={() => setShowSettings(true)}>
        Preferințe analytics
      </button>
      {showSettings && (
        <section aria-label="Preferințe analytics" className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-xl border border-white/20 bg-neutral-950 p-5 text-left text-sm text-neutral-200 shadow-xl">
          <h2 className="mb-2 font-semibold text-white">Statistici pentru acest site</h2>
          <p>Cu acordul tău, folosim Google Analytics pentru a înțelege ce pagini sunt vizitate și cum este folosit site-ul. Google primește date despre vizite și dispozitiv și poate salva cookie-uri analytics. Nu activăm personalizarea reclamelor. Poți modifica alegerea din „Preferințe analytics”.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="rounded-lg border border-neutral-500 px-4 py-2 hover:bg-neutral-800" onClick={() => choose('denied')}>Refuz</button>
            <button type="button" className="rounded-lg border border-neutral-500 px-4 py-2 hover:bg-neutral-800" onClick={() => choose('granted')}>Accept analytics</button>
          </div>
        </section>
      )}
    </>
  );
}
