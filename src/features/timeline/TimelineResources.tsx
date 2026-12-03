import { ArrowUpRight, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { TimelineResource } from "./bibleTimeline";

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

function youtubeWatchUrl(youtubeId: string) {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId)}`;
}

function VideoViewer({ resource, onClose }: { resource: Extract<TimelineResource, { type: "youtube" }>; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return createPortal(
    <div className="modal-backdrop timeline-video-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="timeline-video-modal" role="dialog" aria-modal="true" aria-labelledby="timeline-video-title">
        <header className="timeline-video-header">
          <h3 id="timeline-video-title">{resource.title}</h3>
          <button className="timeline-video-close" type="button" onClick={onClose} aria-label="Close video"><X size={18} /></button>
        </header>
        <div className="timeline-video-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(resource.youtubeId)}?rel=0`}
            title={resource.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <a className="timeline-video-external" href={youtubeWatchUrl(resource.youtubeId)} target="_blank" rel="noopener noreferrer">
          Watch on YouTube <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </section>
    </div>,
    document.body,
  );
}

export function TimelineResources({ resources }: { resources?: TimelineResource[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (!resources?.length) return null;

  const close = () => {
    const index = activeIndex;
    setActiveIndex(null);
    if (index !== null) triggerRefs.current[index]?.focus();
  };

  const open = (resource: TimelineResource, index: number) => {
    if (resource.type !== "youtube") return;
    if (!YOUTUBE_ID_PATTERN.test(resource.youtubeId)) {
      window.open(youtubeWatchUrl(resource.youtubeId), "_blank", "noopener,noreferrer");
      return;
    }
    setActiveIndex(index);
  };

  const active = activeIndex !== null ? resources[activeIndex] : undefined;

  return (
    <section className="timeline-go-deeper" aria-label="Go deeper">
      <p className="eyebrow">Go deeper</p>
      <ul>
        {resources.map((resource, index) => {
          if (resource.type !== "youtube") return null;
          const hasValidId = YOUTUBE_ID_PATTERN.test(resource.youtubeId);
          return (
            <li key={`${resource.type}-${resource.youtubeId}`}>
              <p className="timeline-resource-reflection">{resource.description}</p>
              <button
                className="timeline-resource-card"
                type="button"
                ref={(element) => { triggerRefs.current[index] = element; }}
                onClick={() => open(resource, index)}
                aria-label={`Watch: ${resource.title}`}
              >
                <span className="timeline-resource-thumb" aria-hidden="true">
                  {hasValidId && <img src={`https://i.ytimg.com/vi/${resource.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />}
                  <span className="timeline-resource-play"><Play size={10} /></span>
                </span>
                <span className="timeline-resource-copy">
                  <strong>{resource.title}</strong>
                  <span className="timeline-resource-meta">
                    {resource.duration && <span>{resource.duration}</span>}
                    <span className="timeline-resource-action">Watch <ArrowUpRight size={12} aria-hidden="true" /></span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {active?.type === "youtube" && <VideoViewer resource={active} onClose={close} />}
    </section>
  );
}
