import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="relative px-8 py-16 lg:px-16 lg:py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  Pronto a Realizzare il Tuo Progetto?
                </h2>
                <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                  Contattaci oggi per una consulenza gratuita. Il nostro team di esperti 
                  ti guiderà nella scelta della soluzione perfetta per le tue esigenze.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to={createPageUrl("Contatti")}>
                    <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 h-14 text-base w-full sm:w-auto">
                      Richiedi Preventivo Gratuito
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <a href="tel:+390123456789">
                    <Button size="lg" variant="outline" className="border-slate-600 text-black hover:bg-slate-800 hover:text-whitepx-8 h-14 text-base w-full sm:w-auto">
                      <Phone className="w-5 h-5 mr-2" />
                      Chiamaci Ora
                    </Button>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
                  <p className="text-4xl font-bold text-orange-400 mb-2">300+</p>
                  <p className="text-slate-300 text-sm">Moduli Consegnati</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
                  <p className="text-4xl font-bold text-orange-400 mb-2">4+</p>
                  <p className="text-slate-300 text-sm">Anni di Esperienza</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
                  <p className="text-4xl font-bold text-orange-400 mb-2">100%</p>
                  <p className="text-slate-300 text-sm">Clienti Soddisfatti</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
                  <p className="text-4xl font-bold text-orange-400 mb-2">12-14</p>
                  <p className="text-slate-300 text-sm">Settimane Max</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}