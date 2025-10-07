import { useState, useEffect } from "react";
import BorderWhite from "../BorderWhite";
import { BiSolidUpArrow, BiSolidDownArrow } from "react-icons/bi";
import { LiaLongArrowAltRightSolid } from "react-icons/lia";
import { motion, AnimatePresence } from "framer-motion";

const Live_Market = () => {
  // Data for the market cards
  const [marketData, setMarketData] = useState([
    {
      title: "Stock Index",
      name: "S&P 500",
      change: "+0.75%",
      isPositive: true,
      currentValue: "5,200.50",
    },
    {
      title: "Currency",
      name: "USD/INR",
      change: "-0.25%",
      isPositive: false,
      currentValue: "83.45",
    },
    {
      title: "Crypto",
      name: "Bitcoin",
      change: "+2.15%",
      isPositive: true,
      currentValue: "42,800.00",
    },
  ]);

  // Simulate price changes
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prevData => 
        prevData.map(market => {
          const shouldChange = Math.random() > 0.7; // 30% chance to change
          if (!shouldChange) return market;

          const newIsPositive = Math.random() > 0.5;
          const changePercent = (Math.random() * 2).toFixed(2);
          const changeValue = newIsPositive ? `+${changePercent}%` : `-${changePercent}%`;
          
          // Simulate small price movement
          const currentNum = parseFloat(market.currentValue.replace(/[^0-9.-]+/g, ""));
          const changeAmount = currentNum * (parseFloat(changePercent) / 100);
          const newValue = newIsPositive ? currentNum + changeAmount : currentNum - changeAmount;
          
          return {
            ...market,
            change: changeValue,
            isPositive: newIsPositive,
            currentValue: newValue.toLocaleString('en-US', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            })
          };
        })
      );
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // Animation variants
  const priceChangeVariants = {
    initial: { scale: 1, color: "#ffffff" },
    positive: { 
      scale: [1, 1.1, 1],
      color: ["#ffffff", "#538D22", "#ffffff"],
      transition: { duration: 0.6 }
    },
    negative: { 
      scale: [1, 1.1, 1],
      color: ["#ffffff", "#A4161A", "#ffffff"],
      transition: { duration: 0.6 }
    }
  };

  const iconVariants = {
    positive: { scale: [1, 1.3, 1], transition: { duration: 0.5 } },
    negative: { scale: [1, 1.3, 1], transition: { duration: 0.5 } }
  };

  return (
    <div className="w-full h-auto mt-8 md:mt-20 lg:mt-60 opacity-100 flex flex-col gap-10 px-4 md:px-[60px]">
      {/* Header Section */}
      <div className="w-full flex flex-col gap-6">
        <h5 className="w-[182px] h-[20px] font-['Space_Grotesk'] font-medium text-[16px] leading-[100%] tracking-[0%] gradient2-text opacity-100">
          Real-time Market Pulse
        </h5>
        <h1 className="w-full font-['Saira'] font-light text-3xl md:text-4xl lg:text-[54px] tracking-[0%] gradient-text opacity-100">
          Stay ahead with live insights across global stocks, currencies, and
          cryptocurrencies
        </h1>
      </div>

      {/* Main Content Section */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[30px] justify-items-center">
        {marketData.map((market, index) => (
          <div
            key={index}
            className="w-full h-[283px] rounded-[16px] border border-[#6D6D6D] opacity-100 p-6 lg:p-[30px] gap-[10px]"
          >
            <BorderWhite className="w-[180px] h-[30px] rounded-[6px] opacity-100 pt-[5px] pr-[12px] pb-[5px] pl-[12px] flex items-center justify-center">
              <p className="font-['Space_Grotesk'] font-normal text-[16px] leading-[100%] tracking-[0%] text-[#0E0E0E] w-full text-center">
                {market.title}
              </p>
            </BorderWhite>
            <div className="w-full h-[223px] opacity-100 gap-[16px]">
              <div className="border-t border-b border-[#6D6D6D] flex items-center mt-4 justify-between py-4">
                <h4 className="font-['Space_Grotesk'] font-medium text-xl lg:text-[24px] leading-[100%] tracking-[0%] gradient-text">
                  {market.name}
                </h4>
                <div className="flex items-center gap-2">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={market.change}
                      variants={priceChangeVariants}
                      initial="initial"
                      animate={market.isPositive ? "positive" : "negative"}
                      className="font-['Space_Grotesk'] font-normal text-base lg:text-[18px] leading-[100%] tracking-[0%] gradient-text"
                    >
                      {market.change}
                    </motion.p>
                  </AnimatePresence>
                  <motion.div
                    variants={iconVariants}
                    animate={market.isPositive ? "positive" : "negative"}
                  >
                    {market.isPositive ? (
                      <BiSolidUpArrow className="text-[#538D22]" size={20} />
                    ) : (
                      <BiSolidDownArrow className="text-[#A4161A]" size={20} />
                    )}
                  </motion.div>
                </div>
              </div>
              <div className="w-full h-[82px] mt-6 lg:mt-10 opacity-100 flex flex-col gap-[16px]">
                <p className="font-['Space_Grotesk'] font-medium text-[16px] leading-[100%] tracking-[0%] gradient-text">
                  Current Value
                </p>
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={market.currentValue}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="font-['Space_Grotesk'] font-bold text-2xl lg:text-[36px] leading-[100%] tracking-[0%] gradient-text"
                  >
                    {market.currentValue}
                  </motion.h1>
                </AnimatePresence>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See All Button */}
      <div className="w-[205px] h-[24px] opacity-100 flex items-center gap-[10px] mx-auto lg:mx-0">
        <h4 className="font-['Space_Grotesk'] font-medium text-[18px] leading-[100%] tracking-[0%] gradient-text">
          See All Live Markets
        </h4>
        <LiaLongArrowAltRightSolid className="text-[#d9d9d9]" size={20} />
      </div>
    </div>
  );
};

export default Live_Market;