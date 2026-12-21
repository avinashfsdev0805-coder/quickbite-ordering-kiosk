
import { useEffect, useState, type FormEvent } from 'react'

import { trackOrder } from '../services/orderTrackingService'

import type {
  OrderStatus,
  TrackedOrder,
} from '../types/orderTracking'

const STATUS_STEPS: OrderStatus[] = [
  'PLACED',
  'ACCEPTED',
  'PREPARING',
  'READY',
  'COMPLETED',
]

function getElapsedTime(createdAt: string): string {
  const elapsedSeconds = Math.max(
    0,
    Math.floor((Date.now() - new Date(createdAt).getTime()) / 1000)
  )

  const minutes = Math.floor(elapsedSeconds / 60)
  const seconds = elapsedSeconds % 60

  if (minutes >= 60) {
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`
  }

  return `${minutes}m ${seconds}s`
}

function getStatusMessage(status: OrderStatus): string {
  const messages: Record<OrderStatus, string> = {
    PLACED: 'Your order has been received. Waiting for restaurant confirmation.',
    ACCEPTED: 'Your order has been accepted by the restaurant.',
    PREPARING: 'Your delicious food is being prepared.',
    READY: 'Your order is ready! Please collect it from the counter.',
    COMPLETED: 'Your order has been completed. Thank you!',
    CANCELLED: 'Unfortunately, your order has been cancelled.',
  }

  return messages[status]
}

function MyOrdersPage() {
  const [orderId, setOrderId] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [order, setOrder] = useState<TrackedOrder | null>(null)

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  // Extract stable values for the polling effect.
  const trackedOrderId = order?.orderId
  const trackedMobileNumber = order?.mobileNumber

  useEffect(() => {
    if (trackedOrderId === undefined ||
  typeof trackedMobileNumber !== 'string' ||
  trackedMobileNumber.trim() === '') {
      return
    }
    const validOrderId: number = trackedOrderId
    const validMobileNumber: string = trackedMobileNumber
    let active = true

    async function refreshOrder() {
      try {
        const result = await trackOrder({
          orderId: validOrderId,
          mobileNumber: validMobileNumber,
        })

        if (active) {
          setOrder(result)
          setLastUpdated(new Date())
          setError('')
        }
      } catch {
        if (active) {
          setError('Unable to refresh order status. Retrying...')
        }
      }
    }

    const intervalId = window.setInterval(refreshOrder, 5000)

    return () => {
      active = false
      window.clearInterval(intervalId)
    }
  }, [trackedOrderId, trackedMobileNumber])

  async function handleTrackOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const parsedOrderId = Number(orderId)

    if (!Number.isInteger(parsedOrderId) || parsedOrderId <= 0) {
      setError('Please enter a valid Order ID.')
      return
    }

    if (!/^\d{10}$/.test(mobileNumber)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    setIsLoading(true)
    setError('')
    setOrder(null)

    try {
      const result = await trackOrder({
        orderId: parsedOrderId,
        mobileNumber,
      })

      setOrder(result)
      setLastUpdated(new Date())
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to find your order.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  const currentStep = order
    ? STATUS_STEPS.indexOf(order.status)
    : -1

  return (
    <section className="page-container">
      <div className="page-heading">
        <h2>My Orders</h2>
        <p>Track your orders and check their current status.</p>
      </div>

      <div className="orders-content">
        <div className="tracking-form-card">
          <h3>Track Your Order</h3>
          <p>Enter your Order ID and registered mobile number.</p>

          <form onSubmit={handleTrackOrder}>
            <div className="tracking-form-fields">
              <div className="form-group">
                <label htmlFor="tracking-order-id">Order ID</label>
                <input
                  id="tracking-order-id"
                  type="number"
                  min="1"
                  placeholder="Enter Order ID"
                  value={orderId}
                  onChange={(event) => setOrderId(event.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="tracking-mobile">Mobile Number</label>
                <input
                  id="tracking-mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={mobileNumber}
                  onChange={(event) =>
                    setMobileNumber(event.target.value.replace(/\D/g, ''))
                  }
                  required
                />
              </div>
            </div>

            <button
              className="track-order-button"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? 'Searching...' : 'Track Order'}
            </button>
          </form>
        </div>

        {error && <div className="error-message">{error}</div>}

        {order && (
          <div className="customer-order-layout">
            <article className="order-card">
              <div className="order-card-header">
                <h3>Order #{order.orderId}</h3>
                <span className={`customer-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-customer-details">
                <p><strong>Customer:</strong> {order.customerName}</p>
                <p><strong>Mobile:</strong> {order.mobileNumber}</p>
                <p>
                  <strong>Placed at:</strong>{' '}
                  {new Date(order.createdAt).toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
                <p className="order-timer">
                  <strong>Elapsed:</strong> {getElapsedTime(order.createdAt)}
                </p>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <p key={`${order.orderId}-${index}`}>
                    {item.itemName} × {item.quantity}
                  </p>
                ))}
              </div>

              <strong>
                ₹{Number(order.totalAmount).toFixed(2)}
              </strong>

              <div className="customer-order-message">
                {getStatusMessage(order.status)}
              </div>

              {lastUpdated && (
                <p className="customer-last-updated">
                  Last updated: {lastUpdated.toLocaleTimeString('en-IN')}
                </p>
              )}
            </article>

            <article className="order-card customer-progress-card">
              <div className="order-card-header">
                <h3>Order Progress</h3>
                <span className={`customer-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              {order.status === 'CANCELLED' ? (
                <div className="customer-cancelled">
                  <strong>Order Cancelled</strong>
                  <p>Please contact the restaurant counter if you need assistance.</p>
                </div>
              ) : (
                <div className="customer-progress-list">
                  {STATUS_STEPS.map((status, index) => {
                    const completed = index <= currentStep
                    const current = index === currentStep

                    return (
                      <div
                        key={status}
                        className={`customer-progress-step ${
                          completed ? 'completed' : ''
                        } ${current ? 'current' : ''}`}
                      >
                        <div className="customer-progress-marker">
                          {completed ? '✓' : index + 1}
                        </div>

                        <div>
                          <strong>
                            {{
                              PLACED: 'Order Placed',
                              ACCEPTED: 'Accepted',
                              PREPARING: 'Preparing',
                              READY: 'Ready for Pickup',
                              COMPLETED: 'Completed',
                              CANCELLED: 'Cancelled',
                            }[status]}
                          </strong>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              <p className="customer-auto-refresh">
                Automatically refreshes every 5 seconds.
              </p>
            </article>
          </div>
        )}
      </div>
    </section>
  )
}

export default MyOrdersPage
