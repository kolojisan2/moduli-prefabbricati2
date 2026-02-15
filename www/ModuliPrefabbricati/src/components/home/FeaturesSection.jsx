import React from "react";
import { motion } from "framer-motion";
import { 
  Shield, 
  Zap, 
  Layers, 
  Settings, 
  Clock, 
  Award,
  Droplets,
  Thermometer
} from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Certificazioni Complete",
      description: "Tutti i prodotti sono certificati secondo le normative europee vigenti per sicurezza e qualità."
    },
    {
      icon: Layers,
      title: "Pannelli PIR Premium",
      description: "Isolamento termico superiore con pannelli sandwich PIR ad alta efficienza energetica."
    },
    {
      icon: Settings,
      title: "Totalmente Personalizzabili",
      description: "Design su misura per le tue esigenze. Ogni modulo può essere configurato secondo i tuoi bisogni."
    },
    {
      icon: Zap,
      title: "Impianti Inclusi",
      description: "Impianto elettrico e idraulico completi inclusi in ogni modulo, pronti per l'utilizzo."
    },
    {
      icon: Clock,
      title: "Tempi Rapidi",
      description: "Consegna e montaggio in sole 12-14 settimane dalla conferma dell'ordine."
    },
    {
      icon: Layers,
      title: "Modulari & Espandibili",
      description: "I moduli possono essere uniti tra loro per creare spazi più ampi e configurazioni complesse."
    },
    {
      icon: Thermometer,
      title: "Efficienza Energetica",
      description: "Classe energetica elevata grazie ai materiali isolanti di ultima generazione."
    },
    {
      icon: Award,
      title: "Garanzia Totale",
      description: "Garanzia completa sulla struttura e sugli impianti per la tua tranquillità."
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">
              Perché Sceglierci
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-4">
              Qualità e Innovazione in Ogni Modulo
            </h2>
            <p className="text-slate-600 text-lg">
              Strutture in acciaio e pannelli PIR progettate per durare nel tempo, 
              con materiali di prima qualità e tecnologie all'avanguardia.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 bg-slate-50 rounded-2xl hover:bg-slate-900 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors">
                <feature.icon className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-white transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}