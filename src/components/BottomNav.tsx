import homeIcon from '../assets/Home.png'
import statsIcon from '../assets/Stats.png'
import profileIcon from '../assets/Profile.png'

export type AppScreen = 'home' | 'stats' | 'profile'

type BottomNavProps = {
    screen: AppScreen
    onScreenChange: (screen: AppScreen) => void
}

const tabs: { id: AppScreen; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: homeIcon },
    { id: 'stats', label: 'Stats', icon: statsIcon },
    { id: 'profile', label: 'Profile', icon: profileIcon },
]

function BottomNav({ screen, onScreenChange }: BottomNavProps) {
    return (
        <nav className="bottom-nav">
            {tabs.map((tab) => {
                const isActive = screen === tab.id
                return (
                    <button
                        key={tab.id}
                        className={isActive ? 'nav-item active' : 'nav-item'}
                        type="button"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => onScreenChange(tab.id)}
                    >
                        <span className="nav-icon-wrap">
                            <img src={tab.icon} alt="" className="nav-icon" />
                        </span>
                        <span className="nav-label">{tab.label}</span>
                    </button>
                )
            })}
        </nav>
    )
}

export default BottomNav
