import { TimeBlock } from "@/services/time-block.service";

export type FocusState =
  | { kind: "current"; block: TimeBlock; next?: TimeBlock }
  | { kind: "gap"; gapStart: Date; next: TimeBlock }
  | { kind: "done" };

export function getFocusState(
  blocks: TimeBlock[],
  now: Date,
  dayStart: Date,
): FocusState {
  const t = now.getTime();
  const sorted = [...blocks].sort(
    (a, b) => a.startTime.getTime() - b.startTime.getTime(),
  );

  const current = sorted.find(
    (b) => b.startTime.getTime() <= t && t < b.endTime.getTime(),
  );
  const next = sorted.find((b) => b.startTime.getTime() > t);

  if (current) return { kind: "current", block: current, next };
  if (!next) return { kind: "done" };

  const previous = sorted.findLast((b) => b.endTime.getTime() <= t);
  return { kind: "gap", next, gapStart: previous?.endTime ?? dayStart };
}
