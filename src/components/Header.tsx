import walletImage from '../assets/Wallet.jpg'

function Header() {
  return (
    <header className="header">
      <img src={walletImage} alt="" className="header-logo" />
      <h1 className="header-title">Expense Tracker</h1>
    </header>
  )
}

export default Header
