import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { practiceApi } from "@/lib/api/services";
import { isCorrectAnswer } from "@/lib/learning";
import type { Exercise } from "@/lib/api/types";

export function ChoiceActivity({
  type = "multiple_choice",
}: {
  type?: "multiple_choice" | "scenario";
}) {
  const { data, isError } = useQuery({ queryKey: ["exercises"], queryFn: practiceApi.exercises });
  const questions = data?.filter((e) => e.type === type) ?? [];
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const question = questions[index];
  const reset = () => {
    setIndex(0);
    setChoice(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
    setError("");
  };
  if (isError) return <p role="alert">Practice could not load. Please try again.</p>;
  if (finished)
    return (
      <div className="py-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
        <h3 className="mt-4 text-xl font-bold">
          {score} of {questions.length} correct
        </h3>
        <Button onClick={reset} className="mt-5">
          <RotateCcw />
          Try again
        </Button>
      </div>
    );
  if (!question)
    return (
      <p className="py-6 text-muted-foreground">
        {data ? "No activities available yet." : "Loading practice…"}
      </p>
    );
  if (question.type === "matching") return null;
  const correct = choice !== null && isCorrectAnswer(question, choice);
  async function check() {
    if (choice === null || !question) return;
    setSaving(true);
    setError("");
    try {
      await practiceApi.submit(question.id, isCorrectAnswer(question, choice));
      setChecked(true);
      if (isCorrectAnswer(question, choice)) setScore((s) => s + 1);
    } catch {
      setError("Your answer could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  }
  return (
    <div className="py-5">
      <p className="text-xs font-semibold text-primary">
        Question {index + 1} of {questions.length}
      </p>
      <h3 className="mt-3 text-xl font-bold">{question.prompt}</h3>
      <p className="mt-3 rounded-lg bg-secondary p-4 text-sm">
        {question.type === "scenario" ? question.context : question.cue}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {question.options.map((option, i) => (
          <Button
            key={option}
            variant={choice === i ? "secondary" : "outline"}
            aria-pressed={choice === i}
            disabled={checked || saving}
            onClick={() => setChoice(i)}
            className="h-auto min-h-14 justify-start whitespace-normal py-3 text-left"
          >
            {option}
          </Button>
        ))}
      </div>
      {checked && (
        <p
          role="status"
          className={`mt-4 text-sm ${correct ? "text-success" : "text-destructive"}`}
        >
          {correct ? "Correct!" : `Not quite. The answer is: ${question.options[question.answer]}.`}{" "}
          {question.type === "scenario" ? question.feedback : ""}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-destructive">
          {error}
        </p>
      )}
      <div className="mt-5">
        {checked ? (
          <Button
            onClick={() => {
              if (index + 1 === questions.length) setFinished(true);
              else {
                setIndex(index + 1);
                setChoice(null);
                setChecked(false);
              }
            }}
          >
            {index + 1 === questions.length ? "See results" : "Next question"}
          </Button>
        ) : (
          <Button onClick={() => void check()} disabled={choice === null || saving}>
            {saving ? "Saving…" : "Check answer"}
          </Button>
        )}
      </div>
    </div>
  );
}

function Vocabulary() {
  const { data, isError } = useQuery({ queryKey: ["vocabulary"], queryFn: practiceApi.vocab });
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [known, setKnown] = useState<Set<number>>(new Set());
  const card = data?.[index];
  if (!card)
    return <p className="py-6">{isError ? "Vocabulary could not load." : "Loading vocabulary…"}</p>;
  const move = (delta: number) => {
    setIndex((index + delta + (data?.length ?? 1)) % (data?.length ?? 1));
    setRevealed(false);
  };
  return (
    <div className="py-5">
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>
          {index + 1} / {data?.length}
        </span>
        <span>{known.size} reviewed</span>
      </div>
      <div className="mt-4 grid min-h-56 place-content-center rounded-lg border border-border bg-secondary p-6 text-center">
        <p className="text-xs text-primary">{card.category}</p>
        <h3 className="mt-3 text-3xl font-bold">{card.word}</h3>
        {revealed && <p className="mx-auto mt-5 max-w-md text-sm">{card.description}</p>}
        <Button variant="outline" className="mx-auto mt-5" onClick={() => setRevealed(!revealed)}>
          {revealed ? "Hide cue" : "Reveal cue"}
        </Button>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <Button variant="outline" onClick={() => move(-1)}>
          Previous
        </Button>
        <Button
          variant="emphasis"
          onClick={() => {
            setKnown(new Set([...known, card.id]));
            move(1);
          }}
        >
          I remember this
          <CheckCircle2 />
        </Button>
        <Button variant="outline" onClick={() => move(1)}>
          Next
        </Button>
      </div>
    </div>
  );
}

function Matching({ exercise }: { exercise: Extract<Exercise, { type: "matching" }> }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [message, setMessage] = useState("");
  return (
    <div className="py-5">
      <h3 className="text-xl font-bold">{exercise.prompt}</h3>
      <div className="mt-5 grid grid-cols-2 gap-4">
        <div className="space-y-3">
          {exercise.pairs.map((pair, i) => (
            <Button
              key={pair.sign}
              disabled={matched.has(i)}
              aria-pressed={selected === i}
              variant={selected === i ? "secondary" : "outline"}
              onClick={() => setSelected(i)}
              className="h-auto min-h-20 w-full whitespace-normal p-3 text-left"
            >
              {pair.sign}
            </Button>
          ))}
        </div>
        <div className="space-y-3">
          {exercise.pairs.map((_, i) => {
            const id = exercise.pairs.length - 1 - i;
            const pair = exercise.pairs[id];
            if (!pair) return null;
            return (
              <Button
                key={pair.meaning}
                disabled={matched.has(id) || selected === null}
                variant="outline"
                className="h-auto min-h-20 w-full whitespace-normal p-3"
                onClick={() => {
                  if (selected === id) {
                    setMatched(new Set([...matched, id]));
                    setSelected(null);
                    setMessage("A match!");
                  } else setMessage("Not quite. Try another meaning.");
                }}
              >
                {matched.has(id) ? <CheckCircle2 className="text-success" /> : null}
                {pair.meaning}
              </Button>
            );
          })}
        </div>
      </div>
      <p role="status" className="mt-4 text-sm text-primary">
        {matched.size === exercise.pairs.length ? "All pairs matched!" : message}
      </p>
      <Button
        variant="ghost"
        className="mt-3"
        onClick={() => {
          setMatched(new Set());
          setSelected(null);
          setMessage("");
        }}
      >
        <RotateCcw />
        Reset pairs
      </Button>
    </div>
  );
}

export function PracticeActivities() {
  const { data } = useQuery({ queryKey: ["exercises"], queryFn: practiceApi.exercises });
  const matching = data?.find((e) => e.type === "matching");
  return (
    <Tabs defaultValue="vocabulary">
      <TabsList className="grid h-auto w-full grid-cols-2 sm:grid-cols-4">
        <TabsTrigger value="vocabulary">Vocabulary</TabsTrigger>
        <TabsTrigger value="quiz">Quiz</TabsTrigger>
        <TabsTrigger value="matching">Matching</TabsTrigger>
        <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
      </TabsList>
      <TabsContent value="vocabulary">
        <Vocabulary />
      </TabsContent>
      <TabsContent value="quiz">
        <ChoiceActivity />
      </TabsContent>
      <TabsContent value="matching">
        {matching?.type === "matching" && <Matching exercise={matching} />}
      </TabsContent>
      <TabsContent value="scenarios">
        <ChoiceActivity type="scenario" />
      </TabsContent>
    </Tabs>
  );
}
