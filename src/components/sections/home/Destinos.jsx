import homeIcon from "../../../assets/icons/home.png"
import apartment from "../../../assets/icons/apartment.png"
import resort from "../../../assets/icons/resort.png"
import cabañas from "../../../assets/icons/house.png"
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
                    <div className='flex items-center gap-2'>
                        <img src={homeIcon} alt="" className='h-4 w-4 object-cover' />
                        <p className='text-gray-700'>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div className='mt-4 bg-gray-300 h-[140px] w-full  rounded-2xl overflow-hidden'>
                        <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg" alt="" className='h-
                        full w-full object-
                        covercover img-destinos' />
                    </div>
                </div>
                <div className='destino-item '>
                    <h4 className='text-2xl font-bold'>Departamentos</h4>
                    <div className='flex items-center gap-2'>
                        <img src={apartment} alt="" className='h-4 w-4 object-cover' />
                        <p className='text-gray-700'>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div className='mt-4 bg-gray-300 h-[140px] w-full  rounded-2xl overflow-hidden'>
                        <img src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg" alt="" className='h-
                        full w-full object-
                        cover img-destinos' />
                    </div>
                </div>
                <div className='destino-item '>
                    <h4 className='text-2xl font-bold'>Resort</h4>
                    <div className='flex items-center gap-2'>
                        <img src={resort} alt="" className='h-4 w-4 object-cover' />
                        <p className='text-gray-700'>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div className='mt-4 bg-gray-300 h-[140px] w-full  rounded-2xl overflow-hidden'>
                        <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg" alt="" className='h-
                        full w-full object-
                        cover img-destinos' />
                    </div>
                </div>
                <div className='destino-item  '>
                    <h4 className='text-2xl font-bold'>Cabañas</h4>
                    <div className='flex items-center gap-2'>
                        <img src={cabañas} alt="" className='h-5 w-5 object-cover' />
                        <p className='text-gray-700'>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div className='mt-4 bg-gray-300 h-[140px] w-full  rounded-2xl overflow-hidden'>
                        <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg" alt="" className='h-
                        full w-full object-
                        cover img-destinos' />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Destinos;