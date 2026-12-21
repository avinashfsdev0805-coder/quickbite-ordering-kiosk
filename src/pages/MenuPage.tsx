
import { useEffect, useState } from 'react'

import CategoryFilter from '../components/CategoryFilter'
import MenuGrid from '../components/MenuGrid'

import { MENU_CATEGORIES } from '../constants/menuCategories'
import { getMenuItems } from '../services/menuService'

import type { MenuItem } from '../types/menuItem'

import CartModal from '../components/CartModal'

function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchMenuItems() {
      try {
        setIsLoading(true)
        setError(null)

        const data = await getMenuItems()

        setMenuItems(data.filter((item) => item.available))
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : 'Something went wrong while loading the menu'
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchMenuItems()
  }, [])

  const filteredMenuItems = menuItems.filter((item) => {
    if (selectedCategory === 'All') {
      return true
    }

    const backendCategory =
      selectedCategory === 'Rava'
        ? 'Rava Dosa'
        : selectedCategory

    return item.category === backendCategory
  })

  return (
    <section className="page-container">
      <div className="page-heading">
        <h2>Welcome to Benne's!</h2>
        <p>Explore our menu and order your favourites.</p>
      </div>

      <div className="menu-content">
        <div className="menu-heading-row">
          <div>
            <h3>Our Menu</h3>
            <p>Discover our delicious food selection.</p>
          </div>

          <CartModal />
        </div>

        <CategoryFilter
          categories={MENU_CATEGORIES}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {isLoading && <p className="menu-message">Loading menu...</p>}

        {error && <p className="menu-error">{error}</p>}

        {!isLoading && !error && <MenuGrid items={filteredMenuItems} />}
      </div>
    </section>
  );
}

export default MenuPage
