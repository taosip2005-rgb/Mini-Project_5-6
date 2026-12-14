import { cn } from "../../lib/utils";

export function Alert({ variant = "default", className, ...props }) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-xl border px-4 py-3 text-sm leading-6",
        variant === "destructive"
          ? "border-rose-200 bg-rose-50 text-rose-800"
          : "border-blue-200 bg-blue-50 text-blue-800",
        className
      )}
      {...props}
    />
  );
}
