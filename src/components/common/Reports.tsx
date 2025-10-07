import r1 from "../../assets/r1.webp";
import r2 from "../../assets/r2.webp";
import r3 from "../../assets/r3.webp";
import { LiaLongArrowAltRightSolid } from "react-icons/lia";

const Reports = () => {
  // Dynamic reports data
  const reportItems = [
    {
      id: 1,
      image: r1,
      title: "Q2 2025 Macro Outlook",
      description: "Our comprehensive deep-dive into the second quarter's macroeconomic indicators, inflation forecasts, and global economic shifts.",
      buttonText: "Download Report"
    },
    {
      id: 2,
      image: r2,
      title: "Green Tech Investment",
      description: "Specialized analysis on emerging ethical investment opportunities within the sustainable technology sector, highlighting key growth areas.",
      buttonText: "View Analysis"
    },
    {
      id: 3,
      image: r3,
      title: "Daily Market Brief",
      description: "Your rapid-fire summary of today's key market trends, significant stock movements, and crucial economic developments.",
      buttonText: "Read Brief"
    }
  ];

  return (
    <div className="w-full h-auto opacity-100 flex flex-col mt-8 md:mt-16 lg:mt-30 gap-8 md:gap-12 lg:gap-[60px] px-4 sm:px-6 md:px-[60px]">
      {/* Header Section */}
      <div className="w-full flex flex-col gap-4 md:gap-6">
        <h5 className="w-full font-['Space_Grotesk'] font-medium text-sm md:text-base lg:text-[16px] gradient2-text opacity-100">
          Timely Insights, Smart Decisions
        </h5>
        <h1 className="w-full font-['Saira'] font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.1] md:leading-[1.2] gradient-text opacity-100">
          Explore our newest reports and expert analysis, crafted to inform your
          every investment move
        </h1>
      </div>

      {/* Reports Grid */}
      <div className="w-full h-auto opacity-100 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-[30px]">
        {reportItems.map((report, index) => (
          <div 
            key={report.id}
            className={`w-full h-auto opacity-100 flex flex-col gap-4 md:gap-[12px] ${
              index < reportItems.length - 1 
                ? 'md:border-r-0 xl:border-r xl:border-[#888888] xl:pr-4 lg:pr-6' 
                : ''
            } ${
              index === 0 && reportItems.length > 1
                ? 'md:border-r md:border-[#888888] md:pr-4 lg:pr-6 md:mb-0'
                : ''
            }`}
          >
            {/* Image */}
            <img
              src={report.image}
              alt={report.title}
              className="w-full h-[200px] sm:h-[240px] md:h-[260px] lg:h-[280px] rounded-[8px] opacity-100 object-cover"
            />
            
            {/* Content */}
            <div className="w-full h-auto opacity-100 flex flex-col gap-4 md:gap-5 lg:gap-[20px]">
              <div className="w-full h-auto opacity-100 flex flex-col gap-3 md:gap-[12px]">
                <h2 className="w-full font-['Space_Grotesk'] font-medium text-xl sm:text-2xl md:text-2xl lg:text-[30px] gradient-text opacity-100">
                  {report.title}
                </h2>
                <p className="w-full font-['Space_Grotesk'] font-normal text-sm sm:text-base md:text-base lg:text-[18px] gradient2-text opacity-100">
                  {report.description}
                </p>
              </div>
              
              {/* Button */}
              <div className="w-auto h-auto opacity-100 flex items-center gap-2 md:gap-[10px]">
                <h4 className="font-['Space_Grotesk'] font-medium text-sm md:text-base lg:text-[18px] leading-[100%] tracking-[0%] gradient-text">
                  {report.buttonText}
                </h4>
                <LiaLongArrowAltRightSolid className="text-[#d9d9d9] w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;