import { NextStepPrompt } from "@/shared/ui/NextStepPrompt";
import { breviaryHourInfo, type BreviaryHour } from "@/features/breviary/breviary";
import { type DailyStreakState } from "./dailyStreak";
import { selectDailyRecommendation, type RecommendationPage } from "./dailyRecommendations";
import { journeyCatalog } from "@/features/journeys/journeyCatalog";
import { guidedJourneyDays, type GuidedJourneyId } from "@/features/journeys/guidedJourneys";
import type { JourneyOverview } from "@/features/journeys/journeyOverview";
import { bibleTimelineInfo, type TimelineOverview } from "@/features/timeline/timelineOverview";
import type { SmallCardProps } from "@/shared/ui/LandingSmallCard";
import type { PlayKind } from "@/features/browse";
export type { RecommendationPage } from "./dailyRecommendations";

type Props = {
  page: RecommendationPage;
  streak: DailyStreakState;
  hour: BreviaryHour;
  journeyOverview: JourneyOverview;
  timelineOverview: TimelineOverview;
  gospelReference: string;
  onOpenMass: () => void;
  onOpenBreviary: () => void;
  onOpenRosary: () => void;
  onOpenSaints: () => void;
  onOpenJourney: (journey: GuidedJourneyId | "timeline") => void;
  onOpenCatechism: () => void;
  onOpenSumma: () => void;
  onOpenReference: (reference: string) => void;
  onPlay: (kind: PlayKind, autoplay?: boolean, reference?: string) => void;
};

export function DailyNextStep({
  page,
  streak,
  hour,
  journeyOverview,
  timelineOverview,
  gospelReference,
  onOpenMass,
  onOpenBreviary,
  onOpenRosary,
  onOpenSaints,
  onOpenJourney,
  onOpenCatechism,
  onOpenSumma,
  onOpenReference,
  onPlay,
}: Props) {
  const recommendation = selectDailyRecommendation(page, streak, journeyOverview, timelineOverview);
  const guidedOverview = { freedom: journeyOverview.freedom, "no-worry": journeyOverview.noWorry, advent: journeyOverview.advent };
  const action = (kind: PlayKind, openContent: () => void, reference?: string) => () => {
    if (window.innerWidth <= 760) onPlay(kind, false, reference);
    else openContent();
  };
  const guidedCard = (journey: GuidedJourneyId): SmallCardProps => ({
    art: journeyCatalog[journey].artwork,
    title: journeyCatalog[journey].title,
    description: `Continue with day ${guidedOverview[journey].nextDay} of ${guidedJourneyDays[journey].length}.`,
    action: `Continue Day ${guidedOverview[journey].nextDay}`,
    onClick: action(journey, () => onOpenJourney(journey)),
  });
  const timelineCard = (): SmallCardProps => ({
    art: bibleTimelineInfo.artwork,
    title: bibleTimelineInfo.title,
    description: timelineOverview.resumePeriod
      ? `Continue with ${timelineOverview.resumePeriod.title} in the story of salvation.`
      : bibleTimelineInfo.description,
    action: "Continue Bible Timeline",
    onClick: action("bible-timeline", () => onOpenJourney("timeline")),
  });

  const cards: Record<string, SmallCardProps> = {
    mass: { art: "readings", title: "Mass Readings", description: "Spend a little time with today's readings from Mass.", action: "Read today's Mass", onClick: action("mass", onOpenMass) },
    bible: { art: "bible", title: "Today's Gospel", description: `Spend a little time with ${gospelReference}.`, action: "Open the Gospel", onClick: action("bible-reference", () => onOpenReference(gospelReference), gospelReference) },
    breviary: { art: "prayer", title: "Breviary", description: `Pray ${breviaryHourInfo[hour].name} with the Church.`, action: `Pray ${breviaryHourInfo[hour].name}`, onClick: action("breviary", onOpenBreviary) },
    rosary: { art: "rosary", title: "Rosary", description: "Pray with the mysteries of Jesus' life.", action: "Pray the Rosary", onClick: action("rosary", onOpenRosary) },
    saints: { art: "saints", title: "Saint of the Day", description: "Spend a moment with a witness to the Gospel.", action: "Meet today's saint", onClick: action("saint", onOpenSaints) },
    catechism: { art: "catechism", title: "Baltimore Catechism", description: "Explore a lesson from the historic Baltimore Catechism.", action: "Open the first lesson", onClick: action("catechism", onOpenCatechism) },
    summa: { art: "summa", title: "Summa Theologiae", description: "Explore a question from the Summa Theologiae.", action: "Open Question 1", onClick: action("summa", onOpenSumma) },
    "journey-freedom": guidedCard("freedom"),
    "journey-no-worry": guidedCard("no-worry"),
    "journey-advent": guidedCard("advent"),
    "journey-bible": timelineCard(),
  };

  return <NextStepPrompt
    heading="Recommended next step"
    card={cards[recommendation]}
    className={`daily-next-step daily-next-step--${page}`}
  />;
}
