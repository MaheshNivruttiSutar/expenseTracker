import { useState, type FormEvent, type ReactNode } from 'react'
import type { Transaction } from '../types/transaction'
import { downloadTextFile, transactionsToCsv } from '../utils/exportTransactions'
import { formatInr } from '../utils/formatInr'
import type { FinancialGoal, ThemePreference, TrackerProfile } from '../utils/profileStorage'

type ProfilePanel = 'main' | 'account' | 'goal' | 'export' | 'help'

type ProfileScreenProps = {
  profile: TrackerProfile
  goals: FinancialGoal[]
  theme: ThemePreference
  transactions: Transaction[]
  onProfileChange: (profile: TrackerProfile) => void
  onGoalsChange: (goals: FinancialGoal[]) => void
  onThemeChange: (theme: ThemePreference) => void
  onClearAll: () => void
  onRestoreDemo: () => void
}

type AccountErrors = {
  name?: string
  email?: string
  memberSince?: string
  plan?: string
}

type GoalErrors = {
  title?: string
  saved?: string
  target?: string
}

function initials(name: string): string {
  const letters = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
  return letters.join('') || '?'
}

function goalPercent(goal: FinancialGoal): number {
  return Math.min(100, Math.round((goal.saved / goal.target) * 100))
}

function getAccountErrors(
  name: string,
  email: string,
  memberSince: string,
  plan: string,
): AccountErrors {
  const errors: AccountErrors = {}
  if (name.trim() === '') {
    errors.name = 'Enter a name'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Enter an email like name@example.com'
  }
  if (memberSince.trim() === '') {
    errors.memberSince = 'Enter a year'
  }
  if (plan.trim() === '') {
    errors.plan = 'Enter a plan name'
  }
  return errors
}

function getGoalErrors(title: string, saved: string, target: string): GoalErrors {
  const errors: GoalErrors = {}
  const savedAmount = Number(saved)
  const targetAmount = Number(target)
  if (title.trim() === '') {
    errors.title = 'Enter a goal name'
  }
  if (saved.trim() === '' || Number.isNaN(savedAmount) || savedAmount < 0) {
    errors.saved = 'Enter an amount of 0 or more'
  }
  if (target.trim() === '' || Number.isNaN(targetAmount) || targetAmount <= 0) {
    errors.target = 'Enter a target greater than 0'
  }
  return errors
}

