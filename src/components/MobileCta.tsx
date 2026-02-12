import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

export default function MobileCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-3 md:hidden"
          style={{ background: 'linear-gradient(to top, rgba(2,6,23,0.98) 0%, rgba(2,6,23,0.8) 100%)' }}
        >
          <a
            href="#oferta"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-extrabold text-base text-[#020617] animate-[pulse-glow_2s_ease-in-out_infinite]"
            style={{ background: 'linear-gradient(135deg, #00FF94 0%, #00CC76 100%)' }}
          >
            <ShoppingCart className="w-5 h-5" />
            QUERO GARANTIR MINHA CÓPIA
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
