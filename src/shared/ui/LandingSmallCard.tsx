import { ArrowRight, Check, Flame, Pause } from "lucide-react";
import { useEffect, useState } from "react";
import { getNarrationSnapshot, subscribeNarration } from "@/platform/audio/NarratorButton";
import { LandingBibleArtwork, LandingBreviaryArtwork, LandingChurchArtwork, LandingFreedomArtwork, LandingGospelsArtwork, LandingNewTestamentArtwork, LandingOldTestamentArtwork } from "./LandingArtwork";
import { RosaryArtwork } from "@/features/rosary";
import { SaintArtwork } from "@/features/saints";
import { SummaArtwork } from "@/features/summa";
import { CatechismArtwork as CatechismBookArtwork } from "@/features/catechism";
import { bibleTimeline } from "@/features/timeline/bibleTimeline";
import { JourneyArtwork } from "@/features/journeys/artwork/JourneyArtwork";
import { AdventHeroArtwork } from "@/features/journeys/AdventSectionArtwork";
import { FreedomHeroArtwork } from "@/features/journeys/FreedomJourneyArtwork";
import { NoWorryHeroArtwork } from "@/features/journeys/NoWorryJourneyArtwork";

export type CardArtKey = "bible" | "old-testament" | "new-testament" | "gospels" | "journey" | "freedom-journey" | "freedom-hero" | "no-worry-hero" | "advent-hero" | "bible-timeline" | "prayer" | "readings" | "rosary" | "saints" | "catechism" | "summa";

function GenericJourneyArtwork() {
  return (
    <svg className="landing-card-artwork" viewBox="0 0 400 200">
      <ellipse className="landing-journey-sun" cx="200" cy="100" rx="60" ry="22" />
      <path className="landing-journey-mountains-distant" d="M0 138l48-18 68-30 64 24 20-6 20 6 64-24 68 30 48 18v62H0z" />
      <path className="landing-journey-mountains-mid-left" d="M0 156q88-30 178-14v58H0z" />
      <path className="landing-journey-mountains-mid-right" d="M400 150q-92-32-184-10v60h184z" />
      <path className="landing-journey-ground" d="M0 176q100-14 200-2t200 4v22H0z" />
      <path className="landing-journey-path" d="M197 108C206 118 223 125 223 136C223 148 174 152 174 165C174 178 164 188 164 200H236C236 188 200 178 200 165C200 152 239 148 239 136C239 125 203 118 203 108Z" />
      <path className="landing-journey-path-line" d="M200 110C209 119 231 126 231 136C231 148 187 152 187 165C187 178 200 188 200 200" />
      <ellipse className="landing-journey-cairn" cx="140" cy="182" rx="10" ry="4.5" />
      <ellipse className="landing-journey-cairn" cx="141" cy="175" rx="7.5" ry="3.5" />
      <ellipse className="landing-journey-cairn" cx="142" cy="169" rx="5" ry="2.5" />
      <circle className="landing-journey-star-glow" cx="200" cy="42" r="16" />
      <path className="landing-journey-star" d="M200 22q0 20 20 20q-20 0-20 20q0-20-20-20q20 0 20-20z" />
      <circle className="landing-journey-star-center" cx="200" cy="42" r="2.5" />
      <path className="landing-journey-star-rays" d="M200 14v6m0 44v6m-28-28h6m44 0h6" />
    </svg>
  );
}

const currentAudioArt = () => {
  const snapshot = getNarrationSnapshot();
  return (snapshot.status === "playing" || snapshot.status === "paused") && snapshot.track ? { art: snapshot.track.art, status: snapshot.status } : null;
};

export function useCardPlaying(art: CardArtKey, enabled: boolean) {
  const [activeAudio, setActiveAudio] = useState(currentAudioArt);
  useEffect(() => {
    if (!enabled) return undefined;
    return subscribeNarration(() => setActiveAudio(currentAudioArt()));
  }, [enabled]);
  return enabled && activeAudio?.art === art ? activeAudio.status : null;
}

export function CardArt({ art, className = "", showPlaying = false, mode = "wide" }: { art: CardArtKey; className?: string; showPlaying?: boolean; mode?: "wide" | "cover" | "mini" }) {
  const activeStatus = useCardPlaying(art, showPlaying);
  return <div className={`landing-card-art landing-card-art--${art} ${className}`.trim()} aria-hidden="true">
    {art === "bible" ? <LandingBibleArtwork /> : art === "old-testament" ? <LandingOldTestamentArtwork /> : art === "new-testament" ? <LandingNewTestamentArtwork /> : art === "gospels" ? <LandingGospelsArtwork /> : art === "journey" ? <GenericJourneyArtwork /> : art === "freedom-journey" ? <LandingFreedomArtwork /> : art === "freedom-hero" ? <FreedomHeroArtwork card={mode === "wide"} mini={mode === "mini"} /> : art === "no-worry-hero" ? <NoWorryHeroArtwork card={mode === "wide"} mini={mode === "mini"} /> : art === "advent-hero" ? <AdventHeroArtwork card={mode === "wide"} mini={mode === "mini"} /> : art === "bible-timeline" ? <JourneyArtwork periodId={bibleTimeline[0].id} /> : art === "prayer" ? <LandingBreviaryArtwork /> : art === "rosary" ? <RosaryArtwork home /> : art === "saints" ? <SaintArtwork /> : art === "catechism" ? <CatechismBookArtwork edition={1} /> : art === "summa" ? <SummaArtwork variant="prima-pars" /> : <LandingChurchArtwork />}
        {activeStatus === "playing" && <span className="card-playing-eq"><span className="mobile-nav-player-bars"><i /><i /><i /></span></span>}
        {activeStatus === "paused" && <span className="card-playing-eq card-playing-paused"><Pause size={14} fill="currentColor" /></span>}
  </div>;
}

export type SmallCardProps = {
  art: CardArtKey;
  title: string;
  stat?: string;
  description?: string;
  action: string;
  done?: boolean;
  onClick: () => void;
};

export function SmallCard({ art, title, stat, description, action, done, onClick }: SmallCardProps) {
  return <button className={`landing-card landing-card--small${done ? " is-done" : ""}`} type="button" aria-label={`${title}: ${action}`} onClick={onClick}>
    <CardArt art={art} showPlaying />
    <div className="landing-card-copy">
      <h3>{title}</h3>
      {stat && <p className="landing-card-stat"><Flame size={12} aria-hidden="true" /> {stat}</p>}
      {description && <p>{description}</p>}
      <span className="text-link">{done && <Check size={13} aria-hidden="true" />}{action} {!done && <ArrowRight size={14} />}</span>
    </div>
  </button>;
}
