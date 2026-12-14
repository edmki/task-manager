import { Check } from "lucide-react";

type AllDoneRingProps = {
  color?: string;
  size?: number;
  strokeWidth?: number;
};

export function AllDoneRing({
  color = "var(--rc, #2E9E74)",
  size = 260,
  strokeWidth = 14,
}: AllDoneRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col items-center justify-center">
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset="0"
        />
      </svg>
      <div className="absolute text-center">
        <Check size={size / 3} color={color} />
      </div>
    </div>
  );
}
