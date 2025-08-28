import React from 'react';
import Portada from '../components/sections/home/Portada';
import Nosotros from '../components/sections/home/Nosotros';
import Destinos from '../components/sections/home/Destinos';



const Home = () => {
    return (
       <div className='home-page'>
         <Portada></Portada>
         {/* <Nosotros></Nosotros> */}
         <Destinos></Destinos>
       </div>
    );
};

export default Home;