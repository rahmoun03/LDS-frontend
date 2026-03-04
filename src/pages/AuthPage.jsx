import slide1 from '../assets/charachters/slide1.png';
import slide2 from '../assets/charachters/slide2.png';
import slide3 from '../assets/charachters/slide3.png';

import { useState, useEffect } from 'react';
import LoginRightSection from '../components/LoginRightSection';
import RegisterFrom from '../components/RegisterFrom';

const RegisterSlider = [
    {image: slide1, qoute: 'See why our service is right for you'},
    {image: slide2, qoute: 'Let’s work together'},
    {image: slide3, qoute: 'Join our family'}
];

const AuthPage = ({}) => {

    console.log('Register called');

    const [ open, setOpen ] = useState(false);
    
    useEffect(() => {
        setTimeout(setOpen(true), 1000);
    }, []);

    return (
        <>
        <div className="bg-white overflow-x-hidden h-screen w-screen flex flex-row text-black ">
            <div className="z-0 flex flex-col h-full lg:w-1/2 not-lg:w-full overflow-x-hidden overflow-y-hidden p-2 md:p-6 lg:p-10 justify-start items-center">
                <div className='w-full flex justify-start items-start'>
                    <h1 className='text-black text-2xl lg:text-3xl font-bold font-[Audiowide]'>Hive<span className='text-[#E84435]'>X</span>perince</h1> 
                </div>
                    <RegisterFrom />
            </div >
        </div>
            <LoginRightSection data={RegisterSlider} visible={open} />
        </>
    );
}

export default AuthPage;
