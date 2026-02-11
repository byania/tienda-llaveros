import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col gap-10 pb-10">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full overflow-hidden bg-zinc-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10" />
        {/* Placeholder for Hero Image - use a nice gradient or placeholder for now */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1618401479427-c8ef9465fbe1?q=80&w=2643&auto=format&fit=crop')"
          }}
        />

        <div className="container relative z-20 flex h-full flex-col justify-center gap-4">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl drop-shadow-lg">
              Llaveros Únicos <br /> para Gente Única
            </h1>
            <p className="mt-4 max-w-xl text-lg text-zinc-100 drop-shadow-md">
              Descubre nuestra colección exclusiva de llaveros y colgantes artesanales.
              Diseños que cuentan tu historia.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="bg-white text-black hover:bg-zinc-200" asChild>
                <Link href="/products">Ver Colección</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white bg-transparent hover:bg-white/20 hover:text-white" asChild>
                <Link href="/about">Nuestra Historia</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section Placeholder */}
      <section className="container">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Destacados</h2>
          <Button variant="link" asChild>
            <Link href="/products">Ver todo &rarr;</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-6">
          {/* We will populate this with real data later */}
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="group relative overflow-hidden rounded-lg border bg-background transition-shadow hover:shadow-lg">
              <div className="aspect-square bg-zinc-100 relative">
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  Producto Destacado {i}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold">Llavero Estilo {i}</h3>
                <p className="text-sm text-muted-foreground">Colección 2024</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-bold">12.99€</span>
                  <Button size="sm" variant="secondary">Ver</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
