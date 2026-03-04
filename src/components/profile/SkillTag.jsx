import React from 'react';
import { X } from 'lucide-react';

const SkillTag = ({ skill }) => {
	return (
		<span className="bg-[#535862] text-white font-[Montserrat] px-3 py-1 rounded-full">
			{skill}
		</span>
	);
};

export default SkillTag; 