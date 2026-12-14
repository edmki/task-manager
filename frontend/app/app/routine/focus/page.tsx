"use client";
import { useTimeBlocks } from "@/hooks/routine/use-time-blocks";
import { getDayRange } from "@/lib/date-range";
import { useMemo } from "react";
import { TimerRing } from "./components/timer-ring";
import { format, set } from "date-fns";
import { texts } from "@/texts";
import { AllDoneRing } from "./components/all-done-ring";
import { useNow } from "@/hooks/use-now";
import { getFocusState } from "@/lib/focus-state";
import { useSettings } from "@/contexts/settings";
import { FocusSkeleton } from "./components/focus-skeleton";

export default function FocusPage() {
  const now = useNow();
  const todayKey = format(now, "yyyy-MM-dd");
  const range = useMemo(() => getDayRange(todayKey), [todayKey]);
  const { dayStartMinutes } = useSettings();

  const { data: timeBlocks, isPending, isError } = useTimeBlocks(range);

  const dayStart = set(now, {
    hours: Math.floor(dayStartMinutes / 60),
    minutes: dayStartMinutes % 60,
    seconds: 0,
    milliseconds: 0,
  });

  if (isPending) return <FocusSkeleton />;
  if (isError) return <p className="text-center">{texts.common.loadError}</p>;

  const state = getFocusState(timeBlocks, now, dayStart);

  return (
    <div className="flex flex-col items-center justify-center h-full">
      {state.kind === "current" && (
        <div className="mb-4">
          <TimerRing
            startAt={state.block.startTime}
            endAt={state.block.endTime}
            label={state.block.title}
          />
          <h1 className="text-center font-bold text-2xl mt-4">
            {state.block.title}
          </h1>
          <p className="text-center text-gray-500">
            {format(state.block.startTime, "p")} -{" "}
            {format(state.block.endTime, "p")}
          </p>
        </div>
      )}
      {state.kind === "gap" && (
        <>
          <div className="mb-8">
            <TimerRing
              startAt={state.gapStart}
              endAt={state.next.startTime}
              label={texts.routine.toNextTimeBlock + " " + state.next.title}
            />
          </div>
          <p className="text-gray-500 text-center mb-2">
            {texts.routine.noCurrentTimeBlock}
          </p>
        </>
      )}

      {state.kind !== "done" && state.next && (
        <p className="text-gray-500 text-center">
          {texts.routine.nextTimeBlock}: {state.next.title} –{" "}
          {format(state.next.startTime, "p")}
        </p>
      )}

      {state.kind === "done" && (
        <>
          <AllDoneRing />
          <p className="text-gray-500 text-center mt-8">
            {texts.routine.allDone}
          </p>
        </>
      )}
    </div>
  );
}
