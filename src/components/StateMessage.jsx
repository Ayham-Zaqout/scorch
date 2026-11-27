import { Flame, TriangleAlert } from "lucide-react";

// Shared empty / error block with an optional retry action.
export default function StateMessage({ title, children, onRetry, error = false, action }) {
  const Icon = error ? TriangleAlert : Flame;
  return (
    <div
      role={error ? "alert" : "status"}
      className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-3xl border border-ink-200 bg-white px-6 py-12 text-center shadow-card"
    >
      <Icon className={`h-10 w-10 ${error ? "text-red-500" : "text-ink-300"}`} aria-hidden="true" />
      <h3 className="font-bold text-ink-900">{title}</h3>
      {children && <p className="text-sm text-ink-500">{children}</p>}
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-secondary btn-sm mt-1">
          Try again
        </button>
      )}
      {action}
    </div>
  );
}
