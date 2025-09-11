import React from 'react';

const Nosotros = () => {
    return (
        <div className="text-gray-800">
            <section
                className="relative h-[550px] flex items-center justify-center bg-cover bg-center text-white">
                <div className="bg-black/50 relative inset-0"></div>
                <img src="https://images.pexels.com/photos/2291636/pexels-photo-2291636.jpeg" alt="hotel" 
                className='w-full h-full object-cover' />
                <div className="absolute z-10 text-center bg-black/50 h-full w-full flex flex-col justify-center items-center px-5">
                    <h1 className="text-5xl md:text-8xl font-bold">Gran vista Hotel</h1>
                    <p className="mt-4 text-lg">
                        Hospitalidad y confort en cada detalle
                    </p>
                </div>
            </section>
            <section >
                <div className="container mx-auto px-5 py-18 grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    <img
                        src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg"
                        alt="Hotel historia"
                        className="rounded-xl shadow-lg"
                    />
                    <div>
                        <h2 className="text-3xl font-bold mb-4">Nuestra Historia</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Desde 1998, el <span className="font-semibold">Gran Vista Hotel</span> ha recibido a miles de
                            huéspedes de todo el mundo. Nuestro compromiso es brindar experiencias
                            únicas combinando confort, lujo y atención personalizada.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            A lo largo de los años hemos evolucionado, adaptándonos a las nuevas
                            tendencias del turismo sin perder nuestra esencia: la calidez en el trato
                            y la excelencia en el servicio. Gracias a esto, nos hemos consolidado como
                            uno de los hoteles más reconocidos de la región.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Hoy contamos con modernas instalaciones, áreas diseñadas para el descanso
                            y el disfrute, además de un equipo humano altamente capacitado que está
                            disponible las 24 horas para garantizar que cada estancia sea inolvidable.
                            Para nosotros, cada huésped es parte de nuestra gran familia.
                        </p>
                    </div>
                </div>
            </section>
            <section className="py-12 md:py-20">
                <div className="container mx-auto px-3 md:px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 text-center">
                    <div className="p-8 md:p-12 bg-gray-200 shadow-[0_4px_10px_rgba(0,0,0,0.10)] rounded-2xl border border-gray-100">
                        <i className="bi bi-bullseye text-4xl md:text-5xl text-gray-600"></i>
                        <h3 className="text-lg md:text-xl font-semibold mt-3 md:mt-4">Misión</h3>
                        <p className="text-gray-600 mt-2 text-sm md:text-base">
                            Brindar a nuestros huéspedes una experiencia única de hospitalidad, confort y atención
                            personalizada, superando sus expectativas en cada visita
                        </p>
                    </div>
                    <div className="p-8 md:p-12 bg-gray-200 shadow-[0_4px_10px_rgba(0,0,0,0.10)] rounded-2xl border border-gray-100">
                        <i className="bi bi-eye text-4xl md:text-5xl text-gray-600"></i>
                        <h3 className="text-lg md:text-xl font-semibold mt-3 md:mt-4">Visión</h3>
                        <p className="text-gray-600 mt-2 text-sm md:text-base">
                            Ser reconocidos como el hotel más prestigioso de la región, referente en innovación, calidad
                            de servicio y compromiso con el bienestar de nuestros huéspedes y colaboradores.
                        </p>
                    </div>
                    <div className="p-8 md:p-12 bg-gray-200 shadow-[0_4px_10px_rgba(0,0,0,0.10)] rounded-2xl border border-gray-100">
                        <i className="bi bi-star text-4xl md:text-5xl text-gray-600"></i>
                        <h3 className="text-lg md:text-xl font-semibold mt-3 md:mt-4">Valores</h3>
                        <p className="text-gray-600 mt-2 text-sm md:text-base">
                            Excelencia en cada detalle, hospitalidad genuina, compromiso con la satisfacción del cliente,
                            respeto por las personas y el entorno, y pasión por el servicio.
                        </p>
                    </div>
                </div>
            </section>
            <section className="container mx-auto px-3 md:px-5 py-8 md:py-12 text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">Nuestras Instalaciones</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
                    <div className="p-4 md:p-6 bg-gray-200 shadow-[0_4px_10px_rgba(0,0,0,0.10)] rounded-2xl">
                        <i className="bi bi-water text-2xl md:text-3xl text-gray-400"></i>
                        <p className="mt-2 font-semibold text-sm md:text-base">Piscina</p>
                    </div>
                    <div className="p-4 md:p-6 bg-gray-200 shadow-[0_4px_10px_rgba(0,0,0,0.10)] rounded-2xl">
                        <i className="bi bi-cup-hot text-2xl md:text-3xl text-gray-400"></i>
                        <p className="mt-2 font-semibold text-sm md:text-base">Restaurante</p>
                    </div>
                    <div className="p-4 md:p-6 bg-gray-200 shadow-[0_4px_10px_rgba(0,0,0,0.10)] rounded-2xl">
                        <i className="bi bi-heart-pulse text-2xl md:text-3xl text-gray-400"></i>
                        <p className="mt-2 font-semibold text-sm md:text-base">Spa & Wellness</p>
                    </div>
                    <div className="p-4 md:p-6 bg-gray-200 shadow-[0_4px_10px_rgba(0,0,0,0.10)] rounded-2xl">
                        <i className="bi bi-bicycle text-2xl md:text-3xl text-gray-400"></i>
                        <p className="mt-2 font-semibold text-sm md:text-base">Gimnasio</p>
                    </div>
                </div>
            </section>
            <section className="py-8 md:py-12">
                <div className="container mx-auto px-3 md:px-5 text-center mt-6">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">Lo que dicen nuestros huéspedes</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-3 md:pt-5">
                        <div className="p-4 md:p-6 bg-gray-200 rounded-xl shadow-lg">
                            <p className="text-gray-600 italic text-sm md:text-base">
                                “Una experiencia inolvidable, el personal fue muy atento y las
                                instalaciones impecables.”
                            </p>
                            <p className="mt-3 md:mt-4 font-semibold">- Laura M.</p>
                        </div>
                        <div className="p-4 md:p-6 bg-gray-200 rounded-xl shadow-lg">
                            <p className="text-gray-600 italic text-sm md:text-base">
                                “El mejor hotel en el que he estado. Comida deliciosa y
                                ubicación perfecta.”
                            </p>
                            <p className="mt-3 md:mt-4 font-semibold">- Carlos R.</p>
                        </div>
                        <div className="p-4 md:p-6 bg-gray-200 rounded-xl shadow-lg">
                            <p className="text-gray-600 italic text-sm md:text-base">
                                “Spa increíble y habitaciones súper cómodas. Volveré sin
                                dudarlo.”
                            </p>
                            <p className="mt-3 md:mt-4 font-semibold">- Sofía G.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="text-white text-center rounded-xl container mx-auto mt-8 md:mt-10 relative h-[220px] md:h-[400px]">
                    <img
                        src="https://images.pexels.com/photos/2287523/pexels-photo-2287523.jpeg"
                        alt="hotel"
                        className="w-full h-[220px] md:h-[400px] object-cover rounded-xl shadow-lg absolute inset-0"
                    />
                    <div className="absolute top-0 left-0 w-full h-full text-white bg-black/50 flex flex-col justify-center items-center px-3 
                    md:px-5">
                        <h2 className="text-2xl md:text-5xl font-bold mb-2 md:mb-4">Vive la experiencia Majestic</h2>
                        <p className="mb-4 md:mb-6 text-sm md:text-base">
                            Reserva hoy y disfruta de una estadía única con nosotros
                        </p>
                        <a
                            href="/reservar"
                            className="bg-black text-white px-4 md:px-6 py-2 md:py-3 rounded-md font-semibold hover:bg-gray-600 transition 
                            text-sm md:text-base"
                        >
                            Reservar Ahora
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Nosotros;