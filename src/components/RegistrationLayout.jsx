import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Background from './Background';
import Stepper from './Stepper';
import { useSocketStore } from '../store/socketStore'
import { useGetAccessToken } from '../store/useAccessToken'




function RegistrationLayout() {
	const connect = useSocketStore((e) => e.connect)
	const access = useGetAccessToken((e) => e.access)

	useEffect(() => {
		console.log('RegistrationLayout - access changed : ', access);
		connect(access);
	}, [access]);

	return (
		<div className="relative min-h-screen w-full flex flex-col justify-center items-center text-gray-800 font-sans bg-[#F9FAFB]">
			<div className="relative flex flex-col py-12 gap-2 px-2 max-w-4xl w-full">
				<Stepper />
				<Outlet />
			</div>
		</div>
	);
}

export default RegistrationLayout;