function Chevron() {
  return (
    <svg className="settings-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

function SettingsIcon({ children }: { children: ReactNode }) {
  return <span className="settings-icon">{children}</span>
}

export default function ProfileScreen({
  profile,
  goals,
  theme,
  transactions,
  onProfileChange,
  onGoalsChange,
  onThemeChange,
  onClearAll,
  onRestoreDemo,
}: ProfileScreenProps) {
  const [panel, setPanel] = useState<ProfilePanel>('main')
  const [logoutNote, setLogoutNote] = useState(false)

  return (
    <section className="profile">
      {panel === 'main' && (
        <ProfileMain
          profile={profile}
          goals={goals}
          theme={theme}
          logoutNote={logoutNote}
          onOpenAccount={() => setPanel('account')}
          onOpenGoal={() => setPanel('goal')}
          onOpenExport={() => setPanel('export')}
          onOpenHelp={() => setPanel('help')}
          onThemeChange={onThemeChange}
          onRemoveGoal={(id) => onGoalsChange(goals.filter((goal) => goal.id !== id))}
          onLogout={() => setLogoutNote(true)}
        />
      )}
      {panel === 'account' && (
        <AccountPanel
          profile={profile}
          onBack={() => setPanel('main')}
          onSave={onProfileChange}
        />
      )}
      {panel === 'goal' && (
        <GoalPanel
          onBack={() => setPanel('main')}
          onSave={(goal) => onGoalsChange([goal, ...goals])}
        />
      )}
      {panel === 'export' && (
        <ExportPanel
          transactions={transactions}
          onBack={() => setPanel('main')}
        />
      )}
      {panel === 'help' && (
        <HelpPanel
          onBack={() => setPanel('main')}
          onClearAll={onClearAll}
          onRestoreDemo={onRestoreDemo}
        />
      )}
    </section>
  )
}

function ProfileMain({
  profile,
  goals,
  theme,
  logoutNote,
  onOpenAccount,
  onOpenGoal,
  onOpenExport,
  onOpenHelp,
  onThemeChange,
  onRemoveGoal,
  onLogout,
}: {
  profile: TrackerProfile
  goals: FinancialGoal[]
  theme: ThemePreference
  logoutNote: boolean
  onOpenAccount: () => void
  onOpenGoal: () => void
  onOpenExport: () => void
  onOpenHelp: () => void
  onThemeChange: (theme: ThemePreference) => void
  onRemoveGoal: (id: string) => void
  onLogout: () => void
}) {
  return (
    <>
      <article className="profile-card">
        <div className="profile-avatar" aria-hidden="true">{initials(profile.name)}</div>
        <h2 className="profile-name">{profile.name}</h2>
        <p className="profile-email">{profile.email}</p>
        <div className="profile-meta">
          <div>
            <p className="profile-meta-label">Member Since</p>
            <p className="profile-meta-value">{profile.memberSince}</p>
          </div>
          <div>
            <p className="profile-meta-label">Plan</p>
            <p className="profile-meta-value profile-meta-value--plan">{profile.plan}</p>
          </div>
        </div>
      </article>

      <article className="goals-card">
        <div className="goals-header">
          <h3 className="goals-title">
            <FlagIcon />
            Financial Goals
          </h3>
          <button type="button" className="goals-add" aria-label="Add goal" onClick={onOpenGoal}>
            +
          </button>
        </div>
        {goals.length === 0 ? (
          <p className="goals-empty">No goals yet. Add one to track progress.</p>
        ) : (
          <ul className="goals-list">
            {goals.map((goal) => {
              const percent = goalPercent(goal)
              return (
                <li key={goal.id} className="goal-row">
                  <p className="goal-title">{goal.title}</p>
                  <div className="goal-figures">
                    <p>{formatInr(goal.saved)} / {formatInr(goal.target)}</p>
                    <p className="goal-percent">{percent}%</p>
                  </div>
                  <div className="goal-track">
                    <div className="goal-fill" style={{ width: `${percent}%` }} />
                  </div>
                  <button
                    type="button"
                    className="goal-remove"
                    onClick={() => onRemoveGoal(goal.id)}
                  >
                    Remove
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </article>

      <div className="settings-list">
        <button type="button" className="settings-row" onClick={onOpenAccount}>
          <SettingsIcon><UserIcon /></SettingsIcon>
          <span className="settings-copy">
            <span className="settings-title">Account Settings</span>
            <span className="settings-subtitle">Personal info, security</span>
          </span>
          <Chevron />
        </button>

        <div className="settings-row">
          <SettingsIcon><CoinIcon /></SettingsIcon>
          <span className="settings-copy">
            <span className="settings-title">Currency</span>
            <span className="settings-subtitle">Base currency for tracking</span>
          </span>
          <span className="currency-pill">
            INR
            <span className="currency-mark" aria-hidden="true">₹</span>
          </span>
        </div>

        <label className="settings-row">
          <SettingsIcon><SunIcon /></SettingsIcon>
          <span className="settings-copy">
            <span className="settings-title">Theme</span>
            <span className="settings-subtitle">Visual appearance</span>
          </span>
          <select
            className="settings-select"
            aria-label="Theme"
            value={theme}
            onChange={(event) => onThemeChange(event.target.value === 'dark' ? 'dark' : 'light')}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>

        <button type="button" className="settings-row" onClick={onOpenExport}>
          <SettingsIcon><DownloadIcon /></SettingsIcon>
          <span className="settings-copy">
            <span className="settings-title">Export Data</span>
            <span className="settings-subtitle">Download transactions as CSV/JSON</span>
          </span>
          <Chevron />
        </button>

        <button type="button" className="settings-row" onClick={onOpenHelp}>
          <SettingsIcon><HelpIcon /></SettingsIcon>
          <span className="settings-copy">
            <span className="settings-title">Help & Support</span>
            <span className="settings-subtitle">FAQs and contact</span>
          </span>
          <Chevron />
        </button>
      </div>

      <button type="button" className="logout-button" onClick={onLogout}>
        <LogoutIcon />
        LOG OUT
      </button>
      {logoutNote && (
        <p className="logout-note" role="status">
          There is no signed-in account. Your transactions stay in this browser.
        </p>
      )}
    </>
  )
}

function AccountPanel({
  profile,
  onBack,
  onSave,
}: {
  profile: TrackerProfile
  onBack: () => void
  onSave: (profile: TrackerProfile) => void
}) {
  const [name, setName] = useState(profile.name)
  const [email, setEmail] = useState(profile.email)
  const [memberSince, setMemberSince] = useState(profile.memberSince)
  const [plan, setPlan] = useState(profile.plan)
  const [errors, setErrors] = useState<AccountErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = getAccountErrors(name, email, memberSince, plan)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }
    onSave({
      name: name.trim(),
      email: email.trim(),
      memberSince: memberSince.trim(),
      plan: plan.trim(),
    })
    onBack()
  }

  return (
    <form className="profile-panel" onSubmit={handleSubmit}>
      <PanelHeader title="Account Settings" onBack={onBack} />
      <label className="field">
        <span className="field-label">Name</span>
        <input className="field-input" value={name} onChange={(event) => setName(event.target.value)} />
        {errors.name ? <span className="field-error">{errors.name}</span> : null}
      </label>
      <label className="field">
        <span className="field-label">Email</span>
        <input className="field-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        {errors.email ? <span className="field-error">{errors.email}</span> : null}
      </label>
      <label className="field">
        <span className="field-label">Member since</span>
        <input className="field-input" value={memberSince} onChange={(event) => setMemberSince(event.target.value)} />
        {errors.memberSince ? <span className="field-error">{errors.memberSince}</span> : null}
      </label>
      <label className="field">
        <span className="field-label">Plan</span>
        <input className="field-input" value={plan} onChange={(event) => setPlan(event.target.value)} />
        <span className="field-hint">Display only. This app does not charge for a plan.</span>
        {errors.plan ? <span className="field-error">{errors.plan}</span> : null}
      </label>
      <button type="submit" className="btn-submit profile-submit">Save</button>
    </form>
  )
}

function GoalPanel({
  onBack,
  onSave,
}: {
  onBack: () => void
  onSave: (goal: FinancialGoal) => void
}) {
  const [title, setTitle] = useState('')
  const [saved, setSaved] = useState('')
  const [target, setTarget] = useState('')
  const [errors, setErrors] = useState<GoalErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = getGoalErrors(title, saved, target)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }
    onSave({
      id: crypto.randomUUID(),
      title: title.trim(),
      saved: Number(saved),
      target: Number(target),
    })
    onBack()
  }

  return (
    <form className="profile-panel" onSubmit={handleSubmit}>
      <PanelHeader title="Add goal" onBack={onBack} />
      <label className="field">
        <span className="field-label">Goal</span>
        <input className="field-input" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="New Laptop" />
        {errors.title ? <span className="field-error">{errors.title}</span> : null}
      </label>
      <label className="field">
        <span className="field-label">Saved so far</span>
        <input className="field-input" type="number" min="0" step="0.01" value={saved} onChange={(event) => setSaved(event.target.value)} />
        {errors.saved ? <span className="field-error">{errors.saved}</span> : null}
      </label>
      <label className="field">
        <span className="field-label">Target</span>
        <input className="field-input" type="number" min="0" step="0.01" value={target} onChange={(event) => setTarget(event.target.value)} />
        {errors.target ? <span className="field-error">{errors.target}</span> : null}
      </label>
      <button type="submit" className="btn-submit profile-submit">Add goal</button>
    </form>
  )
}

function ExportPanel({
  transactions,
  onBack,
}: {
  transactions: Transaction[]
  onBack: () => void
}) {
  function downloadJson() {
    downloadTextFile(
      'transactions.json',
      JSON.stringify(transactions, null, 2),
      'application/json',
    )
  }

  function downloadCsv() {
    downloadTextFile('transactions.csv', transactionsToCsv(transactions), 'text/csv')
  }

  return (
    <div className="profile-panel">
      <PanelHeader title="Export Data" onBack={onBack} />
      <p className="profile-text">
        {transactions.length === 1 ? '1 transaction' : `${transactions.length} transactions`} will be included.
      </p>
      <button type="button" className="btn-submit profile-submit" onClick={downloadCsv}>
        Download CSV
      </button>
      <button type="button" className="btn-cancel profile-submit" onClick={downloadJson}>
        Download JSON
      </button>
    </div>
  )
}

function HelpPanel({
  onBack,
  onClearAll,
  onRestoreDemo,
}: {
  onBack: () => void
  onClearAll: () => void
  onRestoreDemo: () => void
}) {
  const [confirmingClear, setConfirmingClear] = useState(false)
  const [confirmingRestore, setConfirmingRestore] = useState(false)

  return (
    <div className="profile-panel">
      <PanelHeader title="Help & Support" onBack={onBack} />
      <div className="help-faq">
        <article className="help-card">
          <h3 className="help-question">Where is my data stored?</h3>
          <p className="profile-text">In this browser, on this device. Refreshing the page keeps it. Another phone cannot see it.</p>
        </article>
        <article className="help-card">
          <h3 className="help-question">Who do I contact?</h3>
          <p className="profile-text">This is a personal tracker with no support account. Use Account Settings to change the name shown on this screen.</p>
        </article>
      </div>
      <div className="help-actions">
        <h3 className="help-actions-title">Manage data</h3>
        {confirmingClear ? (
          <div className="confirm-box">
            <p className="confirm-text">Delete every transaction? Goals and the profile name stay.</p>
            <div className="alert-actions">
              <button type="button" className="btn-cancel" onClick={() => setConfirmingClear(false)}>Cancel</button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => {
                  setConfirmingClear(false)
                  onClearAll()
                }}
              >
                Delete all
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="btn-danger help-action-btn"
            onClick={() => {
              setConfirmingRestore(false)
              setConfirmingClear(true)
            }}
          >
            Clear transactions
          </button>
        )}
        {confirmingRestore ? (
          <div className="confirm-box">
            <p className="confirm-text">
              Replace all transactions with sample data? Your current list will be overwritten. Goals and profile stay.
            </p>
            <div className="alert-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setConfirmingRestore(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-submit"
                onClick={() => {
                  setConfirmingRestore(false)
                  onRestoreDemo()
                }}
              >
                Restore demos
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="btn-restore help-action-btn"
            onClick={() => {
              setConfirmingClear(false)
              setConfirmingRestore(true)
            }}
          >
            Restore demo transactions
          </button>
        )}
      </div>
    </div>
  )
}

function PanelHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="panel-header">
      <button type="button" className="panel-back" onClick={onBack}>
        ← Back
      </button>
      <h2 className="screen-title">{title}</h2>
    </div>
  )
}

function FlagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 21V4m0 0h11l-2 4 2 4H5" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="8" r="3" />
      <path d="M5 19c1.5-3 4-4.5 7-4.5S17.5 16 19 19" />
    </svg>
  )
}

function CoinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <ellipse cx="12" cy="7" rx="7" ry="3" />
      <path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7" />
      <path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 4v11m0 0 4-4m-4 4-4-4" />
      <path d="M5 19h14" />
    </svg>
  )
}

function HelpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 1 1 3.2 2.4c-.7.3-1.2.9-1.2 1.6V14" />
      <path d="M12 17h.01" />
    </svg>
  )
}

function LogoutIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M10 7V5a2 2 0 0 1 2-2h7v18h-7a2 2 0 0 1-2-2v-2" />
      <path d="M4 12h11m0 0-3-3m3 3-3 3" />
    </svg>
  )
}
