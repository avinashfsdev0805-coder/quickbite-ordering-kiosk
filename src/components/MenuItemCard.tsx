
import type { MenuItem } from '../types/menuItem'
import { useCart } from '../context/CartContext'

type MenuItemCardProps = {
  item: MenuItem
}

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

const IMAGE_BASE_URL = new URL(API_BASE_URL).origin

function MenuItemCard({ item }: MenuItemCardProps) {

  const { addToCart } = useCart()

  const imageSrc = item.imageUrl
    ? `${IMAGE_BASE_URL}${item.imageUrl}`
    : null

  return (
    <article className="menu-item-card">
      <div className="menu-item-image">
        {imageSrc ? (
          <img src={imageSrc} alt={item.name} />
        ) : (
          <div className="image-placeholder">
            <span>🍽️</span>
            <p>Image coming soon</p>
          </div>
        )}
      </div>

      <div className="menu-item-details">
        <h4>{item.name}</h4>

        <p className="menu-item-price">
          ₹{item.price.toFixed(2)}
        </p>

        <button
          type="button"
          className="add-to-cart-button"
          onClick={() => addToCart(item)}
        >
          Add +
        </button>
      </div>
    </article>
  )
}

export default MenuItemCard
