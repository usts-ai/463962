import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxHeroProps {
  title: string;
  subtitle: string;
  cta?: {
    primary: string;
    secondary: string;
  };
}

export const ParallaxHero: React.FC<ParallaxHeroProps> = ({ title, subtitle, cta }) => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollY } = useScroll();
  
  const backgroundY = useTransform(scrollY, [0, 500], ['0%', '50%']);
  const textY = useTransform(scrollY, [0, 300], ['0%', '100%']);
  const opacityText = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ 
          y: isMobile ? 0 : backgroundY,
          backgroundImage: 'url(https://images.unsplash.com/photo-1639322537504-6427a16b0a28?q=80&w=2832&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 to-blue-900/90 z-10" />
      
      <div className="relative z-20 flex items-center justify-center h-full container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="max-w-3xl text-center"
          style={{ 
            y: isMobile ? 0 : textY,
            opacity: isMobile ? 1 : opacityText
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              {title}
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
              {subtitle}
            </p>
          </motion.div>
          
          {cta && (
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <a 
                href="#" 
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                {cta.primary}
              </a>
              <a 
                href="#" 
                className="bg-transparent border-2 border-white text-white font-medium px-8 py-3 rounded-lg hover:bg-white/10 transition-colors duration-300"
              >
                {cta.secondary}
              </a>
            </motion.div>
          )}
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute bottom-8 left-0 right-0 z-30 flex justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <div className="animate-bounce bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
};
