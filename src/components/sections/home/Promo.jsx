import React from 'react';

const Promo = () => {
    return (
        <div className='promo container mx-auto px-5 py-5 mt-7'>
            <h3 className='text-4xl font-bold'>Promociones Especiales</h3>
            <div className='mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-4'>
                <div className='promo-item bg-gray-200 h-[350px] w-full rounded-2xl overflow-hidden flex items-center 
                justify-center relative'>
                    <img src="https://images.pexels.com/photos/5899275/pexels-photo-5899275.jpeg" alt="" className="w-
                    full h-full object-cover"
                    />
                    <div className='absolute top-0 left-0 w-full h-full text-white bg-black/25 p-4 rounded'>
                        <div className='flex flex-col h-full w-full gap-4 pt-4 px-3'>
                            <i className="bi bi-gift-fill text-4xl text-amber-300"></i>
                            <h2 className='text-1xl font-bold'>Obtén un descuento extra en el <br /> hotel Azure Oasis.
                            </h2>
                            <p className='text-7xl font-bold'>50%</p>
                            <span className='text-sm'>Descripción de la promoción </span>
                        </div>
                        <div className="absolute top-5 right-10 p-3 rounded-2xl bg-black/40 backdrop-blur-md text-white">
                            <p className='text-sm'>Valida hasta el 30/09/2023</p>
                        </div>
                    </div>
                </div>
                <div className='promo-item bg-gray-200 h-[350px] w-full rounded-2xl overflow-hidden flex items-center 
                justify-center relative'>
                    <img src="https://images.pexels.com/photos/5054213/pexels-photo-5054213.jpeg" alt="" className="w-   
                    full h-full object-cover" />
                    <div className='absolute top-0 left-0 w-full h-full text-white bg-black/25 p-4 rounded'>
                        <div className='flex flex-col h-full w-full gap-4 pt-4 px-3'>
                            <i className="bi bi-gift-fill text-4xl text-amber-300"></i>
                            <h4 className='text-1xl font-bold'>Ofertas exclusivas solo para ti.</h4>
                            <p className='text-7xl font-bold'>75%</p>
                            <span className='text-sm'>Descripción de la promoción </span>
                        </div>
                        <div className="absolute top-5 right-10 p-3 rounded-2xl bg-black/40 backdrop-blur-md text-white">
                            <p className='text-sm'>Valida hasta el 30/09/2023</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className='mt-9 pt-8'>
                <h4 className='text-4xl font-bold'>Conoce mas sobre nuestras promociones</h4>
                <div className='mt-8 pt-5 grid grid-cols-1 md:grid-cols-2 gap-6 '>
                    <div className='promo-item  h-auto  w-full rounded-2xl overflow-hidden flex items-
                    center flex-col gap-3'>
                        <div className='w-full h-[300px] flex flex-col md:flex-row  rounded-2xl relative'>
                            <img src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg" alt="hotel"
                                className='w-full h-full object-cover rounded-2xl'
                            />
                            <div className='absolute top-0 left-0 w-full h-full text-white bg-black/86 pt-5 px-5 rounded-2xl 
                            backdrop-blur-md flex 
                            flex-col'>
                                <div className='w-80 h-full flex flex-col  gap-3  px-3'>
                                    <i className="bi bi-globe text-3xl"></i>
                                    <h4 className='text-3xl font-bold'>Descubre el mundo con nuestras ofertas</h4>
                                    <p className='text-sm'>Explora destinos increíbles a precios inmejorables.</p>
                                    <button className='bg-white text-black rounded py-3 px-2 w-50 mt-2'>Ver más</button>
                                </div>
                            </div>
                        </div>

                        <div className='w-full h-[300px] flex flex-col md:flex-row  rounded-2xl relative'>
                            <img src="https://images.pexels.com/photos/7546550/pexels-photo-7546550.jpeg" alt="hotel"
                                className='w-full h-full object-cover rounded-2xl'
                            />
                            <div className='absolute top-0 left-0 w-full h-full text-white bg-black/55 p-4 rounded-2xl  
                            flex 
                            flex-col'>
                                <div className='w-80 h-full flex flex-col justify-end items-start pb-7 gap-3  px-3'>
                                    <h4 className='text-2xl'>Hotel disponible</h4>
                                    <p className='text-5xl font-bold'>1,234,567</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='promo-item bg-gray-200 h-[612px]  w-full rounded-2xl overflow-hidden flex relative  
                    ms:h-[400px]'>
                        <img src="https://images.pexels.com/photos/6492389/pexels-photo-6492389.jpeg" alt="hotel"
                            className='w-full h-full object-cover rounded-2xl'
                        />
                        <div className='absolute top-0 left-0 w-full h-full text-white bg-black/55 p-4 rounded flex'>
                            <div className='w-full h-full flex flex-col justify-center items-center  pb-7 gap-3  px-8'>
                                <h4 className='text-3xl text-center font-bold'>Más allá del alojamiento, creando 
                                    recuerdos para toda la vida.</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Promo;