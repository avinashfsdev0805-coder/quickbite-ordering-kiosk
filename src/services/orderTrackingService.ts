import type {
  OrderTrackingRequest,
  TrackedOrder,
} from '../types/orderTracking'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

export async function trackOrder(
  request: OrderTrackingRequest
): Promise<TrackedOrder> {
  const response = await fetch(`${API_BASE_URL}/orders/track`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  if (!response.ok) {
    let message = 'Unable to find your order. Please check your details.'

    try {
      const errorData = await response.json()
      message =
        errorData.detail ||
        errorData.message ||
        errorData.error ||
        message
    } catch {
      // Keep the default error message if the response isn't JSON.
    }

    throw new Error(message)
  }

  return response.json()
}