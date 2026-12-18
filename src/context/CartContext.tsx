
import {
  createContext,
  useContext,
  useReducer,
} from 'react'

import type { ReactNode } from 'react'

import { cartReducer } from '../reducers/cartReducer'

import type { CartItem } from '../types/cartItem'

interface CartContextType {
  cartItems: CartItem[]
  cartCount: number
  subtotal: number

  addToCart: (item: Omit<CartItem, 'quantity'>) => void
  increaseQuantity: (id: number) => void
  decreaseQuantity: (id: number) => void
  removeItem: (id: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(
  undefined
)

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [cartItems, dispatch] = useReducer(cartReducer, [])

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  function addToCart(item: Omit<CartItem, 'quantity'>) {
    dispatch({
      type: 'ADD_ITEM',
      payload: { ...item, quantity: 1 },
    })
  }

  function increaseQuantity(id: number) {
    dispatch({
      type: 'INCREASE_QUANTITY',
      payload: { id },
    })
  }

  function decreaseQuantity(id: number) {
    dispatch({
      type: 'DECREASE_QUANTITY',
      payload: { id },
    })
  }

  function removeItem(id: number) {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: { id },
    })
  }

  function clearCart() {
    dispatch({ type: 'CLEAR_CART' })
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// This custom hook intentionally shares this context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext)

  if (context === undefined) {
    throw new Error(
      'useCart must be used within a CartProvider'
    )
  }

  return context
}
