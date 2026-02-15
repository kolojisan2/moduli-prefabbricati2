import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import QuoteForm from "../components/QuoteForm";

export default function Contatti() {
  const [preselectedProduct, setPreselectedProduct] = useState("");
  const [preselectedCategory, setPreselectedCategory] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const prodotto = urlParams.get("prodotto");
    const categoria = urlParams.get("categoria");
    if (prodotto) setPreselectedProduct(prodotto);
    if (categoria) setPreselectedCategory(categoria);
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefono",
      value: "+39 351 485 6145",
      link: "tel:+393514856145"
    },
    {
      icon: Mail,
      title: "Email",
      value: "d.kolodziejitalia@gmail.com",
      link: "mailto:d.kolodziejitalia@gmail.com"
    },
    {
      icon: MapPin,
      title: "Sede",
      value: "Zona Industriale Piani d'Ete, 62010 Mogliano (MC), Italia",
      link: null
    },
    {
      icon: Clock,
      title: "Orari",
      value: "Lun-Ven: 8:00-18:00",
      link: null
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-slate-900 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">
              Contattaci
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold mt-3 mb-4">
              Richiedi un Preventivo
            </h1>
            <p className="text-slate-300 text-lg">
              Compila il modulo sottostante e ti contatteremo entro 24 ore 
              per discutere il tuo progetto.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl p-8 shadow-sm border">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Compila il Modulo
              </h2>
              <QuoteForm 
                preselectedProduct={preselectedProduct}
                preselectedCategory={preselectedCategory}
              />
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-slate-900 rounded-2xl p-8 text-white mb-8">
              <h3 className="text-xl font-bold mb-6">Informazioni di Contatto</h3>
              <div className="space-y-6">
                {contactInfo.map((info, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-5 h-5 text-orange-400" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm">{info.title}</p>
                      {info.link ? (
                        <a href={info.link} className="font-medium hover:text-orange-400 transition-colors">
                          {info.value}
                        </a>
                      ) : (
                        <p className="font-medium">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

           {/* Mappa Deposito Andreozzi SRL */}
        <div className="bg-white rounded-2xl overflow-hidden border shadow-sm">
         <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.452664722513!2d13.4866657!3d43.2010183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1332731809074b17%3A0xc64859f515e0655d!2sDeposito%20Andreozzi%20S.R.L.!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit"
           width="100%"
           height="250"
           style={{ border: 0 }}
           allowFullScreen=""
           loading="lazy"
           referrerPolicy="no-referrer-when-downgrade"
           title="Mappa Deposito Andreozzi SRL"
         />
        </div>

            {/* Quick Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-orange-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-orange-600">12-14</p>
                <p className="text-sm text-orange-700">Settimane Consegna</p>
              </div>
              <div className="bg-orange-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-orange-600">24h</p>
                <p className="text-sm text-orange-700">Risposta Garantita</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}