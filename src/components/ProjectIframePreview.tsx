import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

export interface ProjectIframePreviewProps {
  liveUrl?: string;
  embeddable?: boolean;
  fallbackImage?: string;
  videoUrl?: string;
  title: string;
  className?: string;
}

export const ProjectIframePreview: React.FC<ProjectIframePreviewProps> = ({
  liveUrl,
  embeddable = true,
  fallbackImage,
  videoUrl,
  title,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [scale, setScale] = useState<number>(0.45);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [iframeFailed, setIframeFailed] = useState<boolean>(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);

  const shouldRenderIframe = Boolean(liveUrl && embeddable && !iframeFailed && !isPlayingVideo);
  const canPlayInlineVideo = Boolean(!liveUrl && videoUrl);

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

  // Reset loading state when source changes
  useEffect(() => {
    setIframeFailed(false);
    setIsLoaded(false);
    setIsPlayingVideo(false);
  }, [liveUrl, embeddable, fallbackImage, videoUrl]);

  // Immediately clear skeleton if fallback image is already cached
  useEffect(() => {
    if (!shouldRenderIframe && !isPlayingVideo && fallbackImage && imgRef.current) {
      if (imgRef.current.complete && imgRef.current.naturalWidth > 0) {
        setIsLoaded(true);
      }
    } else if (!shouldRenderIframe && !isPlayingVideo && !fallbackImage) {
      setIsLoaded(true);
    }
  }, [shouldRenderIframe, isPlayingVideo, fallbackImage]);

  return (
    <div
      ref={containerRef}
      className={`group relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-[#F0EFEA] ring-1 ring-black/[0.06] shadow-[0_24px_60px_-28px_rgba(17,17,17,0.22)] select-none ${className}`}
    >
      {/* Subtle Loading Placeholder / Skeleton */}
      {!isPlayingVideo && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-0 flex flex-col bg-[#F0EFEA] transition-opacity duration-500 ${
            isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="flex-1 p-6 flex flex-col justify-between animate-pulse">
            <div className="space-y-3">
              <div className="h-3.5 w-2/5 rounded bg-neutral-300/60" />
              <div className="h-2.5 w-3/4 rounded bg-neutral-300/45" />
              <div className="h-2.5 w-1/2 rounded bg-neutral-300/45" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="h-14 rounded-xl bg-neutral-300/45" />
              <div className="h-14 rounded-xl bg-neutral-300/45" />
              <div className="h-14 rounded-xl bg-neutral-300/45" />
            </div>
          </div>
        </div>
      )}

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
        /* Live Scaled Desktop Iframe (1280x800) */
        <div className="relative z-[1] w-full h-full overflow-hidden">
          <iframe
            src={liveUrl}
            title={`${title} live desktop preview`}
            loading="lazy"
            scrolling="no"
            tabIndex={-1}
            aria-hidden="true"
            onLoad={() => setIsLoaded(true)}
            onError={() => {
              setIframeFailed(true);
              setIsLoaded(false);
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
            className={`block bg-white transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      ) : fallbackImage ? (
        <img
          ref={imgRef}
          src={fallbackImage}
          alt={`${title} preview`}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsLoaded(true)}
          className={`relative z-[1] w-full h-full object-cover object-top transition-all duration-500 ease-out ${
            liveUrl || canPlayInlineVideo ? 'group-hover:scale-[1.02]' : ''
          } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : (
        <div className="relative z-[1] w-full h-full flex flex-col items-center justify-center bg-[#F0EFEA] text-neutral-400 px-4 text-center">
          <span className="text-xs font-mono tracking-wide uppercase">Preview unavailable</span>
        </div>
      )}

      {/* Centered Arrow Hover Overlay (for live sites) */}
      {!isPlayingVideo && liveUrl && (
        <a
          href={liveUrl}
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
        </button>
      )}
    </div>
  );
};

export default ProjectIframePreview;
