import { useRef, useState } from "react";

import CartButton from "./CartButton";
import CartSummary from "./CartSummary";
import CheckoutForm from "./CheckoutForm";
import OrderReview from "./OrderReview";
import PaymentSelection from "./PaymentSelection";

import { useCart } from "../context/CartContext";

import { createCheckout } from "../services/checkoutService";
import { confirmUpiPayment } from "../services/paymentService";

import type { CheckoutResponse, PaymentMethod } from "../types/checkout";

import type { OrderResponse } from "../types/order";

function CartModal() {
  const cartModalRef = useRef<HTMLDialogElement>(null);

  const { cartItems, subtotal, clearCart } = useCart();

  const [isCheckout, setIsCheckout] = useState(false);
  const [isReview, setIsReview] = useState(false);
  const [isPaymentSelection, setIsPaymentSelection] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  const [checkoutSession, setCheckoutSession] =
    useState<CheckoutResponse | null>(null);

  const [cashCheckout, setCashCheckout] = useState<CheckoutResponse | null>(
    null,
  );

  const [order, setOrder] = useState<OrderResponse | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openCart() {
    cartModalRef.current?.showModal();
  }

  function closeCart() {
    if (isProcessing) return;

    cartModalRef.current?.close();

    setIsCheckout(false);
    setIsReview(false);
    setIsPaymentSelection(false);

    setCustomerName("");
    setMobileNumber("");

    setCheckoutSession(null);
    setCashCheckout(null);
    setOrder(null);

    setIsProcessing(false);
    setError(null);
  }

  function handleCheckout(name: string, mobile: string) {
    setCustomerName(name);
    setMobileNumber(mobile);

    setIsCheckout(false);
    setIsReview(true);
  }

  async function handleSelectPayment(paymentMethod: PaymentMethod) {
    if (isProcessing || cartItems.length === 0) return;

    setIsProcessing(true);
    setError(null);

    try {
      let session = checkoutSession;

      if (!session || session.paymentMethod !== paymentMethod) {
        session = await createCheckout({
          customerName,
          mobileNumber,
          paymentMethod,
          items: cartItems.map((item) => ({
            menuItemId: item.id,
            quantity: item.quantity,
          })),
        });

        setCheckoutSession(session);
      }

      if (paymentMethod === "UPI") {
        // Development-only UPI payment simulation.
        const providerReference = `QUICKBITE-TEST-UPI-${session.checkoutId}`;

        const confirmedOrder = await confirmUpiPayment(
          session.checkoutId,
          providerReference,
        );

        setOrder(confirmedOrder);

        // Payment succeeded and the backend created the order.
        clearCart();

        setCheckoutSession(null);
      } else {
        // Cash is NOT confirmed here.
        // The restaurant staff must confirm cash receipt later.

        setCashCheckout(session);

        // The backend has saved the checkout and its item snapshots.
        clearCart();

        setCheckoutSession(null);
      }

      setIsPaymentSelection(false);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsProcessing(false);
    }
  }

  function handleBackToReview() {
    if (isProcessing) return;

    setIsPaymentSelection(false);
    setCheckoutSession(null);
    setError(null);
    setIsReview(true);
  }

  return (
    <>
      <CartButton onClick={openCart} />

      <dialog ref={cartModalRef} className="cart-modal">
        <div className="cart-modal-content">
          <div className="cart-modal-header">
            <h2>
              {order
                ? "Order Confirmation"
                : cashCheckout
                  ? "Checkout Confirmation"
                  : isPaymentSelection
                    ? "Payment"
                    : isReview
                      ? "Order Review"
                      : isCheckout
                        ? "Customer Details"
                        : "Your Shopping Cart"}
            </h2>

            <button
              type="button"
              className="close-cart-button"
              onClick={closeCart}
              disabled={isProcessing}
              aria-label="Close cart"
            >
              ×
            </button>
          </div>

          {order ? (
            <div className="order-confirmation">
              <h3>Order Placed Successfully!</h3>

              <p>
                Your Order ID: <strong>#{order.orderId}</strong>
              </p>

              <p>Customer: {order.customerName}</p>
              <p>Mobile: {order.mobileNumber}</p>

              <div className="review-items">
                <h4>Order Items</h4>

                {order.items.map((item, index) => (
                  <div className="review-item" key={index}>
                    <div>
                      <p>{item.itemName}</p>
                      <span>
                        ₹{item.price.toFixed(2)} × {item.quantity}
                      </span>
                    </div>

                    <strong>₹{item.subtotal.toFixed(2)}</strong>
                  </div>
                ))}
              </div>

              <div className="review-total">
                <span>Total Amount</span>
                <strong>₹{order.totalAmount.toFixed(2)}</strong>
              </div>

              <p>Order Status: {order.status}</p>

              <button
                type="button"
                className="checkout-button"
                onClick={closeCart}
              >
                Done
              </button>
            </div>
          ) : cashCheckout ? (
            <div className="order-confirmation cash-checkout-confirmation">
              <h3>Checkout Created Successfully!</h3>

              <p>
                Your Checkout Reference:{" "}
                <strong>#{cashCheckout.checkoutId}</strong>
              </p>

              <p>Customer: {cashCheckout.customerName}</p>
              <p>Mobile: {cashCheckout.mobileNumber}</p>

              <div className="review-total">
                <span>Amount to Pay</span>
                <strong>₹{cashCheckout.totalAmount.toFixed(2)}</strong>
              </div>

              <p>
                <strong>Payment Method:</strong> Cash at Restaurant Counter
              </p>

              <p>
                <strong>Payment Status:</strong> Awaiting Payment
              </p>

              <div className="cash-payment-instructions">
                <h4>What should you do next?</h4>

                <p>
                  Please proceed to the restaurant counter and pay the displayed
                  amount in cash to our staff.
                </p>

                <p>
                  Show your checkout reference to the staff so they can locate
                  your checkout and confirm your payment.
                </p>

                <p>
                  Once your payment is confirmed, your order will be placed and
                  you will receive an Order ID.
                </p>
              </div>

              <button
                type="button"
                className="checkout-button"
                onClick={closeCart}
              >
                Done
              </button>
            </div>
          ) : isPaymentSelection ? (
            <>
              <PaymentSelection
                onBack={handleBackToReview}
                onSelectPayment={handleSelectPayment}
              />

              {isProcessing && (
                <p className="menu-message">
                  Processing your checkout. Please wait...
                </p>
              )}

              {error && <p className="menu-error">{error}</p>}
            </>
          ) : isReview ? (
            <OrderReview
              customerName={customerName}
              mobileNumber={mobileNumber}
              cartItems={cartItems}
              subtotal={subtotal}
              onBack={() => {
                setIsReview(false);
                setIsCheckout(true);
              }}
              onContinueToPayment={() => {
                setError(null);
                setIsPaymentSelection(true);
              }}
            />
          ) : isCheckout ? (
            <CheckoutForm
              onBack={() => setIsCheckout(false)}
              onSubmit={handleCheckout}
            />
          ) : (
            <>
              <CartSummary />

              <div className="cart-modal-footer">
                <button
                  type="button"
                  className="continue-shopping-button"
                  onClick={closeCart}
                >
                  Continue Shopping
                </button>

                <button
                  type="button"
                  className="checkout-button"
                  disabled={cartItems.length === 0}
                  onClick={() => setIsCheckout(true)}
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}

export default CartModal;
