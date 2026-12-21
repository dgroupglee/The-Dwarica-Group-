import { useId } from 'react';

export default function OfficeBuildingArtwork({ className = '' }) {
  const id = `office-${useId().replace(/:/g, '')}`;

  return (
    <svg className={className} viewBox="0 0 1200 900" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-roof`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".88" />
          <stop offset="1" stopColor="#8CA8C5" stopOpacity=".68" />
        </linearGradient>
        <linearGradient id={`${id}-facade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DCEAF7" stopOpacity=".9" />
          <stop offset=".58" stopColor="#8CA8C5" stopOpacity=".82" />
          <stop offset="1" stopColor="#3B536D" stopOpacity=".96" />
        </linearGradient>
        <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#526D89" stopOpacity=".92" />
          <stop offset="1" stopColor="#B8CBDE" stopOpacity=".82" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7FBFF" stopOpacity=".82" />
          <stop offset=".52" stopColor="#AFC9E2" stopOpacity=".42" />
          <stop offset="1" stopColor="#42617F" stopOpacity=".68" />
        </linearGradient>
        <linearGradient id={`${id}-lobby`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#203851" stopOpacity=".94" />
          <stop offset="1" stopColor="#101F32" stopOpacity=".98" />
        </linearGradient>
        <linearGradient id={`${id}-canopy`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".9" />
          <stop offset="1" stopColor="#9EB8D2" stopOpacity=".58" />
        </linearGradient>
        <pattern id={`${id}-apartment-windows`} width="124" height="82" patternUnits="userSpaceOnUse">
          <rect x="12" y="10" width="100" height="58" rx="2" fill={`url(#${id}-glass)`} />
          <path d="M62 10v58M12 38h100" stroke="#FFFFFF" strokeOpacity=".44" strokeWidth="2" />
          <path d="M19 16h34v15H19z" fill="#FFFFFF" fillOpacity=".18" />
        </pattern>
        <pattern id={`${id}-lobby-glass`} width="142" height="210" patternUnits="userSpaceOnUse">
          <rect x="6" y="6" width="130" height="198" fill={`url(#${id}-glass)`} fillOpacity=".78" />
          <path d="M71 6v198M6 105h130" stroke="#FFFFFF" strokeOpacity=".48" strokeWidth="3" />
        </pattern>
        <filter id={`${id}-soft-shadow`} x="-20%" y="-20%" width="140%" height="150%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <ellipse cx="624" cy="831" rx="456" ry="35" fill="#18324C" fillOpacity=".24" filter={`url(#${id}-soft-shadow)`} />

      <g stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="3" strokeLinejoin="round">
        <polygon points="182,132 790,132 1020,255 405,255" fill={`url(#${id}-roof)`} />
        <polygon points="182,132 405,255 405,738 182,624" fill={`url(#${id}-side)`} />
        <polygon points="405,255 1020,255 1020,738 405,738" fill={`url(#${id}-facade)`} />
      </g>

      <path d="M423 274h579v339H423z" fill={`url(#${id}-apartment-windows)`} opacity=".9" />
      <g fill="none" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="4">
        <path d="m202 258 203 112h615M202 357l203 112h615M202 456l203 112h615M202 555l203 112h615" />
        <path d="m255 172 0 472M318 207v470M468 255v371M591 255v371M714 255v371M837 255v371M960 255v371" />
      </g>

      <g fill="#FFFFFF" fillOpacity=".26">
        <path d="m205 155 177 98v33l-177-98z" />
        <path d="M432 236h536l40 19H472z" />
      </g>

      <path d="M405 613h615v125H405z" fill={`url(#${id}-lobby)`} stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="3" />
      <path d="M423 630h579v91H423z" fill={`url(#${id}-lobby-glass)`} opacity=".94" />

      <g stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round">
        <path d="m502 612 28-68h370l42 68z" fill={`url(#${id}-canopy)`} fillOpacity=".92" />
        <path d="M520 614h413" fill="none" strokeOpacity=".88" />
        <path d="M546 614v124M912 614v124" fill="none" strokeOpacity=".66" />
      </g>

      <g>
        <path d="M637 632h126v106H637z" fill={`url(#${id}-glass)`} stroke="#FFFFFF" strokeOpacity=".72" strokeWidth="3" />
        <path d="M700 632v106M637 686h126" fill="none" stroke="#FFFFFF" strokeOpacity=".65" strokeWidth="3" />
        <circle cx="690" cy="690" r="3" fill="#FFFFFF" />
        <circle cx="710" cy="690" r="3" fill="#FFFFFF" />
      </g>

      <g>
        <path d="M772 662h105l-10 36H761z" fill="#DCEAF7" fillOpacity=".86" stroke="#FFFFFF" strokeOpacity=".72" strokeWidth="2" />
        <path d="M767 658h110v9H767z" fill="#FFFFFF" fillOpacity=".86" />
        <path d="M793 650v-15h19v15" fill="none" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="2" />
      </g>

      <g fill="#1B2C40" stroke="#E4EEF8" strokeOpacity=".82" strokeWidth="2">
        <g transform="translate(578 616)">
          <circle cx="18" cy="12" r="10" fill="#D6BCA4" />
          <path d="M7 25h22l8 57H0z" fill="#253C55" />
          <path d="M12 27h12l-4 18h-4z" fill="#F4F7FA" />
          <path d="M10 80h8v36h-8zM23 80h8v36h-8z" />
          <path d="M7 114h14v6H5zM21 114h14v6H20z" />
          <path d="M4 34 0 73M32 34l5 39" fill="none" strokeWidth="5" />
          <path d="M8 3q10-12 20 0l-2 5H10z" fill="#24374B" />
        </g>
        <g transform="translate(805 618) scale(.92)">
          <circle cx="18" cy="12" r="10" fill="#D6BCA4" />
          <path d="M7 25h22l8 57H0z" fill="#253C55" />
          <path d="M12 27h12l-4 18h-4z" fill="#F4F7FA" />
          <path d="M10 80h8v36h-8zM23 80h8v36h-8z" />
          <path d="M7 114h14v6H5zM21 114h14v6H20z" />
          <path d="M4 34 0 73M32 34l5 39" fill="none" strokeWidth="5" />
          <path d="M8 3q10-12 20 0l-2 5H10z" fill="#24374B" />
        </g>
      </g>

      <path d="M170 756h900l-36 35H209z" fill="#DDEAF6" fillOpacity=".7" stroke="#FFFFFF" strokeOpacity=".78" strokeWidth="3" />
      <path d="M212 795h812" stroke="#FFFFFF" strokeOpacity=".56" strokeWidth="3" />
      <path d="M424 738h596" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="3" />
    </svg>
  );
}
