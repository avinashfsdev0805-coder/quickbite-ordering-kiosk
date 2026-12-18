export type OrderStatus =
  | 'PLACED'
  | 'ACCEPTED'
  | 'PREPARING'
  | 'READY'
  | 'COMPLETED'
  | 'CANCELLED'

export interface OrderTrackingItem {
  itemName: string
  price: number
  quantity: number
  subtotal: number
}

export interface TrackedOrder {
  orderId: number
  customerName: string
  mobileNumber: string
  items: OrderTrackingItem[]
  totalAmount: number
  status: OrderStatus
  createdAt: string
}

export interface OrderTrackingRequest {
  orderId: number
  mobileNumber: string
}