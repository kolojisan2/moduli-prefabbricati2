import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Ruler, Factory, Truck, CheckCircle } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      icon: MessageSquare,
      number: "01",
      title: "Consulenza",
      description: "Analizziamo insieme le tue esigenze e progettiamo la soluzione ideale per te."
    },
    {
      icon: Ruler,
      number: "02",
      title: "Progettazione",
      description: "Definiamo dimensioni, layout e personalizzazioni del tuo modulo."
    },
    {
      icon: Factory,
      number: "03",
      title: "Produzione",
      description: "Realizziamo il tuo modulo nei nostri stabilimenti con i più alti standard."
    },
    {
      icon: Truck,
      number: "04",
      title: "Consegna",
      description: "Trasportiamo il modulo sul sito designato in tutta sicurezza."
    },
    {
      icon: CheckCircle,
      number: "05",
      title: "Montaggio",
      description: "I nostri tecnici eseguono l'installazione completa, pronta all'uso."
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-500/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">
              Come Lavoriamo
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mt-3 mb-4">
              Dal Progetto alla Realizzazione
            </h2>
            <p className="text-slate-400 text-lg">
              Un processo semplice e trasparente per portarti dalla prima idea 
              al modulo finito in sole 12-14 settimane.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-slate-700">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-orange-500 rounded-full" />
                </div>
              )}
              
              <div className="relative bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-orange-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-orange-400" />
                  </div>
                  <span className="text-2xl font-bold text-slate-600">{step.number}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl px-8 py-4">
            <div className="text-left">
              <p className="text-orange-400 font-semibold text-lg">12-14 Settimane</p>
              <p className="text-slate-400 text-sm">Tempo massimo di consegna e montaggio</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}