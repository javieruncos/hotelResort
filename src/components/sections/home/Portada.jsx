import imageHotel from '../../../assets/image/imagePortada.png';

const Portada = () => {
    return (
        <div className="bg-black min-h-[100vh] flex flex-col items-center justify-center text-white px-5 py-0 ">
            <div className='img-portada absolute inset-0'>
                <img src={imageHotel} alt="Portada" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30"></div>
            </div>
            <div className="w-full z-10 min-h-screen relative">
                <div className="absolute w-full md:h-[350px] bottom-19 md:bottom-1 flex flex-col gap-6 ">
                    <h1 className="text-3xl md:text-6xl  mb-4 text-center md:text-left">
                        Find Your Best Staycation
                    </h1>
                    <div className="rounded-2xl bg-white min-h-[220px] text-black flex flex-col md:flex-row justify-
                    between overflow-hidden p-4 
                    md:p-2">
                        <form className="w-full">
                            {/* Inputs */}
                            <div className="flex flex-col md:flex-row w-full gap-4">
                                <div className="rounded-md flex-1 flex-col h-full px-2 md:px-4 pt-3 md:pt-5">
                                    <div className="mb-3 md:mb-5">
                                        <span className="text-sm md:text-base font-bold">Location</span>
                                    </div>
                                    <div className="flex items-center w-full min-h-[50px] md:min-h-[56px] bg-[#f6f6f6] 
                                    rounded px-3 py-2">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-5 w-5 md:h-6 md:w-6 text-gray-700 mr-2"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2zm0 10c-4.418 0-8-7.163-8-10a8 8 0 1 1 16 0c0 2.837-3.582 10-8 10z"
                                            />
                                        </svg>
                                        <select className="w-full h-full rounded text-gray-700 focus:outline-none">
                                            <option value="">Selecciona opción 1</option>
                                            <option value="opcion1">Opción 1</option>
                                            <option value="opcion2">Opción 2</option>
                                            <option value="opcion3">Opción 3</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Repite columnas iguales */}
                                <div className="rounded-md flex-1 flex-col h-full px-2 md:px-4 pt-3 md:pt-5">
                                    <div className="mb-3 md:mb-5">
                                        <span className="text-sm md:text-base font-bold">Check-in and Check-out 
                                            Date</span>
                                    </div>
                                    <div className="flex items-center w-full min-h-[50px] md:min-h-[56px] bg-[#f6f6f6] 
                                    rounded px-3 py-2">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-5 w-5 md:h-6 md:w-6 text-gray-700 mr-2"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2zm0 10c-4.418 0-8-7.163-8-10a8 8 0 1 1 16 0c0 2.837-3.582 10-8 10z"
                                            />
                                        </svg>
                                        <select className="w-full h-full rounded text-gray-700 focus:outline-none">
                                            <option value="">Selecciona opción 1</option>
                                            <option value="opcion1">Opción 1</option>
                                            <option value="opcion2">Opción 2</option>
                                            <option value="opcion3">Opción 3</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="rounded-md flex-1 flex-col h-full px-2 md:px-4 pt-3 md:pt-5">
                                    <div className="mb-3 md:mb-5">
                                        <span className="text-sm md:text-base font-bold">Guest and Rooms</span>
                                    </div>
                                    <div className="flex items-center w-full min-h-[50px] md:min-h-[56px] bg-[#f6f6f6] 
                                    rounded px-3 py-2">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-5 w-5 md:h-6 md:w-6 text-gray-700 mr-2"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2zm0 10c-4.418 0-8-7.163-8-10a8 8 0 
                                                1 1 16 0c0 2.837-3.582 10-8 10z"
                                            />
                                        </svg>
                                        <select className="w-full h-full rounded text-gray-700 focus:outline-none">
                                            <option value="">Selecciona opción 1</option>
                                            <option value="opcion1">Opción 1</option>
                                            <option value="opcion2">Opción 2</option>
                                            <option value="opcion3">Opción 3</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col md:flex-row w-full gap-4 mt-6 px-2 md:px-5">
                                <div className="flex-1 flex flex-col md:flex-row gap-2 md:gap-3 items-center">
                                    {/* Label */}
                                    <span className="w-full md:w-auto font-semibold text-sm md:text-base mb-2 md:mb-0">
                                        Filter
                                    </span>

                                    {/* Botones */}
                                    <div className="w-full grid grid-cols-2 gap-2 md:flex md:flex-row md:gap-3">
                                        <button className="w-full md:w-auto bg-[#f7f7f7] text-black font-bold rounded-md 
                                        h-10 px-4 hover:bg-black 
                                        hover:text-white">
                                            Hoteles
                                        </button>
                                        <button className="w-full md:w-auto bg-[#f7f7f7] text-black font-bold rounded-md 
                                        h-10 px-4 hover:bg-black 
                                        hover:text-white">
                                            Departamentos
                                        </button>
                                        <button className="w-full md:w-auto bg-[#f7f7f7] text-black font-bold rounded-md 
                                        h-10 px-4 hover:bg-black 
                                        hover:text-white">
                                            resorts
                                        </button>
                                        <button className="w-full md:w-auto bg-[#f7f7f7] text-black font-bold rounded-md 
                                        h-10 px-4 hover:bg-black 
                                        hover:text-white">
                                            cabañas
                                        </button>
                                    </div>
                                </div>

                                {/* Segunda columna con botón submit */}
                                <div className="flex w-full md:w-auto justify-center md:justify-end items-center">
                                    <button
                                        type="submit"
                                        className="bg-black text-white font-bold rounded-md h-12 px-6 w-full md:w-auto 
                                        hover:bg-gray-900"
                                    >
                                        ver mas
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default Portada;