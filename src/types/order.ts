
export type OrderStatus =
  | 'PLACED'
  | 'ACCEPTED'
  | 'PREPARING'
  | 'READY'
  | 'COMPLETED'
  | 'CANCELLED'

export interface OrderItemResponse {
  itemName: string
  price: number
  quantity: number
  subtotal: number
}

export interface OrderResponse {
  orderId: number
  customerName: string
  mobileNumber: string
  totalAmount: number
  status: OrderStatus
  createdAt: string
  items: OrderItemResponse[]
}
