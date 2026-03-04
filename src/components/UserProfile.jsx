import React, { useEffect } from "react";
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
} from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useNavigate } from 'react-router-dom';
import { getCookieValue } from "@/tools/getCookieValue";
import { userProfileData } from '@/api/auth';
import { useState } from "react";
import { useCandidateUserStore } from "../store/UserStore";
import { logoutUser } from '@/api/auth'


const UserProfile = () => {

	console.log('UserProfile mounted !!');


	const [user, setUser] = useState();
	// const getUser = useCandidateUserStore((state) => state.getUser);
	const data = useCandidateUserStore((state) => state.user);
	const navigate = useNavigate();

	// useEffect(() => {
	// 	getUser();
	// }, [])

	useEffect(() => {
		setUser(data)
	}, [data])


	const csrf = getCookieValue("csrftoken");

	const handleLogout = async () => {
		logoutUser();
		navigate('/login');
	};

	let settingLink = "/candidate/settings";

	if (user?.role === "client") {
		settingLink = "/client/settings";
	}

	return (
		<DropdownMenu >
			<DropdownMenuTrigger className="flex items-center gap-2 cursor-pointer focus:outline-none  font-[Montserrat]">
				<Avatar className="w-10 h-10 ">
					<AvatarImage
						className='object-cover'
						src={`${window.location.origin}${user?.avatar}`}
						alt={user?.first_name}
					/>
					<AvatarFallback>
						{user?.first_name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "CA"}
					</AvatarFallback>
				</Avatar>
				{/* <span className="font-semibold text-[#1F325A]">{user?.first_name + ' ' + user?.last_name}</span> */}
			</DropdownMenuTrigger>
			<DropdownMenuContent
				align="end"
				className="w-68 bg-white border-1 border-primary-500 mt-6 font-[Montserrat] text-semibold"
			>
				<DropdownMenuLabel className={'flex flex-col p-4'}>
					My Account
					<span className="text-gray-500">{user?.email}</span>
				</DropdownMenuLabel>
				<DropdownMenuSeparator className={'bg-gray-200'} />
				{user?.role === 'candidate' &&
					<Link to='/candidate/profile'>
						<DropdownMenuItem className={'px-4 py-2 cursor-pointer'}>
							<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M9 9.75C11.0711 9.75 12.75 8.07107 12.75 6C12.75 3.92893 11.0711 2.25 9 2.25C6.92893 2.25 5.25 3.92893 5.25 6C5.25 8.07107 6.92893 9.75 9 9.75Z" stroke="#717680" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
								<path d="M15 15.75C15 14.1587 14.3679 12.6326 13.2426 11.5074C12.1174 10.3821 10.5913 9.75 9 9.75C7.4087 9.75 5.88258 10.3821 4.75736 11.5074C3.63214 12.6326 3 14.1587 3 15.75" stroke="#717680" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
							Profile
						</DropdownMenuItem>
						<DropdownMenuSeparator className={'bg-gray-200'} />
					</Link>
				}
				{/* <Link to='/candidate/support'>
					<DropdownMenuItem className={'px-4 py-2 cursor-pointer'}>
						<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M2.25 8.25H4.5C4.89782 8.25 5.27936 8.40804 5.56066 8.68934C5.84196 8.97064 6 9.35218 6 9.75V12C6 12.3978 5.84196 12.7794 5.56066 13.0607C5.27936 13.342 4.89782 13.5 4.5 13.5H3.75C3.35218 13.5 2.97064 13.342 2.68934 13.0607C2.40804 12.7794 2.25 12.3978 2.25 12V8.25ZM2.25 8.25C2.25 7.36358 2.42459 6.48583 2.76381 5.66689C3.10303 4.84794 3.60023 4.10382 4.22703 3.47703C4.85382 2.85023 5.59794 2.35303 6.41689 2.01381C7.23583 1.67459 8.11358 1.5 9 1.5C9.88642 1.5 10.7642 1.67459 11.5831 2.01381C12.4021 2.35303 13.1462 2.85023 13.773 3.47703C14.3998 4.10382 14.897 4.84794 15.2362 5.66689C15.5754 6.48583 15.75 7.36358 15.75 8.25M15.75 8.25V12C15.75 12.3978 15.592 12.7794 15.3107 13.0607C15.0294 13.342 14.6478 13.5 14.25 13.5H13.5C13.1022 13.5 12.7206 13.342 12.4393 13.0607C12.158 12.7794 12 12.3978 12 12V9.75C12 9.35218 12.158 8.97064 12.4393 8.68934C12.7206 8.40804 13.1022 8.25 13.5 8.25H15.75Z" stroke="#717680" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
							<path d="M15.75 12V13.5C15.75 14.2956 15.4339 15.0587 14.8713 15.6213C14.3087 16.1839 13.5456 16.5 12.75 16.5H9" stroke="#717680" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
						</svg>
						support
					</DropdownMenuItem>
					<DropdownMenuSeparator className={'bg-gray-200'}/>
				</Link> */}
				<Link to={settingLink}>
					<DropdownMenuItem className={'px-4 py-2 cursor-pointer'}>
						<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M7.25177 3.1026C7.29309 2.66786 7.49502 2.26414 7.8181 1.97031C8.14117 1.67649 8.56219 1.51367 8.99889 1.51367C9.4356 1.51367 9.85662 1.67649 10.1797 1.97031C10.5028 2.26414 10.7047 2.66786 10.746 3.1026C10.7709 3.38344 10.863 3.65417 11.0146 3.89186C11.1662 4.12955 11.3729 4.32721 11.6171 4.46811C11.8613 4.60901 12.1359 4.689 12.4175 4.70132C12.6992 4.71363 12.9797 4.6579 13.2353 4.53885C13.6321 4.35869 14.0818 4.33262 14.4968 4.46572C14.9118 4.59882 15.2624 4.88156 15.4804 5.25893C15.6984 5.6363 15.7682 6.08128 15.6763 6.50728C15.5843 6.93328 15.3371 7.30981 14.9828 7.5636C14.7521 7.72549 14.5637 7.94056 14.4337 8.19062C14.3037 8.44068 14.2358 8.71838 14.2358 9.00023C14.2358 9.28207 14.3037 9.55977 14.4337 9.80983C14.5637 10.0599 14.7521 10.275 14.9828 10.4369C15.3371 10.6906 15.5843 11.0672 15.6763 11.4932C15.7682 11.9192 15.6984 12.3642 15.4804 12.7415C15.2624 13.1189 14.9118 13.4016 14.4968 13.5347C14.0818 13.6678 13.6321 13.6418 13.2353 13.4616C12.9797 13.3426 12.6992 13.2868 12.4175 13.2991C12.1359 13.3114 11.8613 13.3914 11.6171 13.5323C11.3729 13.6732 11.1662 13.8709 11.0146 14.1086C10.863 14.3463 10.7709 14.617 10.746 14.8979C10.7047 15.3326 10.5028 15.7363 10.1797 16.0301C9.85662 16.324 9.4356 16.4868 8.99889 16.4868C8.56219 16.4868 8.14117 16.324 7.8181 16.0301C7.49502 15.7363 7.29309 15.3326 7.25177 14.8979C7.22698 14.6169 7.13484 14.3461 6.98317 14.1083C6.83149 13.8705 6.62475 13.6728 6.38044 13.5319C6.13614 13.391 5.86147 13.311 5.5797 13.2988C5.29794 13.2865 5.01737 13.3424 4.76177 13.4616C4.36494 13.6418 3.91526 13.6678 3.50027 13.5347C3.08527 13.4016 2.73465 13.1189 2.51663 12.7415C2.29862 12.3642 2.22881 11.9192 2.32079 11.4932C2.41277 11.0672 2.65997 10.6906 3.01427 10.4369C3.24498 10.275 3.43332 10.0599 3.56334 9.80983C3.69335 9.55977 3.76123 9.28207 3.76123 9.00023C3.76123 8.71838 3.69335 8.44068 3.56334 8.19062C3.43332 7.94056 3.24498 7.72549 3.01427 7.5636C2.66047 7.30969 2.41371 6.9333 2.32195 6.50759C2.23018 6.08188 2.29998 5.63726 2.51776 5.26014C2.73554 4.88302 3.08575 4.60034 3.50034 4.46703C3.91492 4.33373 4.36426 4.35933 4.76102 4.53885C5.01659 4.6579 5.29708 4.71363 5.57874 4.70132C5.86041 4.689 6.13497 4.60901 6.37917 4.46811C6.62338 4.32721 6.83004 4.12955 6.98167 3.89186C7.1333 3.65417 7.22543 3.38344 7.25027 3.1026" stroke="#717680" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
							<path d="M9 11.25C10.2426 11.25 11.25 10.2426 11.25 9C11.25 7.75736 10.2426 6.75 9 6.75C7.75736 6.75 6.75 7.75736 6.75 9C6.75 10.2426 7.75736 11.25 9 11.25Z" stroke="#717680" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
						</svg>
						Settings
					</DropdownMenuItem>
					<DropdownMenuSeparator className={'bg-gray-200'} />
				</Link>
				<DropdownMenuItem
					onClick={handleLogout}
					className="cursor-pointer text-red-500 px-4 py-2"
				>
					<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M12 12.75L15.75 9L12 5.25" stroke="#ff0000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
						<path d="M15.75 9H6.75" stroke="#ff0000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
						<path d="M6.75 15.75H3.75C3.35218 15.75 2.97064 15.592 2.68934 15.3107C2.40804 15.0294 2.25 14.6478 2.25 14.25V3.75C2.25 3.35218 2.40804 2.97064 2.68934 2.68934C2.97064 2.40804 3.35218 2.25 3.75 2.25H6.75" stroke="#ff0000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
					Logout
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};

export default UserProfile;