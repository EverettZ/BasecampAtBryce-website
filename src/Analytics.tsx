import { useEffect, useRef, useState } from 'react';

const measurementId = import.meta.env?.VITE_GA_MEASUREMENT_ID || (typeof process !== 'undefined' ? process.env.VITE_GA_MEASUREMENT_ID : '') || '';
const configured = /^G-[A-Z0-9]+$/.test(measurementId);
const preferenceKey = 'basecamp-analytics-consent';
type Choice = 'granted' | 'denied' | null;
let enabled = false;
let initialized = false;
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; }
}
function savedChoice(): Choice {
  try { const value = localStorage.getItem(preferenceKey); return value === 'granted' || value === 'denied' ? value : null; } catch { return null; }
}
function enable() {
  if (!configured || enabled) return;
  enabled = true;
  (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = false;
  if (initialized) return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer!.push(arguments); };
  const page = new URL(location.href);
  for (const key of [...page.searchParams.keys()]) {
    if (!['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid'].includes(key)) page.searchParams.delete(key);
  }
  page.hash = '';
  let referrer = '';
  try { const url = new URL(document.referrer); referrer = url.origin + url.pathname; } catch { /* Direct visit. */ }
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    page_location: page.href,
    page_referrer: referrer,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}
export function trackBookingClick(placement: string) {
  if (!enabled) return;
  window.gtag?.('event', 'airbnb_booking_click', {
    booking_button: placement,
    link_domain: 'airbnb.com',
    link_url: 'https://airbnb.com/h/thebasecampatbryce',
  });
}

export function AnalyticsPrivacy() {
  const [choice, setChoice] = useState<Choice>(null);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const saved = savedChoice();
    setChoice(saved);
    if (saved === 'granted') enable();
  }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.current?.showModal();
    heading.current?.focus();
    return () => { dialog.current?.close(); previous?.focus(); };
  }, [open]);
  const choose = (next: Exclude<Choice, null>) => {
    try { localStorage.setItem(preferenceKey, next); } catch { /* Choice works for this visit. */ }
    setChoice(next);
    if (next === 'granted') enable();
    else if (enabled) {
      // Google checks this flag before sending any further hits.
      (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = true;
      enabled = false;
    }
  };
  return <>
    {configured && choice === null && <section className="analytics-notice" aria-label="Optional website analytics"><div><h2>Help us improve Basecamp</h2><p>May we use Google Analytics cookies to understand visits and clicks to Airbnb? Optional; booking works either way.</p></div><div className="analytics-actions"><button className="button" onClick={() => choose('granted')}>Allow analytics</button><button className="button button-outline" onClick={() => choose('denied')}>No thanks</button><button className="text-link" onClick={() => setOpen(true)}>Privacy details</button></div></section>}
    <button className="privacy-link text-link" onClick={() => setOpen(true)}>Privacy & analytics</button>
    {open && <dialog ref={dialog} className="privacy-dialog" aria-labelledby="privacy-title" onCancel={() => setOpen(false)}>
      <h2 ref={heading} tabIndex={-1} id="privacy-title">Privacy & analytics</h2>
      <p>Reservations and payments take place on Airbnb, under Airbnb’s own privacy policy. We do not collect booking or payment details here. GitHub Pages hosts this site and may process technical request information to deliver it.</p>
      <p>{configured ? 'With your permission, Google Analytics uses cookies to measure page visits, traffic sources, and clicks on our Airbnb buttons. These clicks indicate interest; they do not confirm a reservation. We do not enable Google signals or advertising personalization.' : 'Optional analytics is not currently connected. No Google Analytics or advertising scripts are loaded.'}</p>
      <p>We store your analytics choice on this browser. The soundtrack remembers an explicit pause for the current tab session. You can change your analytics choice here at any time; declining stops future measurement. Existing cookies can be removed through your browser settings.</p>
      <p><a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data from sites that use its services (opens in a new tab)</a>. For privacy questions, contact Sara or Everett through the Airbnb listing.</p>
      {configured && <><p role="status">Analytics: {choice === 'granted' ? 'allowed' : choice === 'denied' ? 'declined' : 'not chosen'}.</p><div className="analytics-actions"><button className="button" onClick={() => choose('granted')}>Allow analytics</button><button className="button button-outline" onClick={() => choose('denied')}>Decline analytics</button></div></>}
      <button className="button button-outline privacy-close" onClick={() => setOpen(false)}>Close</button>
    </dialog>}
  </>;
}
