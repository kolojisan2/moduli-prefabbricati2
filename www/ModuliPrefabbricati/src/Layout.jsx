import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "./utils";
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", page: "Home" },
    { name: "Catalogo", page: "Catalogo" },
    { name: "Chi Siamo", page: "ChiSiamo" },
    { name: "Contatti", page: "Contatti" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+393514856145" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
              <Phone className="w-4 h-4" />
              +39 351 485 6145
            </a>
            <a href="mailto:d.kolodzijitalia@gmail.com" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
              <Mail className="w-4 h-4" />
                d.kolodzijitalia@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Consegna in 12-14 settimane</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl("Home")} className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">IP</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 leading-tight">IREK POLACCO</h1>
                <p className="text-xs text-slate-500 tracking-wider uppercase">Prefabbricati</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.page}
                  to={createPageUrl(link.page)}
                  className={`text-sm font-medium transition-colors hover:text-orange-500 ${
                    currentPageName === link.page ? "text-orange-500" : "text-slate-700"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <Link to={createPageUrl("Contatti")}>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6">
                  Richiedi Preventivo
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t pt-4">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.page}
                    to={createPageUrl(link.page)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-medium ${
                      currentPageName === link.page ? "text-orange-500" : "text-slate-700"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link to={createPageUrl("Contatti")} onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white mt-2">
                    Richiedi Preventivo
                  </Button>
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">IP</span>
                </div>
                <div>
                  <h3 className="font-bold">IREK POLACCO</h3>
                  <p className="text-xs text-slate-400">Prefabbricati</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Leader nella produzione di moduli prefabbricati in acciaio e pannelli PIR. 
                Qualità certificata, personalizzazione totale.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-orange-400">Prodotti</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to={createPageUrl("Catalogo") + "?categoria=abitativo"} className="hover:text-white transition-colors">Uso Abitativo</Link></li>
                <li><Link to={createPageUrl("Catalogo") + "?categoria=commerciale"} className="hover:text-white transition-colors">Uso Commerciale</Link></li>
                <li><Link to={createPageUrl("Catalogo") + "?categoria=ufficio"} className="hover:text-white transition-colors">Uso Ufficio</Link></li>
                <li><Link to={createPageUrl("Catalogo") + "?categoria=industriale"} className="hover:text-white transition-colors">Uso Industriale</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-orange-400">Azienda</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to={createPageUrl("ChiSiamo")} className="hover:text-white transition-colors">Chi Siamo</Link></li>
                <li><Link to={createPageUrl("Contatti")} className="hover:text-white transition-colors">Contatti</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-orange-400">Contatti</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-orange-400" />
                  Zona Industriale Piani d'Ete<br />62010 Mogliano (MC), Italia
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-orange-400" />
                  +39 351 485 6145
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-orange-400" />
                  d.kolodziejitalia@gmail.com
                </li>
              </ul>
              <div className="flex gap-4 mt-6">
                <a href="https://www.facebook.com/profile.php?id=61577038623226" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © 2024 Irek Polacco Prefabbricati. Tutti i diritti riservati.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}