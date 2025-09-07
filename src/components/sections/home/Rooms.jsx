import React from 'react';
import Cardrooms from '../Cardrooms';

const Rooms = () => {
    return (
        <div className='container px-5 py-5  mx-auto'>
            <h1 className='text-3xl font-bold pb-3 md:text-4xl'>Top trending hotel in worldwide</h1>
            <p className='text-gray-700'>Descubre los hoteles más populares del norte para una experiencia inolvidable.
            </p>
            <div className='py-3 w-full flex justify-start gap-5'>
                <div className='w-full flex flex-col md:flex-row gap-4'>
                    <div className='w-full h-[50px] md:h-[70px]  flex flex-wrap md:flex-nowrap justify-start 
                    gap-2 md:gap-3.5 items-center mb-2 md:mb-0'>
                        <button className='px-4 py-2 md:px-5 md:py-3 bg-[#f7f7f7] rounded-md text-sm md:text-
                        base hover:bg-black  hover:text-white'>
                            Tucuman
                        </button>
                        <button className='px-4 py-2 md:px-5 md:py-3 bg-[#f7f7f7] rounded-md text-sm md:text-
                        base hover:bg-black  hover:text-white'>
                            Jujuy
                        </button>
                        <button className='px-4 py-2 md:px-5 md:py-3 bg-[#f7f7f7] rounded-md text-sm md:text-
                        base hover:bg-black hover:text-white'>
                            Salta
                        </button>
                        <button className='px-4 py-2 md:px-5 md:py-3 bg-[#f7f7f7] rounded-md text-sm md:text-
                        base hover:bg-black  hover:text-white'>
                            Santiago
                        </button>
                    </div>
                    <div className='w-full h-[50px] md:h-[70px]  flex md:justify-end items-center'>
                        <button className='px-4 py-2 md:px-5 md:py-3 bg-[#f7f7f7] rounded-md text-sm md:text-
                        base hover:bg-black   hover:text-white'>
                            ver mas
                        </button>
                    </div>
                </div>
            </div>
            <div className='py-5 grid grid-cols-1 md:grid-cols-4 gap-5'>
                <Cardrooms></Cardrooms>
                <Cardrooms></Cardrooms>
                <Cardrooms></Cardrooms>
                <Cardrooms></Cardrooms>
            </div>
            <div className='py-5 mt-4'>
                <h3 className='text-3xl font-bold pb-3 md:text-4xl'>Hoteles Mas visitados este mes</h3>
                <p className='text-gray-700'>Tendencias de hospitalidad excepcional que cautivan
                     a los viajeros este mes.
                 </p>
            </div>
            <div className='py-5 grid grid-cols-1 md:grid-cols-4 gap-5'>
                <Cardrooms></Cardrooms>
                <Cardrooms></Cardrooms>
                <Cardrooms></Cardrooms>
                <Cardrooms></Cardrooms>
            </div>
        </div>
    );
};

export default Rooms;