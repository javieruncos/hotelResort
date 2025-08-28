import imageHotel from '../../../assets/image/imagePortada.png';

const Portada = () => {
    return (
        <div className='bg-black min-h-screen flex items-center justify-center text-white px-2'>
            <div className='img-portada absolute inset-0'>
                <img src={imageHotel} alt="Portada" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60"></div>
            </div>
            <div className='relative z-10 flex flex-col items-center w-full'>
                <div className='w-full max-w-4xl'>
                    {/* <h1 className="text-7xl font-bold text-center ">Vive la Experiencia Gran Vista Hotel</h1> */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center">
                        Vive la Experiencia Gran Vista Hotel
                    </h1>
                </div>
                <div className='h-18 w-full max-w-4xl bg-black/60 z-20 mt-6 flex flex-col md:flex-row justify-between items-center gap-4 p-4 
                       rounded-2xl'>
                    {/* Columna 1 */}
                    <div className="flex-1 flex flex-col items-center md:items-center w-full md:w-auto">
                        <div className="w-full flex justify-center">
                            <div className="flex items-center bg-transparent border-2 border-amber-50 rounded-2xl w-full max-w-xs">
                                <span className="pl-2 pr-1 text-amber-50 flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                        stroke="currentColor">
                                        <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
                                        <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" />
                                    </svg>
                                </span>
                                <input
                                    type="search"
                                    placeholder="Buscar..."
                                    className="p-2 bg-transparent text-white placeholder:text-gray-500 flex-1 rounded-2xl border-none 
                                           focus:outline-none w-full max-w-xs"
                                />
                            </div>
                        </div>
                    </div>
                    {/* Columna 2 */}
                    <div className="flex-1 flex flex-col justify-center items-center w-full">
                        <div className="flex gap-4 justify-between items-center w-full max-w-xs mx-auto">
                            {/* Botón Check In */}
                            <button className="flex items-center gap-2 bg-button hover:bg-gray-800 text-white font-bold rounded-2xl shadow-md 
                                   px-2 h-10 w-full max-w-xs md:px-4 md:h-12 md:max-w-xs justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
                                    <rect x="7" y="11" width="2" height="2" fill="currentColor" />
                                    <rect x="15" y="11" width="2" height="2" fill="currentColor" />
                                    <rect x="11" y="11" width="2" height="2" fill="currentColor" />
                                    <rect x="7" y="15" width="2" height="2" fill="currentColor" />
                                    <rect x="15" y="15" width="2" height="2" fill="currentColor" />
                                    <rect x="11" y="15" width="2" height="2" fill="currentColor" />
                                    <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2" fill="none" />
                                </svg>
                                <span className="flex-1 text-center whitespace-nowrap text-sm md:text-lg">Check In</span>
                            </button>
                            <button className="flex items-center gap-2 bg-button hover:bg-gray-800 text-white font-bold rounded-2xl shadow-md 
                                   px-2 h-10 w-full max-w-xs md:px-4 md:h-12 md:max-w-xs justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
                                    <rect x="7" y="11" width="2" height="2" fill="currentColor" />
                                    <rect x="15" y="11" width="2" height="2" fill="currentColor" />
                                    <rect x="11" y="11" width="2" height="2" fill="currentColor" />
                                    <rect x="7" y="15" width="2" height="2" fill="currentColor" />
                                    <rect x="15" y="15" width="2" height="2" fill="currentColor" />
                                    <rect x="11" y="15" width="2" height="2" fill="currentColor" />
                                    <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2" fill="none" />
                                </svg>
                                <span className="w-full text-center whitespace-nowrap text-sm md:text-lg">Check Out</span>
                            </button>
                        </div>
                    </div>
                    {/* Columna 3 */}
                    <div className="flex-1 flex flex-col items-center justify-center w-full">
                        <button className="flex items-center gap-2 bg-purple-700 hover:bg-purple-900 text-white font-bold rounded-2xl shadow-md 
                               px-2 h-10 w-full max-w-xs md:px-4 md:h-12 md:max-w-xs justify-center mt-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 17l4 4 4-4m-4-5v9" />
                                <rect x="3" y="3" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
                            </svg>
                            <span className="text-sm md:text-lg">Reservas</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Portada;