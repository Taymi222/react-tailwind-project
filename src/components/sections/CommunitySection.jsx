
import { motion } from 'framer-motion'; // Import motion
import { Users, Building2, UserCircle2 } from 'lucide-react';

const CommunitySection = () => {
  const features = [
    {
      title: "Membership Organisations",
      description: "Our membership management software provides full automation of membership renewals and payments",
      icon: <Users className="w-8 h-8 text-[#4CAF4F]" />,
    },
    {
      title: "National Associations",
      description: "Our membership management software provides full automation of membership renewals and payments",
      icon: <Building2 className="w-8 h-8 text-[#4CAF4F]" />,
    },
    {
      title: "Clubs And Groups",
      description: "Our membership management software provides full automation of membership renewals and payments",
      icon: <UserCircle2 className="w-8 h-8 text-[#4CAF4F]" />,
    }
  ];

  return (
    <section className="py-20 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#4D4D4D] max-w-2xl mx-auto leading-tight">
            Manage your entire community in a single system
          </h2>
          <p className="text-[#717171] mt-4 text-lg">Who is Nexcent suitable for?</p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div 
              key={feature.title} 
              // to crop the cards 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.2, // 0.2s delay between each card
                ease: "easeOut" 
              }}
              whileHover={{ y: -10 }}
              className="flex flex-col items-center p-8 bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
            >
              {/* Custom shaped icon background */}
              <div className="w-16 h-16 bg-[#E8F5E9] rounded-tl-3xl rounded-tr-sm rounded-bl-sm rounded-br-3xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-[#4D4D4D] mb-4 leading-snug">
                {feature.title}
              </h3>
              
              <p className="text-[#717171] text-sm leading-relaxed max-w-[250px]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;