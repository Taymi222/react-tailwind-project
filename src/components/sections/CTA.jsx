import { motion } from 'framer-motion'; // it's for animation
import { Instagram, Globe, Twitter, Youtube, Send } from 'lucide-react';

const FooterSection = () => {
  return (
    <footer>
      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#f5f7fa] py-20 px-4 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-[#263238] max-w-3xl mx-auto leading-tight mb-8">
          Pellentesque suscipit fringilla libero eu.
        </h2>
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: "#388e3c" }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#4caf4f] text-white px-8 py-3 rounded-md font-medium transition-colors inline-flex items-center gap-2"
        >
          Get a Demo 
          <span className="text-xl">→</span>
        </motion.button>
      </motion.div>

      {/* Main Footer */}
      <div className="bg-[#263238] text-[#f5f7fa] py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
         
          <div className="flex flex-col gap-8 items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2">
              <div className="bg-[#4caf4f] w-8 h-8 rounded-sm"></div> 
              <span className="text-2xl font-bold text-white">Nexcent</span>
            </div>
            <div className="text-sm space-y-2 opacity-80">
              <p>Copyright © 2026 Nexcent ltd.</p>
              <p>All rights reserved</p>
            </div>
            
            {/* SOCIAL LINKS  */}
            <div className="flex gap-4">
              <SocialIcon icon={<Instagram size={18} />} url="https://instagram.com" />
              <SocialIcon icon={<Globe size={18} />} url="https://google.com" />
              <SocialIcon icon={<Twitter size={18} />} url="https://x.com/taymi___" />
              <SocialIcon icon={<Youtube size={18} />} url="https://youtube.com" />
            </div>
          </div>

          <FooterColumn 
            title="Company" 
            links={["About us", "Blog", "Contact us", "Pricing", "Testimonials"]} 
          />
          <FooterColumn 
            title="Support" 
            links={["Help center", "Terms of service", "Legal", "Privacy policy", "Status"]} 
          />

          
          <div className="flex flex-col gap-6 items-center md:items-start">
            <h4 className="text-xl font-semibold text-white">Stay up to date</h4>
            <div className="relative w-full max-w-xs md:max-w-none">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-[#515b60] text-gray-200 py-3 px-4 pr-12 rounded-lg outline-none focus:ring-2 focus:ring-[#4caf4f] transition-all"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-white hover:text-[#4caf4f] transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

const FooterColumn = ({ title, links }) => (
  <div className="flex flex-col gap-6 items-center md:items-start text-center md:text-left">
    <h4 className="text-xl font-semibold text-white">{title}</h4>
    <ul className="flex flex-col gap-3 text-sm opacity-80">
      {links.map((link) => (
        <li key={link}>
          <a href="#" className="hover:text-[#4caf4f] transition-colors duration-200">{link}</a>
        </li>
      ))}
    </ul>
  </div>
);

const SocialIcon = ({ icon, url }) => (
  <motion.a 
    href={url}
    target="_blank" 
    rel="noopener noreferrer" 
    whileHover={{ y: -4, backgroundColor: "#4caf4f" }}
    whileTap={{ scale: 0.9 }}
    className="bg-[#515b60] p-2.5 rounded-full text-white transition-colors flex items-center justify-center"
  >
    {icon}
  </motion.a>
);

export default FooterSection;