
export type PaymentMethod = 'UPI' | 'CASH_ON_PICKUP'

export type CheckoutStatus =
  | 'AWAITING_PAYMENT'
  | 'AWAITING_CASH'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED'
  | 'EXPIRED'

export type PaymentStatus =
  | 'PENDING'
  | 'SUCCESS'
  | 'FAILED'
  | 'CANCELLED'
  | 'REFUNDED'

export interface CheckoutItemRequest {
  menuItemId: number
  quantity: number
}

export interface CheckoutRequest {
  customerName: string
  mobileNumber: string
  paymentMethod: PaymentMethod
  items: CheckoutItemRequest[]
}

export interface CheckoutResponse {
  checkoutId: number
  customerName: string
  mobileNumber: string
  totalAmount: number
  checkoutStatus: CheckoutStatus
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  createdAt: string
}
