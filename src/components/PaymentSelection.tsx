
import type { PaymentMethod } from '../types/checkout'

type PaymentSelectionProps = {
  onBack: () => void
  onSelectPayment: (paymentMethod: PaymentMethod) => void
}

function PaymentSelection({
  onBack,
  onSelectPayment,
}: PaymentSelectionProps) {
  return (
    <div className="payment-selection">
      <h3>Select Payment Method</h3>

      <p>Choose how you would like to pay for your order.</p>

      <div className="payment-options">
        <button
          type="button"
          className="payment-option"
          onClick={() => onSelectPayment('UPI')}
        >
          <strong>UPI</strong>
          <span>Pay using UPI</span>
        </button>

        <button
          type="button"
          className="payment-option"
          onClick={() => onSelectPayment('CASH_ON_PICKUP')}
        >
          <strong>Cash at Restaurant Counter</strong>
          <span>
            Pay cash to our restaurant staff before your order is placed.
          </span>
        </button>
      </div>

      <div className="checkout-form-actions">
        <button
          type="button"
          className="continue-shopping-button"
          onClick={onBack}
        >
          Back to Review
        </button>
      </div>
    </div>
  )
}

export default PaymentSelection
