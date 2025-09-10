import React from 'react';

const Nosotros = () => {
    return (
        <div className="text-gray-800">
            {/* Hero */}
            <section
                className="relative h-[550px] flex items-center justify-center bg-cover bg-center text-white">
                <div className="bg-black/50 relative inset-0"></div>
                <img src="https://images.pexels.com/photos/2291636/pexels-photo-2291636.jpeg" alt="hotel" className='w-full h-full object-
                cover' />
                <div className="absolute z-10 text-center bg-black/50 h-full w-full flex flex-col justify-center items-center px-5">
                    <h1 className="text-5xl md:text-8xl font-bold">Gran vista Hotel</h1>
                    <p className="mt-4 text-lg">
                        Hospitalidad y confort en cada detalle
                    </p>
                </div>
            </section>

            {/* Historia */}
            <section className="container mx-auto px-5 py-12 grid grid-cols-1 md:grid-cols-2 gap-8  mt-8">
                <img
                    src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg"
                    alt="Hotel historia"
                    className="rounded-xl shadow-lg"
                />
                <div>
                    <h2 className="text-3xl font-bold mb-4">Nuestra Historia</h2>
                    <p className="text-gray-600 leading-relaxed">
                        Desde 1998, el Hotel Majestic ha recibido a miles de huéspedes de
                        todo el mundo. Nuestro compromiso es brindar experiencias únicas
                        combinando confort, lujo y atención personalizada.
                    </p>
                </div>
            </section>

            {/* Misión, Visión, Valores */}
            <section className="bg-gray-50 py-12">
                <div className="container mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="p-6 bg-white shadow-lg rounded-xl">
                        <i className="bi bi-bullseye text-4xl text-red-600"></i>
                        <h3 className="text-xl font-semibold mt-4">Misión</h3>
                        <p className="text-gray-600 mt-2">
                            Ofrecer experiencias de hospitalidad que superen las
                            expectativas.
                        </p>
                    </div>
                    <div className="p-6 bg-white shadow-lg rounded-xl">
                        <i className="bi bi-eye text-4xl text-red-600"></i>
                        <h3 className="text-xl font-semibold mt-4">Visión</h3>
                        <p className="text-gray-600 mt-2">
                            Ser reconocidos como el hotel más prestigioso de la región.
                        </p>
                    </div>
                    <div className="p-6 bg-white shadow-lg rounded-xl">
                        <i className="bi bi-star text-4xl text-red-600"></i>
                        <h3 className="text-xl font-semibold mt-4">Valores</h3>
                        <p className="text-gray-600 mt-2">
                            Excelencia, hospitalidad, compromiso y respeto.
                        </p>
                    </div>
                </div>
            </section>

            {/* Instalaciones */}
            <section className="container mx-auto px-5 py-12 text-center">
                <h2 className="text-3xl font-bold mb-8">Nuestras Instalaciones</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="p-6 bg-white shadow-lg rounded-xl">
                        <i className="bi bi-water text-3xl text-red-600"></i>
                        <p className="mt-2 font-semibold">Piscina</p>
                    </div>
                    <div className="p-6 bg-white shadow-lg rounded-xl">
                        <i className="bi bi-cup-hot text-3xl text-red-600"></i>
                        <p className="mt-2 font-semibold">Restaurante</p>
                    </div>
                    <div className="p-6 bg-white shadow-lg rounded-xl">
                        <i className="bi bi-heart-pulse text-3xl text-red-600"></i>
                        <p className="mt-2 font-semibold">Spa & Wellness</p>
                    </div>
                    <div className="p-6 bg-white shadow-lg rounded-xl">
                        <i className="bi bi-bicycle text-3xl text-red-600"></i>
                        <p className="mt-2 font-semibold">Gimnasio</p>
                    </div>
                </div>
            </section>

            {/* Testimonios */}
            <section className="bg-gray-50 py-12">
                <div className="container mx-auto px-5 text-center">
                    <h2 className="text-3xl font-bold mb-8">Lo que dicen nuestros huéspedes</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-6 bg-white rounded-xl shadow-lg">
                            <p className="text-gray-600 italic">
                                “Una experiencia inolvidable, el personal fue muy atento y las
                                instalaciones impecables.”
                            </p>
                            <p className="mt-4 font-semibold">- Laura M.</p>
                        </div>
                        <div className="p-6 bg-white rounded-xl shadow-lg">
                            <p className="text-gray-600 italic">
                                “El mejor hotel en el que he estado. Comida deliciosa y
                                ubicación perfecta.”
                            </p>
                            <p className="mt-4 font-semibold">- Carlos R.</p>
                        </div>
                        <div className="p-6 bg-white rounded-xl shadow-lg">
                            <p className="text-gray-600 italic">
                                “Spa increíble y habitaciones súper cómodas. Volveré sin
                                dudarlo.”
                            </p>
                            <p className="mt-4 font-semibold">- Sofía G.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="bg-red-600 text-white text-center py-12 rounded-xl container mx-auto px-5 mt-10">
                <h2 className="text-3xl font-bold mb-4">Vive la experiencia Majestic</h2>
                <p className="mb-6">
                    Reserva hoy y disfruta de una estadía única con nosotros
                </p>
                <a
                    href="/reservar"
                    className="bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-500 transition"
                >
                    Reservar Ahora
                </a>
            </section>
        </div>
    );
};

export default Nosotros;