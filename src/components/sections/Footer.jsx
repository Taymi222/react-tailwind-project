import { motion } from 'framer-motion';
import Button from "../UI/Button";
import footerImage from "../../assets/Footer.png";

function FooterDesignSection() {
  return (
    <section className="bg-white py-12 md:py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">

        {/* LEFT — Illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full md:w-2/5 flex justify-center"
        >
          <img src={footerImage} alt="Footer design" className="w-full max-w-sm" />
        </motion.div>

        {/* RIGHT — Text */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-3/5 flex flex-col items-center md:items-start text-center md:text-left gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#4D4D4D] leading-tight">
            How to design your site footer like we did
          </h2>

          <p className="text-[#717171] text-base leading-relaxed">
            Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt
            molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at
            libero ultrices mollis. In hac habitasse platea dictumst.
          </p>

          <div className="mt-2">
            <Button>Learn More</Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default FooterDesignSection;