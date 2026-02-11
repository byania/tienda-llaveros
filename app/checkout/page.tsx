'use client'

import { useCartStore } from '@/lib/store'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'

export default function CheckoutPage() {
    const { items, total } = useCartStore()
    const [loading, setLoading] = useState(false)

    const handleCheckout = async () => {
        setLoading(true)
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ items }),
            })

            const data = await response.json()

            if (data.url) {
                window.location.href = data.url
            } else {
                console.error('Checkout error:', data.error)
                alert('Error initiating checkout. Check console.')
            }
        } catch (error) {
            console.error('Network error:', error)
            alert('Network error. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    if (items.length === 0) {
        return (
            <div className="container py-20 text-center">
                <h1 className="text-2xl font-bold">Tu carrito está vacío</h1>
                <p className="mt-4 text-muted-foreground">Añade algunos productos para continuar.</p>
            </div>
        )
    }

    return (
        <div className="container py-10 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Resumen del Pedido</h1>

            <div className="grid gap-8 md:grid-cols-3">
                {/* Items List */}
                <div className="md:col-span-2 space-y-4">
                    <div className="rounded-lg border bg-card p-6 shadow-sm">
                        {items.map((item) => (
                            <div key={item.id} className="flex gap-4 mb-6 last:mb-0">
                                <div className="relative h-20 w-20 overflow-hidden rounded-md border flex-shrink-0">
                                    {item.image && (
                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold">{item.name}</h3>
                                    <p className="text-sm text-muted-foreground">Cantidad: {item.quantity}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium">{formatCurrency(item.price * item.quantity)}</p>
                                    <p className="text-xs text-muted-foreground">{formatCurrency(item.price)} / ud</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Order Summary */}
                <div className="md:col-span-1">
                    <div className="sticky top-24 rounded-lg border bg-card p-6 shadow-sm">
                        <h2 className="text-lg font-semibold mb-4">Total</h2>
                        <div className="flex justify-between mb-2">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span>{formatCurrency(total)}</span>
                        </div>
                        <div className="flex justify-between mb-4">
                            <span className="text-muted-foreground">Envío</span>
                            <span className="text-green-600">Gratis</span>
                        </div>
                        <div className="border-t pt-4 mb-6">
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>{formatCurrency(total)}</span>
                            </div>
                        </div>

                        <Button className="w-full" size="lg" onClick={handleCheckout} disabled={loading}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Pagar con Stripe
                        </Button>
                        <p className="mt-4 text-xs text-center text-muted-foreground">
                            Pagos procesados de forma segura por Stripe.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
