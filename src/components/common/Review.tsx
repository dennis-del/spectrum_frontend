import c1 from "../../assets/c1.webp";
import c2 from "../../assets/c2.webp";
import c_icon from "../../assets/comment_icon.svg";
import { LiaLongArrowAltRightSolid } from "react-icons/lia";
import { LiaLongArrowAltLeftSolid } from "react-icons/lia";
import { useState } from "react";

// Types
interface Testimonial {
  id: number;
  image: string;
  name: string;
  position: string;
  description: string;
}

const Review = () => {
  // Testimonials data - you can move this to a separate file or fetch from API
  const testimonials: Testimonial[] = [
    {
      id: 1,
      image: c1,
      name: "Anjali Sharma",
      position: "Chief Investment Officer",
      description: "Spectron Research's insights have been invaluable in navigating the complexities of the global equity markets. Their in-depth analysis and timely reports have directly contributed to our improved portfolio performance. We particularly appreciate their forward-thinking approach and the clarity they bring to critical investment decisions."
    },
    {
      id: 2,
      image: c2, // Make sure to import c2 or use appropriate image
      name: "Raj Patel",
      position: "Portfolio Manager",
      description: "The quality of research and depth of analysis provided by Spectron Research is exceptional. Their market insights have helped us identify opportunities we would have otherwise missed. The team's expertise in emerging markets is particularly impressive."
    },
    {
      id: 3,
      image: c1, // You can add more images as needed
      name: "Sarah Chen",
      position: "Financial Analyst",
      description: "Working with Spectron has transformed our investment strategy. Their data-driven approach and comprehensive reports give us the confidence to make informed decisions in volatile market conditions."
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    console.log("Next clicked, current:", currentTestimonial); // Debug log
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    console.log("Prev clicked, current:", currentTestimonial); // Debug log
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const current = testimonials[currentTestimonial];

  console.log("Current testimonial:", currentTestimonial); // Debug log

  return (
    <div className="w-full h-auto mt-8 md:mt-16 lg:mt-30 opacity-100 flex flex-col lg:flex-row justify-between items-center gap-8 md:gap-12 lg:gap-16 px-4 md:px-[60px]">
      {/* Left Section - Heading & Navigation */}
      <div className="w-full flex flex-col items-center lg:items-start text-center lg:text-left">
        <h1 className="font-['Saira'] font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[54px] leading-[1.1] md:leading-[1.2] gradient2-text">
          What Our Clients Say{" "}
          <span className="font-semibold gradient-text">About us</span>
        </h1>
        
        {/* Navigation & Counter */}
        <div className="flex flex-col items-center lg:items-start gap-4 md:gap-6 mt-6 md:mt-8 lg:mt-10">
          <div className="flex gap-3">
            {/* Option 1: Use regular buttons instead of Border component */}
            <button
              onClick={prevTestimonial}
              className="w-12 h-10 md:w-14 md:h-12 lg:w-[60px] lg:h-[50px] opacity-100 gap-2 md:gap-[10px] p-2 md:p-3 lg:pt-[13px] lg:pr-[18px] lg:pb-[13px] lg:pl-[18px] cursor-pointer hover:opacity-80 transition-opacity border border-[#888888] rounded-lg flex items-center justify-center"
            >
              <LiaLongArrowAltLeftSolid className="text-[#d9d9d9] w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5" />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="w-12 h-10 md:w-14 md:h-12 lg:w-[60px] lg:h-[50px] opacity-100 gap-2 md:gap-[10px] p-2 md:p-3 lg:pt-[13px] lg:pr-[18px] lg:pb-[13px] lg:pl-[18px] cursor-pointer hover:opacity-80 transition-opacity border border-[#888888] rounded-lg flex items-center justify-center"
            >
              <LiaLongArrowAltRightSolid className="text-[#d9d9d9] w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Section - Testimonial Card */}
      <div className="w-full h-auto rounded-[12px] md:rounded-[16px] border border-[#888888] bg-[#1E1E1E] opacity-100 gap-4 md:gap-[10px] p-4 md:p-6 lg:p-[40px]">
        <div className="w-full h-auto opacity-100 flex flex-col lg:flex-row justify-between items-center gap-6 md:gap-8 lg:gap-[24px]">
          {/* Profile Section - Dynamic */}
          <div className="w-full sm:w-[280px] md:w-[200px] h-auto opacity-100 flex flex-col items-center lg:items-start gap-4 md:gap-[16px]">
            <img
              src={current.image}
              alt={current.name}
              className="w-full max-w-[280px] sm:w-[280px] md:w-[200px] h-[160px] sm:h-[200px] md:h-[180px] rounded-[8px] opacity-100 object-cover"
            />
            <div className="w-full max-w-[250px] md:w-[180px] h-auto opacity-100 flex flex-col gap-2 md:gap-[8px] text-center lg:text-left">
              <h5 className="font-['Space_Grotesk'] font-normal text-base md:text-[18px] leading-[100%] tracking-[0%] gradient-text">
                {current.name}
              </h5>
              <p className="font-['Space_Grotesk'] font-normal text-sm md:text-[14px] leading-[100%] tracking-[0%] gradient2-text">
                {current.position}
              </p>
            </div>
          </div>

          {/* Testimonial Section - Dynamic */}
          <div className="w-full h-auto opacity-100 flex flex-col gap-4 md:gap-6 lg:gap-[24px]">
            <img 
              src={c_icon} 
              alt="Testimonial" 
              className="w-8 h-8 md:w-10 md:h-10 lg:w-[40px] lg:h-[40px] mx-auto lg:mx-0" 
            />
            <p className="font-['Space_Grotesk'] font-normal text-sm md:text-base lg:text-[18px] xl:text-[20px] gradient-text text-center lg:text-left">
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;