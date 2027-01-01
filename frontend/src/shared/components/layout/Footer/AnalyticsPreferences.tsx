'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useState, useSyncExternalStore } from 'react';

const measurementId = 'G-YSGLWSLP88';
const disableFlag = 'ga-disable-G-YSGLWSLP88';
const preferenceKey = 'gwh-analytics-preference';
const preferenceEvent = 'gwh-analytics-preference-changed';

type Preference = 'allow' | 'decline';
type AnalyticsWindow = Window & {
  [disableFlag]?: boolean;
  dataLayer?: IArguments[];
  gtag?: (...command: unknown[]) => void;
};

let sessionPreference: Preference | null = null;

function readPreference(): Preference | 'unavailable' | null {
  if (window.location.origin !== 'https://www.greenworldholidays.in') return 'unavailable';

  try {
    const value = localStorage.getItem(preferenceKey);
    if (value === 'allow' || value === 'decline') return value;
  } catch {
    // Use an in-memory choice if the browser blocks local storage.
  }
  return sessionPreference;
}

function subscribe(onChange: () => void) {
  window.addEventListener(preferenceEvent, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(preferenceEvent, onChange);
    window.removeEventListener('storage', onChange);
  };
}

function stopAnalytics() {
  const analyticsWindow = window as AnalyticsWindow;
  if (analyticsWindow[disableFlag]) return;
  analyticsWindow[disableFlag] = true;
  analyticsWindow.gtag?.('consent', 'update', { analytics_storage: 'denied' });

  for (const name of ['_ga', '_ga_YSGLWSLP88']) {
    document.cookie = name + '=; Max-Age=0; Path=/; Secure';
    document.cookie = name + '=; Max-Age=0; Path=/; Domain=greenworldholidays.in; Secure';
  }
}

function startAnalytics() {
  if (readPreference() !== 'allow') return;

  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow[disableFlag] = false;
  analyticsWindow.dataLayer ??= [];
  if (!analyticsWindow.gtag) {
    analyticsWindow.gtag = function () {
      // eslint-disable-next-line prefer-rest-params -- Preserve the Google tag command format.
      analyticsWindow.dataLayer?.push(arguments);
    };
    analyticsWindow.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    analyticsWindow.gtag('js', new Date());
  }

  analyticsWindow.gtag('consent', 'update', { analytics_storage: 'granted' });
  analyticsWindow.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

export function AnalyticsPreferences() {
  const preference = useSyncExternalStore(subscribe, readPreference, () => 'unavailable');
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    if (preference === 'decline') stopAnalytics();
  }, [preference]);

  if (preference === 'unavailable') return null;

  function savePreference(value: Preference) {
    sessionPreference = value;
    try {
      localStorage.setItem(preferenceKey, value);
    } catch {
      // The current page still honors the choice.
    }
    if (value === 'decline') stopAnalytics();
    setShowPreferences(false);
    window.dispatchEvent(new Event(preferenceEvent));
  }

  const isOpen = preference === null || showPreferences;

  return (
    <>
      {preference === 'allow' && (
        <Script
          id="greenworld-google-analytics"
          src={'https://www.googletagmanager.com/gtag/js?id=' + measurementId}
          onReady={startAnalytics}
        />
      )}
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setShowPreferences(!showPreferences)}
        className="mt-2 text-sm text-gray-400 underline hover:text-white"
      >
        Analytics preferences
      </button>
      {isOpen && (
        <section
          aria-labelledby="analytics-preferences-title"
          className="fixed inset-x-4 bottom-4 z-[110] max-w-sm rounded-2xl border border-emerald-100 bg-white p-5 text-left text-gray-900 shadow-xl sm:right-auto"
        >
          <h2 id="analytics-preferences-title" className="font-semibold">Analytics cookies</h2>
          <p className="mt-2 text-sm leading-6 text-gray-700">
            With your permission, we use Google Analytics to understand how visitors use our website.
            {' '}<Link href="/privacy" className="font-medium text-emerald-800 underline">Privacy policy</Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => savePreference('allow')} className="rounded-lg border border-emerald-700 px-3 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50">
              Allow analytics
            </button>
            <button type="button" onClick={() => savePreference('decline')} className="rounded-lg border border-emerald-700 px-3 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50">
              Decline analytics
            </button>
          </div>
        </section>
      )}
    </>
  );
}
