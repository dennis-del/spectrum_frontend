import { LiaLongArrowAltRightSolid } from "react-icons/lia";
import insta from "../../assets/insta.svg";
import fb from "../../assets/Fb.svg";
import twitter from "../../assets/twitter.svg";
import { motion } from "framer-motion";
import icon from "../../assets/navbar-icon.svg";

const Footer = () => {
  const socialIcons = [
    { src: insta, alt: "Instagram" },
    { src: fb, alt: "Facebook" },
    { src: twitter, alt: "Twitter" },
  ];

  const usefulLinks = [
    "Home",
    "Services",
    "About Us",
    "Tools",
    "Market insights & Reports",
    "Case studies",
    "Contact us",
  ];

  return (
    <div className="w-full h-auto opacity-100 flex flex-col gap-8 md:gap-[50px] mt-8 md:mt-30 px-4 md:px-[60px] mb-10">
      {/* Top Section - Newsletter & Links */}
      <div className="w-full h-auto opacity-100 flex flex-col lg:flex-row gap-8 lg:gap-6 justify-between">
        {/* Newsletter Section */}
        <div className="w-full lg:w-[600px] h-auto rounded-[16px] md:rounded-[24px] bg-[#1E1E1E] opacity-100 p-6 md:p-[40px] gap-4 md:gap-[10px]">
          <div className="w-full h-auto opacity-100 flex flex-col gap-6 md:gap-[36px]">
            <div className="w-full h-auto opacity-100 flex flex-col gap-5 md:gap-[20px]">
              <h4 className="w-full h-auto font-['Saira'] font-medium text-[24px] md:text-[30px] leading-[110%] md:leading-[100%] tracking-[0%] gradient-text opacity-100">
                Stay tuned & subscribe to our newsletter
              </h4>
              <div className="w-full h-[50px] md:h-[60px] flex justify-between items-center rounded-[12px] md:rounded-[16px] bg-[#0E0E0E] opacity-100 gap-3 md:gap-[10px] p-4 md:pt-[15px] md:pr-[20px] md:pb-[15px] md:pl-[20px]">
                <p className="w-full md:w-[400px] h-auto font-['Space_Grotesk'] font-normal text-[16px] md:text-[18px] leading-[100%] tracking-[0%] text-[#888888] opacity-100">
                  Enter email address
                </p>
                <div className="gradient-icon rounded-md py-1 px-3 mr-2 md:mr-[14px]">
                  <LiaLongArrowAltRightSolid
                    size={14}
                    className="md:size-[14px]"
                  />
                </div>
              </div>
            </div>
            {/* Social Icons Section */}
            <div className="flex gap-3 md:gap-4 justify-start">
              {socialIcons.map((social, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer transition-all duration-300 hover:opacity-80 border border-[#0E0E0E] rounded-xl bg-black p-3 md:p-4"
                >
                  <img src={social.src} alt={social.alt} className="w-5 h-5 md:w-6 md:h-6" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Links Section */}
        <div className="w-full lg:w-[619px] h-auto opacity-100 flex flex-col md:flex-row gap-8 md:gap-6 lg:gap-[40px]">
          {/* Useful Links */}
          <div className="w-full md:w-[279px] h-auto opacity-100 flex flex-col gap-6 md:gap-[24px]">
            <h5 className="w-full h-auto font-['Saira'] font-medium text-[20px] md:text-[24px] leading-[100%] tracking-[0%] gradient-text opacity-100">
              Useful links
            </h5>
            <div className="w-full h-auto opacity-100 flex flex-col gap-4 md:gap-[20px]">
              {usefulLinks.map((link, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-white opacity-100 flex-shrink-0"></div>
                  <p className="w-full md:w-[250px] h-auto font-['Space_Grotesk'] font-normal text-[16px] md:text-[20px] leading-[120%] md:leading-[100%] tracking-[0%] text-white opacity-100 cursor-pointer hover:text-gray-300 transition-colors duration-200">
                    {link}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="w-full md:w-[279px] h-auto opacity-100 flex flex-col gap-6 md:gap-[24px]">
            <h5 className="w-full h-auto font-['Saira'] font-medium text-[20px] md:text-[24px] leading-[100%] tracking-[0%] gradient-text opacity-100">
              Contact Information
            </h5>
            <div className="w-full h-auto opacity-100 flex flex-col gap-4 md:gap-[20px]">
              <p className="w-full md:w-[250px] h-auto font-['Space_Grotesk'] font-normal text-[16px] md:text-[20px] leading-[120%] md:leading-[100%] tracking-[0%] text-white opacity-100">
                258-658-8511
              </p>
              <p className="w-full md:w-[250px] h-auto font-['Space_Grotesk'] font-normal text-[16px] md:text-[20px] leading-[120%] md:leading-[100%] tracking-[0%] text-white opacity-100">
                Spectron@gmail.com
              </p>
              <p className="w-full md:w-[250px] h-auto font-['Space_Grotesk'] font-normal text-[16px] md:text-[20px] leading-[140%] md:leading-[120%] tracking-[0%] text-white opacity-100">
                058, Thorn ridge Cir, New York, South corner, IN 36001
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Brand & Copyright */}
      <div className="w-full h-auto opacity-100 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 md:gap-8">
        <div className="w-full lg:w-auto h-auto opacity-100 flex flex-col gap-4 md:gap-[20px]">
          <div className="flex items-center gap-2 md:gap-0">
            <h1 className="font-Godber font-normal text-[48px] md:text-[64px] lg:text-[84.21px] leading-[100%] tracking-[0%] w-auto md:w-[310px] h-auto md:h-[87px] opacity-100 gradient-text">
              Spectron
            </h1>
            <img
              src={icon}
              alt="Spectron Icon"
              className="w-16 h-14 md:w-[80px] md:h-[70px] lg:w-[100px] lg:h-[87px]"
            />
          </div>
          <p className="w-full md:w-[403px] h-auto font-['Space_Grotesk'] font-normal text-[16px] md:text-[18px] leading-[120%] md:leading-[100%] tracking-[0%] text-[#EDEDED] opacity-100">
            Where data meets wisdom, the future unfolds.
          </p>
        </div>
        <p className="w-full lg:w-[468px] h-auto font-['Space_Grotesk'] font-normal text-[14px] md:text-[16px] lg:text-[18px] leading-[120%] md:leading-[100%] tracking-[0%] text-left lg:text-right gradient2-text opacity-100 mt-4 lg:mt-0">
          Copyright @ 2025 designed by wisbato
        </p>
      </div>
    </div>
  );
};

export default Footer;