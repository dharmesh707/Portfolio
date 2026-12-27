import { useEffect, useRef, useState } from "react";

type VideoPlayerProps = {
  src: string | null;
  title: string;
};

function youTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/,
  );
  return match?.[1] ?? null;
}

export default function VideoPlayer({ src, title }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    setMuted(true);
  }, [src]);

  if (!src) {
    return (
      <div className="video-box">
        <div className="video-empty">
          <strong>Demo video coming soon</strong>
          <span>A walkthrough of {title} will appear here.</span>
        </div>
      </div>
    );
  }

  const ytId = youTubeId(src);

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  }

  async function toggleFullscreen() {
    const container = containerRef.current;
    if (!container) return;

    if (document.fullscreenElement === container) {
      await document.exitFullscreen();
    } else {
      await container.requestFullscreen();
    }
  }

  return (
    <div className="video-box" ref={containerRef}>
      {ytId ? (
        <iframe
          src={`https://www.youtube.com/embed/${ytId}`}
          title={`${title} demo`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <>
          <video
            ref={videoRef}
            key={src}
            src={src}
            controls
            muted={muted}
            playsInline
            preload="metadata"
            onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
          >
            Your browser does not support video playback.
          </video>

          <div className="video-actions">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
            >
              {muted ? "Unmute" : "Mute"}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="View fullscreen"
            >
              Fullscreen
            </button>
          </div>
        </>
      )}
    </div>
  );
}
