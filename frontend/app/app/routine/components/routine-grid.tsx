import { cn } from "cn";
import { TimeIntervalData } from "@/hooks/routine/use-time-grid";
import { TimeBlock } from "@/services/time-block.service";
import { TimeBlockCard } from "./time-block-card";
import { TimeInterval } from "./time-interval";
import { PIXELS_PER_MINUTE, TIME_INTERVAL_MINUTES } from "@/constants/settings";
import { getBorderClass } from "@/lib/routine-grid";
import { DateNavigator } from "./date-navigator";
import { minutesToHours } from "date-fns";
import { useEffect, useState } from "react";
import { useSettings } from "@/contexts/settings";

export type RoutineGridProps = {
  intervals: TimeIntervalData[];
  timeBlocks: TimeBlock[];
};

function getTimeIndicatorPosition(dayStartMinutes: number) {
  const now = new Date();
  const minutesSinceStartOfDay = now.getHours() * 60 + now.getMinutes();
  return (minutesSinceStartOfDay - dayStartMinutes) * PIXELS_PER_MINUTE;
}

export function RoutineGrid({ intervals, timeBlocks }: RoutineGridProps) {
  const { dayStartMinutes, dayEndMinutes } = useSettings();
  const [timeIndicatorPosition, setTimeIndicatorPosition] = useState(() =>
    getTimeIndicatorPosition(dayStartMinutes),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeIndicatorPosition(getTimeIndicatorPosition(dayStartMinutes));
    }, 60000);

    return () => clearInterval(interval);
  }, [dayStartMinutes]);

  return (
    <div className="flex-1 w-full px-6 mt-16">
      <DateNavigator />
      <div className="flex gap-4 mt-8">
        <div className="flex flex-col text-zinc-400 text-sm -top-2 relative">
          {Array.from({
            length: minutesToHours(dayEndMinutes - dayStartMinutes),
          }).map((_, index) => (
            <div key={index} className="h-12">
              {`${String(dayStartMinutes / 60 + index).padStart(2, "0")}:00`}
            </div>
          ))}
          <div className="h-12">
            {`${String(dayEndMinutes / 60).padStart(2, "0")}:00`}
          </div>
        </div>
        <div className="flex-1 relative">
          <div
            className="absolute left-0 right-0 h-[2px] bg-red-800 z-10"
            style={{ top: `${timeIndicatorPosition}px` }}
          />
          <div className="flex flex-col border-b border-zinc-800">
            {intervals.map((interval, index) => (
              <TimeInterval
                key={interval.id}
                id={interval.id}
                className={cn("border-t", getBorderClass(interval.startTime))}
                style={{
                  height: `${TIME_INTERVAL_MINUTES * PIXELS_PER_MINUTE}px`,
                }}
              />
            ))}
          </div>
          {timeBlocks.map((timeBlock) => (
            <TimeBlockCard
              key={timeBlock.id}
              id={timeBlock.id}
              title={timeBlock.title}
              startTime={timeBlock.startTime}
              endTime={timeBlock.endTime}
              leadMinutes={timeBlock.leadMinutes}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
