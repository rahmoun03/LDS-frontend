

import { Zap, Siren, Fingerprint, Brain } from 'lucide-react';
import Honey1 from '../../../public/herosection/hon3.png';
import logo from '../../../public/logo/HiveXperience.png';

import React from 'react';



const Cart = ({ content }) => {
  const positionClasses = 'right' === 'left' ?
    {
      bgPosition: 'left-0 origin-top-left',
      imgPosition: 'left-0 origin-top-left'
    } : {
      bgPosition: 'right-0 origin-top-right',
      imgPosition: 'right-0 origin-top-right'
    };

  return (
    <div key={content.id} className="flex flex-col  p-6  bg-white shadow-lg rounded-lg gap-8 hover:bg-primary-500 transition-shadow duration-300 ease-in-out group relative">

      <img
        src={Honey1}
        alt="Decorative background"
        className={`absolute top-0 ${positionClasses.imgPosition} w-0 h-0 object-cover opacity-70 z-1
             group-hover:w-40 group-hover:h-50
            transition-all duration-600 ease-[cubic-bezier(0.65,0,0.35,1)] rounded-lg`}
      />
      <div className='flex items-center justify-center mb-4 bg-primary-500 rounded-lg p-4 w-15 h-15 group-hover:bg-white transition-colors duration-300 ease-in-out'>
        <content.icon
          className="w-8 h-8 text-white group-hover:text-primary-500 transition-colors duration-300"

        />
      </div>
      <h3 className='text-xl font-bold text-[#1F325A] mb-2 group-hover:text-white transition-colors duration-300 ease-in-out z-10 '>{content.title}</h3>
      <p className='text-gray-600 w-4/4 group-hover:text-white transition-colors duration-300 ease-in-out'>{content.des}</p>
    </div>
  )
}
export const WhyHiveXperience = () => {
  const fillCart = [
    {
      id: 1,
      icon: Brain,
      title: "Smart Matching Technology",
      des: "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop."
    },
    {
      id: 2,
      icon: Zap,
      title: "Fast & Easy Registration",
      des: "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop."
    },
    {
      id: 3,
      icon: Siren,
      title: "Personalized Job Alerts",
      des: "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop."
    },
    {
      id: 4,
      icon: Fingerprint,
      title: "Secure, Verified Profiles",
      des: "Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop."
    }
  ]
  return (
    <div className='bg-[#F5F2FF]'>
      <div className='mx-auto max-w-7xl flex flex-col items-center  p-16  min-h-screen gap-10'>
        <div className='max-w-4xl mx-auto text-center flex flex-row gap-2'>
          <h2 className='text-4xl font-bold text-[#1F325A]'>Why</h2>
          <img src={logo} alt="HiveXperience Logo" className='w-full h-full object-cover' />
          <h2 className='text-4xl font-bold text-primary-500 '>?</h2>
        </div>
        {/* <Cart icon={Zap} title="Empowering Connections" des="Bridging the gap between recruiters and seekers for a seamless hiring experience." /> */}
        <div className='flex flex-row gap-4'>

          {fillCart.map((item) => (
            <Cart content={item} />
          ))}
        </div>
      </div>
    </div>
  )
}
