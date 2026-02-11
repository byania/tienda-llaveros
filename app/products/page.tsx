import { ProductCard } from '@/components/shop/product-card'
import { products } from '@/lib/placeholder-data'

export const metadata = {
    title: 'Productos | Tienda Lázaro',
    description: 'Explora nuestra colección de llaveros y colgantes únicos.',
}

export default function ProductsPage() {
    return (
        <div className="container py-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Nuestra Colección</h1>
                    <p className="text-muted-foreground mt-2">
                        Encuentra el detalle perfecto para ti o para regalar.
                    </p>
                </div>
                {/* Filters could go here */}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}
