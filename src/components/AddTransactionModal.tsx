import { useState, type FormEvent } from 'react'
import type { Transaction, TransactionType } from '../types/transaction'

const CATEGORIES = [
  'Food',
  'Transport',
  'Entertainment',
  'Rent',
  'Shopping',
  'Bills',
  'Health',
  'Education',
  'Travel',
  'Utilities',
  'Salary',
  'Other',
] as const

type AddTransactionModalProps = {
  onClose: () => void
  onSave: (transaction: Transaction) => void
  initialTransaction?: Transaction
}

type FormErrors = {
  amount?: string
  title?: string
  category?: string
  date?: string
}

function getFormErrors(
  amount: string,
  title: string,
  category: string,
  date: string,
): FormErrors {
  const errors: FormErrors = {}
  const parsedAmount = Number(amount)

  if (amount.trim() === '' || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
    errors.amount = 'Enter an amount greater than 0'
  }
  if (title.trim() === '') {
    errors.title = 'Enter a title'
  }
  if (category === '') {
    errors.category = 'Select a category'
  }
  if (date === '') {
    errors.date = 'Select a date'
  }

  return errors
}

const AddTransactionModal = ({ onClose, onSave, initialTransaction }: AddTransactionModalProps) => {
  const isEditing = initialTransaction !== undefined
  const [type, setType] = useState<TransactionType>(initialTransaction?.type ?? 'expense')
  const [amount, setAmount] = useState(initialTransaction ? String(initialTransaction.amount) : '')
  const [title, setTitle] = useState(initialTransaction?.title ?? '')
  const [category, setCategory] = useState(initialTransaction?.category ?? '')
  const [date, setDate] = useState(initialTransaction ? initialTransaction.date.slice(0, 10) : '')
  const [note, setNote] = useState(initialTransaction?.note ?? '')
  const [errors, setErrors] = useState<FormErrors>({})
  const categoryOptions = (CATEGORIES as readonly string[]).includes(category) || category === ''
    ? CATEGORIES
    : [category, ...CATEGORIES]

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = getFormErrors(amount, title, category, date)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    const trimmedNote = note.trim()

    onSave({
      id: initialTransaction?.id ?? crypto.randomUUID(),
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date: `${date}T00:00:00`,
      ...(trimmedNote ? { note: trimmedNote } : {}),
    })
    onClose()
  }

  return (
    <div className="add-transaction-modal">
      <header className="modal-header">
        <h2 id="modal-title" className="modal-title">
          {isEditing ? 'Edit Transaction' : 'Add Transaction'}
        </h2>
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      </header>

      <form className="modal-form" onSubmit={handleSubmit}>
        <div className="type-toggle">
          <button
            type="button"
            className={type === 'expense' ? 'type-toggle-btn active' : 'type-toggle-btn'}
            onClick={() => setType('expense')}
          >
            Expense
          </button>
          <button
            type="button"
            className={type === 'income' ? 'type-toggle-btn active' : 'type-toggle-btn'}
            onClick={() => setType('income')}
          >
            Income
          </button>
        </div>

        <label className="field">
          <span className="field-label">Amount</span>
          <div className={errors.amount ? 'amount-input error' : 'amount-input'}>
            <span className="currency">₹</span>
            <input
              type="number"
              className="field-input"
              placeholder="0.00"
              min="0"
              step="0.1"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>
          {errors.amount ? <span className="field-error">{errors.amount}</span> : null}
        </label>

        <label className="field">
          <span className="field-label">Title</span>
          <input
            type="text"
            className="field-input"
            placeholder="e.g. Groceries"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          {errors.title ? <span className="field-error">{errors.title}</span> : null}
        </label>

        <label className="field">
          <span className="field-label">Category</span>
          <select
            className="field-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">Select category</option>
            {categoryOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          {errors.category ? <span className="field-error">{errors.category}</span> : null}
        </label>

        <label className="field">
          <span className="field-label">Date</span>
          <input
            type="date"
            className="field-input"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
          {errors.date ? <span className="field-error">{errors.date}</span> : null}
        </label>

        <label className="field">
          <span className="field-label">Note (Optional)</span>
          <textarea
            className="field-textarea"
            placeholder="Add details..."
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </label>

        <footer className="modal-footer">
          <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-submit">
            {isEditing ? 'Save changes' : 'Add Transaction'}
          </button>
        </footer>
      </form>
    </div>
  )
}

export default AddTransactionModal
