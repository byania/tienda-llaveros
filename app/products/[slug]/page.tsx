import { products } from '@/lib/placeholder-data'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { AddToCartButton } from '@/components/shop/add-to-cart-button'
import { formatCurrency } from '@/lib/utils'
import { Check } from 'lucide-react'

// Since AddToCartButton needs client interaction, we'll create a small client component for it,
// or just make this page a client component? Better to keep page server-side if possible.
// I'll update ProductCard to export AddToCartButton or creates a new one.

// Let's create `components/shop/add-to-cart-button.tsx` first?
// Or I can just make this page 'use client' for now to keep it simple, 
// as logic is minimal. Or better, create a client component just for the action.

export async function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }))
}

export default async function ProductPage(props: { params: Promise<{ slug: string }> }) {
    // Await params in newer Next.js versions (v15+), props.params is a Promise.
    // The user's package.json said next: "16.1.6". OK, params must be awaited.
    // Wait, I can't await in component body unless it's an async component (Server Component).
    // Yes, Server Components can set async.

    // Actually, I need to resolve params.
    const params = await props.params;

    const product = products.find((p) => p.slug === params.slug)

    if (!product) {
        notFound()
    }

    return (
        <div className="container py-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-16">
                {/* Images */}
                <div className="relative aspect-square overflow-hidden rounded-lg border bg-zinc-100">
                    {product.images[0] ? (
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                            No Image
                        </div>
                    )}
                </div>

                {/* Details */}
                <div className="flex flex-col justify-center">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold tracking-tight text-balance">{product.name}</h1>
                        <p className="mt-2 text-2xl font-semibold">{formatCurrency(product.price)}</p>
                    </div>

                    <div className="mb-6">
                        <h3 className="text-sm font-medium text-muted-foreground">Descripción</h3>
                        <p className="mt-2 text-base leading-relaxed text-zinc-700">
                            {product.description}
                        </p>
                    </div>

                    {product.features && (
                        <div className="mb-8">
                            <h3 className="text-sm font-medium text-muted-foreground">Características</h3>
                            <ul className="mt-2 space-y-2">
                                {product.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <Check className="h-4 w-4 text-primary" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="mt-8">
                        <AddToCartButton product={product} />
                    </div>
                </div>
            </div>
        </div>
    )
}
