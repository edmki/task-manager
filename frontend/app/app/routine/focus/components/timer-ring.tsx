import { useNow } from "@/hooks/use-now";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduce-motion";
import { parse } from "date-fns";
import { useState, useEffect, useRef } from "react";

type TimeInput = Date | string | number;

type TimerRingProps = {
  startAt: TimeInput;
  endAt: TimeInput;
  color?: string;
  trackColor?: string;
  label?: string;
  size?: number;
  strokeWidth?: number;
  onComplete?: () => void;
};

const toMs = (value: TimeInput) => new Date(value).getTime();
const pad = (n: number) => String(n).padStart(2, "0");

function formatRemaining(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export const TimerRing = ({
  startAt,
  endAt,
  color = "var(--rc, #93A4B2)",
  trackColor = "var(--ln, #2B3842)",
  label,
  size = 260,
  strokeWidth = 14,
  onComplete,
}: TimerRingProps) => {
  const start = toMs(startAt);
  const end = toMs(endAt);
  const duration = Math.max(1, end - start);

  const now = useNow();
  const reducedMotion = usePrefersReducedMotion();

  const remaining = Math.min(duration, Math.max(0, end - now.getTime()));
  const fraction = remaining / duration;

  const completed = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    completed.current = false;
  }, [end]);

  useEffect(() => {
    if (now.getTime() >= end && !completed.current) {
      completed.current = true;
      onCompleteRef.current?.();
    }
  }, [now, end]);

  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col items-center justify-center relative relative">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        style={{ display: "block", transform: "rotate(-90deg)" }}
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - fraction)}
          style={{
            // Evita o "ponto" que o linecap arredondado deixa em 0%
            opacity: fraction > 0 ? 1 : 0,
            transition: reducedMotion
              ? "none"
              : "stroke-dashoffset 0.4s linear",
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <div
          className="font-bold leading-none"
          style={{ fontVariantNumeric: "tabular-nums", fontSize: size * 0.21 }}
        >
          {now === null ? "--:--" : formatRemaining(remaining)}
        </div>
        {label && (
          <div
            className="text-gray-500 mt-2"
            style={{ fontSize: Math.max(13, size * 0.058) }}
          >
            {label}
          </div>
        )}
      </div>
    </div>
  );
};
