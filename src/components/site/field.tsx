import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Field({ id, label, type = "text", reg, error, autoComplete }: { id: string; label: string; type?: string; reg: UseFormRegisterReturn; error?: FieldError | undefined; autoComplete?: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} autoComplete={autoComplete} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className="h-11" {...reg} />
      {error && <p id={`${id}-err`} role="alert" className="text-sm text-destructive">{error.message}</p>}
    </div>
  );
}
