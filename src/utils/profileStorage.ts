export type TrackerProfile = {
  name: string
  email: string
  memberSince: string
  plan: string
}

export type FinancialGoal = {
  id: string
  title: string
  saved: number
  target: number
}

export type ThemePreference = 'light' | 'dark'

export const PROFILE_STORAGE_KEY = 'expense-tracker.profile'
export const GOALS_STORAGE_KEY = 'expense-tracker.goals'
export const THEME_STORAGE_KEY = 'expense-tracker.theme'

export const defaultProfile: TrackerProfile = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  memberSince: '2021',
  plan: 'Premium',
}

export const defaultGoals: FinancialGoal[] = [
  {
    id: 'goal-laptop',
    title: 'New Laptop',
    saved: 15000,
    target: 50000,
  },
]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isProfile(value: unknown): value is TrackerProfile {
  if (!isRecord(value)) {
    return false
  }
  return (
    typeof value.name === 'string' &&
    value.name.trim() !== '' &&
    typeof value.email === 'string' &&
    value.email.trim() !== '' &&
    typeof value.memberSince === 'string' &&
    value.memberSince.trim() !== '' &&
    typeof value.plan === 'string' &&
    value.plan.trim() !== ''
  )
}

function isGoal(value: unknown): value is FinancialGoal {
  if (!isRecord(value)) {
    return false
  }
  return (
    typeof value.id === 'string' &&
    value.id !== '' &&
    typeof value.title === 'string' &&
    value.title.trim() !== '' &&
    typeof value.saved === 'number' &&
    Number.isFinite(value.saved) &&
    value.saved >= 0 &&
    typeof value.target === 'number' &&
    Number.isFinite(value.target) &&
    value.target > 0
  )
}

function readJson(key: string): unknown {
  const raw = localStorage.getItem(key)
  if (raw === null) {
    return null
  }
  return JSON.parse(raw) as unknown
}

export function loadProfile(): TrackerProfile {
  try {
    const parsed = readJson(PROFILE_STORAGE_KEY)
    if (parsed === null || !isProfile(parsed)) {
      return { ...defaultProfile }
    }
    return parsed
  } catch {
    return { ...defaultProfile }
  }
}

export function saveProfile(profile: TrackerProfile): void {
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
}

export function loadGoals(): FinancialGoal[] {
  try {
    const parsed = readJson(GOALS_STORAGE_KEY)
    if (parsed === null) {
      return defaultGoals.map((goal) => ({ ...goal }))
    }
    if (!Array.isArray(parsed) || !parsed.every(isGoal)) {
      return defaultGoals.map((goal) => ({ ...goal }))
    }
    return parsed
  } catch {
    return defaultGoals.map((goal) => ({ ...goal }))
  }
}

export function saveGoals(goals: FinancialGoal[]): void {
  localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(goals))
}

export function loadTheme(): ThemePreference {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function saveTheme(theme: ThemePreference): void {
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}
