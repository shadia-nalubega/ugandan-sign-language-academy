import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, ImagePlus, Info, Plus } from "lucide-react";
import { TeacherPortalShell } from "@/components/app/teacher-portal-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/instructor/modules/new")({
  head: () => ({ meta: [{ title: "Create Module — UGSL Teacher Portal" }] }),
  component: CreateModule,
});

const levelDetails = {
  beginner: "Foundations & basic vocabulary",
  intermediate: "Conversational grammar & daily topics",
  advanced: "Idiomatic signing & complex topics",
};

function CreateModule() {
  const [level, setLevel] = useState<keyof typeof levelDetails>("beginner");
  const [title, setTitle] = useState("Visual Grammar & Facial Expressions");
  const [description, setDescription] = useState("Covers non-manual markers, eyebrow movements for questions, head tilts, body shifts, and spatial referencing fundamentals in Ugandan Sign Language.");
  const [notice, setNotice] = useState("");

  return (
    <TeacherPortalShell active="modules" pageTitle="Create Module">
      <div className="mb-6">
        <Link to="/instructor/modules" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" aria-hidden />My Modules</Link>
        <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">Create New Module</h1>
        <p className="mt-1 text-sm text-muted-foreground">Set up a module under a learning level to group related UGSL lessons.</p>
      </div>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.7fr)]">
        <section className="rounded-xl border border-border bg-card p-5 shadow-soft sm:p-6">
          <h2 className="font-bold">Module Details</h2>
          <p className="mt-1 text-sm text-muted-foreground">Choose the level and add the module information.</p>
          <fieldset className="mt-5">
            <legend className="mb-2 text-sm font-semibold">Learning Level <span aria-hidden="true">*</span></legend>
            <div className="grid gap-3 md:grid-cols-3">
              {(Object.keys(levelDetails) as (keyof typeof levelDetails)[]).map((item) => (
                <button key={item} type="button" aria-pressed={level === item} onClick={() => setLevel(item)} className={`rounded-lg border p-3 text-left transition ${level === item ? "border-primary bg-secondary/60 ring-1 ring-primary" : "border-border hover:border-primary/40"}`}>
                  <span className="flex items-center justify-between font-semibold capitalize">{item}{level === item && <Check className="h-4 w-4 text-primary" aria-hidden />}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{levelDetails[item]}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-5 space-y-4">
            <div className="space-y-2">
              <label htmlFor="module-title" className="text-sm font-semibold">Module Title <span aria-hidden="true">*</span></label>
              <Input id="module-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Visual Grammar & Facial Expressions" maxLength={100} />
            </div>
            <div className="space-y-2">
              <label htmlFor="module-description" className="text-sm font-semibold">Module Description <span aria-hidden="true">*</span></label>
              <Textarea id="module-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe what learners will study in this module..." rows={4} maxLength={500} />
            </div>
            <div className="space-y-2">
              <label htmlFor="module-cover" className="text-sm font-semibold">Optional Cover Image</label>
              <label htmlFor="module-cover" className="flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 p-4 text-center hover:bg-muted/60">
                <ImagePlus className="h-5 w-5 text-muted-foreground" aria-hidden />
                <span className="mt-2 text-sm font-medium">Choose a cover image</span>
                <span className="mt-1 text-xs text-muted-foreground">PNG or JPG, up to 5 MB</span>
              </label>
              <input id="module-cover" type="file" accept="image/png,image/jpeg" className="sr-only" aria-label="Choose optional module cover image" />
            </div>
          </div>
          {notice && <p role="status" className="mt-5 rounded-lg bg-secondary p-3 text-sm text-muted-foreground">{notice}</p>}
        </section>

        <aside className="space-y-4 rounded-xl border border-border bg-card p-5 shadow-soft sm:p-6">
          <h2 className="font-bold">Module Guidelines & Preview</h2>
          <div className="rounded-lg border border-border p-4">
            <span className="rounded-full bg-muted px-2 py-1 text-[10px] font-bold uppercase text-muted-foreground">{level} · Module preview</span>
            <h3 className="mt-3 font-bold">{title.trim() || "Your module title"}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{description.trim() || "Your module description will appear here."}</p>
            <span className="mt-4 inline-block rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">0 lessons · Draft</span>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-secondary/40 p-4 text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            <p><strong>Ownership & scope:</strong> Modules in the full portal belong to their teacher. This preview does not save or publish content.</p>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {[["Learning level selected", true], ["Title specified", !!title.trim()], ["Description provided", !!description.trim()]].map(([label, complete]) => (
              <li key={String(label)} className="flex items-center gap-2"><Check className={`h-4 w-4 ${complete ? "text-success" : "text-muted-foreground/50"}`} aria-hidden />{String(label)}</li>
            ))}
          </ul>
        </aside>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-border pt-5">
        <Button asChild variant="ghost"><Link to="/instructor/modules">Cancel</Link></Button>
        <Button variant="outline" onClick={() => setNotice("Drafts cannot be saved until the teacher content API is connected.")}>Save Draft</Button>
        <Button onClick={() => setNotice("Module creation is preview-only; it has not been saved.")}><Plus aria-hidden />Create Module</Button>
      </div>
    </TeacherPortalShell>
  );
}
