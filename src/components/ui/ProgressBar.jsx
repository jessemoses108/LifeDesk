export default function ProgressBar({ value, label }) {
  // Clamp so bad data (e.g. 120) can't break the layout.
  const percent = Math.min(100, Math.max(0, value))

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 w-full overflow-hidden rounded-full bg-border"
    >
      <div
        className="h-full rounded-full bg-accent transition-all"
        style={{ width: `${percent}%` }} // dynamic numbers need inline style
      />
    </div>
  )
}
