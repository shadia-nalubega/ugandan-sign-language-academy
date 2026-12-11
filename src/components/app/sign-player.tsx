import { useEffect, useRef, useState } from "react";
import { Captions, Maximize2, Minimize2, Pause, Play, Repeat, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

/**
 * Demonstration player. Uses a real <video> when the API supplies `video_url`;
 * otherwise renders a simulated timeline so captions/speed/loop controls are fully usable.
 */
export function SignPlayer({
  videoUrl,
  poster,
  captions,
  duration = 30,
  showTranscript = false,
  allowFullscreen = false,
}: {
  videoUrl: string | null;
  poster?: string;
  captions: string[];
  duration?: number;
  showTranscript?: boolean;
  allowFullscreen?: boolean;
}) {
  const shellRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(false);
  const [cc, setCc] = useState(true);
  const [t, setT] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState("");

  useEffect(() => {
    if (videoUrl || !playing) return;
    const id = setInterval(
      () =>
        setT((v) => {
          const n = v + 0.1 * speed;
          if (n >= duration) {
            if (loop) return 0;
            setPlaying(false);
            return duration;
          }
          return n;
        }),
      100,
    );
    return () => clearInterval(id);
  }, [playing, speed, loop, duration, videoUrl]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = speed;
  }, [speed]);

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(document.fullscreenElement === shellRef.current);
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  const toggle = () => {
    if (videoUrl && videoRef.current) {
      if (playing) videoRef.current.pause();
      else void videoRef.current.play();
    }
    if (!videoUrl && t >= duration) setT(0);
    setPlaying(!playing);
  };

  const replay = () => {
    setT(0);
    if (videoRef.current) videoRef.current.currentTime = 0;
    setPlaying(true);
    void videoRef.current?.play();
  };

  async function toggleFullscreen() {
    const shell = shellRef.current;
    if (!shell) return;
    setFullscreenError("");
    try {
      if (document.fullscreenElement === shell) {
        await document.exitFullscreen();
      } else if (shell.requestFullscreen) {
        await shell.requestFullscreen();
      } else {
        setFullscreenError("Fullscreen is not supported by this browser.");
      }
    } catch {
      setFullscreenError("Fullscreen could not be opened. Please try again.");
    }
  }

  const progress = duration > 0 ? t / duration : 0;
  const activeCaptionIndex = Math.min(captions.length - 1, Math.floor(progress * captions.length));
  const caption = captions[activeCaptionIndex];

  return (
    <div
      ref={shellRef}
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-card shadow-elevated",
        isFullscreen &&
          "flex h-[100dvh] w-screen flex-col rounded-none border-0 bg-background shadow-none",
      )}
    >
      <div className={cn("min-w-0", isFullscreen && "flex min-h-0 flex-1 flex-col lg:flex-row")}>
        <div className={cn("min-w-0", isFullscreen && "flex min-h-0 flex-1 flex-col")}>
          <div
            className={cn("relative", isFullscreen ? "min-h-0 flex-1 bg-black" : "aspect-video")}
          >
            {videoUrl ? (
              <video
                ref={videoRef}
                src={videoUrl}
                loop={loop}
                playsInline
                className={cn("h-full w-full", isFullscreen ? "object-contain" : "object-cover")}
                onTimeUpdate={(event) => setT(event.currentTarget.currentTime)}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
              />
            ) : (
              <div className="relative grid h-full place-items-center bg-secondary">
                {poster && (
                  <img
                    src={poster}
                    alt="Lesson preview"
                    className={cn(
                      "absolute inset-0 h-full w-full",
                      isFullscreen ? "object-contain" : "object-cover object-top",
                    )}
                  />
                )}
                {!playing && (
                  <span className="relative grid h-16 w-16 place-items-center rounded-full bg-background/90 text-primary shadow-elevated">
                    <Play className="h-7 w-7" />
                  </span>
                )}
                <span className="absolute right-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-foreground">
                  {speed}× speed
                </span>
              </div>
            )}
            {cc && caption && (
              <p className="absolute inset-x-6 bottom-5 mx-auto w-fit max-w-[90%] rounded-lg bg-foreground/85 px-4 py-2 text-center text-sm font-medium text-background sm:text-base">
                {caption}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 bg-card p-3">
            <Button size="icon" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button size="icon" variant="ghost" onClick={replay} aria-label="Replay from start">
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Slider
              className="min-w-32 flex-1"
              value={[t]}
              max={duration}
              step={0.1}
              onValueChange={([value]) => {
                const next = value ?? 0;
                setT(next);
                if (videoRef.current) videoRef.current.currentTime = next;
              }}
              aria-label="Seek"
            />
            <div
              className="flex rounded-lg bg-muted p-0.5"
              role="group"
              aria-label="Playback speed"
            >
              {[0.25, 0.5, 0.75, 1].map((rate) => (
                <button
                  key={rate}
                  aria-pressed={speed === rate}
                  onClick={() => setSpeed(rate)}
                  className={cn(
                    "rounded-md px-2 py-1 text-xs font-semibold",
                    speed === rate ? "bg-card text-primary shadow-sm" : "text-muted-foreground",
                  )}
                >
                  {rate}×
                </button>
              ))}
            </div>
            <Button
              size="icon"
              variant={loop ? "secondary" : "ghost"}
              aria-pressed={loop}
              onClick={() => setLoop(!loop)}
              aria-label="Loop"
            >
              <Repeat className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant={cc ? "secondary" : "ghost"}
              aria-pressed={cc}
              onClick={() => setCc(!cc)}
              aria-label="Captions"
            >
              <Captions className="h-4 w-4" />
            </Button>
            {allowFullscreen && (
              <Button
                size="icon"
                variant="ghost"
                onClick={() => void toggleFullscreen()}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </Button>
            )}
          </div>
        </div>
        {showTranscript && (
          <aside
            aria-label="Transcript"
            className={cn(
              "border-t border-border bg-card",
              isFullscreen &&
                "min-h-0 flex-1 overflow-y-auto lg:w-80 lg:flex-none lg:border-l lg:border-t-0",
            )}
          >
            <div className="p-4 sm:p-5">
              <h2 className="font-bold">Transcript</h2>
              <div className="mt-3 space-y-3">
                {captions.map((line, index) => (
                  <p
                    key={`${index}-${line}`}
                    aria-current={index === activeCaptionIndex ? "true" : undefined}
                    className={cn(
                      "rounded-md px-2 py-1 text-sm leading-relaxed text-muted-foreground",
                      index === activeCaptionIndex && "bg-secondary font-medium text-foreground",
                    )}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
      {fullscreenError && (
        <p
          role="alert"
          className="border-t border-border bg-card px-4 py-2 text-sm text-destructive"
        >
          {fullscreenError}
        </p>
      )}
    </div>
  );
}
