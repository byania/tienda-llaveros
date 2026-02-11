'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/lib/store'
import { formatCurrency } from '@/lib/utils'
import { ShoppingCart } from 'lucide-react'

export function ProductCard({ product }: { product: Product }) {
    const addItem = useCartStore((state) => state.addItem)

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault()
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.images[0]
        })
    }

    return (
        <div className="group h-full overflow-hidden rounded-lg border bg-background transition-all hover:shadow-md flex flex-col">
            <Link href={`/products/${product.slug}`} className="relative aspect-square overflow-hidden bg-zinc-100 block">
                {product.images[0] ? (
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                        No Image
                    </div>
                )}
            </Link>
            <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                    <Link href={`/products/${product.slug}`}>
                        <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
                            {product.name}
                        </h3>
                    </Link>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                        {product.description}
                    </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold">{formatCurrency(product.price)}</span>
                    <Button size="sm" onClick={handleAddToCart}>
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Añadir
                    </Button>
                </div>
            </div>
        </div>
    )
}
