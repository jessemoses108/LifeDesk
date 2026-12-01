import { useEffect, useId, useRef } from 'react'

export default function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null)
  const titleId = useId() // unique id to link the title to the dialog

  // React state says open/closed; the <dialog> element has its own
  // open/closed state. This effect keeps the two in sync.
  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  // Clicks on the dimmed backdrop register on the <dialog> itself,
  // while clicks inside the content register on the inner div.
  const handleDialogClick = (event) => {
    if (event.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose} // fires when the user presses Esc
      onClick={handleDialogClick}
      // m-auto: Tailwind resets margins, which removes the browser's default centering.
      className="m-auto max-h-[90vh] w-full max-w-md overflow-y-auto rounded-card bg-surface p-0
        text-ink shadow-xl backdrop:bg-black/50"
    >
      <div className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 id={titleId} className="text-lg font-semibold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-1 text-muted hover:text-ink
              focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Rendering children only while open resets any form inside
            each time the modal is reopened. */}
        {isOpen && children}
      </div>
    </dialog>
  )
}
