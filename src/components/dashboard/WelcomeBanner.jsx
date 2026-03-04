import React, { useEffect, useState } from 'react';
import banner from '../../../public/dash/dashhive.png'
import { useCandidateUserStore } from '../../store/UserStore'
import { candidateMe } from '@/api/candidate';
import { userProfileData } from '@/api/auth'


// Create your first job Offer

const CandidateBanner = () => {
	return (
		<button className="bg-white text-[#FF5500] px-6 py-2 rounded-sm  flex items-center gap-2 font-semibold shadow ">
			find job
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
			</svg>
		</button>
	)
}

const RecruterBanner = ({setIsOpen}) => {
	return (
		<button 
		onClick={() => setIsOpen(true)}
		className="bg-white text-[#FF5500] px-6 py-2 rounded-sm  flex items-center gap-2 font-semibold shadow ">
			Create your Request
			<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M18 19.0488H18.0153" stroke="#FF5500" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
				<path d="M24 10.0488V7.04883C24 6.25318 23.6839 5.49012 23.1213 4.92751C22.5587 4.3649 21.7956 4.04883 21 4.04883H15C14.2044 4.04883 13.4413 4.3649 12.8787 4.92751C12.3161 5.49012 12 6.25318 12 7.04883V10.0488" stroke="#FF5500" stroke-width="2.57143" stroke-linecap="round" stroke-linejoin="round" />
				<path d="M18.75 23.8477C13.4167 23.8477 8.95081 23.4873 4.5 20.5488" stroke="#FF5500" stroke-width="2.57143" stroke-linecap="round" stroke-linejoin="round" />
				<path d="M28.5 10.0488H7.5C5.84315 10.0488 4.5 11.392 4.5 13.0488V28.0488C4.5 29.7057 5.84315 31.0488 7.5 31.0488H17.3396C17.3396 22.3477 24.75 17.6185 31.5 19.1185V13.3477C31.5 11.6908 30.1569 10.0488 28.5 10.0488Z" stroke="#FF5500" stroke-width="2.57143" stroke-linecap="round" stroke-linejoin="round" />
				<path d="M33.0004 33.7504L30.4688 31.2188" stroke="#FF5500" stroke-width="2.57143" stroke-linecap="round" stroke-linejoin="round" />
				<path d="M27.1666 32.5833C29.7439 32.5833 31.8333 30.4939 31.8333 27.9166C31.8333 25.3393 29.7439 23.25 27.1666 23.25C24.5893 23.25 22.5 25.3393 22.5 27.9166C22.5 30.4939 24.5893 32.5833 27.1666 32.5833Z" stroke="#FF5500" stroke-width="2.57143" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
		</button>
	)
}

const WelcomeBanner = ({setIsOpen}) => {
	// const [user, setUser] = useState();
	const user = useCandidateUserStore((state) => state.user);

	// console.log('user data at banner  : ', user.role)


	return (
		<div
			className=" rounded-md shadow-lg p-4  text-white bg-primary-500 flex justify-between items-center"
			style={{
				backgroundImage: `url(${banner})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center'
			}}

		>
			<div>
				<h1 className="text-3xl font-bold mb-2">Welcome back, {user?.first_name}!</h1>
				<p className="text-blue-100">Here's what's happening with your job search today.</p>
			</div>
			{/* {user?.role === 'client' ? (
				<RecruterBanner  setIsOpen={setIsOpen} />

			) : (
				<CandidateBanner />
			)} */}
		</div>
	);
};

export default WelcomeBanner; 