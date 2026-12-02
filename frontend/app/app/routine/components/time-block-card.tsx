"use client";

import { useDraggable } from "@dnd-kit/react";
import { differenceInMinutes, format, startOfDay } from "date-fns";
import { useSettings } from "@/hooks/use-settings";
import { PIXELS_PER_MINUTE, TIME_INTERVAL_MINUTES } from "@/constants/settings";
import { useTimeBlockDialog } from "@/hooks/routine/use-time-block-dialog";
import { DialogTrigger } from "@/components/ui/dialog";

type TimeBlockCardProps = {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  leadMinutes: number;
};

export function TimeBlockCard({
  id,
  title,
  startTime,
  endTime,
  leadMinutes,
}: TimeBlockCardProps) {
  const { ref } = useDraggable({ id });
  const { dayStartMinutes } = useSettings();

  const minutesFromMidnight = differenceInMinutes(
    startTime,
    startOfDay(startTime),
  );
  const durationMinutes = differenceInMinutes(endTime, startTime);
  const leadHeight = leadMinutes * PIXELS_PER_MINUTE;
  const height = durationMinutes * PIXELS_PER_MINUTE;

  const top = (minutesFromMidnight - dayStartMinutes) * PIXELS_PER_MINUTE;

  const isCompact = durationMinutes < TIME_INTERVAL_MINUTES * 2;

  const startLabel = format(startTime, "HH:mm");
  const endLabel = format(endTime, "HH:mm");

  const dialogHandle = useTimeBlockDialog();

  return (
    <DialogTrigger
      ref={ref}
      handle={dialogHandle}
      payload={{ id, title, startTime, endTime, leadMinutes }}
      className="bg-zinc-800 rounded-md p-2 absolute w-full cursor-grab text-sm flex flex-col flex-wrap gap-0.5 items-start"
      style={{ top, height }}
    >
      {leadMinutes > 0 && (
        <div
          className="w-full absolute left-0 rounded-t-md bg-[repeating-linear-gradient(135deg,theme(colors.zinc.800)_0px_4px,transparent_4px_8px)]"
          style={{ height: leadHeight, top: -leadHeight }}
        />
      )}
      <div className="flex flex-col flex-wrap justify-center items-start gap-1 max-h-full">
        <span className="block leading-none">{title}</span>
        {isCompact ? (
          <span className="text-zinc-400 ml-1">{startLabel}</span>
        ) : (
          <span className="block text-xs text-zinc-400 leading-none">
            {startLabel} - {endLabel}
          </span>
        )}
      </div>
    </DialogTrigger>
  );
}
