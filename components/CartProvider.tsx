'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type CartLine = {
  productId: string
  slug: string
  name: string
  sku: string
  unitPrice: number
  quantity: number
  stockQuantity: number
  imageUrl: string | null
}

export type CartItemInput = Omit<CartLine, 'quantity'>

type CartContextValue = {
  items: CartLine[]
  isReady: boolean
  itemCount: number
  subtotal: number
  storageError: string
  addItem: (product: CartItemInput, quantity?: number) => boolean
  setQuantity: (productId: string, quantity: number) => boolean
  removeItem: (productId: string) => void
}

const storageKey = 'applicare-shop-cart-v1'
const CartContext = createContext<CartContextValue | null>(null)

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isCartLine(value: unknown): value is CartLine {
  if (!isRecord(value)) return false
  return (
    typeof value.productId === 'string' &&
    typeof value.slug === 'string' &&
    typeof value.name === 'string' &&
    typeof value.sku === 'string' &&
    typeof value.unitPrice === 'number' &&
    Number.isFinite(value.unitPrice) &&
    typeof value.quantity === 'number' &&
    Number.isInteger(value.quantity) &&
    value.quantity > 0 &&
    typeof value.stockQuantity === 'number' &&
    Number.isInteger(value.stockQuantity) &&
    value.stockQuantity >= value.quantity &&
    (typeof value.imageUrl === 'string' || value.imageUrl === null)
  )
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [storageError, setStorageError] = useState('')
  const [restorationFailed, setRestorationFailed] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey)
      if (saved) {
        const parsed: unknown = JSON.parse(saved)
        if (!Array.isArray(parsed) || !parsed.every(isCartLine)) {
          throw new Error('Stored cart has an invalid format.')
        }
        setItems(parsed)
      }
    } catch (error) {
      console.error('Unable to restore the shopping cart', error)
      setStorageError('Your saved cart could not be restored on this device.')
      setRestorationFailed(true)
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated || (restorationFailed && items.length === 0)) return
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items))
      setStorageError('')
    } catch (error) {
      console.error('Unable to save the shopping cart', error)
      setStorageError('Your cart could not be saved on this device.')
    }
  }, [hydrated, items, restorationFailed])

  const addItem = useCallback(
    (product: CartItemInput, quantity = 1) => {
      if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        product.stockQuantity < 1 ||
        !Number.isFinite(product.unitPrice) ||
        product.unitPrice < 0
      ) {
        return false
      }

      const existing = items.find((item) => item.productId === product.productId)
      const nextQuantity = (existing?.quantity ?? 0) + quantity
      if (nextQuantity > product.stockQuantity) return false

      setItems((current) => {
        const currentItem = current.find((item) => item.productId === product.productId)
        const boundedQuantity = (currentItem?.quantity ?? 0) + quantity
        if (boundedQuantity > product.stockQuantity) return current

        const line: CartLine = { ...product, quantity: boundedQuantity }
        return currentItem
          ? current.map((item) => (item.productId === product.productId ? line : item))
          : [...current, line]
      })
      return true
    },
    [items],
  )

  const setQuantity = useCallback(
    (productId: string, quantity: number) => {
      const item = items.find((line) => line.productId === productId)
      if (!item || !Number.isInteger(quantity) || quantity < 1 || quantity > item.stockQuantity) {
        return false
      }
      setItems((current) =>
        current.map((line) => (line.productId === productId ? { ...line, quantity } : line)),
      )
      return true
    },
    [items],
  )

  const removeItem = useCallback((productId: string) => {
    setItems((current) => current.filter((item) => item.productId !== productId))
  }, [])

  const value = useMemo(
    () => ({
      items,
      isReady: hydrated,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
      storageError,
      addItem,
      setQuantity,
      removeItem,
    }),
    [items, hydrated, storageError, addItem, setQuantity, removeItem],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
