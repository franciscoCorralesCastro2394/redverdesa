
import imgWebp from "@/app/Componetes/productCard/webp.webp"
import Image from "next/image";

interface Props {
 nombre:string,
 precio:string,
 imgAlt:string
}

export const ProductCard = ({ nombre, precio, imgAlt }: Props) => {

    return (
        <article className="bg-green-50 dark:bg-gray-800 border border-green-200 dark:border-green-700 p-6 rounded-xl">
            <Image
                src={imgWebp}
                alt={imgAlt}
                width={480}
                height={320}
                className="rounded mb-4"
                />
            <h3 className="text-xl font-semibold mb-2">{nombre}</h3>
            <p className="text-green-700 dark:text-green-400 font-bold">{precio}</p>
        </article>
    )
}