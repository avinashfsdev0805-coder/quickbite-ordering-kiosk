
import type { MenuItem } from '../types/menuItem'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

const MENU_ITEMS_URL = `${API_BASE_URL}/menu-items`

export async function getMenuItems(): Promise<MenuItem[]> {
  const response = await fetch(MENU_ITEMS_URL)

  if (!response.ok) {
    throw new Error('Failed to fetch menu items')
  }

  const menuItems: MenuItem[] = await response.json()

  return menuItems
}
