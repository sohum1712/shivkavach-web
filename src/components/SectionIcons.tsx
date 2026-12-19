export function QaHeaderIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      {/* Back answer bubble */}
      <path
        d="M14 13H29C31.2 13 33 14.8 33 17V25C33 27.2 31.2 29 29 29H25L21 33V29H14C11.8 29 10 27.2 10 25V17C10 14.8 11.8 13 14 13Z"
        fill="#48B52D"
        stroke="#351078"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Front question bubble */}
      <path
        d="M6 4H22C24.2 4 26 5.8 26 8V17C26 19.2 24.2 21 22 21H12L7 25V21H6C3.8 21 2 19.2 2 17V8C2 5.8 3.8 4 6 4Z"
        fill="#FFE44D"
        stroke="#351078"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Question mark */}
      <path
        d="M11.8 10.2C11.8 8.8 12.9 7.8 14.2 7.8C15.5 7.8 16.5 8.7 16.5 9.9C16.5 11.2 14.2 11.6 14.2 13.3"
        stroke="#351078"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <circle cx="14.2" cy="16.2" r="1.3" fill="#351078" />
    </svg>
  );
}

export function QaTopicIcon({ topicId }: { topicId: string }) {
  return (
    <svg className="w-11 h-11 sm:w-[72px] sm:h-[72px]" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      {/* Subtle aura ring */}
      <circle cx="40" cy="42" r="31" fill="#8B68FF" fillOpacity="0.25" stroke="#FFE44D" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="5 5" />

      {topicId === 'cashless' && (
        <g>
          {/* Health card */}
          <rect x="12" y="22" width="48" height="36" rx="7" fill="#FFF5D6" stroke="#351078" strokeWidth="2.6" />
          <rect x="12" y="29" width="48" height="7" fill="#8B68FF" />
          {/* Medical cross */}
          <rect x="20" y="40" width="14" height="14" rx="3.5" fill="#48B52D" stroke="#351078" strokeWidth="2" />
          <path d="M27 43.5V50.5M23.5 47H30.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          {/* Card lines */}
          <line x1="39" y1="44" x2="53" y2="44" stroke="#351078" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="39" y1="50" x2="49" y2="50" stroke="#6938F5" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {topicId === 'term-cover' && (
        <g>
          {/* Protective umbrella dome */}
          <path
            d="M14 38C14 23.6 25.6 14 40 14C54.4 14 66 23.6 66 38H14Z"
            fill="#FFE44D"
            stroke="#351078"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M40 14C34 22 34 30 34 38M40 14C46 22 46 30 46 38" stroke="#351078" strokeWidth="2" />
          <path d="M40 38V60C40 63.5 36.5 65 34 63" stroke="#FFE44D" strokeWidth="3" strokeLinecap="round" />
          {/* Family hearts / heads */}
          <circle cx="27" cy="49" r="4.5" fill="#FFF5D6" stroke="#351078" strokeWidth="2.2" />
          <path d="M20.5 62C20.5 57.5 23.5 55 27 55C30.5 55 33.5 57.5 33.5 62H20.5Z" fill="#48B52D" stroke="#351078" strokeWidth="2.2" />
          <circle cx="53" cy="49" r="4.5" fill="#FFF5D6" stroke="#351078" strokeWidth="2.2" />
          <path d="M46.5 62C46.5 57.5 49.5 55 53 55C56.5 55 59.5 57.5 59.5 62H46.5Z" fill="#8B68FF" stroke="#351078" strokeWidth="2.2" />
        </g>
      )}

      {topicId === 'waiting-period' && (
        <g>
          {/* Hourglass frame */}
          <rect x="20" y="16" width="36" height="5.5" rx="2.5" fill="#FFE44D" stroke="#351078" strokeWidth="2.4" />
          <rect x="20" y="58.5" width="36" height="5.5" rx="2.5" fill="#FFE44D" stroke="#351078" strokeWidth="2.4" />
          <path
            d="M24 21.5H52L42 39.5L52 58.5H24L34 39.5L24 21.5Z"
            fill="#FFF5D6"
            stroke="#351078"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Sand */}
          <path d="M29 56.5L38 46L47 56.5H29Z" fill="#48B52D" />
          <path d="M31 26H45L38 35L31 26Z" fill="#FFE44D" />
        </g>
      )}

      {topicId === 'motor-idv' && (
        <g>
          {/* Protective shield behind car */}
          <path
            d="M40 12L58 19V33C58 45 50 54 40 58C30 54 22 45 22 33V19L40 12Z"
            fill="#8B68FF"
            stroke="#351078"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Car body */}
          <path
            d="M15 44L20 31H56L61 44V56H15V44Z"
            fill="#FFE44D"
            stroke="#351078"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M23 34H53L56 42H20L23 34Z" fill="#FFF5D6" stroke="#351078" strokeWidth="2" />
          <circle cx="24" cy="49" r="3" fill="#351078" />
          <circle cx="52" cy="49" r="3" fill="#351078" />
          <rect x="17" y="56" width="8" height="5" rx="2" fill="#351078" />
          <rect x="51" y="56" width="8" height="5" rx="2" fill="#351078" />
        </g>
      )}

      {!['cashless', 'term-cover', 'waiting-period', 'motor-idv'].includes(topicId) && (
        <g>
          <path
            d="M16 20H56C60.4 20 64 23.6 64 28V48C64 52.4 60.4 56 56 56H34L22 65V56H16C11.6 56 8 52.4 8 48V28C8 23.6 11.6 20 16 20Z"
            fill="#FFE44D"
            stroke="#351078"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Corner Q&A Question Badge */}
      <g transform="translate(50, 8)">
        <circle cx="12" cy="12" r="12" fill="#FFE44D" stroke="#351078" strokeWidth="2.4" />
        <path
          d="M9.4 9.5C9.4 8 10.6 7 12.1 7C13.6 7 14.7 7.9 14.7 9.2C14.7 10.7 12.1 11.1 12.1 12.9"
          stroke="#351078"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <circle cx="12.1" cy="16.1" r="1.4" fill="#351078" />
      </g>
    </svg>
  );
}

export function HelpGuidanceIcon({ status = 'support' }: { status?: 'support' | 'success' }) {
  if (status === 'success') {
    return (
      <svg className="w-14 h-14 sm:w-16 sm:h-16" viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <circle cx="40" cy="40" r="32" fill="#48B52D" fillOpacity="0.25" stroke="#FFE44D" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="5 5" />
        <path
          d="M40 10L64 19V38C64 53 53.5 64.5 40 70C26.5 64.5 16 53 16 38V19L40 10Z"
          fill="#48B52D"
          stroke="#351078"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M28 40L36.5 48.5L53 31"
          stroke="#FFE44D"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sparkles */}
        <path d="M16 14L18 18L22 20L18 22L16 26L14 22L10 20L14 18L16 14Z" fill="#FFE44D" />
        <path d="M66 56L67.5 59L70.5 60.5L67.5 62L66 65L64.5 62L61.5 60.5L64.5 59L66 56Z" fill="#FFE44D" />
      </svg>
    );
  }

  return (
    <svg className="w-14 h-14 sm:w-16 sm:h-16" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      {/* Subtle aura */}
      <circle cx="40" cy="42" r="31" fill="#8B68FF" fillOpacity="0.25" stroke="#FFE44D" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="5 5" />

      {/* Headband */}
      <path
        d="M19 42C19 28.2 28.4 18 40 18C51.6 18 61 28.2 61 42"
        stroke="#FFE44D"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Protective Shield Core */}
      <path
        d="M40 24L57 30.5V43.5C57 54.5 49.5 63.2 40 67.5C30.5 63.2 23 54.5 23 43.5V30.5L40 24Z"
        fill="#FFF5D6"
        stroke="#351078"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Earcups */}
      <rect x="13" y="36" width="9" height="16" rx="4.5" fill="#FFE44D" stroke="#351078" strokeWidth="2.4" />
      <rect x="58" y="36" width="9" height="16" rx="4.5" fill="#FFE44D" stroke="#351078" strokeWidth="2.4" />

      {/* Mic boom */}
      <path d="M62 52C62 58 55 61 46 61" stroke="#FFE44D" strokeWidth="3" strokeLinecap="round" />
      <circle cx="44.5" cy="61" r="3" fill="#48B52D" stroke="#351078" strokeWidth="2" />

      {/* Help heart/check emblem inside shield */}
      <circle cx="40" cy="44" r="9.5" fill="#6938F5" stroke="#351078" strokeWidth="2.2" />
      <path
        d="M36 44L39 47L44.5 41"
        stroke="#FFE44D"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Top-right floating help chat bubble */}
      <g transform="translate(50, 7)">
        <rect x="0" y="0" width="23" height="18" rx="6" fill="#48B52D" stroke="#351078" strokeWidth="2.2" />
        <path d="M6 17L4 22L11 18" fill="#48B52D" stroke="#351078" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="7.5" cy="9" r="1.4" fill="#FFFFFF" />
        <circle cx="11.5" cy="9" r="1.4" fill="#FFFFFF" />
        <circle cx="15.5" cy="9" r="1.4" fill="#FFFFFF" />
      </g>
    </svg>
  );
}
