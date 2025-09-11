import { Description, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';


const ModalRegistro = ({ isOpen, setIsOpen }) => {
      const [mode, setMode] = useState('register'); // 'register' o 'login'
    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
                        {/* Fondo oscuro */}
                        <div className="fixed inset-0 bg-black/80" aria-hidden="true" />

                        {/* Contenedor centrado */}
                        <div className="fixed inset-0 flex items-center justify-center p-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 40 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 40 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                            >
                                <DialogPanel className="w-full max-w-md rounded-xl bg-white p-4 sm:p-6 shadow-2xl">
                                    <DialogTitle className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                                        {mode === 'register' ? 'Registro de usuario' : 'Iniciar sesión'}
                                    </DialogTitle>
                                    <Description className="mb-4 text-gray-600">
                                        {mode === 'register'
                                            ? 'Crea tu cuenta para acceder a todos los beneficios.'
                                            : 'Ingresa con tu cuenta para continuar.'}
                                    </Description>

                                    <AnimatePresence mode="wait" initial={false}>
                                        <motion.form
                                            key={mode}
                                            className="space-y-3"
                                            initial={{ opacity: 0, x: 40 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -40 }}
                                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                                        >
                                            {mode === 'register' && (
                                                <div>
                                                    <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                                                        Nombre completo
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 
                                                        focus:ring-amber-400"
                                                        placeholder="Tu nombre"
                                                    />
                                                </div>
                                            )}
                                            <div>
                                                <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                                                    Correo electrónico
                                                </label>
                                                <input
                                                    type="email"
                                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-
                                                    amber-400"
                                                    placeholder="correo@ejemplo.com"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                                                    Contraseña
                                                </label>
                                                <input
                                                    type="password"
                                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-
                                                    amber-400"
                                                    placeholder="Contraseña"
                                                />
                                            </div>
                                            {mode === 'register' && (
                                                <div>
                                                    <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                                                        Confirmar contraseña
                                                    </label>
                                                    <input
                                                        type="password"
                                                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 
                                                        focus:ring-amber-400"
                                                        placeholder="Repite tu contraseña"
                                                    />
                                                </div>
                                            )}

                                            <button
                                                type="submit"
                                                className="w-full py-2 mt-2 rounded-lg bg-black text-white font-semibold hover:bg-gray-600 
                                                transition text-lg flex items-center justify-center gap-2"
                                            >
                                                {mode === 'register' ? 'Registrarme' : 'Iniciar sesión'}
                                            </button>
                                        </motion.form>
                                    </AnimatePresence>

                                    <div className="flex flex-col gap-2 mt-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setMode(mode === 'register' ? 'login' : 'register')
                                            }
                                            className="w-full py-2 rounded-lg bg-amber-500 text-white font-semibold hover:bg-gray-600 
                                            transition text-lg flex items-center justify-center gap-2"
                                        >
                                            {mode === 'register'
                                                ? 'Ya tengo cuenta'
                                                : 'Crear una cuenta'}
                                        </button>
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="w-full py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                </DialogPanel>
                            </motion.div>
                        </div>
                    </Dialog>
                )}
            </AnimatePresence>
        </>
    );
};

export default ModalRegistro;