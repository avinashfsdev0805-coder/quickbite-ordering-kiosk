
import type { OrderResponse } from '../types/order'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

const PAYMENT_CONFIRMATION_URL =
  `${API_BASE_URL}/payment-confirmations`

export async function confirmUpiPayment(
  checkoutId: number,
  providerReference: string
): Promise<OrderResponse> {
  const params = new URLSearchParams({
    checkoutId: String(checkoutId),
    providerReference,
  })

  const response = await fetch(
    `${PAYMENT_CONFIRMATION_URL}/upi?${params.toString()}`,
    {
      method: 'POST',
    }
  )

  if (!response.ok) {
    const errorMessage = await response.text()

    throw new Error(
      errorMessage || 'Unable to confirm UPI payment.'
    )
  }

  return response.json() as Promise<OrderResponse>
}

export async function confirmCashPayment(
  checkoutId: number
): Promise<OrderResponse> {
  const params = new URLSearchParams({
    checkoutId: String(checkoutId),
  })

  const response = await fetch(
    `${PAYMENT_CONFIRMATION_URL}/cash?${params.toString()}`,
    {
      method: 'POST',
    }
  )

  if (!response.ok) {
    const errorMessage = await response.text()

    throw new Error(
      errorMessage || 'Unable to confirm cash payment.'
    )
  }

  return response.json() as Promise<OrderResponse>
}
