import React from 'react';

const Contacto = () => {
    return (
        <section id="contacto" className="bg-gray-50 py-16">
            <div className="container mx-auto px-5">
                {/* Título */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Contáctanos</h2>
                    <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                        ¿Tienes dudas o quieres reservar? Completa el formulario o comunícate con nosotros directamente.
                    </p>
                </div>

                {/* Grid principal */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* Formulario */}
                    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Nombre completo</label>
                                <input
                                    type="text"
                                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-400 outline-none"
                                    placeholder="Tu nombre"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
                                <input
                                    type="email"
                                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-400 outline-none"
                                    placeholder="correo@ejemplo.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Teléfono</label>
                                <input
                                    type="tel"
                                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-400 outline-none"
                                    placeholder="+54 9 11 2345 6789"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Mensaje</label>
                                <textarea
                                    rows="4"
                                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-400 outline-none"
                                    placeholder="Escribe tu mensaje aquí..."
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition"
                            >
                                Enviar mensaje
                            </button>
                        </form>
                    </div>

                    {/* Información y mapa */}
                    <div className="flex flex-col justify-between">
                        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-6">
                            <h3 className="text-xl font-semibold mb-4">Información de contacto</h3>
                            <ul className="space-y-3 text-gray-700">
                                <li><i className="bi bi-geo-alt-fill text-amber-500 mr-2"></i> Av. Siempre Viva 123, Ciudad</li>
                                <li><i className="bi bi-telephone-fill text-amber-500 mr-2"></i> +54 9 11 2345 6789</li>
                                <li><i className="bi bi-envelope-fill text-amber-500 mr-2"></i> contacto@hotelmajestic.com</li>
                            </ul>
                        </div>

                        <div className="w-full h-64 rounded-xl overflow-hidden shadow-lg">
                            {/* Google Maps iframe */}
                            <iframe
                                className="w-full h-full"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.7963950681846!2d-58.381559184770634!3d-34.603684880459804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccac6c8c9a6d9%3A0x2d6c2e68132f0f77!2sBuenos%20Aires!5e0!3m2!1ses!2sar!4v1693920123456"
                                allowFullScreen=""
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contacto;