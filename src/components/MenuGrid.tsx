
import type { MenuItem } from '../types/menuItem'
import MenuItemCard from './MenuItemCard'

type MenuGridProps = {
  items: MenuItem[]
}

function MenuGrid({ items }: MenuGridProps) {
  if (items.length === 0) {
    return (
      <div className="empty-menu">
        <p>No menu items found in this category.</p>
      </div>
    )
  }

  return (
    <div className="menu-grid">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  )
}

export default MenuGrid
