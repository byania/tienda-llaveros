import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { Product } from '@/lib/types'

// Define the request body type
interface CheckoutRequestBody {
    items: {
        id: string
        name: string
        price: number
        quantity: number
        image?: string
    }[]
}

export async function POST(req: Request) {
    try {
        const body: CheckoutRequestBody = await req.json()
        const { items } = body

        if (!items || items.length === 0) {
            return NextResponse.json({ error: 'No items in checkout' }, { status: 400 })
        }

        // Check if we are using the dummy key or no key (Mock Mode)
        const isMock = !process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('dummy')

        if (isMock) {
            console.log('Mock Mode: Simulating successful checkout')
            // Simulate a delay
            await new Promise(resolve => setTimeout(resolve, 1000))
            return NextResponse.json({
                url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/success?session_id=mock_session_${Date.now()}`
            })
        }

        // Create Stripe Checkout Session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: items.map((item) => ({
                price_data: {
                    currency: 'eur',
                    product_data: {
                        name: item.name,
                        images: item.image ? [item.image] : [],
                    },
                    unit_amount: Math.round(item.price * 100), // Stripe expects cents
                },
                quantity: item.quantity,
            })),
            mode: 'payment',
            success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/cart`, // Or back to checkout
        })

        return NextResponse.json({ url: session.url })
    } catch (err: any) {
        console.error('Stripe Checkout Error:', err)
        return NextResponse.json(
            { error: err.message || 'Internal Server Error' },
            { status: 500 }
        )
    }
}
