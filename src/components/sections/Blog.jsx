import { motion } from 'framer-motion';
import { ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Creating Streamlined Safeguarding Processes with OneRen",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800",
    link: "#",
  },
  {
    id: 2,
    title: "What are your safeguarding responsibilities and how can you manage them?",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800",
    link: "#",
  },
  {
    id: 3,
    title: "Revamping the Membership Model with Triathlon Australia",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=800",
    link: "#",
  },
];

const BlogSection = () => {
  return (
    <section className="bg-white py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-[#4D4D4D] mb-4">
            Caring is the new marketing
          </h2>
          <p className="text-[#717171] max-w-2xl mx-auto mb-16 leading-relaxed">
            The Nexcent blog is the best place to read about the latest membership insights, 
            trends and more. See who's joining the community, read about how our community 
            are increasing their membership income and lot's more.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6">
          {blogPosts.map((post, index) => (
            <motion.div 
              key={post.id} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2, 
                ease: "easeOut" 
              }}
              className="relative flex flex-col items-center"
            >
              <div className="w-full h-72 overflow-hidden rounded-lg shadow-md">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="bg-[#F5F7FA] p-6 rounded-xl shadow-xl w-[85%] -mt-16 z-10 text-center min-h-[170px] flex flex-col justify-between border border-gray-100">
                <h3 className="text-lg font-bold text-[#717171] leading-snug">
                  {post.title}
                </h3>
                
                <motion.a 
                  href={post.link} 
                  whileHover={{ gap: "12px" }} 
                  className="text-[#4CAF4F] font-bold flex items-center justify-center gap-2 transition-colors hover:text-[#388E3C]"
                >
                  Readmore 
                  <ArrowRight size={20} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;