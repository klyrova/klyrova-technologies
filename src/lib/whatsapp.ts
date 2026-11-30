const WHATSAPP_PHONE = '919032926925';

export function buildWhatsAppMessageUrl(lines: Array<string | null | undefined>): string {
  const cleanText = lines
    .filter((line): line is string => Boolean(line && line.trim().length > 0))
    .join('\n')
    .slice(0, 1800);

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(cleanText)}`;
}

export function launchWhatsAppLink(url: string): void {
  if (typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
