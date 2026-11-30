import { useState } from 'react';
import type { WorkProject } from '../../content/work';

interface ProjectVisualProps {
  project: WorkProject;
  className?: string;
  interactiveHover?: boolean;
}

function CustomBlueprintSvg({ slug }: { slug: string }) {
  switch (slug) {
    case 'beauty-parlour-website':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bp-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E1B2E" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bp-bg)" />
          <circle cx="330" cy="48" r="76" fill="#F472B6" fillOpacity="0.1" />
          <rect x="28" y="26" width="344" height="248" rx="12" fill="#0B1220" stroke="#334155" />
          <rect x="28" y="26" width="344" height="34" rx="12" fill="#111C33" />
          <rect x="44" y="38" width="74" height="10" rx="3" fill="#F472B6" fillOpacity="0.7" />
          <rect x="258" y="38" width="96" height="10" rx="3" fill="#334155" />
          <rect x="46" y="78" width="144" height="176" rx="8" fill="#131F36" stroke="#293548" />
          <path d="M84 184 C84 128, 152 128, 152 184 Z" fill="#F9A8D4" fillOpacity="0.18" stroke="#F472B6" strokeOpacity="0.6" strokeWidth="1.5" />
          <circle cx="118" cy="122" r="24" fill="#FDE68A" fillOpacity="0.18" stroke="#FCD34D" strokeOpacity="0.55" />
          <rect x="64" y="204" width="108" height="8" rx="3" fill="#E2E8F0" fillOpacity="0.85" />
          <rect x="74" y="220" width="88" height="6" rx="3" fill="#94A3B8" fillOpacity="0.55" />
          <rect x="204" y="78" width="148" height="52" rx="8" fill="#131F36" stroke="#293548" />
          <rect x="218" y="92" width="76" height="8" rx="3" fill="#F8FAFC" fillOpacity="0.85" />
          <rect x="218" y="108" width="114" height="6" rx="3" fill="#64748B" />
          <rect x="204" y="140" width="148" height="52" rx="8" fill="#131F36" stroke="#293548" />
          <rect x="218" y="154" width="88" height="8" rx="3" fill="#F8FAFC" fillOpacity="0.85" />
          <rect x="218" y="170" width="104" height="6" rx="3" fill="#64748B" />
          <rect x="204" y="204" width="148" height="50" rx="8" fill="#0057FF" fillOpacity="0.22" stroke="#38BDF8" strokeOpacity="0.55" />
          <rect x="220" y="224" width="116" height="10" rx="4" fill="#38BDF8" fillOpacity="0.85" />
        </svg>
      );

    case 'education-consultancy-website':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#091120" />
          <circle cx="60" cy="40" r="85" fill="#0057FF" fillOpacity="0.14" />
          <rect x="26" y="24" width="348" height="252" rx="12" fill="#0D1729" stroke="#1E293B" />
          <rect x="44" y="42" width="180" height="14" rx="4" fill="#38BDF8" fillOpacity="0.85" />
          <rect x="44" y="64" width="240" height="8" rx="3" fill="#94A3B8" fillOpacity="0.55" />
          {[0, 1, 2].map((col) => (
            <g key={col} transform={`translate(${44 + col * 108}, 92)`}>
              <rect width="98" height="86" rx="8" fill="#132038" stroke="#263650" />
              <circle cx="24" cy="24" r="10" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeOpacity="0.7" />
              <rect x="14" y="46" width="64" height="8" rx="3" fill="#E2E8F0" fillOpacity="0.9" />
              <rect x="14" y="62" width="70" height="6" rx="3" fill="#64748B" />
            </g>
          ))}
          <rect x="44" y="194" width="312" height="64" rx="8" fill="#111D33" stroke="#1E3A5F" />
          <rect x="60" y="210" width="120" height="8" rx="3" fill="#F8FAFC" fillOpacity="0.85" />
          <rect x="60" y="226" width="180" height="6" rx="3" fill="#64748B" />
          <rect x="262" y="210" width="78" height="28" rx="6" fill="#0057FF" />
          <rect x="278" y="221" width="46" height="6" rx="2" fill="#FFFFFF" />
        </svg>
      );

    case 'school-college-website':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#08101E" />
          <rect x="26" y="24" width="348" height="252" rx="12" fill="#0D1729" stroke="#1E293B" />
          <rect x="26" y="24" width="348" height="44" rx="12" fill="#12213A" />
          <polygon points="62,38 80,46 62,54 44,46" fill="#38BDF8" />
          <rect x="92" y="42" width="94" height="8" rx="3" fill="#F8FAFC" fillOpacity="0.9" />
          <rect x="44" y="86" width="194" height="170" rx="8" fill="#121E33" stroke="#24324B" />
          <rect x="60" y="102" width="110" height="10" rx="3" fill="#38BDF8" />
          <rect x="60" y="122" width="162" height="7" rx="3" fill="#CBD5E1" fillOpacity="0.7" />
          <rect x="60" y="136" width="140" height="7" rx="3" fill="#94A3B8" fillOpacity="0.55" />
          <rect x="60" y="160" width="76" height="76" rx="6" fill="#192A45" />
          <rect x="146" y="160" width="76" height="76" rx="6" fill="#192A45" />
          <rect x="252" y="86" width="104" height="170" rx="8" fill="#121E33" stroke="#24324B" />
          <rect x="266" y="102" width="72" height="8" rx="3" fill="#F8FAFC" fillOpacity="0.85" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(266, ${124 + row * 32})`}>
              <rect width="76" height="22" rx="4" fill="#192A45" />
              <rect x="8" y="8" width="54" height="6" rx="2" fill="#38BDF8" fillOpacity="0.65" />
            </g>
          ))}
        </svg>
      );

    case 'restaurant-food-truck-website':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#0B111E" />
          <circle cx="320" cy="240" r="90" fill="#F59E0B" fillOpacity="0.1" />
          <rect x="26" y="24" width="348" height="252" rx="12" fill="#101829" stroke="#253147" />
          <rect x="44" y="42" width="174" height="214" rx="8" fill="#152036" stroke="#2A3954" />
          <rect x="60" y="58" width="90" height="10" rx="3" fill="#F59E0B" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(60, ${84 + row * 40})`}>
              <rect width="142" height="28" rx="5" fill="#0D1524" />
              <rect x="10" y="8" width="84" height="6" rx="2" fill="#E2E8F0" fillOpacity="0.85" />
              <rect x="108" y="8" width="24" height="6" rx="2" fill="#FBBF24" />
            </g>
          ))}
          <rect x="232" y="42" width="124" height="118" rx="8" fill="#152036" stroke="#2A3954" />
          <path d="M248 128 Q276 76 306 102 T342 74" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="294" cy="96" r="6" fill="#F59E0B" />
          <rect x="248" y="138" width="88" height="7" rx="3" fill="#CBD5E1" fillOpacity="0.8" />
          <rect x="232" y="172" width="124" height="84" rx="8" fill="#152036" stroke="#2A3954" />
          <rect x="250" y="190" width="44" height="44" rx="4" fill="#0B1220" stroke="#38BDF8" strokeOpacity="0.6" />
          <rect x="258" y="198" width="12" height="12" fill="#38BDF8" fillOpacity="0.85" />
          <rect x="274" y="198" width="12" height="12" fill="#38BDF8" fillOpacity="0.45" />
          <rect x="258" y="214" width="12" height="12" fill="#38BDF8" fillOpacity="0.45" />
          <rect x="274" y="214" width="12" height="12" fill="#38BDF8" fillOpacity="0.85" />
          <rect x="306" y="198" width="36" height="8" rx="3" fill="#F8FAFC" fillOpacity="0.85" />
          <rect x="306" y="214" width="30" height="6" rx="2" fill="#94A3B8" />
        </svg>
      );

    case 'wedding-event-management':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#091120" />
          <rect x="26" y="24" width="348" height="252" rx="12" fill="#0D1729" stroke="#1E293B" />
          <rect x="44" y="42" width="120" height="10" rx="3" fill="#38BDF8" />
          <rect x="280" y="40" width="76" height="16" rx="4" fill="#1E293B" />
          {[0, 1, 2].map((idx) => (
            <g key={idx} transform={`translate(${44 + idx * 108}, 72)`}>
              <rect width="98" height="52" rx="7" fill="#132038" stroke="#263650" />
              <rect x="12" y="14" width="54" height="6" rx="2" fill="#94A3B8" />
              <rect x="12" y="28" width="40" height="10" rx="3" fill="#F8FAFC" />
            </g>
          ))}
          <rect x="44" y="138" width="312" height="120" rx="8" fill="#111D33" stroke="#24334D" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(60, ${156 + row * 24})`}>
              <rect x="0" y="4" width="66" height="6" rx="2" fill="#CBD5E1" />
              <rect x="84" y="2" width={92 + row * 24} height="10" rx="5" fill={row % 2 === 0 ? '#0057FF' : '#38BDF8'} fillOpacity="0.85" />
            </g>
          ))}
        </svg>
      );

    case 'education-consultancy-crm':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#08101E" />
          <rect x="26" y="24" width="348" height="252" rx="12" fill="#0D1729" stroke="#1E293B" />
          <rect x="44" y="42" width="136" height="10" rx="3" fill="#38BDF8" />
          {[0, 1, 2, 3].map((col) => (
            <g key={col} transform={`translate(${42 + col * 81}, 70)`}>
              <rect width="73" height="188" rx="7" fill="#121F35" stroke="#22324B" />
              <rect x="10" y="12" width="44" height="6" rx="2" fill="#94A3B8" />
              <rect x="10" y="28" width="53" height="42" rx="5" fill="#192A47" />
              <rect x="16" y="36" width="38" height="5" rx="2" fill="#F8FAFC" fillOpacity="0.9" />
              <rect x="16" y="46" width="28" height="4" rx="2" fill="#38BDF8" />
              <rect x="10" y="78" width="53" height="42" rx="5" fill="#192A47" />
              <rect x="16" y="86" width="34" height="5" rx="2" fill="#F8FAFC" fillOpacity="0.9" />
              <rect x="16" y="96" width="24" height="4" rx="2" fill="#10B981" />
              {col < 3 && (
                <>
                  <rect x="10" y="128" width="53" height="42" rx="5" fill="#192A47" />
                  <rect x="16" y="136" width="36" height="5" rx="2" fill="#F8FAFC" fillOpacity="0.9" />
                </>
              )}
            </g>
          ))}
        </svg>
      );

    case 'travel-booking-system':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#08111F" />
          <rect x="26" y="24" width="348" height="252" rx="12" fill="#0D1729" stroke="#1E293B" />
          <rect x="44" y="42" width="312" height="68" rx="8" fill="#132138" stroke="#253652" />
          <circle cx="84" cy="76" r="14" fill="#0057FF" fillOpacity="0.3" stroke="#38BDF8" />
          <line x1="104" y1="76" x2="188" y2="76" stroke="#38BDF8" strokeDasharray="4 4" strokeWidth="2" />
          <circle cx="204" cy="76" r="14" fill="#0057FF" fillOpacity="0.3" stroke="#38BDF8" />
          <line x1="224" y1="76" x2="300" y2="76" stroke="#38BDF8" strokeDasharray="4 4" strokeWidth="2" />
          <circle cx="316" cy="76" r="14" fill="#10B981" fillOpacity="0.25" stroke="#10B981" />
          <rect x="44" y="126" width="190" height="132" rx="8" fill="#132138" stroke="#253652" />
          {[0, 1, 2].map((row) => (
            <g key={row} transform={`translate(58, ${142 + row * 36})`}>
              <rect width="162" height="26" rx="5" fill="#0D1626" />
              <rect x="10" y="9" width="90" height="7" rx="2" fill="#E2E8F0" fillOpacity="0.85" />
              <rect x="120" y="9" width="30" height="7" rx="2" fill="#38BDF8" />
            </g>
          ))}
          <rect x="248" y="126" width="108" height="132" rx="8" fill="#132138" stroke="#253652" />
          <rect x="264" y="144" width="76" height="8" rx="3" fill="#94A3B8" />
          <rect x="264" y="164" width="60" height="14" rx="3" fill="#F8FAFC" />
          <rect x="264" y="216" width="76" height="26" rx="6" fill="#0057FF" />
        </svg>
      );

    case 'catering-order-automation':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#08101D" />
          <rect x="26" y="24" width="348" height="252" rx="12" fill="#0D1729" stroke="#1E293B" />
          <path d="M98 150 H164 M236 150 H302 M200 106 V130 M200 170 V194" stroke="#38BDF8" strokeWidth="2" />
          <rect x="44" y="118" width="84" height="64" rx="8" fill="#13233C" stroke="#38BDF8" strokeOpacity="0.7" />
          <rect x="58" y="138" width="56" height="8" rx="3" fill="#F8FAFC" />
          <rect x="58" y="154" width="42" height="6" rx="2" fill="#38BDF8" />
          <rect x="158" y="48" width="84" height="58" rx="8" fill="#13233C" stroke="#2D4263" />
          <rect x="172" y="68" width="56" height="8" rx="3" fill="#E2E8F0" />
          <rect x="158" y="121" width="84" height="58" rx="8" fill="#0057FF" fillOpacity="0.25" stroke="#38BDF8" />
          <rect x="172" y="141" width="56" height="8" rx="3" fill="#F8FAFC" />
          <rect x="172" y="156" width="40" height="6" rx="2" fill="#38BDF8" />
          <rect x="158" y="194" width="84" height="58" rx="8" fill="#13233C" stroke="#2D4263" />
          <rect x="172" y="214" width="56" height="8" rx="3" fill="#E2E8F0" />
          <rect x="272" y="118" width="84" height="64" rx="8" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeOpacity="0.8" />
          <rect x="286" y="138" width="56" height="8" rx="3" fill="#F8FAFC" />
          <rect x="286" y="154" width="44" height="6" rx="2" fill="#34D399" />
        </svg>
      );

    case 'invoice-payment-automation':
    default:
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#08101E" />
          <rect x="26" y="24" width="348" height="252" rx="12" fill="#0D1729" stroke="#1E293B" />
          <rect x="46" y="54" width="136" height="192" rx="8" fill="#132138" stroke="#2A3B58" />
          <rect x="64" y="74" width="68" height="10" rx="3" fill="#38BDF8" />
          <rect x="64" y="96" width="100" height="6" rx="2" fill="#94A3B8" />
          <rect x="64" y="114" width="100" height="6" rx="2" fill="#475569" />
          <rect x="64" y="132" width="100" height="6" rx="2" fill="#475569" />
          <rect x="64" y="164" width="100" height="1" fill="#2A3B58" />
          <rect x="64" y="180" width="56" height="8" rx="3" fill="#F8FAFC" />
          <rect x="64" y="206" width="100" height="22" rx="5" fill="#0057FF" />
          <path d="M192 108 H228 M192 156 H228 M192 204 H228" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 3" />
          {[0, 1, 2].map((idx) => (
            <g key={idx} transform={`translate(236, ${78 + idx * 54})`}>
              <rect width="118" height="42" rx="7" fill="#132138" stroke={idx === 2 ? '#10B981' : '#2A3B58'} />
              <circle cx="20" cy="21" r="7" fill={idx === 2 ? '#10B981' : '#38BDF8'} fillOpacity="0.25" stroke={idx === 2 ? '#10B981' : '#38BDF8'} />
              <rect x="36" y="14" width="64" height="6" rx="2" fill="#E2E8F0" />
              <rect x="36" y="25" width="42" height="5" rx="2" fill="#64748B" />
            </g>
          ))}
        </svg>
      );
  }
}

export function ProjectVisual({
  project,
  className = '',
  interactiveHover = true,
}: ProjectVisualProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-800/70 bg-[#0B1220] ${className}`}
    >
      {project.image && !imgError ? (
        <>
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover object-center ${
              interactiveHover
                ? 'transition-transform duration-300 ease-out group-hover:scale-[1.03]'
                : ''
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/35 via-transparent to-transparent"
          />
        </>
      ) : (
        <CustomBlueprintSvg slug={project.slug} />
      )}
    </div>
  );
}
