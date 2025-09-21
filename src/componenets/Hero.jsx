import 'boxicons/css/boxicons.min.css'
import Spline from '@splinetool/react-spline';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

export const Hero = () => {

  useEffect(()=>{
    AOS.init({
      duration: 1500,
      once:true,
    })
  })

  return (

    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)]">
      
      {/* Left Section */}
      <div data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[60%] lg:mt-0">  
        
        {/* Badge */}
        <div className="relative flex items-center gap-2 w-[95%] sm:w-48 h-10 
                        bg-gradient-to-r from-[#656565] to-[#e99b63] 
                        shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full px-4 text-white font-medium">
          <i className="bx bx-diamond bx-flip-horizontal"></i>
          INTRODUCING
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wider my-8">
          EMAIL FOR
          <br />
          Developers
        </h1>

        {/* Subtext */}
        <p className="text-base sm:text-lg tracking-wider text-gray-400 max-w-[25rem] lg:max-w-[30rem]">
          The best way to reach humans instead of spam folders, deliver transactional 
          and marketing emails at scale.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 mt-8">
          <a 
            href="#" 
            className="border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] flex items-center gap-2"
          >
            Documentation <i className="bx bx-link-external"></i>
          </a>

          <a 
            href="#" 
            className="border border-[#2a2a2a] py-2 sm:py-3 px-8 sm:px-10 rounded sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] bg-gray-300 text-black hover:text-white flex items-center gap-2"
          >
            GetStarted <i className="bx bx-right-arrow-alt"></i>
          </a>
        </div>
      </div>
      {/* {3drobot} */}
       <Spline data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0" 
            data-aos-duration="3000"
            className='absolute lg:top-0 top-[-20%] bottom-0 lg:left-[25%] sm:left-[-2%] h-full'scene="https://prod.spline.design/Dq6EOUCF5Af7GLo8/scene.splinecode" />
    </main>
  )
}
