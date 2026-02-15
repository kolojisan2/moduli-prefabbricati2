import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "./ui/button"; 
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { CheckCircle, Loader2, Send, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function QuoteForm({ preselectedProduct, preselectedCategory }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    company: "",
    product_interest: preselectedProduct || "Richiesta Generica",
    category_interest: preselectedCategory || "",
    message: ""
  });

  // Aggiorna i dati se le props cambiano (es. utente cambia pagina prodotto)
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      product_interest: preselectedProduct || "Richiesta Generica",
      category_interest: preselectedCategory || ""
    }));
  }, [preselectedProduct, preselectedCategory]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // AGGIUNGI QUESTA RIGA QUI SOTTO
    emailjs.init("6z8695fsCM_4f0f01");
    // I tuoi codici EmailJS (Verifica che siano corretti nella dashboard)
    const SERVICE_ID = "service_qbb2ndn"; 
    const TEMPLATE_ID = "template_aclo59g";
    const PUBLIC_KEY = "6z8695fsCM_4f0f01";

    const templateParams = {
      from_name: formData.full_name,
      from_email: formData.email,
      phone: formData.phone,
      company: formData.company || "Non specificata",
      product: formData.product_interest,
      category: formData.category_interest,
      message: formData.message,
    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then((result) => {
        console.log("SUCCESS!", result.status, result.text);
        setIsSubmitting(false);
        setIsSubmitted(true);
        // Reset del form per invii futuri
        setFormData({
          full_name: "",
          email: "",
          phone: "",
          company: "",
          product_interest: preselectedProduct || "Richiesta Generica",
          category_interest: preselectedCategory || "",
          message: ""
        });
      }, (err) => {
        console.error("FAILED...", err);
        setError("Errore tecnico durante l'invio. Verifica la tua connessione o riprova più tardi.");
        setIsSubmitting(false);
      });
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12 bg-white rounded-xl shadow-sm border border-green-100"
      >
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Richiesta Ricevuta!</h3>
        <p className="text-slate-600 px-6">
          Grazie per averci contattato. Ti risponderemo sulla mail indicata entro 24 ore lavorative.
        </p>
        <Button 
          variant="outline" 
          className="mt-6 border-[#f27405] text-[#f27405] hover:bg-orange-50"
          onClick={() => setIsSubmitted(false)}
        >
          Invia un'altra richiesta
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-2 text-left">
          <Label htmlFor="full_name">Nome e Cognome *</Label>
          <Input
            id="full_name"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            required
            placeholder="Mario Rossi"
            className="h-12 focus-visible:ring-[#f27405]"
          />
        </div>
        <div className="space-y-2 text-left">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            placeholder="mario.rossi@email.com"
            className="h-12 focus-visible:ring-[#f27405]"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-2 text-left">
          <Label htmlFor="phone">Telefono *</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
            placeholder="+39 333 123 4567"
            className="h-12 focus-visible:ring-[#f27405]"
          />
        </div>
        <div className="space-y-2 text-left">
          <Label htmlFor="company">Azienda (opzionale)</Label>
          <Input
            id="company"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Nome ditta"
            className="h-12 focus-visible:ring-[#f27405]"
          />
        </div>
      </div>

      <div className="space-y-2 text-left">
        <Label>Categoria di Interesse</Label>
        <Select
          value={formData.category_interest}
          onValueChange={(value) => setFormData({ ...formData, category_interest: value })}
        >
          <SelectTrigger className="h-12 border-slate-200 focus:ring-[#f27405]">
            <SelectValue placeholder="Scegli la categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="abitativo">Uso Abitativo</SelectItem>
            <SelectItem value="commerciale">Uso Commerciale</SelectItem>
            <SelectItem value="ufficio">Uso Ufficio</SelectItem>
            <SelectItem value="industriale">Uso Industriale</SelectItem>
            <SelectItem value="agricolo">Uso Agricolo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2 text-left">
        <Label htmlFor="message">Note sul progetto *</Label>
        <Textarea
          id="message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
          placeholder="Dettagli aggiuntivi (dimensioni, zona di consegna...)"
          className="min-h-[120px] resize-none border-slate-200 focus-visible:ring-[#f27405]"
        />
      </div>

      <Button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full h-14 bg-[#f27405] hover:bg-[#d46504] text-white text-base font-bold transition-all shadow-lg shadow-orange-100"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Inviando...
          </>
        ) : (
          <>
            <Send className="w-5 h-5 mr-2" />
            Richiedi Preventivo Gratuito
          </>
        )}
      </Button>
    </form>
  );
}