import { CoatTypeId } from '../data/businessData';

interface PuppyFallbackIllustrationProps {
  coatType: CoatTypeId;
  reason?: string;
}

const COAT_STYLES: Record<
  CoatTypeId,
  { fur: string; ear: string; fluffScale: string; label: string }
> = {
  short: {
    fur: '#DEC4A6',
    ear: '#C8A580',
    fluffScale: 'scale(0.95)',
    label: 'Trumpas kailis',
  },
  long: {
    fur: '#CE9F72',
    ear: '#B48256',
    fluffScale: 'scale(1.06)',
    label: 'Ilgas kailis',
  },
  dense: {
    fur: '#C4AC96',
    ear: '#A88E76',
    fluffScale: 'scale(1.14)',
    label: 'Tankus kailis',
  },
};

/**
 * Statinė vektorinė iliustracija, rodoma jei naršyklėje WebGL nepalaikomas
 * arba kol 3D scena kraunama.
 */
export function PuppyFallbackIllustration({
  coatType,
  reason,
}: PuppyFallbackIllustrationProps) {
  const style = COAT_STYLES[coatType];

  return (
    <div className="w-full h-full min-h-[340px] sm:min-h-[420px] flex flex-col items-center justify-center bg-[#F3ECE0] p-6 text-center select-none">
      <svg
        viewBox="0 0 320 260"
        className="w-full max-w-[300px] h-auto"
        role="img"
        aria-label={`Stilizuota šuniuko iliustracija: ${style.label}`}
      >
        {/* Soft round pedestal */}
        <ellipse cx="160" cy="216" rx="96" ry="18" fill="#879C86" fillOpacity="0.28" />
        <ellipse cx="160" cy="208" rx="92" ry="15" fill="#E8DFD0" stroke="#879C86" strokeOpacity="0.4" strokeWidth="1.5" />
        <ellipse cx="160" cy="198" rx="52" ry="9" fill="#302D29" fillOpacity="0.1" />

        {/* Tail */}
        <path
          d={
            coatType === 'long'
              ? 'M208 168 Q242 152 246 122 Q232 134 218 150'
              : coatType === 'dense'
                ? 'M206 164 Q244 134 226 112 Q212 122 204 146'
                : 'M206 166 Q234 150 232 128'
          }
          stroke={style.fur}
          strokeWidth={coatType === 'short' ? 12 : coatType === 'long' ? 16 : 20}
          strokeLinecap="round"
          fill="none"
        />

        {/* Body */}
        <g style={{ transformOrigin: '160px 168px', transform: style.fluffScale }}>
          <ellipse cx="160" cy="166" rx="52" ry="38" fill={style.fur} />
          {/* Chest ruff */}
          <ellipse cx="136" cy="158" rx="22" ry="20" fill="#F6EBDC" fillOpacity="0.65" />
        </g>

        {/* Paws */}
        <rect x="122" y="176" width="18" height="28" rx="9" fill={style.fur} />
        <rect x="150" y="178" width="18" height="26" rx="9" fill={style.fur} />
        <rect x="180" y="176" width="18" height="28" rx="9" fill={style.fur} />

        {/* Sage collar */}
        <path
          d="M119 138 Q144 152 174 140"
          stroke="#6F866E"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="144" cy="150" r="6" fill="#B76E54" />

        {/* Head */}
        <g transform="translate(0, 0)">
          {/* Ears */}
          <ellipse
            cx="108"
            cy={coatType === 'long' ? 126 : 114}
            rx={coatType === 'dense' ? 18 : 14}
            ry={coatType === 'long' ? 38 : coatType === 'dense' ? 28 : 24}
            transform="rotate(14 108 114)"
            fill={style.ear}
          />
          <ellipse
            cx="180"
            cy={coatType === 'long' ? 126 : 114}
            rx={coatType === 'dense' ? 18 : 14}
            ry={coatType === 'long' ? 38 : coatType === 'dense' ? 28 : 24}
            transform="rotate(-14 180 114)"
            fill={style.ear}
          />
          <circle
            cx="144"
            cy="104"
            r={coatType === 'dense' ? 42 : 38}
            fill={style.fur}
          />
          {/* Muzzle */}
          <ellipse cx="144" cy="116" rx="20" ry="15" fill="#F6EBDC" />
          {/* Nose */}
          <ellipse cx="144" cy="111" rx="7" ry="5" fill="#302D29" />
          {/* Eyes */}
          <circle cx="129" cy="99" r="4.5" fill="#302D29" />
          <circle cx="159" cy="99" r="4.5" fill="#302D29" />
          <circle cx="130.5" cy="97.5" r="1.4" fill="#FFFFFF" />
          <circle cx="160.5" cy="97.5" r="1.4" fill="#FFFFFF" />
        </g>
      </svg>

      <p className="mt-2 text-sm font-medium text-[#302D29]">{style.label}</p>
      {reason && (
        <p className="mt-1 text-xs text-[#5F5A52] max-w-xs">{reason}</p>
      )}
    </div>
  );
}
