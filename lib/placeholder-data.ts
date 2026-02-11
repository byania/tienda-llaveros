import { Product } from './types'

export const products: Product[] = [
    {
        id: '1',
        name: 'Llavero Corazón de Cuero',
        description: 'Llavero artesanal hecho de cuero genuino con forma de corazón. Ideal para regalar.',
        price: 12.99,
        images: ['https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=2574&auto=format&fit=crop'],
        category: 'llaveros',
        stock: 10,
        slug: 'llavero-corazon-cuero',
        features: ['Cuero 100% genuino', 'Herrajes de acero inoxidable', 'Hecho a mano']
    },
    {
        id: '2',
        name: 'Colgante Árbol de la Vida',
        description: 'Colgante plateado con diseño del Árbol de la Vida. Incluye cadena de plata.',
        price: 24.50,
        images: ['https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=2574&auto=format&fit=crop'],
        category: 'colgantes',
        stock: 5,
        slug: 'colgante-arbol-vida',
        features: ['Plata de ley 925', 'Diseño exclusivo', 'Cadena incluida']
    },
    {
        id: '3',
        name: 'Llavero Personalizado Inicial',
        description: 'Llavero de resina con tu inicial y flores secas encapsuladas.',
        price: 15.00,
        images: ['https://images.unsplash.com/photo-1627161684458-a62d105165ef?q=80&w=2670&auto=format&fit=crop'],
        category: 'llaveros',
        stock: 20,
        slug: 'llavero-resina-inicial',
        features: ['Resina epoxi de alta calidad', 'Flores naturales', 'Personalizable']
    },
    {
        id: '4',
        name: 'Llavero Macramé Boho',
        description: 'Llavero tejido en macramé con hilos de algodón orgánico. Estilo bohemio.',
        price: 9.99,
        images: ['https://images.unsplash.com/photo-1616594026783-4a6c62c9381e?q=80&w=2670&auto=format&fit=crop'],
        category: 'llaveros',
        stock: 15,
        slug: 'llavero-macrame-boho',
        features: ['Algodón orgánico', 'Varios colores', 'Mosquetón resistente']
    }
]
