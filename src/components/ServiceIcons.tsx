import type { ServiceItem } from '../data/shivkavachData';

export function OrnateCornerMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`hidden md:block pointer-events-none w-24 h-24 ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 0 H100 C60 12 12 60 0 100 Z" fill="#351078" opacity="0.35" />
      <circle cx="22" cy="22" r="14" fill="#48B52D" stroke="#351078" strokeWidth="3" />
      <path
        d="M22 22 C44 10, 62 18, 66 36 C50 38, 34 34, 22 22 Z"
        fill="#8B68FF"
        stroke="#351078"
        strokeWidth="2.5"
      />
      <path
        d="M22 22 C10 44, 18 62, 36 66 C38 50, 34 34, 22 22 Z"
        fill="#8B68FF"
        stroke="#351078"
        strokeWidth="2.5"
      />
      <circle cx="38" cy="38" r="10" fill="#FFE44D" stroke="#351078" strokeWidth="2.5" />
    </svg>
  );
}

export function ServiceStickerIcon({ id }: { id: ServiceItem['id'] }) {
  switch (id) {
    case 'health':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M20 34C20 34 6 24.5 6 14.5C6 9.8 9.8 6 14.5 6C17.2 6 19.6 7.3 20 9.2C20.4 7.3 22.8 6 25.5 6C30.2 6 34 9.8 34 14.5C34 24.5 20 34 20 34Z"
            fill="#6938F5"
            stroke="#351078"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M10 18H15L17.5 13L21 23L23.5 18H30"
            stroke="#FFE44D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'motor':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M8 20L11 12H29L32 20V28H8V20Z"
            fill="#FFE44D"
            stroke="#351078"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 14H27.5L29.5 19H10.5L12.5 14Z"
            fill="#8B68FF"
            stroke="#351078"
            strokeWidth="2"
          />
          <circle cx="13" cy="24" r="2.2" fill="#351078" />
          <circle cx="27" cy="24" r="2.2" fill="#351078" />
          <rect x="9" y="28" width="5" height="4" rx="1.5" fill="#351078" />
          <rect x="26" y="28" width="5" height="4" rx="1.5" fill="#351078" />
        </svg>
      );
    case 'life':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="13" cy="13" r="4" fill="#FFE44D" stroke="#351078" strokeWidth="2.2" />
          <circle cx="27" cy="13" r="4" fill="#FFE44D" stroke="#351078" strokeWidth="2.2" />
          <path
            d="M7 31C7 24.5 9.5 21 13 21C16.5 21 19 24.5 19 31H7Z"
            fill="#6938F5"
            stroke="#351078"
            strokeWidth="2.2"
          />
          <path
            d="M21 31C21 24.5 23.5 21 27 21C30.5 21 33 24.5 33 31H21Z"
            fill="#6938F5"
            stroke="#351078"
            strokeWidth="2.2"
          />
          <circle cx="20" cy="19" r="3.2" fill="#FFE44D" stroke="#351078" strokeWidth="2" />
          <path
            d="M15 32C15 27 17 24.5 20 24.5C23 24.5 25 27 25 32H15Z"
            fill="#48B52D"
            stroke="#351078"
            strokeWidth="2"
          />
        </svg>
      );
    case 'home':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M6 19L20 7L34 19H30V33H10V19H6Z"
            fill="#FFE44D"
            stroke="#351078"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M6 19L20 7L34 19"
            stroke="#6938F5"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="17" y="23" width="6" height="10" fill="#6938F5" stroke="#351078" strokeWidth="2" />
        </svg>
      );
    case 'business':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <ellipse cx="14" cy="30" rx="5" ry="2.5" fill="#FFE44D" stroke="#351078" strokeWidth="2" />
          <ellipse cx="14" cy="26" rx="5" ry="2.5" fill="#FFE44D" stroke="#351078" strokeWidth="2" />
          <ellipse cx="26" cy="30" rx="5" ry="2.5" fill="#FFE44D" stroke="#351078" strokeWidth="2" />
          <ellipse cx="26" cy="26" rx="5" ry="2.5" fill="#FFE44D" stroke="#351078" strokeWidth="2" />
          <ellipse cx="26" cy="22" rx="5" ry="2.5" fill="#FFE44D" stroke="#351078" strokeWidth="2" />
          <path
            d="M9 19L18 13L23 15L31 8"
            stroke="#48B52D"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M26 8H31V13"
            stroke="#48B52D"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'general':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M20 5L32 10V19C32 27 26.8 33.2 20 35.5C13.2 33.2 8 27 8 19V10L20 5Z"
            fill="#6938F5"
            stroke="#351078"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 20L18.5 24L26 15.5"
            stroke="#FFE44D"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
