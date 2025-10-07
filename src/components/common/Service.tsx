import { useState } from "react";
import Topicon from "../../assets/service_top_icon.svg";
import service_img from "../../assets/service_img.webp";
import { MdArrowForwardIos } from "react-icons/md";
import BorderHover from "../BorderHover";
import s1 from "../../assets/s1_serv.svg";
import s2 from "../../assets/s2_serv.svg";
import s3 from "../../assets/s3_serv.svg";
import s4 from "../../assets/s4_serv.svg";
import Border from "../Border";
import { LiaLongArrowAltRightSolid } from "react-icons/lia";

const Service = () => {
  const [isHovered, setIsHovered] = useState(false);

  const serviceItems = [
    {
      id: 1,
      icon: s1,
      title: "1. Equity Market Analysis",
      description:
        "Gain an edge with Spectron's insights into stock performance and emerging trends. We provide actionable investment strategies for confident market navigation.",
      buttonText: "Explore Equity Insights",
    },
    {
      id: 2,
      icon: s2,
      title: "2. Macroeconomic Research",
      description:
        "Understand the broader economic landscape. Our reports cover inflation, GDP forecasts, and global factors directly impacting your investments.",
      buttonText: "View Macro Reports",
    },
    {
      id: 3,
      icon: s3,
      title: "3. Cryptocurrency & Digital Assets",
      description:
        "Navigate the volatile digital frontier. Our comprehensive reports cover Bitcoin, Ethereum, and key Blockchain trends for informed crypto strategies.",
      buttonText: "Discover Crypto Insights",
    },
    {
      id: 4,
      icon: s4,
      title: "4. Forex & Currency Market Research",
      description:
        "Access timely intelligence on exchange rate predictions and global currency trends. Optimize your strategies in the dynamic forex market.",
      buttonText: "Analyze Currency Trends",
    },
  ];

  return (
    <div>
      <img
        src={Topicon}
        alt="Service Icon"
        className="ml-auto mt-6 md:mt-10 px-4 md:px-[60px]"
      />
      <div className="w-full h-auto opacity-100 flex flex-col mt-4 md:mt-5 gap-6 md:gap-10 px-4 md:px-[60px]">
        <div className="w-full flex flex-col gap-4 md:gap-6">
          <h5 className="w-full font-['Space_Grotesk'] font-medium text-sm md:text-[16px] gradient2-text opacity-100">
            Comprehensive Financial Market Research
          </h5>
          <h1 className="w-full font-['Saira'] font-light text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-[54px] leading-[1.1] md:leading-[1.2] lg:leading-[100%] tracking-[0%] gradient-text opacity-100">
            Gain global asset class insights for smarter investment decisions.
          </h1>
        </div>

        <div>
          <div className="w-full flex flex-col lg:flex-row justify-between items-center opacity-100 gap-6 md:gap-8 lg:gap-10">
            <img
              src={service_img}
              alt="Service Visualization"
              className="w-full lg:w-1/2 h-auto max-h-[200px] md:max-h-[250px] lg:max-h-[280px] rounded-[16px] opacity-100 object-cover"
            />
            <div className="w-full lg:w-1/2 h-auto flex flex-col gap-4 md:gap-6 lg:gap-[24px] opacity-100 justify-center">
              <h2 className="font-['Space_Grotesk'] font-medium text-xl md:text-2xl lg:text-3xl xl:text-[36px] leading-[1.1] md:leading-[1.2] lg:leading-[100%] tracking-[0%] gradient-text">
                <span className="golden-text text-lg md:text-xl lg:text-2xl">
                “
                </span>
                Where others see chaos, we reveal clarity
                <span className="golden-text text-lg md:text-xl lg:text-2xl">
                ”
                </span>
              </h2>
              <p className="font-['Space_Grotesk'] font-normal text-sm md:text-base lg:text-[18px] leading-[1.4] md:leading-[1.3] gradient2-text">
                In a world of information overload, Spectron Research cuts
                through the noise. Our advanced analytics, predictive models,
                and expert human analysis provide the unparalleled clarity you
                need to make confident, strategic investment decisions and seize
                hidden opportunities.
              </p>
            </div>
          </div>

          {/* Dynamic Services Grid */}
          <div className="w-full mt-8 md:mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
              {serviceItems.map((service) => (
                <div
                  key={service.id}
                  className="w-full h-auto opacity-100 flex flex-col gap-4 md:gap-6 lg:gap-[36px] p-4 md:p-6 rounded-[16px]"
                >
                  <div className="flex items-center gap-3 md:gap-4 border-b border-[#888888] pb-4 md:pb-5">
                    <Border
                      className="w-10 h-10 md:w-[46px] md:h-[46px] flex items-center justify-center"
                      innerClassName="justify-center"
                    >
                      <img
                        src={service.icon}
                        alt={service.title}
                        className="w-5 h-5 md:w-[24px] md:h-[24px]"
                      />
                    </Border>
                  </div>
                  <div className="w-full h-auto opacity-100 flex flex-col gap-3 md:gap-[24px]">
                    <h2 className="w-full font-['Space_Grotesk'] font-medium text-lg md:text-xl lg:text-2xl xl:text-[30px] gradient-text opacity-100">
                      {service.title}
                    </h2>
                    <p className="w-full font-['Space_Grotesk'] font-normal text-sm md:text-base lg:text-[18px] gradient2-text opacity-100">
                      {service.description}
                    </p>
                  </div>
                  <div className="w-auto h-[24px] opacity-100 flex items-center gap-[10px]">
                    <h4 className="font-['Space_Grotesk'] font-medium text-base md:text-[18px] leading-[100%] tracking-[0%] gradient-text">
                      {service.buttonText}
                    </h4>
                    <LiaLongArrowAltRightSolid
                      className="text-[#d9d9d9]"
                      size={20}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="w-full flex items-center justify-center mt-8 md:mt-12"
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
        </div>
      </div>
    </div>
  );
};

export default Service;
