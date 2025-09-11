import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import "../../style/MenuNav.css"

import ModalRegistro from "../sections/ModalRegistro";

const MenuNav = () => {

    const [open, setOpen] = useState(false)
    // Estado para controlar el modal de registro
    let [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="text-gray-200 fixed w-full z-30  menuNav bg-[#191919]">
            <div className="container mx-auto flex gap-8 items-center p-4">
                <div className="flex-1 flex items-center gap-8">
                    {/* Logo */}
                    <a href="#" className="text-xl pb-1 font-bold">Gran vista</a>
                    {/* Menú desktop */}
                    <ul className="hidden md:flex gap-6">
                        <li><a href="/" className="hover:text-white">Inicio</a></li>
                        <li><a href="/nosotros" className="hover:text-white">Nosotros</a></li>
                        <li><a href="/contacto" className="hover:text-white">Contacto</a></li>
                    </ul>
                </div>
                <div className="hidden md:flex items-center gap-4 text-gray-300">
                    <button onClick={() => setIsOpen(true)} 
                    className="text-white px-4 py-2 bg-gray-600 rounded hover:bg-black hover:cursor-pointer
                     hover:text-white hover:transition-ease-in-out duration-400">
                        Acceder
                    </button>
                </div>
                {/* Botón hamburguesa */}
                <button
                    className="md:hidden"
                    onClick={() => setOpen(!open)}
                >
                    {open ? (
                        // Icono cerrar (X)
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    ) : (
                        // Icono hamburguesa
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 
                            18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Menú mobile con animación */}
            <AnimatePresence>
                {open && (
                    <motion.ul
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-full left-0 w-full md:hidden flex flex-col gap-4 bg-[#191919] p-4  
                        shadow-lg"
                    >
                        <li><a href="#" className="hover:text-gray-400">Inicio</a></li>
                        <li><a href="#" className="hover:text-gray-400">Servicios</a></li>
                        <li><a href="#" className="hover:text-gray-400">Contacto</a></li>
                        <li className="border-t border-gray-700 mt-2 pt-2 flex flex-col gap-2">
                            <a href="#" className="hover:text-gray-400">Iniciar sesión</a>
                            <button onClick={() => setIsOpen(true)} className="hover:text-gray-400 self-start text-left">Registrarse</button>
                        </li>
                    </motion.ul>
                )}
            </AnimatePresence>
            <ModalRegistro isOpen={isOpen} setIsOpen={setIsOpen} />
        </nav>
    );
};

export default MenuNav;