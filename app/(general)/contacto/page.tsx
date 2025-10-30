
import { NavBar } from "@/app/Componetes"


export default function Contacto() {
    return (
        <div>
            <NavBar />
            <main className="bg-white text-gray-800 dark:bg-gray-900 dark:text-gray-100">
                <section className="max-w-3xl mx-auto px-4 py-16">
                    <h1 className="text-3xl font-bold mb-6">Contacto</h1>
                    <p className="mb-6">Escríbenos para cotizaciones, alianzas o consultas sobre talleres virtuales.</p>

                    <form className="space-y-6" aria-describedby="live">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="nombre" className="block font-semibold mb-1">Nombre completo <span className="text-red-600">*</span></label>
                                <input id="nombre" type="text" className="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-800" required />
                            </div>
                            <div>
                                <label htmlFor="correo" className="block font-semibold mb-1">Correo electrónico <span className="text-red-600">*</span></label>
                                <input id="correo" type="email" className="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-800" required />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="mensaje" className="block font-semibold mb-1">Mensaje <span className="text-red-600">*</span></label>
                            <textarea id="mensaje" className="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-800" required></textarea>
                        </div>

                        <label className="flex items-center gap-2">
                            <input type="checkbox" id="consentimiento" className="accent-green-700" required />
                            <span>Autorizo el uso de mis datos para responder mi consulta.</span>
                        </label>

                        <button type="submit" className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg font-medium">
                            Enviar
                        </button>

                        <div id="live" className="sr-only" aria-live="polite"></div>
                    </form>
                </section>
            </main>

        </div>

    );
}
