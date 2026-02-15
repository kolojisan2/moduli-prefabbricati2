import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { motion } from "framer-motion";
import { ArrowRight, Home, Building2, Briefcase, Factory, Tractor } from "lucide-react";
import Commerciale from "../imgs/commerciale.jpg";
import Ufficio1 from "../imgs/ufficio1.jpg";
import lavoro1 from "../imgs/lavoro1.jpg";
import usoabitativo from "../imgs/usoabitativo.jpg";

export default function CategoriesSection() {
  const categories = [
    {
      id: "abitativo",
      name: "Uso Abitativo",
      description: "Case, dependance, bungalow e unità abitative complete con tutti i comfort.",
      icon: Home,
      image: Commerciale,
      color: "from-blue-500 to-blue-600"
    },
    {
      id: "commerciale",
      name: "Uso Commerciale",
      description: "Negozi, punti vendita, showroom e spazi espositivi personalizzabili.",
      icon: Building2,
      image: Ufficio1,
      color: "from-purple-500 to-purple-600"
    },
    {
      id: "ufficio",
      name: "Uso Ufficio",
      description: "Uffici modulari, sale riunioni, spazi coworking moderni e funzionali.",
      icon: Briefcase,
      image: usoabitativo,
      color: "from-emerald-500 to-emerald-600"
    },
    {
      id: "industriale",
      name: "Uso Industriale",
      description: "Capannoni, magazzini, officine e strutture per attività produttive.",
      icon: Factory,
      image: lavoro1,
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">
              Le Nostre Soluzioni
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-4">
              Un Modulo Per Ogni Esigenza
            </h2>
            <p className="text-slate-600 text-lg">
              Scopri la nostra gamma completa di moduli prefabbricati, 
              progettati per soddisfare qualsiasi necessità.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}
            >
              <Link 
                to={createPageUrl("Catalogo") + `?categoria=${category.id}`}
                className="group block relative h-full min-h-[280px] rounded-2xl overflow-hidden"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
                    {category.name}
                  </h3>
                  <p className="text-slate-300 text-sm mb-4 max-w-md">
                    {category.description}
                  </p>
                  <div className="flex items-center text-orange-400 font-medium text-sm group-hover:gap-2 transition-all">
                    Scopri di più
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}