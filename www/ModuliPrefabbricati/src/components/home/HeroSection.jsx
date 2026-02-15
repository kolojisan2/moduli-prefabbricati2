import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Clock, Shield, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from "../imgs/hero.jpg"; // Assicurati di avere un'immagine hero.jpg nella cartella src/images

export default function HeroSection() {
  const highlights = [
    { icon: Clock, text: "Consegna 12-14 settimane" },
    { icon: Shield, text: "100% Certificati" },
    { icon: Wrench, text: "Impianti inclusi" },
  ];

  return (
    <section className="relative bg-slate-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              <span className="text-orange-400 text-sm font-medium">Made in Poland • Qualità Certificata</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Moduli Prefabbricati
              <span className="block text-orange-400">Su Misura Per Te</span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
              Strutture in acciaio e pannelli PIR di alta qualità per uso abitativo, commerciale e industriale. 
              Personalizzabili, modulari e completamente certificati.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link to={createPageUrl("Catalogo")}>
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 h-14 text-base w-full sm:w-auto">
                  Esplora il Catalogo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to={createPageUrl("Contatti")}>
                <Button size="lg" variant="outline" className="border-slate-600 text-black hover:bg-slate-800 hover:text-white px-8 h-14 text-base w-full sm:w-auto">
                  Richiedi Preventivo
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-6">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-slate-300">
                  <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-orange-400" />
                  </div>
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
              //Fixare che non trova i percorsi file delle immagini, per ora metto un link diretto a Facebook
                src={heroImg}
                alt="Hero Image"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur rounded-xl p-5 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">A partire da</p>
                    <p className="text-2xl font-bold text-slate-900">€15.000</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500 mb-1">Superficie</p>
                    <p className="text-2xl font-bold text-orange-500">20+ m²</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}