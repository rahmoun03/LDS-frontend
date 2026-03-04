import Rec from '../../../public/herosection/Recruiter.png';
import Seek from '../../../public/herosection/Seeker.png';
import Honey from '../../../public/herosection/hon.webp';
import Honey1 from '../../../public/herosection/hon2.webp';
import logo from '../../../public/logo/HiveXperience.png'

export const RecruterAndSeeker = () => {
    const cart = (img, title, position, hon) => {
        // Determine classes based on position
        const positionClasses = position === 'left' ?
            {
                bgPosition: 'left-0 origin-top-left',
                imgPosition: 'left-0 origin-top-left'
            } : {
                bgPosition: 'right-0 origin-top-right',
                imgPosition: 'right-0 origin-top-right'
            };

        return (
            <div className="relative flex flex-col items-center justify-center p-4 sm:p-6 w-full sm:w-80 md:w-72 lg:w-80 h-64 sm:h-72 md:h-80 bg-white shadow-lg rounded-lg overflow-hidden group transition-all hover:shadow-xl">
                {/* Background overlay */}
                <div className="absolute inset-0 bg-primary-500 opacity-0 
                                     group-hover:opacity-100 
                                    transition-all duration-500 origin-center rounded-lg"></div>
                
                {/* Decorative Honey Image */}
                <img
                    src={hon}
                    alt="Decorative background"
                    className={`absolute top-0 ${positionClasses.imgPosition} w-0 h-0 object-cover opacity-70 
                         group-hover:w-44 group-hover:h-44 sm:group-hover:w-52 sm:group-hover:h-52 md:group-hover:w-56 md:group-hover:h-56
                        transition-all duration-600 ease-[cubic-bezier(0.65,0,0.35,1)] rounded-lg`}
                />

                {/* Content */}
                <div className="relative flex flex-col items-center gap-4 sm:gap-6 md:gap-8 text-center z-10">
                    {/* Main image */}
                    <img
                        src={img}
                        alt={`${title} Icon`}
                        className="object-contain w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-35 lg:h-35 mb-2 sm:mb-4 group-hover:scale-110 transition-transform duration-300"
                    />
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-black text-center group-hover:text-white transition duration-300">
                        {title}
                    </h3>
                </div>
            </div>
        );
    }

    return (
        <div className='bg-[#F5F2FF] py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8'>
            <div className='mx-auto max-w-7xl flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[70vh] md:min-h-screen gap-6 sm:gap-8 md:gap-12'>
                
                {/* Header Section */}
                <div className='flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center px-4'>
                    <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#1F325A] leading-tight'>
                        Start your journey with
                    </h2>
                    <img 
                        src={logo} 
                        alt="HiveXperience Logo" 
                        className='h-6 sm:h-8 md:h-10 lg:h-12 object-contain' 
                    />
                </div>

                {/* Cards Container */}
                <div className='flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-4 md:gap-6 lg:gap-8 w-full max-w-4xl'>
                    {cart(Rec, "Recruiter", "left", Honey1)}
                    {cart(Seek, "Seeker", "right", Honey)}
                </div>
            </div>
        </div>
    );
}