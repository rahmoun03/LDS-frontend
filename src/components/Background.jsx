import pattern from '/assets/background/pattern.webp'


const Background = () => {
	return (
		<div className='absolute top-0 left-0 w-full h-full bg-repeat opacity-5 bg-[length:512px_512px]'
		style={{ backgroundImage: `url(${pattern})` }}>
		</div>
	)
}

export default Background;