import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
// Assicurati che il percorso a TUTTI_I_PRODOTTI sia corretto
import { TUTTI_I_PRODOTTI } from "../lib/products"; 
import { Button } from "../components/ui/button"; 
import { Badge } from "../components/ui/badge";
import { 
  ArrowLeft, CheckCircle, Maximize2, Layers, 
  Zap, Droplets, Shield, Phone, ChevronRight 
} from "lucide-react";
import { motion } from "framer-motion";

const categoryLabels = {
  abitativo: "Abitativo",
  commerciale: "Commerciale",
  ufficio: "Ufficio",
  industriale: "Industriale",
  agricolo: "Agricolo"
};

export default function Prodotto() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [searchParams] = useSearchParams();
  
  // 1. Recuperiamo l'ID dall'URL (es: ?id=1)
  const productId = searchParams.get("id");

  // 2. Cerchiamo il prodotto nell'array. Se non esiste, prendiamo il primo come fallback.
  const product = TUTTI_I_PRODOTTI.find(p => p.id === productId) || TUTTI_I_PRODOTTI[0];

  // Gestione galleria immagini
  const images = product.gallery?.length > 0 
    ? [product.image_url, ...product.gallery].filter(Boolean)
    : [product.image_url];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header con navigazione */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link 
            to="/Catalogo" 
            className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Torna al Catalogo
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* LATO SINISTRO: Immagini */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="sticky top-24">
              <div className="relative rounded-2xl overflow-hidden mb-4 shadow-md bg-slate-200">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-[400px] lg:h-[550px] object-cover"
                />
                {product.is_modular && (
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-lg px-3 py-1.5 flex items-center gap-2 shadow-sm">
                    <Layers className="w-4 h-4 text-[#f27405]" />
                    <span className="text-sm font-bold text-slate-900">Modulare</span>
                  </div>
                )}
              </div>
              
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`rounded-lg overflow-hidden border-2 transition-all h-20 ${
                        selectedImage === idx ? "border-[#f27405]" : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* LATO DESTRO: Dettagli */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Badge className="mb-4 bg-orange-100 text-orange-700 hover:bg-orange-100 border-0 px-3 py-1 font-bold">
              {categoryLabels[product.category] || "Categoria"}
            </Badge>

            <h1 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4 leading-tight">
              {product.name}
            </h1>

            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Info Tecniche Veloci */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Maximize2 className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">Superficie</span>
                </div>
                <p className="text-xl font-bold text-slate-900">{product.surface_area} m²</p>
              </div>
              
              <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Layers className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">Dimensioni</span>
                </div>
                <p className="text-xl font-bold text-slate-900">
                  {product.dimensions?.length}x{product.dimensions?.width}m
                </p>
              </div>
            </div>

            {/* Lista Caratteristiche */}
            <div className="mb-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Incluso in questo modello
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6">
                {product.features?.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-600 text-sm">
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Box "Standard Qualità" */}
            <div className="bg-slate-900 rounded-2xl p-6 mb-8 shadow-xl">
              <h3 className="font-bold text-white mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#f27405]" /> Standard Irek Polacco
              </h3>
              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                <FeatureIcon icon={<Zap />} text="Impianto Elettrico" />
                <FeatureIcon icon={<Droplets />} text="Impianto Idraulico" />
                <FeatureIcon icon={<Shield />} text="Certificati CE" />
                <FeatureIcon icon={<Layers />} text="Isolamento PIR" />
              </div>
            </div>

            {/* Prezzo e Pulsanti */}
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-100 shadow-xl">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Prezzo stimato (IVA escl.)</p>
                  <p className="text-3xl font-black text-[#f27405]">
                    €{product.base_price?.toLocaleString('it-IT')}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded mb-1 uppercase">Pronta Consegna</span>
                  <p className="text-[10px] text-slate-500">Trasporto incluso</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button className="w-full h-14 bg-[#f27405] hover:bg-orange-600 text-white text-base font-black rounded-xl transition-all shadow-lg shadow-orange-100">
                  RICHIEDI PREVENTIVO PERSONALIZZATO
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>

                <a href="tel:+393392571995" className="w-full">
                  <Button variant="outline" className="w-full h-12 border-slate-200 font-bold text-slate-700 rounded-xl hover:bg-slate-50">
                    <Phone className="w-4 h-4 mr-2" />
                    CHIAMA ORA PER INFO
                  </Button>
                </a>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}

function FeatureIcon({ icon, text }) {
  return (
    <div className="flex items-center gap-3 text-slate-300">
      <div className="w-9 h-9 bg-white/5 rounded-lg flex items-center justify-center text-[#f27405]">
        {React.cloneElement(icon, { size: 18 })}
      </div>
      <span className="text-xs font-semibold">{text}</span>
    </div>
  );
}