import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Camera, CameraOff, CheckCircle2, Hand, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SignPlayer } from "@/components/app/sign-player";
import { practiceApi } from "@/lib/api/services";
import { courseImage } from "@/lib/course-images";
import { assessAttempt, type HandFrame, type SignFeedback } from "@/lib/sign-feedback";

const ATTEMPT_SECONDS = 5;
type Landmarker = {
  detectForVideo: (v: HTMLVideoElement, t: number) => { landmarks: { x: number; y: number }[][] };
  close: () => void;
};

async function loadLandmarker(): Promise<Landmarker> {
  const { FilesetResolver, HandLandmarker } = await import("@mediapipe/tasks-vision");
  const files = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm",
  );
  return HandLandmarker.createFromOptions(files, {
    baseOptions: {
      modelAssetPath:
        "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
      delegate: "GPU",
    },
    runningMode: "VIDEO",
    numHands: 2,
  }) as unknown as Landmarker;
}

export function SignAlong() {
  const { data: words } = useQuery({ queryKey: ["vocabulary"], queryFn: practiceApi.vocab });
  const [index, setIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const landmarkerRef = useRef<Landmarker | null>(null);
  const framesRef = useRef<HandFrame[]>([]);
  const recordingRef = useRef(false);
  const [camera, setCamera] = useState<"off" | "loading" | "on" | "error">("off");
  const [handsNow, setHandsNow] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [recording, setRecording] = useState(false);
  const [feedback, setFeedback] = useState<SignFeedback | null>(null);
  const word = words?.[index];

  useEffect(
    () => () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      landmarkerRef.current?.close();
    },
    [],
  );

  async function startCamera() {
    setCamera("loading");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      });
      streamRef.current = stream;
      const video = videoRef.current!;
      video.srcObject = stream;
      await video.play();
      landmarkerRef.current ??= await loadLandmarker();
      setCamera("on");
      const loop = () => {
        if (!streamRef.current) return;
        const v = videoRef.current,
          c = canvasRef.current,
          lm = landmarkerRef.current;
        if (v && c && lm && v.readyState >= 2) {
          const res = lm.detectForVideo(v, performance.now());
          setHandsNow(res.landmarks.length);
          if (recordingRef.current)
            framesRef.current.push({
              hands: res.landmarks.map((h) => ({ x: h[0]!.x, y: h[0]!.y })),
            });
          c.width = v.videoWidth;
          c.height = v.videoHeight;
          const ctx = c.getContext("2d")!;
          ctx.clearRect(0, 0, c.width, c.height);
          ctx.fillStyle = getComputedStyle(c).color;
          res.landmarks.forEach((h) =>
            h.forEach((p) => {
              ctx.beginPath();
              ctx.arc(p.x * c.width, p.y * c.height, 4, 0, Math.PI * 2);
              ctx.fill();
            }),
          );
        }
        requestAnimationFrame(loop);
      };
      loop();
    } catch {
      setCamera("error");
      stopCamera(true);
    }
  }
  function stopCamera(keepError = false) {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (!keepError) setCamera("off");
  }
  function attempt() {
    setFeedback(null);
    setCountdown(3);
    let c = 3;
    const id = setInterval(() => {
      c--;
      if (c > 0) {
        setCountdown(c);
        return;
      }
      clearInterval(id);
      setCountdown(null);
      framesRef.current = [];
      recordingRef.current = true;
      setRecording(true);
      setTimeout(() => {
        recordingRef.current = false;
        setRecording(false);
        setFeedback(assessAttempt(framesRef.current));
      }, ATTEMPT_SECONDS * 1000);
    }, 1000);
  }
  const move = (d: number) => {
    if (!words) return;
    setIndex((index + d + words.length) % words.length);
    setFeedback(null);
  };

  if (!word) return <p className="py-6 text-muted-foreground">Loading signs…</p>;
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-primary">
            {word.category} · Sign {index + 1} of {words?.length}
          </p>
          <h2 className="text-2xl font-extrabold">“{word.word}”</h2>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => move(-1)}>
            Previous sign
          </Button>
          <Button variant="outline" onClick={() => move(1)}>
            Next sign
          </Button>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <section aria-label="Sign demonstration">
          <p className="mb-2 text-sm font-semibold">1. Watch the sign</p>
          <SignPlayer
            videoUrl={null}
            poster={courseImage("foundations")}
            captions={[word.description]}
            duration={ATTEMPT_SECONDS}
          />
        </section>
        <section aria-label="Your camera">
          <p className="mb-2 text-sm font-semibold">2. Sign along</p>
          <div className="overflow-hidden rounded-lg border border-border bg-card shadow-elevated">
            <div className="relative aspect-video bg-foreground">
              <video
                ref={videoRef}
                muted
                playsInline
                className="h-full w-full -scale-x-100 object-cover"
              />
              <canvas
                ref={canvasRef}
                className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 text-primary-glow"
              />
              {camera !== "on" && (
                <div className="absolute inset-0 grid place-content-center gap-3 bg-secondary p-6 text-center">
                  <Camera className="mx-auto h-10 w-10 text-primary" />
                  <p className="text-sm text-secondary-foreground">
                    {camera === "error"
                      ? "We couldn't open your camera. Allow camera access in your browser and try again."
                      : camera === "loading"
                        ? "Starting camera and hand tracking…"
                        : "Turn on your camera to practise. Video stays on your device."}
                  </p>
                  <Button
                    onClick={() => void startCamera()}
                    disabled={camera === "loading"}
                    className="mx-auto"
                  >
                    <Camera />
                    {camera === "loading" ? "Starting…" : "Turn on camera"}
                  </Button>
                </div>
              )}
              {camera === "on" && (
                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold">
                  <Hand className="h-3 w-3 text-primary" />
                  {handsNow} hand{handsNow === 1 ? "" : "s"} detected
                </span>
              )}
              {recording && (
                <span className="absolute right-3 top-3 rounded-full bg-destructive px-3 py-1 text-xs font-semibold text-destructive-foreground">
                  ● Recording
                </span>
              )}
              {countdown !== null && (
                <span className="absolute inset-0 grid place-items-center text-7xl font-extrabold text-background">
                  {countdown}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 p-3">
              <Button
                onClick={attempt}
                disabled={camera !== "on" || recording || countdown !== null}
              >
                <CheckCircle2 />
                {feedback ? "Try again" : `Record my sign (${ATTEMPT_SECONDS}s)`}
              </Button>
              {camera === "on" && (
                <Button variant="ghost" onClick={() => stopCamera()}>
                  <CameraOff />
                  Turn off camera
                </Button>
              )}
            </div>
          </div>
        </section>
      </div>
      {feedback && (
        <section aria-live="polite" className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">3. Your feedback</h3>
            <span className="text-3xl font-extrabold text-primary">{feedback.score}%</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground">Hands in frame</p>
              <Progress value={feedback.visibility * 100} className="mt-1" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Both hands visible</p>
              <Progress value={feedback.bothHands * 100} className="mt-1" />
            </div>
          </div>
          <ul className="mt-4 space-y-1 text-sm">
            {feedback.tips.map((t) => (
              <li key={t}>• {t}</li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" onClick={attempt}>
              <RotateCcw />
              Try again
            </Button>
            <Button onClick={() => move(1)}>Next sign</Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Feedback checks hand visibility and movement. It doesn't yet check exact handshapes.
          </p>
        </section>
      )}
    </div>
  );
}
