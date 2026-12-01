export default function FormField({ label, error, children }) {
  return (
    <div className="space-y-1.5">
      {/* Wrapping the input inside <label> links them with no ids needed:
          clicking the label focuses the input, and screen readers announce it. */}
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">{label}</span>
        {children}
      </label>
      {/* role="alert" makes screen readers announce the error when it appears. */}
      {error && (
        <p role="alert" className="text-xs text-danger-ink">
          {error}
        </p>
      )}
    </div>
  )
}
