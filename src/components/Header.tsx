
type HeaderProps = {
  onMenuToggle: () => void
}

function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="customer-header">
      <button
        type="button"
        className="mobile-menu-button"
        onClick={onMenuToggle}
        aria-label="Toggle navigation menu"
      >
        ☰
      </button>

      <div className="restaurant-brand">
        <h1>QuickBite</h1>
        <span>Benne's</span>
      </div>

      <div className="header-message">
        Fresh food, made with love!
      </div>
    </header>
  )
}

export default Header
