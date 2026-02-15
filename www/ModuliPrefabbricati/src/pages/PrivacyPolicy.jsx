import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, FileText } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200"
        >
          {/* Header della Pagina */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-[#f27405]" />
            </div>
            <h1 className="text-3xl font-black text-slate-900">Privacy Policy</h1>
          </div>

          {/* Contenuto della Policy */}
          <div className="space-y-8 text-slate-600 leading-relaxed">            

            <section>
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-3">
                <Eye className="w-5 h-5 text-[#f27405]" /> 1. Dati Raccolti
              </h2>
              <p>
                Raccogliamo i dati forniti volontariamente tramite il modulo di richiesta preventivo:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-2">
                <li>Nome e Cognome</li>
                <li>Indirizzo Email</li>
                <li>Numero di Telefono</li>
                <li>Dettagli sul progetto richiesto</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-[#f27405]" /> 2. Finalità del Trattamento
              </h2>
              <p>
                I tuoi dati vengono utilizzati esclusivamente per elaborare la tua richiesta di preventivo 
                e ricontattarti per fornirti le informazioni richieste. 
                Non cediamo i tuoi dati a terzi per scopi di marketing.
              </p>
            </section>

            {/* Box Diritti GDPR */}
            <section className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-300">
              <h2 className="text-lg font-bold text-slate-800 mb-2">I tuoi diritti (GDPR)</h2>
              <p className="text-sm">
                Ai sensi del GDPR (Regolamento UE 2016/679), hai il diritto di accedere ai tuoi dati, 
                chiederne la modifica o la cancellazione in qualsiasi momento scrivendoci via email.
              </p>
            </section>

          </div>
        </motion.div>
      </div>
    </div>
  );
}