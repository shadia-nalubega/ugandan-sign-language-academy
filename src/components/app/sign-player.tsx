import { useEffect, useRef, useState } from "react";
import { Captions, Pause, Play, Repeat, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

/**
 * Demonstration player. Uses a real <video> when the API supplies `video_url`;
 * otherwise renders a simulated timeline so captions/speed/loop controls are fully usable.
 */
export function SignPlayer({ videoUrl, poster, captions, duration = 30 }: { videoUrl: string | null; poster?: string; captions: string[]; duration?: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(false);
  const [cc, setCc] = useState(true);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (videoUrl || !playing) return;
    const id = setInterval(() => setT((v) => {
      const n = v + 0.1 * speed;
      if (n >= duration) { if (loop) return 0; setPlaying(false); return duration; }
      return n;
    }), 100);
    return () => clearInterval(id);
  }, [playing, speed, loop, duration, videoUrl]);

  useEffect(() => { if (videoRef.current) videoRef.current.playbackRate = speed; }, [speed]);

  const toggle = () => {
    if (videoUrl && videoRef.current) { playing ? videoRef.current.pause() : void videoRef.current.play(); }
    if (!videoUrl && t >= duration) setT(0);
    setPlaying(!playing);
  };
  const replay = () => { setT(0); if (videoRef.current) videoRef.current.currentTime = 0; setPlaying(true); void videoRef.current?.play(); };
  const caption = captions[Math.min(captions.length - 1, Math.floor((t / duration) * captions.length))];

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card shadow-elevated">
      <div className="relative aspect-video">
        {videoUrl ? (
          <video ref={videoRef} src={videoUrl} loop={loop} className="h-full w-full object-cover" onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} />
        ) : (
          <div className="grid h-full place-items-center bg-secondary">
            {poster && <img src={poster} alt="Lesson preview" className="absolute inset-0 h-full w-full object-cover object-top" />}
            {!playing && <span className="relative grid h-16 w-16 place-items-center rounded-full bg-background/90 text-primary shadow-elevated"><Play className="h-7 w-7" /></span>}
            <span className="absolute right-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-foreground">{speed}× speed</span>
          </div>
        )}
        {cc && caption && <p className="absolute inset-x-6 bottom-5 mx-auto w-fit max-w-[90%] rounded-lg bg-foreground/85 px-4 py-2 text-center text-sm font-medium text-background sm:text-base">{caption}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-3 bg-card p-3">
        <Button size="icon" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</Button>
        <Button size="icon" variant="ghost" onClick={replay} aria-label="Replay from start"><RotateCcw className="h-4 w-4" /></Button>
        <Slider className="min-w-32 flex-1" value={[t]} max={duration} step={0.1} onValueChange={([v]) => { setT(v ?? 0); if (videoRef.current) videoRef.current.currentTime = v ?? 0; }} aria-label="Seek" />
        <div className="flex rounded-lg bg-muted p-0.5" role="group" aria-label="Playback speed">
          {[0.25, 0.5, 0.75, 1].map((s) => <button key={s} aria-pressed={speed === s} onClick={() => setSpeed(s)} className={cn("rounded-md px-2 py-1 text-xs font-semibold", speed === s ? "bg-card text-primary shadow-sm" : "text-muted-foreground")}>{s}×</button>)}
        </div>
        <Button size="icon" variant={loop ? "secondary" : "ghost"} aria-pressed={loop} onClick={() => setLoop(!loop)} aria-label="Loop"><Repeat className="h-4 w-4" /></Button>
        <Button size="icon" variant={cc ? "secondary" : "ghost"} aria-pressed={cc} onClick={() => setCc(!cc)} aria-label="Captions"><Captions className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}
