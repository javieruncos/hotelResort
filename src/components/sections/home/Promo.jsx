import React from 'react';

const Promo = () => {
    return (
        <div className='promo container mx-auto px-5 py-5 mt-7'>
            <h1>Promociones Especiales</h1>
            <div className='mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 '>
                 <div className='promo-item bg-gray-200 h-[350px] w-full rounded-2xl overflow-hidden flex items-center 
                justify-center relative'>
                    <img src="https://images.pexels.com/photos/5899275/pexels-photo-5899275.jpeg" alt="" className="w-full h-full object-cover" />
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
                    <img src="https://images.pexels.com/photos/5054213/pexels-photo-5054213.jpeg" alt="" className="w-full h-full object-cover" />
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
            </div>
        </div>
    );
};

export default Promo;