'use client'

import Link from 'next/link'
import { ShoppingBag, Menu } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Check, ChevronsUpDown } from 'lucide-react' // Wait, not needed yet
import { Badge } from '@/components/ui/badge'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { CartSheet } from '@/components/shop/cart-sheet'
import { useState, useEffect } from 'react'

export function Header() {
    const cartCount = useCartStore((state) => state.count)
    const [mounted, setMounted] = useState(false)

    // Prevent hydration mismatch for persisted store
    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-6 md:gap-10">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-xl font-bold tracking-tight">TIENDA LÁZARO</span>
                    </Link>
                    <nav className="hidden md:flex gap-6">
                        <Link
                            href="/products"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            Productos
                        </Link>
                        <Link
                            href="/about"
                            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                            Sobre Nosotros
                        </Link>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="relative" aria-label="Open cart">
                                <ShoppingBag className="h-5 w-5" />
                                {mounted && cartCount > 0 && (
                                    <Badge
                                        variant="destructive"
                                        className="absolute -right-1 -top-1 h-5 w-5 justify-center rounded-full p-0 text-[10px]"
                                    >
                                        {cartCount}
                                    </Badge>
                                )}
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <CartSheet />
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    )
}
