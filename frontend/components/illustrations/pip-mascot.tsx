import type { SVGProps } from "react";

export type PipMood = "overwhelmed" | "transforming" | "confident" | "curious";

interface PipMascotProps extends SVGProps<SVGSVGElement> {
  mood?: PipMood;
  size?: number;
}

/**
 * Pip: recurring paper-cutout orange assistant mascot.
 * Proportions: 1:1.1 rounded-square body (#F97316) with #EA580C rim and #161B26 ink stroke.
 */
export function PipMascot({
  mood = "overwhelmed",
  size = 120,
  className = "",
  ...props
}: PipMascotProps) {
  const isOverwhelmed = mood === "overwhelmed";
  const isConfident = mood === "confident";
  const isTransforming = mood === "transforming";

  return (
    <svg
      width={size}
      height={Math.round(size * 1.1)}
      viewBox="0 0 120 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Pip the orange assistant mascot looking ${mood}`}
      className={className}
      {...props}
    >
      {/* Paper cutout drop shadow */}
      <rect x="20" y="20" width="84" height="92" rx="22" fill="#161B26" opacity="0.14" />

      {/* Left stubby arm */}
      <path
        d={
          isOverwhelmed
            ? "M20 66 C8 54, 8 42, 18 40"
            : isConfident
            ? "M20 72 C10 78, 12 90, 20 88"
            : "M20 68 C10 64, 10 56, 18 54"
        }
        stroke="#161B26"
        strokeWidth="3"
        strokeLinecap="round"
        fill="#F97316"
      />

      {/* Right stubby arm */}
      <path
        d={
          isOverwhelmed
            ? "M100 64 C112 52, 112 40, 102 38"
            : isConfident
            ? "M100 68 C112 58, 114 48, 104 44"
            : "M100 68 C110 64, 110 56, 102 54"
        }
        stroke="#161B26"
        strokeWidth="3"
        strokeLinecap="round"
        fill="#F97316"
      />

      {/* Main body */}
      <rect
        x="18"
        y="16"
        width="84"
        height="92"
        rx="22"
        fill="#F97316"
        stroke="#161B26"
        strokeWidth="3"
      />

      {/* Inner paper-cutout rim */}
      <rect
        x="24"
        y="22"
        width="72"
        height="80"
        rx="17"
        stroke="#EA580C"
        strokeWidth="2"
        strokeDasharray={isTransforming ? "6 4" : undefined}
      />

      {/* Top paper tab / antenna */}
      <path
        d="M54 16 L60 5 L66 16"
        fill="#FACC15"
        stroke="#161B26"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Eyes */}
      <ellipse cx="45" cy="54" rx="5.5" ry={isOverwhelmed ? 7.5 : 6.5} fill="#161B26" />
      <ellipse cx="75" cy="54" rx="5.5" ry={isOverwhelmed ? 7.5 : 6.5} fill="#161B26" />
      <circle cx="46.5" cy="51.5" r="2" fill="#FAF7F2" />
      <circle cx="76.5" cy="51.5" r="2" fill="#FAF7F2" />

      {/* Mouth */}
      {isOverwhelmed && (
        <path
          d="M50 76 Q55 71 60 76 T70 76"
          stroke="#161B26"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {isConfident && (
        <path
          d="M48 73 Q60 84 72 73"
          stroke="#161B26"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {(mood === "curious" || isTransforming) && (
        <circle cx="60" cy="76" r="4" fill="#161B26" />
      )}

      {/* Feet */}
      <rect x="38" y="108" width="14" height="10" rx="5" fill="#161B26" />
      <rect x="68" y="108" width="14" height="10" rx="5" fill="#161B26" />
    </svg>
  );
}
