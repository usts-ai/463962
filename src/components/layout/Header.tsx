import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerVariants = {
    initial: { height: 80 },
    scrolled: { height: 70, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
  };

  const navItems = [
    { name: 'Accueil', href: '#' },
    { name: 'Explorer', href: '#' },
    { name: 'Templates', href: '#' },
    { name: 'Documentation', href: '#' },
    { name: 'Communauté', href: '#' },
  ];

  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: 'easeOut'
      }
    })
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, y: -20, height: 0 },
    open: { 
      opacity: 1, 
      y: 0, 
      height: 'auto',
      transition: { 
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md transition-all duration-300 ${
        scrolled ? 'border-b border-gray-200 dark:border-gray-800' : ''
      }`}
      variants={headerVariants}
      animate={scrolled ? 'scrolled' : 'initial'}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-full py-3">
          <motion.div
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
              SolanaLaunch
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors duration-300"
                custom={i}
                initial="hidden"
                animate="visible"
                variants={navItemVariants}
                whileHover={{ scale: 1.05 }}
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" size="sm">Connexion</Button>
            <Button variant="primary" size="sm">Lancer un contrat</Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              className="p-2 rounded-md text-gray-700 dark:text-gray-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden overflow-hidden bg-white dark:bg-gray-800"
        initial="closed"
        animate={mobileMenuOpen ? 'open' : 'closed'}
        variants={mobileMenuVariants}
      >
        <div className="px-4 py-3 space-y-3">
          {navItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="block text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium py-2"
              variants={{
                closed: { opacity: 0, x: -10 },
                open: { opacity: 1, x: 0, transition: { delay: i * 0.1 } }
              }}
            >
              {item.name}
            </motion.a>
          ))}
          <div className="pt-2 pb-3 space-y-3">
            <Button variant="outline" fullWidth>Connexion</Button>
            <Button variant="primary" fullWidth>Lancer un contrat</Button>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};
