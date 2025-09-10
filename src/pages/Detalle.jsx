import React from 'react';

const Detalle = () => {
    return (
        // <div className='detalle container mx-auto px-3 sm:px-5 py-7'>
        //     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-[18px] mt-8 pt-10">
        //         <div className="md:col-span-2  text-black  h-auto md:h-auto rounded-xl">
        //             <div>
        //                 <img src="https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg" alt="" />
        //             </div>
        //             <div className='pt-4 '>
        //                 <ul className='flex gap-4 text-sm text-gray-400 pt-3 px-3'>
        //                     <li className='p-2 px-5 bg-green-300 rounded text-green-700'>5.0</li>
        //                     <li className='p-2 bg-blue-300 rounded text-blue-700'>hotel</li>
        //                     <li className='p-2 bg-purple-300 rounded text-purple-700'>valoracion top</li>
        //                     <li className='p-2 bg-gray-100 rounded text-amber-700'>
        //                         <i class="bi bi-star-fill text-amber-400"></i>
        //                         <i class="bi bi-star-fill text-amber-400"></i>
        //                         <i class="bi bi-star-fill text-amber-400"></i>
        //                         <i class="bi bi-star-fill text-amber-400"></i>
        //                     </li>
        //                 </ul>
        //             </div>
        //             <div className='pt-4 px-3 pb-5'>
        //                 <h2 className='text-lg md:text-2xl font-bold pb-3'>Majestic hotel</h2>
        //                 <p className='text-gray-400'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corrupti, distinctio?</p>
        //                 <h6 className='py-5 font-bold'>Descripcion</h6>
        //                 <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus debitis doloremque voluptas vero!
        //                     Repudiandae ex harum, ad necessitatibus in nostrum architecto quas incidunt nam a. Autem doloribus aliquam ab
        //                     maiores delectus aperiam at doloremque aut. Cumque quae nesciunt sit rerum.</p>
        //                 <div className='mt-5'>
        //                     <h6>Hotel Features</h6>
        //                     <ul className='list-inside flex gap-5 mt-2 list-none'>
        //                         <li className='flex items-center gap-1 text-gray-500'>
        //                             <i class="bi bi-wifi text-2xl"></i>
        //                             <span>Free Wi-Fi</span>
        //                         </li>
        //                         <li className='flex items-center gap-1 text-gray-500'>
        //                             <i class="bi bi-fork-knife text-2xl"></i>
        //                             <span>In-house Restaurant</span>
        //                         </li>
        //                         <li className='flex items-center gap-1 text-gray-500'>
        //                             <i class="bi bi-arrows-move text-2xl"></i>
        //                             <span>4m x 6m</span>
        //                         </li>
        //                     </ul>
        //                 </div>
        //             </div>
        //         </div>
        //         <div className="md:col-span-1">
        //             <div className="bg-red-600 text-white flex flex-col items-center justify-between h-auto md:h-[600px] rounded-xl p-6 shadow-lg sticky top-20">
        //                 <div className="text-center">
        //                     <h3 className="text-2xl font-bold mb-2">Reserva Ahora</h3>
        //                     <p className="text-gray-200 mb-4">Asegura tu habitación en Majestic Hotel</p>
        //                 </div>

        //                 <form className="w-full flex flex-col gap-4">
        //                     <input type="text" placeholder="Nombre" className="p-3 rounded-md text-black" />
        //                     <input type="email" placeholder="Email" className="p-3 rounded-md text-black" />
        //                     <div className="flex gap-2">
        //                         <input type="date" className="p-3 rounded-md text-black w-1/2" />
        //                         <input type="date" className="p-3 rounded-md text-black w-1/2" />
        //                     </div>
        //                     <select className="p-3 rounded-md text-black">
        //                         <option>1 Habitación</option>
        //                         <option>2 Habitaciones</option>
        //                         <option>3 Habitaciones</option>
        //                     </select>
        //                     <button type="submit" className="bg-yellow-400 text-black font-bold py-3 rounded-md hover:bg-yellow-500 transition">Reservar</button>
        //                 </form>

        //                 <div className="text-gray-200 text-sm text-center mt-4">
        //                     Pago seguro garantizado
        //                 </div>
        //             </div>
        //         </div>
        //     </div>
        // </div>
        <div className='detalle container mx-auto px-3 sm:px-5 py-7'>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-[18px] mt-8 pt-10">
                {/* Columna principal del hotel */}
                <div className="md:col-span-2 text-black h-auto md:h-auto rounded-xl">
                    <div>
                        <img src="https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg" alt="" className="rounded-xl w-full object-cover" />
                    </div>
                    <div className='pt-4'>
                        <ul className='flex gap-4 text-sm text-gray-400 pt-3 px-3'>
                            <li className='p-2 px-5 bg-green-300 rounded text-green-700'>5.0</li>
                            <li className='p-2 bg-blue-300 rounded text-blue-700'>hotel</li>
                            <li className='p-2 bg-purple-300 rounded text-purple-700'>valoracion top</li>
                            <li className='p-2 bg-gray-100 rounded text-amber-700 flex gap-1'>
                                <i className="bi bi-star-fill text-amber-400"></i>
                                <i className="bi bi-star-fill text-amber-400"></i>
                                <i className="bi bi-star-fill text-amber-400"></i>
                                <i className="bi bi-star-fill text-amber-400"></i>
                            </li>
                        </ul>
                    </div>
                    <div className='pt-4 px-3 pb-5'>
                        <h2 className='text-lg md:text-2xl font-bold pb-3'>Majestic hotel</h2>
                        <p className='text-gray-400'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corrupti, distinctio?</p>
                        <h6 className='py-5 font-bold'>Descripcion</h6>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus debitis doloremque voluptas vero!
                            Repudiandae ex harum, ad necessitatibus in nostrum architecto quas incidunt nam a. Autem doloribus aliquam ab
                            maiores delectus aperiam at doloremque aut. Cumque quae nesciunt sit rerum.</p>
                        <div className='mt-5'>
                            <h6>Hotel Features</h6>
                            <ul className='list-inside flex gap-5 mt-2 list-none'>
                                <li className='flex items-center gap-1 text-gray-500'>
                                    <i className="bi bi-wifi text-2xl"></i>
                                    <span>Free Wi-Fi</span>
                                </li>
                                <li className='flex items-center gap-1 text-gray-500'>
                                    <i className="bi bi-fork-knife text-2xl"></i>
                                    <span>In-house Restaurant</span>
                                </li>
                                <li className='flex items-center gap-1 text-gray-500'>
                                    <i className="bi bi-arrows-move text-2xl"></i>
                                    <span>4m x 6m</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Columna de reserva profesional sticky */}
                <div className="md:col-span-1">
                    <div className=" text-white flex flex-col justify-between h-auto md:h-auto rounded-xl p-6 border border-gray-300 top-20 
                    transition-all duration-500">
                        <form className="w-full flex flex-col gap-4 mt-2">
                            <input type="text" placeholder="Nombre completo" className="p-3 rounded-md text-black outline-1 focus:outline-none 
                            focus:ring-2 focus:ring-yellow-400" />
                            <input type="email" placeholder="Correo electrónico" className="p-3 rounded-md text-black outline-1 focus:outline-
                            none focus:ring-2 focus:ring-yellow-400" />

                            <div className="flex gap-2">
                                <input type="date" className="p-3 rounded-md text-black w-1/2 focus:outline-none focus:ring-2 focus:ring-
                                yellow-400" />
                                <input type="date" className="p-3 rounded-md text-black w-1/2 focus:outline-none focus:ring-2 focus:ring-
                                yellow-400" />
                            </div>

                            <select className="p-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-400">
                                <option>1 Habitación</option>
                                <option>2 Habitaciones</option>
                                <option>3 Habitaciones</option>
                            </select>

                            <div className="flex flex-col gap-2 text-black">
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="w-4 h-4" /> Desayuno incluido
                                </label>
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="w-4 h-4" /> Traslado aeropuerto
                                </label>
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="w-4 h-4" /> Spa / Masajes
                                </label>
                            </div>

                            <div className="bg-yellow-400 text-black font-bold p-3 rounded-md text-center">
                                Total estimado: $360
                            </div>

                            <button type="submit" className="bg-black  font-bold py-3 rounded-md hover:bg-green-600
                            transition">Reservar</button>
                        </form>
    
                        <div className="text-gray-400 text-sm text-center mt-4 flex justify-center items-center gap-2">
                            <i className="bi bi-alarm-fill"></i>
                            <span>Pago seguro garantizado </span>
                            <i className="bi bi-info-circle-fill"></i>
                            <span>Cancelación flexible</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Detalle;