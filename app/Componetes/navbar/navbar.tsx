import Link from "next/link"
import { HomeIcon } from '@primer/octicons-react';
//import { ActiveLink } from "../active-link/ActiveLink";

const navItems = [
    { path: '/institucion', text: 'Institucional' },
    { path: '/productos', text: 'Productos' },
    { path: '/noticias', text: 'Noticias verdes' },
    { path: '/contacto', text: 'Contacto' }
]

export const NavBar = () => {

    return (
        <nav className="flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded">

            <Link href={'/'} className="flex items-center">
                <HomeIcon className="mr-2"></HomeIcon>
                <span>Home Page</span>
            </Link>

            <div className="flex flex-1"></div>
            {
                navItems.map(navItem => (
                    //<ActiveLink key={navItem.path} {...navItem}/>
                    <Link key={navItem.path} href={navItem.path}
                            className="mr-4" >
                        {navItem.text}
                    </Link>
                ))
            }
        </nav>
    )
}