import { NavBar } from "@/app/Componetes"

export default function Institucion() {
  return (
    <div>

      <NavBar />

      <main className="bg-white text-gray-800 dark:bg-gray-900 dark:text-gray-100">
        <section className="max-w-5xl mx-auto px-4 py-16">
          <h1 className="text-3xl font-bold mb-6">Información institucional</h1>
          <p className="mb-6">
            <strong>RedVerde S.A.</strong> es una empresa costarricense dedicada a la producción y comercialización de productos reutilizables y biodegradables para el hogar. Nuestro objetivo es reducir la huella ambiental de los hogares costarricenses promoviendo un estilo de vida responsable.
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-2">Misión</h2>
            <p>Facilitar la transición hacia hábitos de consumo sostenibles mediante productos accesibles, de alta calidad y bajo impacto.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-2">Visión</h2>
            <p>Ser referentes en sostenibilidad doméstica en Centroamérica, impulsando la economía circular y la educación ambiental.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-2">Valores</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>Transparencia y trazabilidad</li>
              <li>Diseño para la durabilidad</li>
              <li>Educación y comunidad</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-2">Compromisos de sostenibilidad digital</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>Tipografías del sistema (sin descargas externas).</li>
              <li>Imágenes optimizadas y con atributo <code>loading="lazy"</code>.</li>
              <li>JavaScript mínimo y diferido; soporte a <code>prefers-reduced-motion</code>.</li>
              <li>Contraste y foco visibles (WCAG 2.2 AA).</li>
            </ul>
          </section>
        </section>
      </main>
    </div>
  );
}




