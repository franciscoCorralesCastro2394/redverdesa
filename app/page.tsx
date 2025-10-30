import Image from "next/image";
import Link from "next/link"
import { NavBar } from "@/app/Componetes"

export default function Home() {
  return (
    <div>

      <NavBar />
      <main id="contenido" className="bg-white text-gray-800 dark:bg-gray-900 dark:text-gray-100">
        <section className="bg-green-50 dark:bg-green-900 py-16 border-b border-green-200 dark:border-green-800">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Reduce tu huella desde casa</h1>
            <p className="max-w-2xl mx-auto mb-8">
              RedVerde S.A. produce y comercializa empaques compostables, bolsas ecológicas, utensilios sostenibles
              y kits de limpieza sin plástico. También ofrecemos talleres virtuales sobre sostenibilidad doméstica.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="/productos" className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-medium">
                Ver catálogo
              </a>
              <a
                href="/noticias"
                className="bg-white border border-green-700 text-green-700 hover:bg-green-100 px-6 py-3 rounded-lg font-medium dark:bg-gray-800 dark:border-green-500 dark:text-green-400"
              >
                Consejos verdes
              </a>
            </div>
          </div>
        </section>

        {/* Sección destacados */}
        <section className="max-w-6xl mx-auto px-4 py-16" aria-labelledby="destacados">
          <h2 id="destacados" className="text-2xl font-semibold mb-8 text-center">
            Destacados
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <article className="bg-green-50 dark:bg-gray-800 border border-green-200 dark:border-green-700 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-2">Kit de limpieza sin plástico</h3>
              <p className="mb-4">Cepillos de bambú, paños reutilizables y detergente biodegradable.</p>
              <a href="/productos#kits" className="inline-block bg-green-700 text-white px-4 py-2 rounded-md">
                Ver detalles
              </a>
            </article>

            <article className="bg-green-50 dark:bg-gray-800 border border-green-200 dark:border-green-700 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-2">Empaques compostables</h3>
              <p className="mb-4">Alternativas a base de almidón con certificación de compostaje.</p>
              <a href="/productos#empaques" className="inline-block bg-green-700 text-white px-4 py-2 rounded-md">
                Explorar
              </a>
            </article>

            <article className="bg-green-50 dark:bg-gray-800 border border-green-200 dark:border-green-700 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-2">Taller: hogar cero residuos</h3>
              <p className="mb-4">Sesión virtual para principiantes. Cupo limitado.</p>
              <a href="/noticias#talleres" className="inline-block bg-green-700 text-white px-4 py-2 rounded-md">
                Inscribirme
              </a>
            </article>
          </div>
        </section>

      </main>

    </div>
  );
}
