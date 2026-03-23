
import { motion } from 'framer-motion'; // Import motion
import Button from "../UI/Button";
import heroImage from "../../assets/hero.png";

function Hero() {
  return (
    <section className="bg-[#f5f7fa] px-6 md:px-12 py-12 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-[#4D4D4D] leading-tight">
            Lessons and insights <br />
            <span className="text-[#4CAF4F]">from 8 years</span>
          </h1>

          
          <p className="mt-4 text-[#717171] text-lg leading-relaxed">
            Where to grow your business as a photographer: site or social media?
          </p>

          <div className="mt-8">
            <Button>Register</Button>
          </div>
        </motion.div>

        {/* Image Fading in and slides in from the right */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <img
            src={heroImage}
            alt="Hero Illustration"
            className="w-full max-w-md md:max-w-lg object-contain"
          />
        </motion.div>

      </div>

      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="flex justify-center mt-12 gap-2"
      >
        <span className="w-2.5 h-2.5 bg-[#4CAF4F] rounded-full"></span>
        <span className="w-2.5 h-2.5 bg-[#4CAF4F]/30 rounded-full"></span>
        <span className="w-2.5 h-2.5 bg-[#4CAF4F]/30 rounded-full"></span>
      </motion.div>

    </section>
  );
}

export default Hero;