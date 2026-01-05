import React from 'react';
import Navbers from '../../Components/Headers/Navbers';
import { Outlet } from 'react-router';
import Footer from '../../Components/Footer/Footer';

const Root = () => {
    return (
        <div className='max-w-6xl mx-auto'>
            <Navbers></Navbers>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;