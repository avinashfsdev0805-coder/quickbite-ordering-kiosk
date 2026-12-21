import { useCart } from '../context/CartContext'

function CartSummary() {
  const {
    cartItems,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <span>🛒</span>
        <h3>Your cart is empty</h3>
        <p>Add some delicious items from our menu!</p>
      </div>
    )
  }

  return (
    <div className="cart-summary">

      <div className="cart-items">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>

            <div className="cart-item-info">
              <h4>{item.name}</h4>
              <p>₹{item.price.toFixed(2)}</p>
            </div>

            <div className="cart-item-actions">
              <div className="quantity-controls">
                <button
                  type="button"
                  onClick={() => decreaseQuantity(item.id)}
                  aria-label={`Decrease ${item.name} quantity`}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  type="button"
                  onClick={() => increaseQuantity(item.id)}
                  aria-label={`Increase ${item.name} quantity`}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="remove-item-button"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </div>

            <p className="cart-item-total">
              ₹{(item.price * item.quantity).toFixed(2)}
            </p>

          </div>
        ))}
      </div>

      <div className="cart-subtotal">
        <span>Subtotal</span>
        <strong>₹{subtotal.toFixed(2)}</strong>
      </div>

    </div>
  )
}

export default CartSummary