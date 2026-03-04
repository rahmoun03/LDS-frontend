import React from 'react';

const ProfileSection = ({ title, children, showAddButton = true, showEditeButton = false, onAddClick, onEditClick }) => {

	return (
		<div className="bg-white border border-[#D8D8D8] rounded-xl shadow-xs p-6 font-[Montserrat]">
			<div className="flex justify-between items-center mb-4">
				<h2 className="text-xl text-black font-medium">{title}</h2>
				<div className='gap-4 flex flex-row'>
					{showAddButton && (
					<button 
						className="text-primary-500 hover:text-orange-800 cursor-pointer bg-gray-100 p-2 rounded-full"
						onClick={onAddClick}
					>
						<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
						</svg>
					</button>
					)}
					{showEditeButton && (
					<button 
						className="text-primary-500 hover:text-orange-800 cursor-pointer bg-gray-100 p-2 rounded-full"
						onClick={onEditClick}
					>
						<svg className='w-4 h-4' viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M27.4004 8.87157C28.0826 8.18954 28.466 7.26444 28.4661 6.29979C28.4662 5.33514 28.0831 4.40995 27.4011 3.72775C26.7191 3.04555 25.794 2.66223 24.8293 2.66211C23.8647 2.66199 22.9395 3.04508 22.2573 3.72711L5.03682 20.9514C4.73724 21.2501 4.51568 21.6179 4.39167 22.0224L2.68717 27.6378C2.65382 27.7494 2.6513 27.8679 2.67988 27.9808C2.70846 28.0937 2.76706 28.1968 2.84948 28.2791C2.9319 28.3614 3.03506 28.4198 3.14801 28.4482C3.26096 28.4766 3.37949 28.4739 3.49103 28.4404L9.10774 26.7372C9.51183 26.6143 9.87957 26.3941 10.1787 26.0959L27.4004 8.87157Z" stroke="#FF5500" stroke-width="2.58062" stroke-linecap="round" stroke-linejoin="round"/>
							<path d="M19.4375 6.5332L24.5987 11.6944" stroke="#FF5500" stroke-width="2.58062" stroke-linecap="round" stroke-linejoin="round"/>
						</svg>
					</button>
					)}
				</div>
			</div>
			{children}
		</div>
	);
};

export default ProfileSection; 