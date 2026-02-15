import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Controlla se l'utente ha già accettato i cookie in precedenza
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Mostra il banner dopo 2 secondi per non essere troppo invasivi
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md z-50"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Cookie className="w-5 h-5 text-[#f27405]" />
                </div>
                <h3 className="font-bold text-slate-900">Gestione Cookie</h3>
              </div>
              <button 
                onClick={() => setIsVisible(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Utilizziamo cookie tecnici per migliorare la tua esperienza sul sito. 
              Navigando, accetti la nostra 
              <Link to="/privacy" className="text-[#f27405] font-medium hover:underline ml-1">
                Privacy Policy
              </Link>.
            </p>

            <div className="flex gap-3">
              <button
                onClick={acceptCookies}
                className="flex-1 bg-slate-900 text-white text-sm font-bold py-3 rounded-xl hover:bg-slate-800 transition-all active:scale-95"
              >
                Accetto
              </button>
              <button
                onClick={() => setIsVisible(false)}
                className="flex-1 bg-slate-100 text-slate-700 text-sm font-bold py-3 rounded-xl hover:bg-slate-200 transition-all"
              >
                Chiudi
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}