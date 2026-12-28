interface BrandLogoProps {
  className?: string;
}

/**
 * Originalus demonstracinis logotipo ženklas (letenėlė ir augintinio profilis).
 * Atitinka public/favicon.svg.
 */
export function BrandLogo({ className = 'h-9 w-9' }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="18" fill="#F8F3EA" />
      <rect
        x="2.5"
        y="2.5"
        width="59"
        height="59"
        rx="15.5"
        stroke="#879C86"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />
      <path
        d="M19 42C19 31.8 24.4 23 32.5 20.5C35.2 19.6 38.2 19.8 40.4 21.1C42.2 17.8 45.6 17.4 47 20.1C48.1 22.3 47.4 26.2 44.8 28.4C47.5 30.2 48.2 33.4 46.8 35.6C45.4 37.9 42.1 38.3 39.2 37.4C37.1 36.7 35.4 37.1 34.4 38.8L32.8 42"
        stroke="#302D29"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 24.8C25.2 28.4 24.8 33.5 26.8 36.8"
        stroke="#879C86"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="25.5" cy="46.5" r="2.1" fill="#B76E54" />
      <circle cx="31.5" cy="44.2" r="2.1" fill="#B76E54" />
      <circle cx="37.5" cy="45.8" r="2.1" fill="#B76E54" />
      <path
        d="M27.8 50.8C28.8 48.9 33.8 48.6 35.3 50.7C36.4 52.2 34.9 54 31.8 54C28.6 54 26.8 52.6 27.8 50.8Z"
        fill="#B76E54"
      />
    </svg>
  );
}
