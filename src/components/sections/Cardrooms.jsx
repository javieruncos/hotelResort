import React from 'react';
import ubicacion from "../../assets/icons/location.png"
import { a } from 'framer-motion/client';

const Cardrooms = () => {
    return (
        <a href="">
            <div className='h-[400px] my-3'>
                <div className='h-[230px] rounded-2xl'>
                    <img src="https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg" alt="rooms" className='w-full 
                h-full object-cover rounded-2xl' />
                </div>
                <div className='pt-4'>
                    <div className='flex items-center gap-2 pb-2 '>
                        <h2 className='text-lg md:text-2xl font-bold'>Majestic hotel</h2>
                    </div>
                    <div className='flex items-center gap-2 mt-2'>
                        <img src={ubicacion} alt="ubicacion" className='min-w-[24px] min-h-[24px] w-6 h-6 text-amber-600'
                        />
                        <span className='text-gray-400 text-1xl'>Tucuman</span>
                    </div>
                    <div className='pt-2'>
                        <span className='text-2xl font-bold'>$100</span>
                        <p className='text-gray-400'>incluye impuestos y tarifa</p>
                    </div>
                </div>
            </div>
        </a>
    );
};

export default Cardrooms;