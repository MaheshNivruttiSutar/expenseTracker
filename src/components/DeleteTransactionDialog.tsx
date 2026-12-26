import * as AlertDialog from '@radix-ui/react-alert-dialog'

type DeleteTransactionDialogProps = {
  transactionName: string
  onDelete: () => void
}

function DeleteTransactionDialog({ transactionName, onDelete }: DeleteTransactionDialogProps) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>
        <button
          type="button"
          className="transaction-delete"
          aria-label={`Delete ${transactionName}`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
          </svg>
        </button>
      </AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Overlay className="alert-overlay" />
        <AlertDialog.Content className="alert-content">
          <div className="alert-header">
            <span className="alert-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
              </svg>
            </span>
            <AlertDialog.Title className="alert-title">
              Delete Transaction?
            </AlertDialog.Title>
          </div>

          <AlertDialog.Description className="alert-description">
            Are you sure you want to delete <strong>"{transactionName}"</strong>? This action cannot be undone.
          </AlertDialog.Description>

          <div className="alert-actions">
            <AlertDialog.Cancel className="btn-cancel">Cancel</AlertDialog.Cancel>
            <AlertDialog.Action className="btn-danger" onClick={onDelete}>
              Delete
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

export default DeleteTransactionDialog