import React from 'react';

interface ChapterIllustrationProps {
  chapterNumber: number;
  title: string;
}

/**
 * Custom editorial woodcut / linocut SVG plates for Chapters 1–10.
 */
export const ChapterIllustration: React.FC<ChapterIllustrationProps> = ({
  chapterNumber,
  title,
}) => {
  const renderArtwork = () => {
    switch (chapterNumber) {
      case 1:
        return (
          <g>
            {/* Hanging barn lantern & rays */}
            <line x1="400" y1="0" x2="400" y2="55" stroke="#D5AA55" strokeWidth="3" />
            <circle cx="400" cy="70" r="18" fill="#D5AA55" opacity="0.9" />
            <circle cx="400" cy="70" r="55" fill="#D5AA55" opacity="0.18" />
            <circle cx="400" cy="70" r="95" fill="#D5AA55" opacity="0.08" />
            {/* Barn Rafters */}
            <path d="M50 120 L400 20 L750 120" stroke="#9D4437" strokeWidth="6" fill="none" />
            {/* Raised Straw Platform & Old Major Silhouette */}
            <rect x="290" y="175" width="220" height="45" fill="#302C27" stroke="#D5AA55" strokeWidth="2" />
            <rect x="345" y="120" width="110" height="55" rx="10" fill="#7D766E" stroke="#F2E9D8" strokeWidth="2" />
            <path d="M340 155 L322 142 M460 155 L478 142" stroke="#F2E9D8" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 2:
        return (
          <g>
            {/* Green Flag with Hoof & Horn */}
            <line x1="220" y1="30" x2="220" y2="220" stroke="#F2E9D8" strokeWidth="5" />
            <rect x="224" y="38" width="170" height="105" fill="#294B35" stroke="#D5AA55" strokeWidth="2.5" />
            <path d="M275 110 C295 65, 335 65, 355 110" stroke="#F2E9D8" strokeWidth="6" fill="none" />
            <rect x="295" y="88" width="28" height="24" rx="4" fill="#F2E9D8" />
            {/* Tarred Barn Wall with Seven Commandments */}
            <rect x="440" y="45" width="260" height="165" fill="#202421" stroke="#9D4437" strokeWidth="3" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line
                key={i}
                x1="465"
                y1={70 + i * 19}
                x2="670"
                y2={70 + i * 19}
                stroke="#F2E9D8"
                strokeWidth="3"
                strokeDasharray="18 6"
              />
            ))}
          </g>
        );
      case 3:
        return (
          <g>
            {/* Golden Harvest Sun & Fields */}
            <circle cx="620" cy="80" r="45" fill="#D5AA55" opacity="0.85" />
            <path d="M0 185 Q200 140 400 175 T800 165 L800 240 L0 240 Z" fill="#294B35" />
            <path d="M0 205 Q260 175 520 200 T800 190 L800 240 L0 240 Z" fill="#8C6E32" opacity="0.8" />
            {/* Hay Cart & Boxer Silhouette */}
            <rect x="210" y="125" width="140" height="50" fill="#9D4437" stroke="#F2E9D8" strokeWidth="2" />
            <circle cx="240" cy="182" r="22" fill="#202421" stroke="#D5AA55" strokeWidth="4" />
            <circle cx="320" cy="182" r="22" fill="#202421" stroke="#D5AA55" strokeWidth="4" />
            <path d="M380 175 L380 115 L445 115 L465 90 L485 110 L455 175 Z" fill="#4A3222" stroke="#F2E9D8" strokeWidth="2" />
          </g>
        );
      case 4:
        return (
          <g>
            {/* Battle of the Cowshed Wedge Formation */}
            <polygon points="140,120 340,55 340,185" fill="#9D4437" opacity="0.45" />
            <polygon points="240,120 460,65 460,175" fill="#D5AA55" opacity="0.3" />
            <line x1="120" y1="120" x2="660" y2="120" stroke="#F2E9D8" strokeWidth="4" strokeDasharray="10 8" />
            <circle cx="520" cy="120" r="42" fill="#9D4437" stroke="#F2E9D8" strokeWidth="3" />
            <path d="M500 100 L540 140 M540 100 L500 140" stroke="#F2E9D8" strokeWidth="4" />
          </g>
        );
      case 5:
        return (
          <g>
            {/* Chalk Windmill Blueprint vs Guard Dog Teeth */}
            <rect x="130" y="35" width="250" height="170" fill="#1E2A32" stroke="#F2E9D8" strokeWidth="2.5" />
            <circle cx="255" cy="115" r="48" stroke="#F2E9D8" strokeWidth="2" fill="none" strokeDasharray="6 4" />
            <line x1="205" y1="115" x2="305" y2="115" stroke="#F2E9D8" strokeWidth="2" />
            <line x1="255" y1="65" x2="255" y2="165" stroke="#F2E9D8" strokeWidth="2" />
            {/* Guard Pack Shadows */}
            <polygon points="470,190 520,75 565,190" fill="#9D4437" />
            <polygon points="545,190 595,60 645,190" fill="#9D4437" opacity="0.85" />
            <polygon points="620,190 665,85 710,190" fill="#9D4437" opacity="0.7" />
          </g>
        );
      case 6:
        return (
          <g>
            {/* Storm Lightning & Toppled Stone Blocks */}
            <polyline
              points="430,10 385,90 435,95 370,185"
              stroke="#D5AA55"
              strokeWidth="6"
              fill="none"
            />
            <rect x="240" y="150" width="90" height="50" fill="#6E6A63" stroke="#202421" strokeWidth="2" />
            <rect x="345" y="135" width="85" height="65" transform="rotate(18 380 165)" fill="#7D7870" stroke="#202421" strokeWidth="2" />
            <rect x="455" y="158" width="95" height="42" transform="rotate(-12 490 175)" fill="#5C5852" stroke="#202421" strokeWidth="2" />
          </g>
        );
      case 7:
        return (
          <g>
            {/* Bleak Winter Yard & Watchful Eyes */}
            <rect x="0" y="0" width="800" height="240" fill="#1F1817" />
            <circle cx="400" cy="120" r="78" fill="#9D4437" opacity="0.35" />
            <polygon points="360,185 400,55 440,185" fill="#202421" stroke="#D5AA55" strokeWidth="2.5" />
            <circle cx="320" cy="95" r="5" fill="#D5AA55" />
            <circle cx="338" cy="95" r="5" fill="#D5AA55" />
            <circle cx="462" cy="95" r="5" fill="#D5AA55" />
            <circle cx="480" cy="95" r="5" fill="#D5AA55" />
          </g>
        );
      case 8:
        return (
          <g>
            {/* Blasting Powder Explosion at the Windmill */}
            <circle cx="400" cy="130" r="85" fill="#9D4437" opacity="0.55" />
            <circle cx="400" cy="130" r="50" fill="#D5AA55" opacity="0.85" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <line
                key={deg}
                x1="400"
                y1="130"
                x2={400 + Math.cos((deg * Math.PI) / 180) * 125}
                y2={130 + Math.sin((deg * Math.PI) / 180) * 105}
                stroke="#F2E9D8"
                strokeWidth="3"
              />
            ))}
          </g>
        );
      case 9:
        return (
          <g>
            {/* Closed Knacker's Van on the Country Road */}
            <line x1="60" y1="195" x2="740" y2="195" stroke="#D5AA55" strokeWidth="3" />
            <rect x="260" y="75" width="260" height="95" rx="6" fill="#2A1D1B" stroke="#9D4437" strokeWidth="3" />
            <rect x="285" y="95" width="210" height="36" fill="#202421" stroke="#D5AA55" strokeWidth="1.5" />
            <circle cx="315" cy="180" r="24" fill="#202421" stroke="#F2E9D8" strokeWidth="4" />
            <circle cx="465" cy="180" r="24" fill="#202421" stroke="#F2E9D8" strokeWidth="4" />
          </g>
        );
      case 10:
      default:
        return (
          <g>
            {/* Illuminated Farmhouse Dining Window & Single Commandment Wall */}
            <rect x="140" y="45" width="230" height="150" fill="#D5AA55" stroke="#302C27" strokeWidth="6" />
            <line x1="255" y1="45" x2="255" y2="195" stroke="#302C27" strokeWidth="5" />
            <line x1="140" y1="120" x2="370" y2="120" stroke="#302C27" strokeWidth="5" />
            {/* Silhouettes at the Card Table */}
            <circle cx="205" cy="145" r="22" fill="#202421" />
            <circle cx="305" cy="145" r="22" fill="#202421" />
            {/* Altered Wall */}
            <rect x="430" y="45" width="250" height="150" fill="#202421" stroke="#9D4437" strokeWidth="3" />
            <line x1="460" y1="105" x2="650" y2="105" stroke="#F2E9D8" strokeWidth="5" />
            <line x1="460" y1="135" x2="620" y2="135" stroke="#9D4437" strokeWidth="5" />
          </g>
        );
    }
  };

  return (
    <figure className="relative overflow-hidden rounded-xl border border-parchment/20 bg-charcoal shadow-editorial">
      <svg
        viewBox="0 0 800 220"
        className="w-full h-44 sm:h-56 object-cover"
        role="img"
        aria-label={`Editorial plate for Chapter ${chapterNumber}: ${title}`}
      >
        <defs>
          <radialGradient id={`plate-bg-${chapterNumber}`} cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#302C27" />
            <stop offset="100%" stopColor="#191C1A" />
          </radialGradient>
        </defs>
        <rect width="800" height="220" fill={`url(#plate-bg-${chapterNumber})`} />
        {renderArtwork()}
      </svg>
      <figcaption className="flex items-center justify-between px-4 py-2 bg-brown/90 border-t border-parchment/15 text-[11px] font-mono text-parchment/75">
        <span>PLATE {String(chapterNumber).padStart(2, '0')} · ORIGINAL WOODCUT ILLUSTRATION</span>
        <span className="text-gold uppercase">{title}</span>
      </figcaption>
    </figure>
  );
};

