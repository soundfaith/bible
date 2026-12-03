import { guidedJourneyDays, type GuidedJourneyId } from "./guidedJourneys";
import type { GuidedJourneyProgress } from "./guidedJourneyProgress";
import { journeyList, type AvailableJourneyId } from "./journeyCatalog";

export type GuidedOverview = {
  active: boolean;
  complete: boolean;
  nextDay: number;
};

export type JourneyOverview = {
  freedom: GuidedOverview;
  noWorry: GuidedOverview;
  advent: GuidedOverview;
  hasActiveJourney: boolean;
  featuredJourney: AvailableJourneyId | null;
};

function guidedOverview(journeyId: GuidedJourneyId, progress: GuidedJourneyProgress): GuidedOverview {
  const length = guidedJourneyDays[journeyId].length;
  const complete = progress.completedDays.length >= length;
  return {
    active: progress.started && !complete,
    complete,
    nextDay: Math.min(progress.completedDays.length + 1, length),
  };
}

export function getJourneyOverview(
  guidedProgress: Record<GuidedJourneyId, GuidedJourneyProgress>,
): JourneyOverview {
  const freedom = guidedOverview("freedom", guidedProgress.freedom);
  const noWorry = guidedOverview("no-worry", guidedProgress["no-worry"]);
  const advent = guidedOverview("advent", guidedProgress.advent);
  const hasActiveJourney = freedom.active || noWorry.active || advent.active;
  const isJourneyComplete = (id: AvailableJourneyId) =>
    id === "freedom" ? freedom.complete
      : id === "no-worry" ? noWorry.complete
        : advent.complete;
  // Preserve the existing active-journey priority. When none remain active,
  // use catalog order so the newest available, incomplete journey comes first.
  const nextJourney = [...journeyList].reverse().find(
    (journey) => journey.available && !isJourneyComplete(journey.id as AvailableJourneyId),
  );
  const featuredJourney: AvailableJourneyId | null = freedom.active
    ? "freedom"
    : noWorry.active
      ? "no-worry"
      : advent.active
        ? "advent"
        : nextJourney ? nextJourney.id as AvailableJourneyId : null;
  return {
    freedom,
    noWorry,
    advent,
    hasActiveJourney,
    featuredJourney,
  };
}
