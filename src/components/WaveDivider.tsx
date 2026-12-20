import { useId } from "react";

interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}

export default function WaveDivider({
  topColor,
  bottomColor,
  flip = false,
}: WaveDividerProps) {
  const gradientId = useId();

  return (
    <div
      className="wave-divider"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        className="wave-divider__svg"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0B4EA2" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#2EAF52" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0B4EA2" stopOpacity="0.14" />
          </linearGradient>
        </defs>
        <path
          d="M0 44 C 280 96, 560 0, 880 44 C 1140 80, 1300 58, 1440 28 L 1440 96 L 0 96 Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M0 58 C 320 98, 640 14, 980 54 C 1190 78, 1330 66, 1440 42 L 1440 96 L 0 96 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
