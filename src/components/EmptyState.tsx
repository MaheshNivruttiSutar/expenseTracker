import receiptImage from '../assets/receipt.png'

type EmptyStateProps = {
  onAdd: () => void
}

function EmptyState({ onAdd }: EmptyStateProps) {
  return (
    <section className="empty-state">
      <div className="empty-icon-wrapper">
        <img src={receiptImage} alt="" className="empty-icon" />
      </div>
      <h2 className="empty-title">No transactions yet</h2>
      <p className="empty-text">
        Add your first income or expense to start tracking your money.
      </p>
      <button className="add-button" type="button" onClick={onAdd}>
        + Add Transaction
      </button>
    </section>
  )
}

export default EmptyState
