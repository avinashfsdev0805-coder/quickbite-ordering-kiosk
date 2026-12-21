
import { useState } from 'react'

type CheckoutFormProps = {
  onBack: () => void
  onSubmit: (customerName: string, mobileNumber: string) => void
}

function CheckoutForm({ onBack, onSubmit }: CheckoutFormProps) {
  const [customerName, setCustomerName] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    onSubmit(customerName.trim(), mobileNumber)
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h3>Customer Details</h3>
      <p>Please enter your details to continue.</p>

      <div className="form-group">
        <label htmlFor="customerName">Your Name</label>
        <input
          id="customerName"
          type="text"
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          placeholder="Enter your name"
          required
          maxLength={100}
        />
      </div>

      <div className="form-group">
        <label htmlFor="mobileNumber">Mobile Number</label>
        <input
          id="mobileNumber"
          type="tel"
          value={mobileNumber}
          onChange={(event) =>
            setMobileNumber(event.target.value.replace(/\D/g, '').slice(0, 10))
          }
          placeholder="Enter 10-digit mobile number"
          required
          pattern="[0-9]{10}"
          title="Please enter a valid 10-digit mobile number"
        />
      </div>

      <div className="checkout-form-actions">
        <button
          type="button"
          className="continue-shopping-button"
          onClick={onBack}
        >
          Back to Cart
        </button>

        <button type="submit" className="checkout-button">
          Continue
        </button>
      </div>
    </form>
  )
}

export default CheckoutForm
