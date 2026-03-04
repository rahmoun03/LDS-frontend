import React, { memo } from 'react'
import Header from './Header';
import Footer from './Footer';
import BgImage from './assets/bg.svg';


const LayoutNove = ({ children }) => {
    return (
        <div className='w-full min-h-screen relative bg-white overflow-y-hidden overflow-x-hidden'>
            {/* Background Image */}
            {/* <div className="fixed top-0 right-0 w-full h-full z-0">
                <img
                    src={BgImage}
                    alt="Background"
                    className="w-full h-full object-cover opacity-80 scale-125"
                />
            </div> */}

            <Header />

            <main className="relative ">
                {children}
            </main>

            {/* <div className="relative"> */}
            <Footer />
            {/* </div> */}
        </div>
    )
}

export default memo(LayoutNove);