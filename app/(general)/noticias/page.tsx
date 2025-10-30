import { NavBar } from "@/app/Componetes"
import Link from "next/link"

export default function Noticias() {
    return (
        <div>

            <NavBar />

            <main className="bg-white text-gray-800 dark:bg-gray-900 dark:text-gray-100">
                <section className="max-w-6xl mx-auto px-4 py-16">
                    <h1 className="text-3xl font-bold mb-8">Noticias y consejos verdes</h1>

                    <section className="mb-10">
                        <h2 className="text-2xl font-semibold mb-4">Consejos rápidos</h2>
                        <ul className="list-disc ml-6 space-y-1">
                            <li>Compra a granel y lleva tus propias bolsas reutilizables.</li>
                            <li>Prefiere productos duraderos y reparables.</li>
                            <li>Evita envases de un solo uso; elige alternativas compostables.</li>
                        </ul>
                    </section>

                    <section id="talleres" className="mb-10">
                        <h2 className="text-2xl font-semibold mb-4">Talleres virtuales</h2>
                        <article className="bg-green-50 dark:bg-gray-800 border border-green-200 dark:border-green-700 p-6 rounded-xl">
                            <h3 className="text-xl font-bold mb-2">Hogar cero residuos (nivel inicial)</h3>
                            <p className="mb-4">Aprende a reducir desechos con acciones prácticas en la cocina y lavandería.</p>
                            <a href="/contacto" className="inline-block bg-green-700 text-white px-4 py-2 rounded-md">
                                Solicitar inscripción
                            </a>
                        </article>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Artículos</h2>
                        <div className="space-y-4">
                            <article>
                                <h3 className="text-lg font-semibold">Cómo empezar con la limpieza sin plástico</h3>
                                <p>Reemplaza gradualmente los productos convencionales por alternativas reutilizables y biodegradables.</p>
                                <Link href={"https://www.esturirafi.com/2025/07/limpieza-sin-plastico-guia-practica-y-productos-ecologicos-para-el-hogar.html"}className="mr-4" >{"Leer Más"}</Link>
                            </article>
                            <article>
                                <h3 className="text-lg font-semibold">Guía rápida de compostaje en casa</h3>
                                <p>Separa residuos orgánicos, controla humedad y ventilación, y evita restos de origen animal.</p>
                                <Link href={"https://www.fao.org/4/i3388s/i3388s.pdf"}className="mr-4" >{"Leer Más"}</Link>
                            </article>
                        </div>
                    </section>
                </section>
            </main>
        </div>
    );
}




