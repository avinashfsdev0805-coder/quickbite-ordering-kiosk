
import type {
  CheckoutRequest,
  CheckoutResponse,
} from '../types/checkout'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

const CHECKOUT_URL = `${API_BASE_URL}/checkouts`

export async function createCheckout(
  request: CheckoutRequest
): Promise<CheckoutResponse> {
  const response = await fetch(CHECKOUT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  if (!response.ok) {
    const errorMessage = await response.text()

    throw new Error(
      errorMessage || 'Unable to create checkout. Please try again.'
    )
  }

  return response.json() as Promise<CheckoutResponse>
}
