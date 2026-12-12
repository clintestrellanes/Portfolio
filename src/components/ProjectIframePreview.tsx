import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

export interface ProjectIframePreviewProps {
  liveUrl?: string;
  githubUrl?: string;
  embeddable?: boolean;
  fallbackImage?: string;
  videoUrl?: string;
  title: string;
  isDarkSurface?: boolean;
  className?: string;
}

export const ProjectIframePreview: React.FC<ProjectIframePreviewProps> = ({
  liveUrl,
  githubUrl,
  embeddable = true,
  fallbackImage,
  videoUrl,
  title,
  isDarkSurface = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [scale, setScale] = useState<number>(0.45);
  const [iframeLoaded, setIframeLoaded] = useState<boolean>(false);
  const [iframeFailed, setIframeFailed] = useState<boolean>(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);

  const shouldRenderIframe = Boolean(liveUrl && embeddable && !iframeFailed && !isPlayingVideo);
  const canPlayInlineVideo = Boolean(!liveUrl && videoUrl);
  const fallbackExternalUrl = !liveUrl && !canPlayInlineVideo ? githubUrl : undefined;

  // Measure container width and keep desktop 1280x800 iframe scaled proportionally
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateScale = (width: number) => {
      if (width > 0) {
        setScale(width / DESKTOP_WIDTH);
      }
    };

    updateScale(container.getBoundingClientRect().width);

    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateScale(entry.contentRect.width);
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Reset iframe/video state only when source changes
  useEffect(() => {
    setIframeFailed(false);
    setIframeLoaded(false);
    setIsPlayingVideo(false);
  }, [liveUrl, embeddable, fallbackImage, videoUrl]);

  // Allow closing inline video with Escape key
  useEffect(() => {
    if (!isPlayingVideo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPlayingVideo(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlayingVideo]);

  return (
    <div
      ref={containerRef}
      className={`group relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-[#F0EFEA] ring-1 transition-all duration-500 select-none ${
        isDarkSurface
          ? 'ring-white/15 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.55)]'
          : 'ring-black/[0.06] shadow-[0_24px_60px_-28px_rgba(17,17,17,0.22)]'
      } ${className}`}
    >
      {/* Inline Video Player (for non-live projects with a demo recording) */}
      {isPlayingVideo && videoUrl ? (
        <div className="relative z-[2] w-full h-full bg-neutral-950">
          <video
            src={videoUrl}
            poster={fallbackImage}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => setIsPlayingVideo(false)}
            aria-label={`Close ${title} demo preview`}
            className="absolute top-3 right-3 z-20 p-2 rounded-full bg-neutral-950/80 text-white hover:bg-neutral-950 backdrop-blur-sm transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : shouldRenderIframe && liveUrl ? (
        /* Live Scaled Desktop Iframe (1280x800) with instant fallback poster underneath */
        <div className="relative z-[1] w-full h-full overflow-hidden">
          {fallbackImage && (
            <img
              src={fallbackImage}
              alt={`${title} preview`}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          )}
          <iframe
            src={liveUrl}
            title={`${title} live desktop preview`}
            loading="lazy"
            scrolling="no"
            tabIndex={-1}
            aria-hidden="true"
            onLoad={() => setIframeLoaded(true)}
            onError={() => {
              setIframeFailed(true);
              setIframeLoaded(false);
            }}
            style={{
              width: `${DESKTOP_WIDTH}px`,
              height: `${DESKTOP_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              pointerEvents: 'none',
              border: 0,
              overflow: 'hidden',
            }}
            className={`relative z-[1] block bg-white transition-opacity duration-300 ${
              iframeLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      ) : fallbackImage ? (
        <img
          ref={imgRef}
          src={fallbackImage}
          alt={`${title} preview`}
          loading="lazy"
          className={`relative z-[1] w-full h-full object-cover object-top transition-transform duration-500 ease-out ${
            liveUrl || canPlayInlineVideo || fallbackExternalUrl ? 'group-hover:scale-[1.02]' : ''
          }`}
        />
      ) : (
        <div className="relative z-[1] w-full h-full flex flex-col items-center justify-center bg-[#F0EFEA] text-neutral-400 px-4 text-center">
          <span className="text-xs font-mono tracking-wide uppercase">Preview unavailable</span>
        </div>
      )}

      {/* Centered Arrow Hover Overlay (for live sites or GitHub-only cards) */}
      {!isPlayingVideo && (liveUrl || fallbackExternalUrl) && (
        <a
          href={liveUrl ?? fallbackExternalUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title}`}
          style={{ position: 'absolute', inset: 0, zIndex: 10 }}
          className="flex items-center justify-center bg-neutral-950/0 group-hover:bg-neutral-950/35 focus-visible:bg-neutral-950/35 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neutral-950"
        >
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/90 text-neutral-950 shadow-lg backdrop-blur-sm opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 transition-all duration-200">
            <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
          </span>
        </a>
      )}

      {/* Centered Play Hover Overlay (for non-live projects with demo video) */}
      {!isPlayingVideo && canPlayInlineVideo && (
        <button
          type="button"
          onClick={() => setIsPlayingVideo(true)}
          aria-label={`Play ${title} demo video`}
          style={{ position: 'absolute', inset: 0, zIndex: 10 }}
          className="cursor-pointer flex items-center justify-center bg-neutral-950/0 group-hover:bg-neutral-950/35 focus-visible:bg-neutral-950/35 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neutral-950"
        >
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/90 text-neutral-950 shadow-lg backdrop-blur-sm opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 transition-all duration-200">
            <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
          </span>

          {/* Subtle Resting Demo Cue (Discoverable on touch/mobile and desktop) */}
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-950/75 text-white text-[10px] font-mono uppercase tracking-wider backdrop-blur-md ring-1 ring-white/10 transition-opacity duration-200 group-hover:opacity-0">
            <Play className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
            <span>Demo</span>
          </span>
        </button>
      )}
    </div>
  );
};

export default ProjectIframePreview;
