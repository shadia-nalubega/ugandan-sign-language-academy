import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
export function Field({
  id,
  label,
  type = "text",
  reg,
  error,
  autoComplete,
  className,
  toggle,
}: {
  id: string;
  label: string;
  type?: string;
  reg: UseFormRegisterReturn;
  error?: FieldError | undefined;
  autoComplete?: string;
  className?: string;
  toggle?: boolean;
}) {
  const [show, setShow] = useState(false);
  const inputType = toggle ? (show ? "text" : "password") : type;
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type={inputType}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`h-11 ${className ?? ""}`}
          {...reg}
        />
        {toggle && (
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            onClick={() => setShow((s) => !s)}
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="text-sm text-destructive">
          {error.message}
        </p>
      )}
    </div>
  );
}
