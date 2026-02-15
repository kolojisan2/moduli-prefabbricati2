import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Award, 
  Users, 
  Target, 
  Shield, 
  ArrowRight, 
  CheckCircle,
  Factory,
  Leaf,
  Handshake
} from "lucide-react";
import img from "../components/imgs/lavoro1.jpg";
import img2 from "../components/imgs/lavoro2.jpg";

export default function ChiSiamo() {
  const values = [
    {
      icon: Award,
      title: "Qualità Certificata",
      description: "Tutti i nostri prodotti rispettano i più alti standard europei di qualità e sicurezza."
    },
    {
      icon: Target,
      title: "Precisione",
      description: "Ogni modulo è progettato e costruito con la massima attenzione ai dettagli."
    },
    {
      icon: Leaf,
      title: "Sostenibilità",
      description: "Materiali eco-compatibili e processi produttivi a basso impatto ambientale."
    },
    {
      icon: Handshake,
      title: "Affidabilità",
      description: "Rispettiamo sempre i tempi di consegna e manteniamo le nostre promesse."
    }
  ];

  const certifications = [
    "ISO 9001:2015",
    "CE Marking",
    "Certificazione Antisismica",
    "Certificazione Energetica",
    "Marcatura CE per Strutture in Acciaio",
    "Certificazione Pannelli PIR"
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">
                Chi Siamo
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-3 mb-6">
                Irek Polacco Prefabbricati
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Da oltre 4 anni siamo leader nella produzione di moduli prefabbricati 
                in acciaio e pannelli PIR. La nostra missione è fornire soluzioni 
                abitative e commerciali di alta qualità, personalizzabili e sostenibili.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                Ogni struttura che realizziamo nasce dalla combinazione di esperienza 
                artigianale e tecnologie all'avanguardia, garantendo prodotti certificati, 
                sicuri e pronti all'uso.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <img
                src={img}
                alt="Produzione prefabbricati"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                    <Factory className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">4+</p>
                    <p className="text-slate-500 text-sm">Anni di Esperienza</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "300+", label: "Moduli Consegnati" },
              { value: "100%", label: "Clienti Soddisfatti" },
              { value: "4+", label: "Anni di Esperienza" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl lg:text-4xl font-bold text-orange-500 mb-1">{stat.value}</p>
                <p className="text-slate-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">
              I Nostri Valori
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-4">
              Cosa Ci Distingue
            </h2>
            <p className="text-slate-600 text-lg">
              I principi che guidano il nostro lavoro quotidiano e 
              il rapporto con i nostri clienti.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{value.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="bg-slate-900 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">
                Certificazioni
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mt-3 mb-4">
                Qualità Garantita e Certificata
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Tutti i nostri prodotti sono realizzati seguendo rigorosi standard 
                di qualità e sono accompagnati da certificazioni riconosciute a 
                livello nazionale ed europeo.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle className="w-5 h-5 text-orange-400 flex-shrink-0" />
                    <span className="text-sm">{cert}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={img2}
                alt="Controllo qualità"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-orange-500 rounded-xl p-6 shadow-xl">
                <Shield className="w-8 h-8 text-white mb-2" />
                <p className="text-white font-semibold">100% Certificato</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Inizia il Tuo Progetto con Noi
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              Contattaci oggi per scoprire come possiamo aiutarti a realizzare 
              la struttura perfetta per le tue esigenze.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={createPageUrl("Contatti")}>
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 h-14">
                  Richiedi Preventivo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to={createPageUrl("Catalogo")}>
                <Button size="lg" variant="outline" className="border-slate-300 px-8 h-14">
                  Sfoglia il Catalogo
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}