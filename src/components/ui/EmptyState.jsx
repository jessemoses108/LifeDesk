export default function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-card border border-dashed border-border p-8 text-center">
      <h3 className="font-semibold">{title}</h3>
      {description && <p className="max-w-xs text-sm text-muted">{description}</p>}
      {/* `action` is a slot: the parent passes in a <Button>. */}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
