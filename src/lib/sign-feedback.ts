/** One camera frame summary: wrist positions (0–1 normalised) for each detected hand. */
export interface HandFrame {
  hands: { x: number; y: number }[];
}

export interface SignFeedback {
  score: number;
  visibility: number;
  bothHands: number;
  movement: number;
  tips: string[];
}

/**
 * Heuristic assessment of a practice attempt from hand-tracking frames.
 * visibility = share of frames with at least one hand; bothHands = share with two;
 * movement = average wrist travel per frame (signs need motion, but not shaking).
 */
export function assessAttempt(frames: HandFrame[], twoHanded = true): SignFeedback {
  const n = frames.length || 1;
  const seen = frames.filter((f) => f.hands.length > 0).length / n;
  const both = frames.filter((f) => f.hands.length > 1).length / n;
  let travel = 0,
    steps = 0;
  for (let i = 1; i < frames.length; i++) {
    const a = frames[i - 1]?.hands[0],
      b = frames[i]?.hands[0];
    if (a && b) {
      travel += Math.hypot(a.x - b.x, a.y - b.y);
      steps++;
    }
  }
  const movement = steps ? travel / steps : 0;
  const movementScore = movement < 0.002 ? 0.3 : movement > 0.06 ? 0.6 : 1;
  const handsScore = twoHanded ? (seen + both) / 2 : seen;
  const score = Math.round((handsScore * 0.7 + movementScore * 0.3 * (seen > 0 ? 1 : 0)) * 100);
  const tips: string[] = [];
  if (seen < 0.6) tips.push("Keep your hands inside the camera frame for the whole sign.");
  if (twoHanded && both < 0.5 && seen >= 0.6)
    tips.push("This sign uses both hands — make sure both are visible.");
  if (seen > 0 && movement < 0.002)
    tips.push("Add the movement shown in the video — your hands stayed very still.");
  if (movement > 0.06) tips.push("Slow down and keep your movements smooth and controlled.");
  if (!tips.length) tips.push("Great signing! Your hands were clear and your movement was steady.");
  return { score, visibility: seen, bothHands: both, movement, tips };
}
