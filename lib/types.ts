export interface Product {
    id: string
    name: string
    description: string
    price: number
    images: string[]
    category: string
    stock: number
    slug: string
    features?: string[]
}

export interface Category {
    id: string
    name: string
    slug: string
}

export interface Order {
    id: string
    createdAt: string
    total: number
    status: 'pending' | 'paid' | 'shipped' | 'delivered'
    items: OrderItem[]
}

export interface OrderItem {
    id: string
    productId: string
    quantity: number
    price: number
}
