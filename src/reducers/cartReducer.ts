
import type { CartItem } from '../types/cartItem'

export type CartAction =
  | {
      type: 'ADD_ITEM'
      payload: CartItem
    }
  | {
      type: 'INCREASE_QUANTITY'
      payload: { id: number }
    }
  | {
      type: 'DECREASE_QUANTITY'
      payload: { id: number }
    }
  | {
      type: 'REMOVE_ITEM'
      payload: { id: number }
    }
  | {
      type: 'CLEAR_CART'
    }

export function cartReducer(
  state: CartItem[],
  action: CartAction
): CartItem[] {

  switch (action.type) {

    case 'ADD_ITEM': {
      const existingItem = state.find(
        (item) => item.id === action.payload.id
      )

      if (existingItem) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...state, action.payload]
    }

    case 'INCREASE_QUANTITY':
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

    case 'DECREASE_QUANTITY':
      return state.flatMap((item) => {
        if (item.id !== action.payload.id) {
          return [item]
        }

        if (item.quantity <= 1) {
          return []
        }

        return [{ ...item, quantity: item.quantity - 1 }]
      })

    case 'REMOVE_ITEM':
      return state.filter(
        (item) => item.id !== action.payload.id
      )

    case 'CLEAR_CART':
      return []

    default:
      return state
  }
}
