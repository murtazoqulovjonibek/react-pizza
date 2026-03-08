export interface Pizza {
  id: string
  category: number
  sizes: number[]
  types: number[]
  imageUrl: string
  title: string
  price: number
  rating: number
}

export interface User {
  id: string
  email: string | null
  role: "admin" | "user"
}

export interface CartItem {
  id: string
  title: string
  imageUrl: string
  price: number
  quantity: number
  sizes: number
  types: number
}

type OrderStatus =
  | "pending"
  | "processing"
  | "delivered"
  | "cancelled"

export interface OrderItem {
  id: string
  title: string
  sizes: number
  quantity: number
  price: number
}

export interface Order {
  id: string
  customer: {
    name: string
    address: string
    phone: string
  }
  items: OrderItem[]
  totalPrice: number
  status: OrderStatus
  createdAt: string
}