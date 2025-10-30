import { NavBar,ProductCard } from "@/app/Componetes"

export default function Productos() {
    return (
        <div>

            <NavBar />
            <main className="bg-white text-gray-800 dark:bg-gray-900 dark:text-gray-100">
                <section className="max-w-6xl mx-auto px-4 py-16">
                    <h1 className="text-3xl font-bold mb-6">Catálogo de productos</h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-10">Todos los precios son informativos. Contáctanos para cotizaciones y disponibilidad.</p>

                    <section id="empaques" className="mb-12">
                        <h2 className="text-2xl font-semibold mb-4">Empaques compostables</h2>
                        <div className="grid sm:grid-cols-2 gap-8">
                            <ProductCard nombre="Bolsa compostable 10L" precio="₡2 500" imgAlt="Bolsa compostable de 10 litros color verde" />
                            <ProductCard nombre="Film compostable" precio="₡3 900" imgAlt="Rollo de film compostable para cocina" />
                        </div>
                    </section>

                    <section id="utensilios" className="mb-12">
                        <h2 className="text-2xl font-semibold mb-4">Utensilios sostenibles</h2>
                        <div className="grid sm:grid-cols-2 gap-8">
                            <ProductCard nombre="Juego de cubiertos de bambú" precio="₡4 200" imgAlt="Juego de cubiertos de bambú en estuche reutilizable" />
                            <ProductCard nombre="Botella reutilizable 750ml" precio="₡8 900" imgAlt="Botella reutilizable de acero inoxidable" />
                        </div>
                    </section>

                    <section id="kits">
                        <h2 className="text-2xl font-semibold mb-4">Kits de limpieza sin plástico</h2>
                        <div className="grid sm:grid-cols-2 gap-8">
                            <ProductCard nombre="Kit básico" precio="₡7 500" imgAlt="Kit de limpieza sin plástico con cepillo y paños" />
                            <ProductCard nombre="Kit familiar" precio="₡12 900" imgAlt="Kit familiar de limpieza con múltiples cepillos" />
                        </div>
                    </section>
                </section>
            </main>

        </div>
    );
}



