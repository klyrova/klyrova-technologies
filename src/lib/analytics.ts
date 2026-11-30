declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type AnalyticsEventName =
  | 'enquiry_submitted'
  | 'consultation_booked'
  | 'project_brief_submitted'
  | 'estimator_completed'
  | 'waitlist_joined'
  | 'newsletter_subscribed'
  | 'whatsapp_clicked'
  | 'instagram_clicked'
  | 'live_project_clicked'
  | 'cta_clicked';

export function trackEvent(eventName: AnalyticsEventName, params?: Record<string, unknown>): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params ?? {});
  }
}
