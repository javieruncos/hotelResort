import React from 'react';

const Destinos = () => {
    return (
        <div className='destinos container mx-auto px-5 py-20 mt-7'>
            <h3 className='text-4xl font-bold pb-4'>Discover you destinations</h3>
            <p className='text-gray-700'>Lorem ipsum dolor, sit amet consectetur
                 adipisicing elit. Deleniti cum laboriosam
            </p>
            <div className='mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 '>
                <div className='destino-item '>
                    <h4 className='text-2xl font-bold'>Villas</h4>
                    <p className='text-gray-700'>Lorem ipsum dolor sit amet.</p>
                    <div className='mt-4 bg-gray-300 h-[140px] w-full  rounded-2xl overflow-hidden'>
                        <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg" alt="" className='h-full w-full object-
                        covercover' />
                    </div>
                </div>
                <div className='destino-item '>
                    <h4 className='text-2xl font-bold'>Beach Resorts</h4>
                    <p className='text-gray-700'>Lorem ipsum dolor sit amet.</p>
                    <div className='mt-4 bg-gray-300 h-[140px] w-full  rounded-2xl overflow-hidden'>
                        <img src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg" alt="" className='h-full w-full object-
                        cover' />
                    </div>
                </div>
                <div className='destino-item '>
                    <h4 className='text-2xl font-bold'>Mountain</h4>
                    <p className='text-gray-700'>Lorem ipsum dolor sit amet.</p>
                    <div className='mt-4 bg-gray-300 h-[140px] w-full  rounded-2xl overflow-hidden'>
                        <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg" alt="" className='h-full w-full object-
                        cover' />
                    </div>
                </div>
                <div className='destino-item  '>
                    <h4 className='text-2xl font-bold'>City Hotels</h4>
                    <p className='text-gray-700'>Lorem ipsum dolor sit amet.</p>
                    <div className='mt-4 bg-gray-300 h-[140px] w-full  rounded-2xl overflow-hidden'>
                        <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg" alt="" className='h-full w-full object-
                        cover' />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Destinos;