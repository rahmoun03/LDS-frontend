import Noise from './ui/Noise'

const FooterBackground = () => {

    return (
        <div className='w-full h-full absolute top-0 left-0'>
            <Noise
                patternSize={250}
                patternScaleX={2}
                patternScaleY={2}
                patternRefreshInterval={2}
                patternAlpha={20}
                />
        </div>
    );
}

export default FooterBackground;
