interface RegenerateButtonProps {
  label: string;
  section: string;
  isLoading: boolean;
  onClick: () => void;
}

export default function RegenerateButton({
  label,
  isLoading,
  onClick,
}: RegenerateButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-secondary transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span
        className={`inline-block text-sm ${isLoading ? "animate-spin" : ""}`}
        aria-hidden
      >
        ↻
      </span>
      {label}
    </button>
  );
}
