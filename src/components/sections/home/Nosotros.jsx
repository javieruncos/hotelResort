import React from 'react';

const Nosotros = () => {
    return (
    <div className='nosotros-home grid grid-cols-1 md:grid-cols-2 ms:gap-8 gap-14 md:gap-6 items-center container mx-auto px-5 py-20 mt-7'>
            <div className=' h-full  px-4'>
                <h2 className="text-4xl font-bold pb-5">
                    About <span className="text-purple-700">Hotel Lunar</span>
                </h2>
                <p>Ladies and gentlemen, history keeps repeating itself but doesn't teach us any lessons. 'Never again' has turned into 'again
                    and again and again.' So today, ladies and gentlemen, take Hotel Lunar as a wake-up call and a message to be our messenger
                    that people are the ones who can change what they want to change.
                </p>
                <br />
                <p>Ladies and gentlemen, history keeps repeating itself but doesn't teach us any lessons. 'Never again' has turned into 'again
                    and again and again.' So today, ladies and gentlemen, take Hotel Lunar as a wake-up call and a message to be our messenger
                    that people are the ones who can change what they want to change.
                </p>
                <div className='mt-6'>
                    <button className='bg-purple-700 text-white py-2 px-4 rounded hover:bg-purple-800'>Learn More</button>
                </div>
            </div>
            <div className=' w-full'>
              <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg" alt="" />
            </div>
        </div>
    );
};

export default Nosotros;