import { useEffect } from 'react';
import { AlertCircle, Check, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface ToastMessage {
  type: 'success' | 'error';
  title?: string;
  text: string;
  channels?: string[];
  actionHref?: string;
  actionLabel?: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
  showFloating?: boolean;
  showInlineSuccess?: boolean;
}

function AnimatedCheckIcon({ reduced }: { reduced: boolean }) {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-400">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <motion.path
          d="M5 13l4 4L19 7"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
        />
      </svg>
    </div>
  );
}

export function Toast({
  toast,
  onDismiss,
  showFloating = true,
  showInlineSuccess = true,
}: ToastProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (!toast || toast.type !== 'success') return;
    const timer = window.setTimeout(() => {
      onDismiss();
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  const isSuccess = toast?.type === 'success';

  return (
    <>
      <AnimatePresence mode="wait">
        {toast && (toast.type !== 'success' || showInlineSuccess) && (
          <motion.div
            key={`${toast.type}-${toast.text}`}
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-4 text-sm ${
              isSuccess
                ? 'border-emerald-500/40 bg-emerald-950/60 text-emerald-50 shadow-lg shadow-emerald-950/40'
                : 'border-rose-500/40 bg-rose-950/60 text-rose-50'
            }`}
          >
            <div className="flex items-start gap-3">
              {isSuccess ? (
                <AnimatedCheckIcon reduced={shouldReduceMotion} />
              ) : (
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-rose-400"
                  aria-hidden="true"
                />
              )}

              <div className="space-y-1.5">
                {toast.title && (
                  <p className="font-semibold text-white">{toast.title}</p>
                )}
                <p className="leading-snug text-slate-200">{toast.text}</p>

                {isSuccess && toast.channels && toast.channels.length > 0 && (
                  <ul className="pt-1 space-y-1 text-xs text-emerald-200">
                    {toast.channels.map((channel) => (
                      <li key={channel} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                        <span>{channel}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {isSuccess && toast.actionHref && toast.actionLabel && (
                  <div className="pt-1.5">
                    <a
                      href={toast.actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 hover:text-white transition-colors"
                    >
                      {toast.actionLabel}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating confirmation toast below header for high visibility */}
      <AnimatePresence>
        {showFloating && toast && toast.type === 'success' && (
          <motion.div
            key={`floating-${toast.text}`}
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-20 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-xl border border-emerald-500/45 bg-[#0B1220]/95 p-4 text-sm text-emerald-50 shadow-2xl shadow-black/60 backdrop-blur-md sm:right-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <AnimatedCheckIcon reduced={shouldReduceMotion} />
                <div className="space-y-1">
                  <p className="font-semibold text-white">
                    {toast.title || 'Submission confirmed'}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-300">{toast.text}</p>
                  {toast.channels && toast.channels.length > 0 && (
                    <div className="pt-1 space-y-0.5 text-xs text-emerald-300">
                      {toast.channels.map((c) => (
                        <p key={c}>· {c}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Close confirmation toast"
                className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
