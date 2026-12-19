import { useId } from 'react';

interface ShivkavachLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ShivkavachLogoProps['size']>, string> = {
  sm: 'h-8 w-[116px] sm:h-9 sm:w-[124px]',
  md: 'h-9 w-[122px] xs:h-10 xs:w-[134px] sm:h-11 sm:w-[152px]',
  lg: 'h-12 w-[170px]',
};

/**
 * Clean, transparent text-only wordmark logo for Shivkavach (શિવકવચ),
 * inspired by the 3D yellow-and-green Gujarati typography without any purple background.
 */
export function ShivkavachLogo({ size = 'md', className = '' }: ShivkavachLogoProps) {
  const gradientId = useId();

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 230 62"
        className={`${SIZE_CLASSES[size]} overflow-visible`}
        role="img"
        aria-label="શિવકવચ (Shivkavach)"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF67A" />
            <stop offset="55%" stopColor="#FFE44D" />
            <stop offset="100%" stopColor="#F5BF00" />
          </linearGradient>
        </defs>

        {/* Deep green 3D extrusion shadow */}
        <text
          x="4"
          y="47"
          fontFamily='"Anek Gujarati", "Noto Sans Gujarati", sans-serif'
          fontWeight="800"
          fontSize="43"
          letterSpacing="-0.5"
          fill="#176B25"
          stroke="#176B25"
          strokeWidth="5"
          strokeLinejoin="round"
          paintOrder="stroke fill"
          transform="translate(2.5, 3.5)"
        >
          શિવકવચ
        </text>

        {/* Vibrant green mid-edge bevel */}
        <text
          x="4"
          y="47"
          fontFamily='"Anek Gujarati", "Noto Sans Gujarati", sans-serif'
          fontWeight="800"
          fontSize="43"
          letterSpacing="-0.5"
          fill="#48B52D"
          stroke="#176B25"
          strokeWidth="4.5"
          strokeLinejoin="round"
          paintOrder="stroke fill"
          transform="translate(1, 1.5)"
        >
          શિવકવચ
        </text>

        {/* Bright yellow face with crisp green/dark outline */}
        <text
          x="4"
          y="47"
          fontFamily='"Anek Gujarati", "Noto Sans Gujarati", sans-serif'
          fontWeight="800"
          fontSize="43"
          letterSpacing="-0.5"
          fill={`url(#${gradientId})`}
          stroke="#176B25"
          strokeWidth="3.2"
          strokeLinejoin="round"
          paintOrder="stroke fill"
        >
          શિવકવચ
        </text>
      </svg>
    </span>
  );
}
