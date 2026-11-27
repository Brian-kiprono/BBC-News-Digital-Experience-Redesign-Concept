import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  Captions,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AUDIO_EPISODES, GALLERY_PHOTOS, VIDEOS } from '../data/editorialData';
import { GalleryPhoto } from '../types/news';
import { EditorialMedia } from './BrandMark';

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const VideoMultimediaView: React.FC<{ initialVideoId?: string; initialTab?: 'video' | 'pictures' }> = ({
  initialVideoId,
  initialTab = 'video',
}) => {
  const [activeVideoId, setActiveVideoId] = useState(initialVideoId || VIDEOS[0].id);
  const [videoCategory, setVideoCategory] = useState<string>('All');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(true); // Never autoplay sound
  const [volume, setVolume] = useState(0.7);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Audio briefing state
  const [activeAudioId, setActiveAudioId] = useState(AUDIO_EPISODES[0].id);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(18);

  // Photo gallery lightbox state
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const playerContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activeVideo = useMemo(
    () => VIDEOS.find((v) => v.id === activeVideoId) || VIDEOS[0],
    [activeVideoId]
  );

  const filteredVideos = useMemo(() => {
    if (videoCategory === 'All') return VIDEOS;
    return VIDEOS.filter((v) => v.category === videoCategory);
  }, [videoCategory]);

  // Reset player on video switch (no autoplay sound)
  useEffect(() => {
    setCurrentTime(0);
    setIsPlaying(false);
  }, [activeVideo.id]);

  // Playback timer loop
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= activeVideo.durationSec) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [isPlaying, activeVideo.durationSec]);

  // Audio playback timer
  useEffect(() => {
    if (!audioPlaying) return;
    const ep = AUDIO_EPISODES.find((e) => e.id === activeAudioId) || AUDIO_EPISODES[0];
    const id = window.setInterval(() => {
      setAudioProgress((p) => (p >= ep.durationSec ? 0 : p + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [audioPlaying, activeAudioId]);

  // Animated HTML5 Canvas Broadcast Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let img: HTMLImageElement | null = null;
    let imgLoaded = false;

    if (activeVideo.imageUrl) {
      img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = activeVideo.imageUrl;
      img.onload = () => {
        imgLoaded = true;
      };
    }

    const drawFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Base background
      ctx.fillStyle = '#0B0D12';
      ctx.fillRect(0, 0, w, h);

      const t = currentTime;
      if (img && imgLoaded) {
        // Subtle Ken Burns documentary camera drift
        const zoom = 1.0 + (Math.sin(t * 0.22) * 0.04 + 0.04);
        const dw = w * zoom;
        const dh = h * zoom;
        const dx = (w - dw) * 0.5 + Math.cos(t * 0.18) * 14;
        const dy = (h - dh) * 0.5;
        ctx.drawImage(img, dx, dy, dw, dh);
      } else {
        // Animated telemetry grid for explainer plates
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 48) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y < h; y += 48) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        const scanX = ((t * 55) % (w + 120)) - 60;
        const grad = ctx.createLinearGradient(scanX - 60, 0, scanX + 60, 0);
        grad.addColorStop(0, 'rgba(229, 45, 45, 0)');
        grad.addColorStop(0.5, 'rgba(229, 45, 45, 0.28)');
        grad.addColorStop(1, 'rgba(229, 45, 45, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(scanX - 60, 0, 120, h);
      }

      // Broadcast scrim for control legibility
      const scrim = ctx.createLinearGradient(0, h * 0.45, 0, h);
      scrim.addColorStop(0, 'rgba(0,0,0,0)');
      scrim.addColorStop(1, 'rgba(0,0,0,0.78)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, w, h);

      if (isPlaying) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    return () => cancelAnimationFrame(animId);
  }, [activeVideo.imageUrl, currentTime, isPlaying]);

  // Keyboard navigation for In Pictures Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_PHOTOS.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const activeCaption = useMemo(() => {
    const sorted = [...activeVideo.captions].sort((a, b) => b.time - a.time);
    return sorted.find((c) => currentTime % 48 >= c.time)?.text || activeVideo.captions[0]?.text;
  }, [activeVideo.captions, currentTime]);

  const toggleFullscreen = () => {
    const el = playerContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const activeLightboxPhoto: GalleryPhoto | null =
    lightboxIdx !== null ? GALLERY_PHOTOS[lightboxIdx] : null;

  const activeAudio = AUDIO_EPISODES.find((e) => e.id === activeAudioId) || AUDIO_EPISODES[0];

  return (
    <div className="pb-20">
      {/* Header Banner */}
      <section className="border-b border-neutral-200 dark:border-neutral-800 bg-[#F6F6F4] dark:bg-[#131316]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
            Multimedia & Visual Journalism (Demo Player)
          </p>
          <h1 className="mt-1 font-serif-editorial text-3xl sm:text-4xl font-bold text-neutral-950 dark:text-white">
            {initialTab === 'pictures' ? 'In Pictures & Visual Essays' : 'BBC News Video, Documentaries & Audio'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            Interactive demonstration broadcast player with captions, documentary reports, curated global photojournalism, and audio dispatches.
          </p>
        </div>
      </section>

      {/* Primary Video Player & Playlist */}
      {initialTab !== 'pictures' && (
        <section aria-label="Featured Video Player" className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-10 pb-14 border-b border-neutral-200 dark:border-neutral-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <div
                ref={playerContainerRef}
                className="relative bg-neutral-950 border border-neutral-800 overflow-hidden"
              >
                <canvas
                  ref={canvasRef}
                  width={960}
                  height={540}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-full aspect-video block cursor-pointer"
                />

                {/* Top Broadcast Bug */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="bg-black/75 text-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider">
                    {activeVideo.category} · Demo Player
                  </span>
                  <span className="bg-black/75 text-white font-mono-tabular px-2 py-1 text-[11px]">
                    {isMuted ? 'Sound Muted' : `Vol ${Math.round(volume * 100)}%`}
                  </span>
                </div>

                {/* Synced Captions Overlay */}
                {captionsOn && activeCaption && (
                  <div className="absolute bottom-16 inset-x-4 flex justify-center pointer-events-none">
                    <p className="bg-black/85 text-white px-3.5 py-1.5 text-xs sm:text-sm text-center max-w-xl leading-snug">
                      {activeCaption}
                    </p>
                  </div>
                )}

                {/* Center Play Overlay when paused */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label="Play video report"
                    className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer"
                  >
                    <span className="flex h-16 w-16 items-center justify-center bg-[#BB1919] text-white shadow-lg">
                      <Play className="h-7 w-7 fill-current ml-0.5" />
                    </span>
                  </button>
                )}

                {/* Controls Bar */}
                <div className="bg-neutral-950 text-white px-4 py-2.5 border-t border-neutral-800">
                  <input
                    type="range"
                    min={0}
                    max={activeVideo.durationSec}
                    value={currentTime}
                    onChange={(e) => setCurrentTime(Number(e.target.value))}
                    aria-label="Video playback progress"
                    className="w-full accent-[#BB1919] h-1.5 cursor-pointer mb-2"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPlaying(!isPlaying)}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                        className="p-1.5 hover:text-[#FF6B6B] cursor-pointer"
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setIsMuted(!isMuted)}
                          aria-label={isMuted ? 'Unmute' : 'Mute'}
                          className="p-1.5 hover:text-[#FF6B6B] cursor-pointer"
                        >
                          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                        </button>
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.05}
                          value={isMuted ? 0 : volume}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setVolume(val);
                            setIsMuted(val === 0);
                          }}
                          aria-label="Volume"
                          className="w-16 sm:w-20 accent-[#BB1919] h-1 cursor-pointer"
                        />
                      </div>

                      <span className="font-mono-tabular text-xs text-neutral-300">
                        {formatTime(currentTime)} / {activeVideo.durationLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCaptionsOn(!captionsOn)}
                        aria-pressed={captionsOn}
                        aria-label="Toggle captions"
                        className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border cursor-pointer ${
                          captionsOn
                            ? 'border-white bg-white text-neutral-950'
                            : 'border-neutral-600 text-neutral-300'
                        }`}
                      >
                        <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>CC</span>
                      </button>
                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        aria-label="Toggle fullscreen"
                        className="p-1.5 hover:text-[#FF6B6B] cursor-pointer"
                      >
                        {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="text-xs font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                  {activeVideo.category} · {activeVideo.location} · {activeVideo.publishedLabel}
                </div>
                <h2 className="mt-1 font-serif-editorial text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white">
                  {activeVideo.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                  {activeVideo.summary}
                </p>
              </div>
            </div>

            {/* Playlist Column */}
            <aside className="lg:col-span-4">
              <div className="flex flex-wrap items-center gap-1.5 mb-4">
                {['All', 'News Report', 'Documentary', 'Explainer', 'Visual Journalism'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setVideoCategory(cat)}
                    className={`px-2.5 py-1 text-xs font-semibold border cursor-pointer ${
                      videoCategory === cat
                        ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950'
                        : 'border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {filteredVideos.map((vid) => {
                  const selected = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveVideoId(vid.id)}
                      className={`w-full text-left grid grid-cols-12 gap-3 p-2.5 border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#BB1919] bg-[#F9F9F7] dark:bg-[#19191E]'
                          : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-400'
                      }`}
                    >
                      <div className="col-span-5 relative">
                        <EditorialMedia
                          imageUrl={vid.imageUrl}
                          visualPlate={vid.visualPlate}
                          alt={vid.title}
                          aspectClass="aspect-video"
                        />
                        <span className="absolute bottom-1 right-1 bg-black/85 text-white font-mono-tabular text-[10px] px-1.5 py-0.5">
                          {vid.durationLabel}
                        </span>
                      </div>
                      <div className="col-span-7 flex flex-col justify-between">
                        <div>
                          <div className="text-[11px] font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                            {vid.category}
                          </div>
                          <h3 className="mt-0.5 text-xs sm:text-sm font-bold leading-snug text-neutral-950 dark:text-white line-clamp-2">
                            {vid.title}
                          </h3>
                        </div>
                        <div className="text-[11px] text-neutral-500">{vid.location}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* In Pictures Section */}
      <section aria-labelledby="in-pictures-heading" className="mx-auto max-w-[1320px] px-4 sm:px-6 py-14 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Photojournalism</span>
            </div>
            <h2
              id="in-pictures-heading"
              className="mt-1 font-serif-editorial text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white"
            >
              In Pictures: Global Documentary Frames
            </h2>
          </div>
          <span className="text-xs text-neutral-500 hidden sm:inline">
            Click any frame to open high-resolution viewer
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <figure
              key={photo.id}
              onClick={() => setLightboxIdx(idx)}
              className="group cursor-pointer border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141418]"
            >
              <EditorialMedia
                imageUrl={photo.imageUrl}
                visualPlate={photo.visualPlate}
                alt={photo.caption}
                aspectClass="aspect-[4/3]"
              />
              <figcaption className="p-4">
                <div className="text-[11px] font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                  {photo.location}
                </div>
                <h3 className="mt-1 font-serif-editorial text-lg font-bold text-neutral-950 dark:text-white group-hover:underline">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Audio Stories & Podcasts Section */}
      <section aria-labelledby="audio-heading" className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-14">
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
            <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Audio & Podcasts</span>
          </div>
          <h2
            id="audio-heading"
            className="mt-1 font-serif-editorial text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white"
          >
            Audio Dispatches & Transcripts
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 p-6 bg-neutral-950 text-white border border-neutral-800 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B6B]">
                {activeAudio.series}
              </span>
              <h3 className="mt-2 font-serif-editorial text-2xl font-bold leading-snug">
                {activeAudio.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-300">{activeAudio.summary}</p>
              <p className="mt-4 pt-4 border-t border-neutral-800 text-xs italic font-serif-editorial text-neutral-400 leading-relaxed">
                “{activeAudio.transcriptSnippet}”
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800">
              <input
                type="range"
                min={0}
                max={activeAudio.durationSec}
                value={audioProgress}
                onChange={(e) => setAudioProgress(Number(e.target.value))}
                aria-label="Audio episode progress"
                className="w-full accent-[#E52D2D] h-1.5 cursor-pointer mb-3"
              />
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setAudioPlaying(!audioPlaying)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#BB1919] hover:bg-[#991111] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  {audioPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                  <span>{audioPlaying ? 'Pause Briefing' : 'Play Briefing'}</span>
                </button>
                <span className="font-mono-tabular text-xs text-neutral-400">
                  {formatTime(audioProgress)} / {activeAudio.durationLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {AUDIO_EPISODES.map((ep) => {
              const selected = ep.id === activeAudio.id;
              return (
                <div
                  key={ep.id}
                  onClick={() => {
                    setActiveAudioId(ep.id);
                    setAudioProgress(0);
                    setAudioPlaying(true);
                  }}
                  className={`p-5 border transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                    selected
                      ? 'border-[#BB1919] bg-[#F9F9F7] dark:bg-[#19191E]'
                      : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-400'
                  }`}
                >
                  <div>
                    <div className="text-xs font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                      {ep.series} · {ep.publishedLabel}
                    </div>
                    <h4 className="mt-1 font-sans-ui text-base font-bold text-neutral-950 dark:text-white">
                      {ep.title}
                    </h4>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                      {ep.summary}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-neutral-500 shrink-0">
                    {ep.durationLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for In Pictures */}
      {activeLightboxPhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          className="fixed inset-0 z-50 bg-black/92 text-white flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tabular text-xs text-neutral-400">
              Frame {lightboxIdx + 1} of {GALLERY_PHOTOS.length} · {activeLightboxPhoto.location}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo viewer"
              className="p-2 text-neutral-300 hover:text-white cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="mx-auto max-w-5xl w-full flex items-center gap-4 my-4">
            <button
              type="button"
              onClick={() =>
                setLightboxIdx((lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
              }
              aria-label="Previous photograph"
              className="p-3 bg-white/10 hover:bg-white/20 cursor-pointer shrink-0"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex-1 min-w-0">
              <EditorialMedia
                imageUrl={activeLightboxPhoto.imageUrl}
                visualPlate={activeLightboxPhoto.visualPlate}
                alt={activeLightboxPhoto.caption}
                aspectClass="aspect-[16/10]"
              />
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)}
              aria-label="Next photograph"
              className="p-3 bg-white/10 hover:bg-white/20 cursor-pointer shrink-0"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <h3 className="font-serif-editorial text-xl font-bold">{activeLightboxPhoto.title}</h3>
            <p className="mt-1 text-sm text-neutral-300">{activeLightboxPhoto.caption}</p>
            <p className="mt-1 text-xs text-neutral-500">Credit: {activeLightboxPhoto.photographer}</p>
          </div>
        </div>
      )}
    </div>
  );
};
