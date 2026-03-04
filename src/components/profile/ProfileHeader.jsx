import React from 'react';


const ProfileHeader = ({ user }) => {
  const { name, title, location, email, avatar, phone_number} = user;

  console.log('avatar :', avatar);

  return (
	<div className="bg-white border border-[#D8D8D8] rounded-md shadow-xs p-8 mb-8 text-black">
	  <div className="flex items-center gap-6 font-[Montserrat]">
		<img src={avatar} alt="pro" className="w-32 h-32 rounded-full border-3 border-primary-500 border-t-1" />
		<div>
		  <h1 className="text-3xl font-bold mb-2">{name}</h1>
		  <p className="text-[#414651] font-semibold mb-4">{title}</p>
		  <div className="flex gap-4 font-normal">
			<span className="flex items-center gap-2">
			  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
			  </svg>
			  {location}
			</span>
			<span className="flex items-center gap-2">
			  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
			  </svg>
			  {email}
			</span>
			<span className="flex items-center gap-2">
			  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
			  </svg>
			  {phone_number}
			</span>
		  </div>
		</div>
	  </div>
	</div>
  );
};

export default ProfileHeader; 