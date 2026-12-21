
import type { CartItem } from '../types/cartItem'

type OrderReviewProps = {
  customerName: string
  mobileNumber: string
  cartItems: CartItem[]
  subtotal: number
  onBack: () => void
  onContinueToPayment: () => void
}

function OrderReview({
  customerName,
  mobileNumber,
  cartItems,
  subtotal,
  onBack,
  onContinueToPayment,
}: OrderReviewProps) {
  return (
    <div className="order-review">
      <h3>Review Your Order</h3>

      <div className="review-customer-details">
        <h4>Customer Details</h4>
        <p>Name: {customerName}</p>
        <p>Mobile: {mobileNumber}</p>
      </div>

      <div className="review-items">
        <h4>Order Items</h4>

        {cartItems.map((item) => (
          <div className="review-item" key={item.id}>
            <div>
              <p>{item.name}</p>
              <span>
                ₹{item.price.toFixed(2)} × {item.quantity}
              </span>
            </div>

            <strong>
              ₹{(item.price * item.quantity).toFixed(2)}
            </strong>
          </div>
        ))}
      </div>

      <div className="review-total">
        <span>Total Amount</span>
        <strong>₹{subtotal.toFixed(2)}</strong>
      </div>

      <div className="checkout-form-actions">
        <button
          type="button"
          className="continue-shopping-button"
          onClick={onBack}
        >
          Back to Details
        </button>

        <button
          type="button"
          className="checkout-button"
          onClick={onContinueToPayment}
        >
          Continue to Payment
        </button>
      </div>
    </div>
  )
}

export default OrderReview
