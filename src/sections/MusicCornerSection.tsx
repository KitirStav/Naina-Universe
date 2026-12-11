import React, { useEffect, useRef, useState } from 'react';
import { Disc3, ExternalLink, Music2, Pause, Play } from 'lucide-react';
import { SongItem, songsPlaylist } from '../data/songs';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: () => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export const MusicCornerSection: React.FC = () => {
  const [selectedSong, setSelectedSong] = useState<SongItem>(songsPlaylist[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ytReady, setYtReady] = useState(false);
  const [ytError, setYtError] = useState(false);

  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const hasValidAudio =
    selectedSong.sourceType === 'audio' && Boolean(selectedSong.audioUrl?.trim());
  const hasValidYoutube =
    selectedSong.sourceType === 'youtube' && Boolean(selectedSong.youtubeId);

  // Initialize YouTube IFrame API safely without autoplay
  useEffect(() => {
    if (!hasValidYoutube || !selectedSong.youtubeId) return;

    let isMounted = true;
    setYtReady(false);
    setYtError(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    const createPlayer = () => {
      if (!isMounted || !window.YT?.Player) return;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore cleanup errors
        }
      }

      ytPlayerRef.current = new window.YT.Player('naina-yt-player', {
        videoId: selectedSong.youtubeId!,
        playerVars: {
          autoplay: 0,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: () => {
            if (!isMounted) return;
            setYtReady(true);
            const dur = ytPlayerRef.current?.getDuration() ?? 0;
            if (dur > 0) setDuration(dur);
          },
          onStateChange: (event) => {
            if (!isMounted) return;
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            const pausedState = window.YT?.PlayerState?.PAUSED ?? 2;
            const endedState = window.YT?.PlayerState?.ENDED ?? 0;

            if (event.data === playingState) {
              setIsPlaying(true);
              const dur = ytPlayerRef.current?.getDuration() ?? 0;
              if (dur > 0) setDuration(dur);
            } else if (event.data === pausedState || event.data === endedState) {
              setIsPlaying(false);
            }
          },
          onError: () => {
            if (!isMounted) return;
            setYtError(true);
            setIsPlaying(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        createPlayer();
      };
    }

    return () => {
      isMounted = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore cleanup errors
        }
        ytPlayerRef.current = null;
      }
    };
  }, [selectedSong.id, selectedSong.youtubeId, hasValidYoutube]);

  // Poll real YouTube playback progress only while playing
  useEffect(() => {
    if (!hasValidYoutube || !isPlaying) return;
    const timer = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (!player) return;
      try {
        const t = player.getCurrentTime();
        const d = player.getDuration();
        if (Number.isFinite(t)) setCurrentTime(t);
        if (Number.isFinite(d) && d > 0) setDuration(d);
      } catch {
        // Ignore transient API reads
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [hasValidYoutube, isPlaying]);

  const handlePlayPause = () => {
    if (hasValidYoutube) {
      if (!ytReady || !ytPlayerRef.current || ytError) return;
      if (isPlaying) {
        ytPlayerRef.current.pauseVideo();
      } else {
        ytPlayerRef.current.playVideo();
      }
    } else if (hasValidAudio && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetSec = Number(e.target.value);
    setCurrentTime(targetSec);
    if (hasValidYoutube && ytPlayerRef.current && ytReady) {
      ytPlayerRef.current.seekTo(targetSec, true);
    } else if (hasValidAudio && audioRef.current) {
      audioRef.current.currentTime = targetSec;
    }
  };

  return (
    <section
      id="music"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10">
        <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
          Our Little Music Corner 🎧 · Tap Play When Ready
        </p>
        <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
          Ek Gaana Jo Sirf Tumhari Yaad Dilata Hai
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main Player Card */}
        <div className="rounded-[2rem] border border-sky-200/20 bg-gradient-to-br from-[#0c1a3c]/95 via-[#0f224f]/90 to-[#08132d]/95 p-6 shadow-[0_24px_70px_rgba(2,8,23,0.75)] sm:p-8 lg:col-span-7">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {/* Vinyl Artwork */}
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-sky-300/25 bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-950 shadow-lg sm:h-32 sm:w-32">
              <Disc3
                className={`h-14 w-14 text-sky-200 ${isPlaying ? 'animate-spin' : ''}`}
                style={{ animationDuration: '6s' }}
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-sky-300">{selectedSong.artist}</p>
              <h3 className="font-display mt-1 truncate text-3xl font-semibold text-white">
                {selectedSong.title}
              </h3>
              <p className="mt-1.5 text-sm text-sky-100/80">{selectedSong.note}</p>

              {/* Reactive Music Visualizer (active only during real playback) */}
              <div
                aria-hidden="true"
                className="mt-4 flex h-6 items-end gap-1.5"
              >
                {[0.55, 0.9, 0.4, 1, 0.7, 0.85, 0.45, 0.75, 0.6].map((h, i) => (
                  <span
                    key={i}
                    className={`w-1.5 rounded-full bg-sky-400 transition-all duration-300 ${
                      isPlaying ? 'animate-pulse' : 'opacity-40'
                    }`}
                    style={{
                      height: isPlaying ? `${Math.round(h * 24)}px` : '6px',
                      animationDelay: `${i * 90}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Controls & Progress Bar */}
          {(hasValidYoutube || hasValidAudio) ? (
            <div className="mt-7 space-y-4">
              <div>
                <input
                  type="range"
                  min={0}
                  max={duration > 0 ? duration : 100}
                  value={Math.min(currentTime, duration > 0 ? duration : 100)}
                  onChange={handleSeek}
                  disabled={!ytReady && hasValidYoutube}
                  aria-label="Song progress"
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-sky-400"
                />
                <div className="font-mono-tabular mt-1.5 flex justify-between text-xs text-sky-200/75">
                  <span>{formatTime(currentTime)}</span>
                  <span>{duration > 0 ? formatTime(duration) : '--:--'}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePlayPause}
                  disabled={hasValidYoutube && (!ytReady || ytError)}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-7 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(56,189,248,0.35)] transition-transform hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>
                    {hasValidYoutube && !ytReady && !ytError
                      ? 'Loading Player...'
                      : isPlaying
                      ? 'Pause Song'
                      : 'Play Song'}
                  </span>
                </button>

                {selectedSong.youtubeUrl && (
                  <a
                    href={selectedSong.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 underline-offset-4 hover:text-white hover:underline"
                  >
                    <span>YouTube Par Suno</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {/* Embedded authorized YouTube player (user-initiated only) */}
              {hasValidYoutube && (
                <div className="overflow-hidden rounded-2xl border border-sky-200/15 bg-black/50">
                  <div className="aspect-video w-full">
                    <div id="naina-yt-player" className="h-full w-full" />
                  </div>
                  {ytError && (
                    <p className="p-3 text-xs text-sky-200">
                      Embedded player load nahi ho paaya. Upar wale &ldquo;YouTube Par Suno&rdquo;
                      link se Bairan sun sakti ho!
                    </p>
                  )}
                </div>
              )}

              {hasValidAudio && (
                <audio
                  ref={audioRef}
                  src={selectedSong.audioUrl}
                  onTimeUpdate={() => {
                    if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
                  }}
                  onLoadedMetadata={() => {
                    if (audioRef.current) setDuration(audioRef.current.duration);
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                />
              )}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-sky-200/15 bg-[#060f24]/70 p-5 text-sm text-sky-100/80">
              Is slot mein abhi koi audio URL add nahi kiya gaya hai.{' '}
              <code className="text-sky-300">src/data/songs.ts</code> mein audio file ya YouTube
              link daal kar naya gaana add kar sakte ho!
            </div>
          )}
        </div>

        {/* Playlist Column */}
        <div className="flex flex-col justify-between rounded-[2rem] border border-sky-200/15 bg-slate-900/60 p-6 backdrop-blur-xl lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-sky-300">
              <Music2 className="h-4 w-4" />
              <span>Favourite Songs Playlist</span>
            </div>
            <div className="mt-4 space-y-3">
              {songsPlaylist.map((song) => {
                const active = song.id === selectedSong.id;
                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => setSelectedSong(song)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
                      active
                        ? 'border-sky-400/60 bg-sky-500/15 text-white'
                        : 'border-sky-200/10 bg-[#08132d]/80 text-sky-100/80 hover:border-sky-300/35'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{song.title}</p>
                      <p className="truncate text-xs text-sky-200/70">{song.artist}</p>
                    </div>
                    <span className="text-xs font-semibold text-sky-300 whitespace-nowrap">
                      {active ? 'Selected' : 'Select'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-sky-100/65">
            Note: Music sirf tumhare Play dabane par hi bajega — kabhi apne aap shuru nahi hoga.
          </p>
        </div>
      </div>
    </section>
  );
};
