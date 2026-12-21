import { useCart } from '../context/CartContext'

type CartButtonProps = {
  onClick: () => void
}

function CartButton({ onClick }: CartButtonProps) {
  const { cartCount } = useCart()

  return (
    <button
      type="button"
      className="cart-button"
      onClick={onClick}
      aria-label={`Open cart, ${cartCount} items`}
    >
      <span>🛒 My Cart</span>
      <span className="cart-count">{cartCount}</span>
    </button>
  )
}

export default CartButton