import { motion } from "framer-motion";

import SmartCity from "@/assets/illustrations/smart-city.svg";

const HeroIllustration = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
      className="relative flex items-center justify-center"
    >
      <div className="absolute h-[70%] w-[70%] rounded-full bg-brand-100/50 blur-3xl" />

      <img
        src={SmartCity}
        alt="CityPulse AI smart city monitoring"
        className="relative z-10 w-full max-w-md object-contain sm:max-w-lg lg:max-w-2xl"
        draggable={false}
      />
    </motion.div>
  );
};

export default HeroIllustration;
