'use client'

import { useEffect, Suspense } from 'react'
import { useCartStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { CheckCircle, Loader2 } from 'lucide-react'
import { useSearchParams } from 'next/navigation'

export const dynamic = 'force-dynamic'

function SuccessContent() {
    const clearCart = useCartStore((state) => state.clearCart)
    const searchParams = useSearchParams()
    const sessionId = searchParams.get('session_id')

    useEffect(() => {
        if (sessionId) {
            clearCart()
        }
    }, [sessionId, clearCart])

    return (
        <div className="container flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-6 rounded-full bg-green-100 p-6 text-green-600">
                <CheckCircle className="h-12 w-12" />
            </div>
            <h1 className="text-3xl font-bold">¡Pago Realizado con Éxito!</h1>
            <p className="mt-4 max-w-md text-muted-foreground">
                Gracias por tu compra. Te hemos enviado un email de confirmación (simulado).
                Tu pedido ha sido registrado.
            </p>
            {sessionId && (
                <p className="mt-2 text-xs text-muted-foreground bg-zinc-100 p-2 rounded">
                    Session ID: {sessionId.slice(0, 10)}...
                </p>
            )}
            <div className="mt-8">
                <Button asChild size="lg">
                    <Link href="/products">Volver a la Tienda</Link>
                </Button>
            </div>
        </div>
    )
}

export default function SuccessPage() {
    return (
        <Suspense fallback={<div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
            <SuccessContent />
        </Suspense>
    )
}
