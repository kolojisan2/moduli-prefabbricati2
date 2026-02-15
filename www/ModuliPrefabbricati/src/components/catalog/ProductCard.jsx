import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Maximize2, Layers } from "lucide-react";
import { motion } from "framer-motion";

const categoryLabels = {
  abitativo: "Abitativo",
  commerciale: "Commerciale",
  ufficio: "Ufficio"
};

const categoryColors = {
  abitativo: "bg-blue-100 text-blue-700",
  commerciale: "bg-purple-100 text-purple-700",
  ufficio: "bg-emerald-100 text-emerald-700"
};

export default function ProductCard({ product, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image_url || "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&q=80"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
        
        <div className="absolute top-4 left-4">
          <Badge className={`${categoryColors[product.category]} border-0`}>
            {categoryLabels[product.category]}
          </Badge>
        </div>

        {product.is_modular && (
          <div className="absolute top-4 right-4">
            <div className="bg-white/90 backdrop-blur rounded-lg px-2 py-1 flex items-center gap-1">
              <Layers className="w-3 h-3 text-orange-500" />
              <span className="text-xs font-medium text-slate-700">Modulare</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-orange-500 transition-colors">
          {product.name}
        </h3>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
          {product.surface_area && (
            <div className="flex items-center gap-1">
              <Maximize2 className="w-4 h-4" />
              <span>{product.surface_area} m²</span>
            </div>
          )}
          {product.dimensions && (
            <div className="text-slate-400">
              {product.dimensions.length}x{product.dimensions.width}m
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-500">A partire da</p>
            <p className="text-xl font-bold text-slate-900">
              €{product.base_price?.toLocaleString('it-IT')}
            </p>
          </div>
          <Link to={createPageUrl("Prodotto") + `?id=${product.id}`}>
            <Button size="sm" className="bg-slate-900 hover:bg-orange-500 text-white">
              Dettagli
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}