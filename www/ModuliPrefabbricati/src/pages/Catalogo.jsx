import React, { useState, useEffect } from "react";
// RIMOSSI: base44 e useQuery (non servono senza database)
import ProductCard from "../components/catalog/ProductCard";
import { Button } from "../components/ui/button"; // Percorso corretto
import { Input } from "../components/ui/input";
import { Search, Home, Building2, Briefcase, Factory, Tractor, LayoutGrid } from "lucide-react";
import { motion } from "framer-motion";
import imgid1 from "../components/imgs/290x650/img8.jpg";
import imgid2 from "../components/imgs/800x800/img1.jpg";
import imgid3 from "../components/imgs/600x600/1.jpg";
import imgid4 from "../components/imgs/Autolavaggio/2.jpg";
import imgid5 from "../components/imgs/industrial2/1.jpg";
import imgid6 from "../components/imgs/kiosko/1.jpg";
import imgid7 from "../components/imgs/600x250/2.jpg";

const categories = [
  { id: "all", name: "Tutti", icon: LayoutGrid },
  { id: "abitativo", name: "Abitativo", icon: Home },
  { id: "commerciale", name: "Commerciale", icon: Building2 },
  { id: "ufficio", name: "Ufficio", icon: Briefcase },
  { id: "industriale", name: "Industriale", icon: Factory },
];

//"DATABASE" LOCALE fa schifo ma mi accontento
const MOCK_PRODUCTS = [
  {
    id: "1",
    name: "Abitativo 290x650cm ",
    category: "abitativo",
    description: "Modulo ufficio prefabbricato con pannelli PIR da 10cm.",
    base_price: 15100,
    surface_area: 19.5,
    image_url: imgid1
  },
  {
    id: "2",
    name: "Uffici lamiere rosse",
    category: "ufficio",
    description: "Soluzione commerciale con lamiera rossa.",
    base_price: 28000,
    surface_area: 35,
    image_url: imgid2
  },
  {
    id: "3",
    name: "Abitazione Modulare / Dependance 600x600cm",
    category: "abitativo",
    description: "Spaziosa abitazione modulare con finiture di pregio.",
    base_price: 28800,
    surface_area: 36,
    image_url: imgid3
  },
  {
    id: "4",
    name: "Autolavaggio Modulare 900x300cm",
    category: "industriale",
    description:"Modulo prefabbricato per autolavaggio con pannelli PIR da 12cm e rivestimento in alluminio. Progettato per resistere a condizioni esterne impegnative e facilitare le operazioni di lavaggio ad alta pressione. Dotato di sistemi idraulici integrati, servizi igienici completi, sistemi di drenaggio e finiture resistenti all'acqua.",
    base_price: 33500,
    surface_area: 27,
    image_url: imgid4
  },
  {
    id: "5",
    name: "Sistema di moduli sovrapposti per azienda",
    category: "commerciale",
    description: "Sistema di moduli sovrapposti per azienda con pannelli PIR da 12cm e rivestimento in alluminio. Progettato per massimizzare lo spazio operativo su due livelli, ideale per attività commerciali o industriali che necessitano di ampie superfici. Dotato di grandi vetrate termoisolanti, serramenti con serrande motorizzate, scala esterna in acciaio zincato a caldo e piattaforma di sbarco superiore per l'accesso indipendente al secondo piano.",
    base_price: 105000,
    surface_area: 120,
    image_url: imgid5
  },
  {
    id: "6",
    name: "Kiosko 250x250cm",
    category: "commerciale",
    description: "Kiosko prefabbricato con pannelli PIR da 10cm, ideale per attività commerciali leggere. Progettato per essere facilmente trasportabile e installabile in diverse location, perfetto per fiere, eventi o come punto vendita temporaneo. Dotato di condizionatore incluso, rivestimento in alluminio e serramenti con serrande motorizzate.",
    base_price: 6700,
    surface_area: 6.25,
    image_url: imgid6
  },
  {
    id: "7",
    name: "Modulo ad uso ufficio con servizi igienici",
    category: "ufficio",
    description: `Solamento d'Eccellenza: Pareti realizzate con pannelli PIR da 10 cm, garantendo un comfort termico eccezionale sia in estate che in inverno e un notevole risparmio energetico. `,
    base_price: 13300,
    surface_area: 18,
    image_url: imgid7
  }
];

export default function Catalogo() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Recupera categoria dall'URL se presente (es. ?categoria=ufficio)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const categoria = urlParams.get("categoria");
    if (categoria) setSelectedCategory(categoria);
  }, []);

  // Filtraggio dei prodotti locale
  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-[#0a1120] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-[#f27405] font-bold text-sm uppercase tracking-widest">
              I Nostri Prodotti
            </span>
            <h1 className="text-4xl lg:text-5xl font-black mt-3 mb-4">
              Catalogo Moduli Prefabbricati
            </h1>
            <p className="text-slate-400 text-lg">
              Esplora la nostra gamma completa di moduli in acciaio e pannelli PIR. 
              Soluzioni pronte all'uso per ogni esigenza spaziale.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Barra Filtri - Sticky */}
      <div className="sticky top-[0px] bg-white/80 backdrop-blur-md shadow-sm z-40 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Filtri Categoria */}
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`whitespace-nowrap rounded-full px-5 ${
                    selectedCategory === category.id
                      ? "bg-[#f27405] text-white hover:bg-[#d46504] border-[#f27405]"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <category.icon className="w-4 h-4 mr-2" />
                  {category.name}
                </Button>
              ))}
            </div>

            {/* Cerca */}
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Cerca prodotti..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 border-slate-200 focus:border-[#f27405] focus:ring-[#f27405]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Griglia Prodotti */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {filteredProducts.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-8">
               <p className="text-slate-500 font-medium">
                Mostrando {filteredProducts.length} soluzioni
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-300">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Nessun prodotto trovato</h3>
            <p className="text-slate-500">Prova a cambiare filtri o termini di ricerca</p>
            <Button 
              variant="link" 
              className="mt-4 text-[#f27405]"
              onClick={() => {setSelectedCategory("all"); setSearchQuery("");}}
            >
              Resetta filtri
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}