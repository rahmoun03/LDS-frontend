// EducationItem.jsx
import React from "react";
import { Pencil, Trash2 } from 'lucide-react';


export default function EducationItem({ education,  onEdit, onDelete}) {
	const {school, end_date, start_date, description, degree} = education;
	return (
		<div
			className="border-l-4 border-[#E84435] pl-4"
		>
			<div className="flex justify-between items-start">
				<div>
					<h3 className="font-semibold text-[#1F325A]">
						{degree || 'N/A'}
					</h3>
					<p className="text-gray-600">{school || 'N/A'}</p>
				</div>

				<div className="flex items-center gap-2">
					<span className="text-sm text-gray-500">
						{start_date} - {(end_date ? end_date: 'Present')}
					</span>

					{/* Action buttons */}
					<button
						onClick={() => onEdit(education)}
						className="p-1 text-blue-500 hover:text-blue-700 transition-colors cursor-pointer"
						title="Edit"
					>
						<Pencil className="w-4 h-4" color="#1F325A" />
					</button>
					<button
						onClick={() => onDelete(education)}
						className="p-1 text-red-500 hover:text-red-700 transition-colors cursor-pointer"
						title="Delete"
					>
						<Trash2 className="w-4 h-4" color="#1F325A" />
					</button>
				</div>
			</div>
			<p className="mt-2 text-gray-600">
				{description || 'No description'}
			</p>
		</div>
	);
}
