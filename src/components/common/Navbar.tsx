import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import icon from "../../assets/navbar-icon.svg";
import menu from "../../assets/navbar-menuicon.svg";
import close from "../../assets/navbar-closeicon.svg";
import insta from "../../assets/insta.svg";
import fb from "../../assets/Fb.svg";
import twitter from "../../assets/twitter.svg";
import { MdArrowForwardIos } from "react-icons/md";
import Border from "../Border";
import type { Variants } from "framer-motion";

interface SocialIcon {
  src: string;
  alt: string;
}

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const menuItems: string[] = [
    "Home",
    "Services", 
    "About Us",
    "Tools",
    "Market insights & Reports",
    "Case studies",
    "Contact us"
  ];

  const socialIcons: SocialIcon[] = [
    { src: insta, alt: "Instagram" },
    { src: fb, alt: "Facebook" },
    { src: twitter, alt: "Twitter" }
  ];

  const toggleDropdown = (): void => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Curtain-like dropdown animation
  const dropdownVariants: Variants = {
    hidden: {
      opacity: 0,
      height: 0,
      scaleY: 0,
      transformOrigin: "top center"
    },
    visible: {
      opacity: 1,
      height: "auto",
      scaleY: 1,
      transformOrigin: "top center",
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      height: 0,
      scaleY: 0,
      transformOrigin: "top center",
      transition: {
        duration: 0.3,
        ease: [0.55, 0.085, 0.68, 0.53]
      }
    }
  };

  // Staggered item animation
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { 
      y: -10, 
      opacity: 0 
    },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const lineVariants: Variants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: { 
      scaleX: 1, 
      opacity: 0.2,
      transition: {
        duration: 0.3
      }
    }
  };

  const socialVariants: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="w-full mt-4 md:mt-[60px] px-4 md:px-[60px] opacity-100 relative">
      <div className="flex items-center justify-between w-full max-w-[100vw]">
        {/* Left side - Spectron + Icon */}
        <div className="flex items-center gap-2">
          <h1 className="font-Godber gradient-text text-lg md:text-xl lg:text-3xl">
            Spectron
          </h1>
          <img
            src={icon}
            alt="Spectron Icon"
            className="w-5 h-5 md:w-7 md:h-7"
          />
        </div>

        {/* Right side - Menu + Login Button */}
        <div className="flex items-center gap-3 md:gap-6">
          <motion.img
            src={isDropdownOpen ? close : menu}
            alt={isDropdownOpen ? "Close" : "Menu"}
            className="w-5 h-5 md:w-8 md:h-8 cursor-pointer"
            onClick={toggleDropdown}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          />
          <Border className="w-36 md:w-[148px] h-10 md:h-[50px] rounded-2xl md:rounded-[16px] cursor-pointer hover:opacity-90 transition-opacity" innerClassName="justify-between">
            <p className="font-['Space_Grotesk'] gradient-text text-sm px-3 md:px-[14px]">
              Log in
            </p>
            <div className="gradient-icon rounded-md p-1 mr-3 md:mr-[14px]">
              <MdArrowForwardIos size={14} className="md:size-[14px]" />
            </div>
          </Border>
        </div>
      </div>

      {/* Dropdown Menu with Curtain Animation */}
      <AnimatePresence>
        {isDropdownOpen && (
          <motion.div
            key="dropdown"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-[60px] md:top-[77px] right-4 md:right-[60px] w-[calc(100vw-32px)] md:w-[380px] max-w-[380px] bg-[#EDEDED] rounded-[24px] overflow-hidden z-999 shadow-2xl"
            style={{
              willChange: "transform, opacity, height"
            }}
          >
            {/* Content container with staggered animation */}
            <motion.div 
              className="p-6 md:p-[40px] gap-4 md:gap-[10px] h-full"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Menu Items */}
              <div className="flex flex-col">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="group"
                  >
                    <div className="flex items-center justify-between py-3 md:py-4 transition-all duration-300 ease-in-out hover:pl-2">
                      <p 
                        className="font-['Space_Grotesk'] text-[#0E0E0E] text-base md:text-[20px] leading-[100%] font-normal tracking-normal transition-all duration-300 ease-in-out group-hover:translate-x-2 cursor-pointer"
                      >
                        {item}
                      </p>
                    </div>
                    {/* Bottom line with animation */}
                    {index < menuItems.length - 1 && (
                      <motion.div 
                        className="w-full h-[1px] bg-[#0E0E0E] opacity-20 transition-all duration-300 ease-in-out group-hover:opacity-40"
                        variants={lineVariants}
                        whileHover={{ opacity: 0.4 }}
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Social Icons with border/background */}
              <motion.div 
                className="flex gap-3 md:gap-4 mt-6 md:mt-8 pt-6 border-t border-[#0E0E0E] border-opacity-20 justify-center md:justify-start"
                variants={containerVariants}
              >
                {socialIcons.map((social, index) => (
                  <motion.div
                    key={index}
                    variants={socialVariants}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="cursor-pointer transition-all duration-300 hover:opacity-80 border border-[#0E0E0E] rounded-xl bg-black p-3 md:p-4"
                  >
                    <img
                      src={social.src}
                      alt={social.alt}
                      className="w-5 h-5 md:w-6 md:h-6"
                    />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;