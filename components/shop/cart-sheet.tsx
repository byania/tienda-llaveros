'use client'

import { useCartStore } from '@/lib/store'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Plus, Minus } from 'lucide-react'
import { useEffect, useState } from 'react'

export function CartSheet() {
    const { items, removeItem, updateQuantity, total } = useCartStore()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto py-6">
                <div className="flex items-start justify-between">
                    <h2 className="text-lg font-semibold">Tu Carrito</h2>
                </div>
                <div className="mt-8 space-y-4">
                    {items.length === 0 ? (
                        <div className="text-center text-muted-foreground">
                            <p>Tu carrito está vacío.</p>
                            <Button asChild variant="link" className="mt-2">
                                <Link href="/products">Ver productos</Link>
                            </Button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-4">
                                <div className="relative h-16 w-16 overflow-hidden rounded-md border">
                                    {item.image ? (
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-secondary">
                                            <span className="text-xs text-muted-foreground">No img</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-1 flex-col justify-between">
                                    <div className="flex justify-between">
                                        <h3 className="text-sm font-medium">{item.name}</h3>
                                        <p className="text-sm font-medium">
                                            {formatCurrency(item.price * item.quantity)}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="h-6 w-6"
                                                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                                aria-label={`Disminuir cantidad de ${item.name}`}
                                            >
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="w-4 text-center">{item.quantity}</span>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="h-6 w-6"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                aria-label={`Aumentar cantidad de ${item.name}`}
                                            >
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6 text-muted-foreground hover:text-destructive"
                                            onClick={() => removeItem(item.id)}
                                            aria-label={`Eliminar ${item.name} del carrito`}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            {items.length > 0 && (
                <div className="border-t pt-4">
                    <div className="flex justify-between py-2 text-base font-medium">
                        <p>Total</p>
                        <p>{formatCurrency(total)}</p>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        Envío e impuestos calculados en el checkout.
                    </p>
                    <div className="mt-6">
                        <Button className="w-full" asChild>
                            <Link href="/checkout">Checkout</Link>
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}
