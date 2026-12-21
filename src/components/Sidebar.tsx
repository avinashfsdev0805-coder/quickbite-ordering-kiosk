
type SidebarProps = {
  activePage: string
  onNavigate: (page: string) => void
  isOpen: boolean
}

function Sidebar({
  activePage,
  onNavigate,
  isOpen,
}: SidebarProps) {
  return (
    <aside className={`customer-sidebar ${isOpen ? 'open' : ''}`}>
      <nav className="sidebar-navigation">
        <button
          className={`sidebar-link ${activePage === 'menu' ? 'active' : ''}`}
          onClick={() => onNavigate('menu')}
        >
          <span>🍽️</span>
          Menu
        </button>

        <button
          className={`sidebar-link ${activePage === 'orders' ? 'active' : ''}`}
          onClick={() => onNavigate('orders')}
        >
          <span>📋</span>
          Orders
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar
