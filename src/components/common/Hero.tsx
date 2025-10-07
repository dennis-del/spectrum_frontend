import { MdArrowForwardIos } from "react-icons/md";
import BorderHover from "../BorderHover";
import { useState } from "react";
import h1 from "../../assets/h1.webp";
import h2 from "../../assets/h2.webp";
import h3 from "../../assets/h3.webp";
import h4 from "../../assets/h4.webp";
import h5 from "../../assets/h5.webp";

const Hero = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Desktop images with depth perspective
  const desktopImages = [
    { src: h4, rotation: -25, width: 200, height: 450, zIndex: 50, xOffset: -380, yOffset: 125 },
    { src: h2, rotation: -12, width: 180, height: 300, zIndex: 40, xOffset: -190, yOffset: 60 },
    { src: h1, rotation: 0, width: 160, height: 200, zIndex: 30, xOffset: 0, yOffset: 0 },
    { src: h3, rotation: 12, width: 180, height: 300, zIndex: 40, xOffset: 190, yOffset: 60 },
    { src: h5, rotation: 25, width: 200, height: 450, zIndex: 50, xOffset: 375, yOffset: 120 },
  ];

  // Mobile/tablet carousel images
  const mobileImages = [
    { src: h1, rotation: -5 },
    { src: h2, rotation: 0 },
    { src: h3, rotation: 5 },
    { src: h4, rotation: -3 },
    { src: h5, rotation: 3 },
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === mobileImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? mobileImages.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="w-full max-w-[1320px] h-auto min-h-[200px] md:min-h-[317px] mt-5 md:mt-[6px] lg:mt-[16px] mx-auto px-4 sm:px-6 lg:px-8 opacity-100 flex flex-col items-center justify-center gap-6 sm:gap-8 md:gap-[50px] py-8 md:py-0">
      {/* Text Content */}
      <div className="w-full flex flex-col items-center gap-4 sm:gap-5 md:gap-6">
        {/* Main Heading */}
        <h1 className="w-full font-['Saira'] font-light text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.1] sm:leading-[1.2] md:leading-[1.3] lg:leading-[100%] tracking-normal text-center">
          <span className="text-white block mb-2 sm:mb-3 md:mb-4">
            Empowering Investment Decisions
          </span>
          <span className="gradient-text block">
            with Data-Driven Market Research
          </span>
        </h1>

        {/* Subheading */}
        <h5 className="w-full max-w-[90%] sm:max-w-[80%] md:max-w-[1320px] font-['Space_Grotesk'] font-normal text-sm sm:text-base md:text-lg lg:text-[18px] leading-[1.3] sm:leading-[1.4] md:leading-[1.2] lg:leading-[100%] tracking-normal text-center gradient-text">
          Providing in-depth financial market analysis, trends, and strategic
          insights for investors and businesses.
        </h5>
      </div>

      {/* CTA Button */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <BorderHover className="w-full max-w-[240px] sm:max-w-[286px] h-10 md:h-[50px] rounded-2xl md:rounded-[16px]">
          <div className="flex items-center justify-between w-full h-full px-3 md:px-[14px]">
            <p
              className={`font-['Space_Grotesk'] text-sm transition-all duration-300 ${
                isHovered ? "text-[#0E0E0E]" : "gradient-text"
              }`}
            >
              Get a Free Market Report
            </p>
            <div
              className={`rounded-md p-1 ml-3 transition-all duration-300 ${
                isHovered ? "bg-[#0E0E0E]" : "gradient-icon"
              }`}
            >
              <MdArrowForwardIos
                size={14}
                className={`md:size-[14px] transition-all duration-300 ${
                  isHovered ? "text-yellow-300" : "text-[#0E0E0E]"
                }`}
              />
            </div>
          </div>
        </BorderHover>
      </div>

      {/* Desktop Arc Structure - Show on lg screens and above */}
      <div className="hidden lg:block relative w-full h-[100px] md:h-[250px]">
        <div className="flex items-end justify-center absolute w-full h-full">
          {desktopImages.map((image, index) => (
            <div
              key={index}
              className="absolute bottom-0 transition-all duration-500"
              style={{
                left: `calc(50% + ${image.xOffset}px)`,
                transform: `translateX(-50%) rotateY(${image.rotation}deg) translateY(${image.yOffset}px)`,
                zIndex: image.zIndex,
                transformStyle: "preserve-3d",
              }}
            >
              <img
                src={image.src}
                alt={`Gallery ${index + 1}`}
                className="rounded-lg shadow-2xl object-cover"
                style={{
                  width: `${image.width}px`,
                  height: `${image.height}px`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Curved Bow Line */}
        <div className="absolute w-full h-32 mt-75 pointer-events-none">
          <svg
            className="w-full h-full"
            viewBox="0 0 1400 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M 200 130 Q 700 -120 1220 130"
              stroke="url(#curvedGradient)"
              strokeWidth="3"
              fill="none"
            />
            <defs>
              <linearGradient id="curvedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C69A2C" />
                <stop offset="34.88%" stopColor="#F4DD94" />
                <stop offset="69.67%" stopColor="#FCF1BA" />
                <stop offset="100%" stopColor="#C69538" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Tablet Layout - Show on md screens (iPad Mini, Air) */}
      <div className="hidden md:block lg:hidden w-full py-6">
        <div className="flex justify-center items-end gap-4 px-8">
          {desktopImages.slice(1, 4).map((image, index) => (
            <div
              key={index}
              className="transition-transform duration-300"
              style={{
                transform: `rotateY(${image.rotation}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <img
                src={image.src}
                alt={`Gallery ${index + 2}`}
                className="rounded-lg shadow-xl object-cover"
                style={{
                  width: `${image.width * 0.7}px`,
                  height: `${image.height * 0.7}px`,
                }}
              />
            </div>
          ))}
        </div>
        
        {/* Simple line for tablet */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C69A2C] to-transparent mt-8 mx-auto max-w-md" />
      </div>

      {/* Mobile Carousel - Show on sm and below */}
      <div className="md:hidden w-full max-w-sm mx-auto py-6">
        <div className="relative h-56">
          <div className="flex items-center justify-center h-full">
            <div
              className="rounded-xl overflow-hidden shadow-xl mx-auto"
              style={{
                transform: `perspective(1000px) rotateY(${mobileImages[currentIndex].rotation}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <img
                src={mobileImages[currentIndex].src}
                alt={`Gallery ${currentIndex + 1}`}
                className="w-48 h-56 object-cover"
              />
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white rounded-full p-2 transition-all duration-200 z-10"
          >
            <MdArrowForwardIos className="rotate-180" size={18} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white rounded-full p-2 transition-all duration-200 z-10"
          >
            <MdArrowForwardIos size={18} />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-6 space-x-2">
          {mobileImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? "bg-gradient-to-r from-[#C69A2C] to-[#C69538] scale-125" 
                  : "bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;