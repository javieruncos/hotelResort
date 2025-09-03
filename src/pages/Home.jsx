import React from 'react';
import Portada from '../components/sections/home/Portada';
import Nosotros from '../components/sections/home/Nosotros';
import Destinos from '../components/sections/home/Destinos';
import Rooms from '../components/sections/home/Rooms';



const Home = () => {
    return (
       <div className='home-page'>
         <Portada></Portada>
         <Destinos></Destinos>
         <Rooms></Rooms>
       </div>
    );
};

export default Home;