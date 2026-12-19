import type { ReelItem } from '../../data/shivkavachData';

export function HeroShieldAura() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="210"
        cy="210"
        r="195"
        stroke="#FFE44D"
        strokeWidth="2"
        strokeDasharray="10 10"
      />
      <circle
        cx="210"
        cy="210"
        r="160"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeOpacity="0.45"
      />
      <path
        d="M210 26L222 44L242 40L238 60L256 72L238 84L242 104L222 100L210 118L198 100L178 104L182 84L164 72L182 60L178 40L198 44L210 26Z"
        fill="#FFE44D"
        fillOpacity="0.22"
      />
    </svg>
  );
}

export function ProcessConnectorGraphic() {
  return (
    <div className="hidden lg:flex items-center justify-between px-12 -mb-2 pointer-events-none" aria-hidden="true">
      <svg className="w-full h-5" viewBox="0 0 1000 20" fill="none" preserveAspectRatio="none">
        <line
          x1="40"
          y1="10"
          x2="960"
          y2="10"
          stroke="#6938F5"
          strokeWidth="2.5"
          strokeDasharray="8 8"
        />
        {[40, 270, 500, 730, 960].map((cx) => (
          <circle
            key={cx}
            cx={cx}
            cy="10"
            r="6"
            fill="#FFE44D"
            stroke="#351078"
            strokeWidth="2.5"
          />
        ))}
      </svg>
    </div>
  );
}

export function ReelThumbnailGraphic({ graphicId }: { graphicId: ReelItem['graphicId'] }) {
  switch (graphicId) {
    case 'heartbeat':
      return (
        <svg className="w-16 h-12 opacity-90" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <path
            d="M40 48C40 48 12 32 12 18C12 10 18 5 25 5C30 5 35 8 40 13C45 8 50 5 55 5C62 5 68 10 68 18C68 32 40 48 40 48Z"
            fill="#8B68FF"
            stroke="#FFE44D"
            strokeWidth="2.5"
          />
          <path
            d="M18 24H29L34 15L41 33L47 21H62"
            stroke="#FFE44D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'term':
      return (
        <svg className="w-16 h-12 opacity-90" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <rect x="10" y="30" width="12" height="18" rx="3" fill="#8B68FF" stroke="#FFE44D" strokeWidth="2" />
          <rect x="28" y="20" width="12" height="28" rx="3" fill="#8B68FF" stroke="#FFE44D" strokeWidth="2" />
          <rect x="46" y="10" width="12" height="38" rx="3" fill="#48B52D" stroke="#FFE44D" strokeWidth="2" />
          <path d="M12 18L36 10L62 4" stroke="#FFE44D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M55 4H62V11" stroke="#FFE44D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cashless':
      return (
        <svg className="w-16 h-12 opacity-90" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <rect x="10" y="9" width="60" height="38" rx="6" fill="#351078" stroke="#FFE44D" strokeWidth="2.5" />
          <rect x="10" y="17" width="60" height="7" fill="#8B68FF" />
          <rect x="17" y="30" width="18" height="10" rx="2" fill="#FFE44D" />
          <path d="M53 28V38M48 33H58" stroke="#48B52D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'renewal':
      return (
        <svg className="w-16 h-12 opacity-90" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <circle cx="40" cy="27" r="19" fill="#351078" stroke="#FFE44D" strokeWidth="2.5" />
          <path
            d="M32 27L38 33L50 20"
            stroke="#48B52D"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M56 14L63 14L63 21" stroke="#FFE44D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'car':
      return (
        <svg className="w-16 h-12 opacity-90" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <path
            d="M14 29L20 16H60L66 29V40H14V29Z"
            fill="#FFE44D"
            stroke="#351078"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M23 19H57L60 27H20L23 19Z" fill="#8B68FF" stroke="#351078" strokeWidth="2" />
          <circle cx="24" cy="34" r="3.5" fill="#351078" />
          <circle cx="56" cy="34" r="3.5" fill="#351078" />
        </svg>
      );
    case 'family':
      return (
        <svg className="w-16 h-12 opacity-90" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <path
            d="M14 27C14 14 26 6 40 6C54 6 66 14 66 27H14Z"
            fill="#8B68FF"
            stroke="#FFE44D"
            strokeWidth="2.5"
          />
          <path d="M40 27V44C40 47 36 49 33 47" stroke="#FFE44D" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="29" cy="37" r="4" fill="#FFE44D" />
          <circle cx="51" cy="37" r="4" fill="#48B52D" />
        </svg>
      );
    case 'glossary':
      return (
        <svg className="w-16 h-12 opacity-90" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <rect x="14" y="8" width="26" height="36" rx="4" fill="#8B68FF" stroke="#FFE44D" strokeWidth="2.2" />
          <rect x="40" y="8" width="26" height="36" rx="4" fill="#351078" stroke="#FFE44D" strokeWidth="2.2" />
          <line x1="20" y1="18" x2="34" y2="18" stroke="#FFE44D" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="20" y1="26" x2="32" y2="26" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="46" y1="18" x2="60" y2="18" stroke="#48B52D" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="46" y1="26" x2="58" y2="26" stroke="#FFE44D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
