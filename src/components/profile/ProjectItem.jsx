import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';

const ProjectItem = ({ project, onEdit, onDelete }) => {
	const { name, description } = project;

	return (
		<div className="border-l-4 border-blue-600 pl-4">
			<div className="flex justify-between items-start">
				<div>
					<h3 className="font-semibold text-[#1F325A]">{name}</h3>
					<p className="text-gray-900 text-sm mt-1">{description}</p>
				</div>

				{/* Action buttons */}
				<div className="flex items-center gap-2 ml-4">
					<button
						onClick={() => onEdit(project)}
						className="p-1 text-blue-500 hover:text-blue-700 transition-colors cursor-pointer"
						title="Edit"
					>
						<Pencil className="w-4 h-4" color='#1F325A' />
					</button>
					<button
						onClick={() => onDelete(project)}
						className="p-1 text-red-500 hover:text-red-700 transition-colors cursor-pointer"
						title="Delete"
					>
						<Trash2 className="w-4 h-4" color='#1F325A' />
					</button>
				</div>
			</div>
		</div>
	);
};

export default ProjectItem;
