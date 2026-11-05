import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX, Play } from 'lucide-react';

const VideoPlayer = ({ src = '/videos/lowg.mp4', poster }) => {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [needsInteract, setNeedsInteract] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.loop = true;

    // When the video reaches the end, force restart from 0 as an extra safety net
    const onEnded = () => {
      try {
        v.currentTime = 0;
        v.play().catch(() => {});
      } catch { /* noop */ }
    };
    v.addEventListener('ended', onEnded);

    // Try initial autoplay
    const tryPlay = async () => {
      try {
        await v.play();
      } catch {
        setNeedsInteract(true);
      }
    };
    tryPlay();

    return () => {
      v.removeEventListener('ended', onEnded);
    };
  }, []);

  const toggleMute = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  const startPlayback = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
    setNeedsInteract(false);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden border border-white/10 bg-[#0A1120] shadow-[0_20px_60px_-20px_rgba(56,189,248,0.35)] group">
      <div className="relative aspect-video">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          className="w-full h-full object-cover bg-black"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />

        {/* subtle overlay for contrast on controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Mute / Unmute toggle */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="absolute bottom-3 right-3 flex items-center gap-2 h-10 pl-3 pr-4 rounded-full bg-black/60 hover:bg-sky-500/80 backdrop-blur-sm border border-white/15 text-white text-sm font-semibold transition"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span className="hidden sm:inline">{muted ? 'Sonido' : 'Silenciar'}</span>
        </button>

        {/* Fallback play button if autoplay blocked */}
        {needsInteract && (
          <button
            type="button"
            onClick={startPlayback}
            className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            aria-label="Play video"
          >
            <span className="w-16 h-16 rounded-full bg-sky-500 hover:bg-sky-400 flex items-center justify-center shadow-[0_0_35px_rgba(56,189,248,0.55)]">
              <Play className="w-7 h-7 text-white translate-x-0.5" fill="currentColor" />
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
