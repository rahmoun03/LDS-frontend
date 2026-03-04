
export function SButton({ Content, Icon, Position, handleClick }) {
	
	
	return (	
		<button 
			className="flex flex-row px-4 py-2 bg-white text-primary-500 border-2 rounded-lg font-bold text-lg hover:bg-gray-500 transition-colors duration-200"
			onClick={() => handleClick()}
		>	
			{ Icon ?
				(Position == 'left' ?
					(
						<>
							{Icon}
							Content
						</>
					) :
					(
						<>
							Content
							{Icon}
						</>
					)
				) :
				{Content}
			}
		</button>
	)
}

export default function PButton({ Content = 'default', Icon = null, Position = null, handleClick }) {
	
	return (	
		<button 
			className="px-4 py-2 bg-primary-500 text-white rounded-lg font-bold text-lg hover:bg-[#E04B00] transition-colors duration-200 "
			onClick={() => handleClick()}
		>	
			{ Icon ?
				(Position == 'left' ?
					(
						<>
							{Icon}
							Content
						</>
					) :
					(
						<>
							Content
							{Icon}
						</>
					)
				) :
				{Content}
			}
		</button>
	)
}