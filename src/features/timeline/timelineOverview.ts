import { bibleTimeline, type TimelinePeriod } from "./bibleTimeline";

export const bibleTimelineInfo = {
  title: "Bible Timeline",
  description: "Walk through the story of salvation, one period at a time.",
  artwork: "bible-timeline",
  cadence: "weekly",
} as const;

export type TimelineOverview = {
  active: boolean;
  complete: boolean;
  lastPeriod: TimelinePeriod | null;
  resumePeriod: TimelinePeriod | null;
  completedCount: number;
  totalCount: number;
};

export function getTimelineOverview(completedIds: string[], lastVisitedPeriodId: string | null): TimelineOverview {
  const completed = new Set(completedIds);
  const timelineComplete = bibleTimeline.every((period) => completed.has(period.id));
  const lastPeriod = bibleTimeline.find((period) => period.id === lastVisitedPeriodId) ?? null;
  const lastPeriodIndex = lastPeriod ? bibleTimeline.indexOf(lastPeriod) : -1;
  const nextAfterLast = lastPeriodIndex >= 0 ? bibleTimeline.slice(lastPeriodIndex + 1).find((period) => !completed.has(period.id)) : null;
  const resumePeriod = timelineComplete
    ? null
    : lastPeriod && !completed.has(lastPeriod.id)
      ? lastPeriod
      : nextAfterLast ?? bibleTimeline.find((period) => !completed.has(period.id)) ?? null;
  return {
    active: !timelineComplete && Boolean(lastPeriod || completed.size > 0),
    complete: timelineComplete,
    lastPeriod,
    resumePeriod,
    completedCount: completed.size,
    totalCount: bibleTimeline.length,
  };
}
