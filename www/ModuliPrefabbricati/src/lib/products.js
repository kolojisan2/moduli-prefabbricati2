// src/lib/products.js
import img1 from "../components/imgs/290x650/img8.jpg";
import img2 from "../components/imgs/290x650/img1.jpg";
import img3 from "../components/imgs/290x650/img2.jpg";
import img4 from "../components/imgs/290x650/img3.jpg";
import img5 from "../components/imgs/290x650/img4.jpg";
import img6 from "../components/imgs/290x650/img5.jpg";
import img7 from "../components/imgs/290x650/img6.jpg";

import img11 from "../components/imgs/800x800/img1.jpg";
import img12 from "../components/imgs/800x800/img2.jpg";
import img13 from "../components/imgs/800x800/img3.jpg";

import img21 from "../components/imgs/600x600/1.jpg";
import img22 from "../components/imgs/600x600/2.jpg";
import img23 from "../components/imgs/600x600/3.jpg";
import img24 from "../components/imgs/600x600/4.jpg";
import img25 from "../components/imgs/600x600/5.jpg";
import img26 from "../components/imgs/600x600/6.jpg";
import img27 from "../components/imgs/600x600/7.jpg";
import img28 from "../components/imgs/600x600/8.jpg";
import img29 from "../components/imgs/600x600/9.jpg";

import img31 from "../components/imgs/Autolavaggio/1.jpg";
import img32 from "../components/imgs/Autolavaggio/2.jpg";

import img41 from "../components/imgs/industrial2/1.jpg";
import img42 from "../components/imgs/industrial2/2.jpg";
import img43 from "../components/imgs/industrial2/3.jpg";

import img51 from "../components/imgs/kiosko/1.jpg";
import img52 from "../components/imgs/kiosko/2.jpg";
import img53 from "../components/imgs/kiosko/3.jpg";
import img54 from "../components/imgs/kiosko/4.jpg";
import img55 from "../components/imgs/kiosko/5.jpg";
import img56 from "../components/imgs/kiosko/6.jpg";
import img57 from "../components/imgs/kiosko/7.jpg";
import img58 from "../components/imgs/kiosko/8.jpg";

import img61 from "../components/imgs/600x250/1.jpg";
import img62 from "../components/imgs/600x250/2.jpg";
import img63 from "../components/imgs/600x250/3.jpg";
import img64 from "../components/imgs/600x250/4.jpg";



export const TUTTI_I_PRODOTTI = [
  {
    id: "1",
    name: "Abitativo 290x650cm",
    category: "abitativo", // Sistemato in minuscolo
    description: `Una struttura solida, ben coibentata e rifinita con materiali di qualità, perfetta come depandance, ufficio da giardino o spazio abitativo indipendente.
    
📐 Dimensioni esterne: 292 x 650 cm
🏠 Altezza interna: 284 cm – Struttura al colmo: 325 cm
🔩 Telaio in acciaio certificato S235, trattato con primer e vernice poliuretanica
🧱 Pareti, tetto e pavimento in pannelli sandwich PIR da 10 cm per un eccellente isolamento termico
🌲 Effetto legno all’esterno, elegante e naturale
⚡ Impianto elettrico completo, con luci LED, prese IP44, interruttore differenziale e riscaldamento incluso
🪟 Infissi in PVC con vetrata frontale, finestra a ribalta e porta d’ingresso vetrata
🪵 Pavimento effetto legno con battiscopa: comfort e stile in ogni dettaglio`,
    surface_area: 19,
    dimensions: { length: 6.5, width: 2.9, height: 3.0 },
    features: [
      "Pannelli PIR 10cm", 
      "Infissi PVC", 
      "Impianto elettrico completo", 
      "Pavimento effetto legno",
      "Climatizzatore incluso",
      "Rivestimento design alluminio"
    ],
    base_price: 15100,
    image_url: img1,
    gallery: [img2, img3, img4, img5, img6, img7]
  },
  {
    id: "2",
    name: "Ufficio Design & Showroom Premium",
    category: "commerciale",
    description: `Soluzione architettonica d'avanguardia con finiture di lusso, ideale per sedi aziendali, showroom o uffici di rappresentanza. Caratterizzato da un esclusivo rivestimento esterno in alluminio con inserti geometrici rossi.

📐 Dimensioni personalizzabili: Disponibile in vari formati (es. 600x400 cm)
🏢 Design Moderno: Rivestimento in alluminio con pannelli a contrasto rosso e grigio antracite
🧱 Coibentazione Massima: Pannelli sandwich PIR da 10 cm su pareti, tetto e pavimento per un isolamento termico certificato
⚡ Comfort Totale: Condizionatore Inverter (caldo/freddo) incluso e già installato
🚿 Servizi Igienici Completi: Area bagno integrata con WC, lavabo, piatto doccia e boiler elettrico
🪟 Efficienza Energetica: Infissi in PVC ad alto profilo con doppi vetri termici e camera d'argon
🔩 Struttura Rinforzata: Telaio in acciaio altoresistenziale con predisposizione per movimentazione rapida`,
    surface_area: 24,
    dimensions: { length: 6.0, width: 4.0, height: 3.0 },
    features: [
      "Climatizzatore incluso",
      "Bagno completo con doccia",
      "Pannelli PIR 10cm",
      "Rivestimento design alluminio",
      "Infissi doppio vetro PVC"
    ],
    base_price: 18500,
    image_url: img11,
    gallery: [img12, img13]
  },
  {
    id: "3",
    name: "Abitazione Modulare / Dependance 600x600cm",
    category: "abitativo", // Sistemato in minuscolo
    description: `Soluzione architettonica d'avanguardia con finiture di lusso, ideale per sedi aziendali, showroom o uffici di rappresentanza. Caratterizzato da un esclusivo rivestimento esterno in alluminio efetto legno scuro.

Caratteristiche Principali:
📐 Dimensioni generose: 600x600 cm (36 mq totali), ideale per molteplici configurazioni.
🏗️ Struttura Ultra-Resistente: Telaio in solido acciaio con ganci HDS per un trasporto e un posizionamento facile e sicuro.
❄️ Isolamento Top di Gamma: Pareti in pannelli sandwich da 10 cm con anima in PIR, per un comfort termico eccellente sia in estate che in inverno.
✨ Design Moderno: Finiture esterne eleganti in antracite con inserti in doghe effetto legno. Grandi vetrate che garantiscono una luminosità naturale incredibile.
🚿 Servizi Inclusi: Modulo già predisposto con servizi igienici completi e pronti agli allacciamenti.`,
    surface_area: 36,
    dimensions: { length: 6.0, width: 6.0, height: 3.0 },
    features: [
      "Climatizzatore incluso",
      "Bagno completo con doccia",
      "Pannelli PIR 16cm",
      "Rivestimento design alluminio",
      "Infissi doppio vetro Alluminio"
    ],
    base_price: 28800,
    image_url: img21,
    gallery: [img22, img23, img24, img25, img26, img27, img28, img29]
  },
  {
    id: "4",
    name: "Autolavaggio Modulare",
    category: "industriale", // Sistemato in minuscolo
    description: `
    1. Involucro Edilizio e Coibentazione
Tipologia Pannelli: Pannelli sandwich autoportanti con anima isolante in schiuma poliisocianurato (PIR).
Spessore Pannello: 120 mm (12 cm).
Conducibilità Termica (
): 
 - 
, garantendo una trasmittanza termica (
) estremamente bassa per il mantenimento di temperature operative costanti anche in climi rigidi.
Reazione al Fuoco: Nucleo isolante certificato (es. Classe B-s2, d0 o superiore secondo EN 13501-1), con superiore stabilità termica rispetto al PUR tradizionale. 
2. Struttura e Carpenteria
Telaio Portante: Realizzato in profilati di acciaio zincato a caldo (S235JR o superiore) opportunamente dimensionati per resistere a carichi strutturali e ambientali (Neve/Vento) secondo le NTC 2018.
Basamento: Struttura accoppiata con longheroni e traverse, predisposta per il fissaggio su platea o cordoli in cemento armato.
Finitura Esterna: Lamiera d'acciaio con rivestimento in poliestere o PVDF ad alta resistenza chimica e alla corrosione (testata contro nebbie saline e detergenti industriali). 
3. Caratteristiche Fisico-Meccaniche
Isolamento Acustico: Elevato potere fonoisolante derivante dall'alta densità del core PIR e dallo spessore della massa isolante.
Resistenza Meccanica: Elevata resistenza alla compressione (
), garantendo l'integrità strutturale sotto carichi statici e dinamici.
Tenuta all'acqua: Sistema di giunzione dei pannelli a incastro maschio/femmina con sigillatura a doppia camera, specifica per ambienti ad alta saturazione di vapore. 
4. Dotazioni Tecniche incluse
Serramenti: Porte in alluminio preverniciato o acciaio, dotate di guarnizioni di tenuta perimetrali e maniglioni antipanico (ove richiesto).
Canalizzazioni: Predisposizione per passaggi cavi e tubazioni idrauliche integrate per impianti di lavaggio ad alta pressione. 
    `,
    surface_area: 27,
    dimensions: { length: 9.0, width: 3.0, height: 3.0 },
    features: [
      "sistemi idraulici per autolavaggio",
      "servizi igienici completi",
      "Pannelli PIR 12cm",
      "Rivestimento in alluminio",
      "Sistemi di drenaggio integrati"
    ],
    base_price: 33500,
    image_url: img32,
    gallery: [img31]
  },

  {
    id: "5",
    name: "sistema di moduli sovrapposti per azienda",
    category: "commerciale", // Sistemato in minuscolo
    description: `
   Architettura su due livelli: La sovrapposizione dei moduli permette di raddoppiare la superficie operativa ottimizzando lo spazio a terra.
Isolamento PIR da 12 cm: L'impiego di pannelli da 120 mm in poliisocianurato assicura una trasmittanza termica (
) estremamente bassa, paragonabile a quella di un edificio in muratura di classe energetica elevata.
Infissi e Vetrate: Dotato di grandi vetrate a tutta altezza con doppi vetri termoisolanti e serramenti dotati di serrande esterne motorizzate per la sicurezza e il controllo solare.
Scala Esterna e Sicurezza: Scala in acciaio zincato a caldo con parapetti a norma e piattaforma di sbarco superiore per l'accesso indipendente al secondo piano. 


    `,
    surface_area: 120,
    dimensions: { length: 4.0, width: 3.0, height: 6.5 },
    features: [
      "condizionatore incluso",
      "servizi igienici completi",
      "Pannelli PIR 12cm",
      "Rivestimento in alluminio",
      "Serramenti con serrande motorizzate"
    ],
    base_price: 105000,
    image_url: img41,
    gallery: [img42, img43]
  },

   {
    id: "6",
    name: "kiosko prefabbricato per servizi al pubblico",
    category: "commerciale", // Sistemato in minuscolo
    description: `
1. Struttura e Materiali
Involucro: La struttura è realizzata con pannelli sandwich in acciaio coibentati, che offrono isolamento termico e resistenza agli agenti atmosferici. In linea con le tue richieste precedenti, questi moduli possono essere configurati con pannelli ad alto spessore per un isolamento termo-acustico superiore.
Design e Finitura: Presenta un'estetica moderna con una finitura esterna in lamiera grecata o liscia, solitamente in color Grigio Antracite (RAL 7016), che garantisce durabilità e resistenza alla corrosione.
Copertura: Il tetto è progettato con una pendenza per il corretto deflusso delle acque meteoriche ed è spesso dotato di una tettoia sporgente o di un tendalino in policarbonato (visibile sopra la finestra di servizio) per proteggere gli utenti durante l'interazione. 
2. Serramenti e Accessori
Superfici Vetrate: Il chiosco è equipaggiato con ampie vetrate fisse e una finestra a ghigliottina o scorrevole per il servizio al pubblico, realizzate con vetri di sicurezza temperati.
Piano di Appoggio: Esternamente è presente un bancone fisso integrato sotto la finestra di servizio, ideale per la consegna di documenti, biglietti o prodotti.
Portabilità: La base è dotata di un telaio rinforzato in acciaio zincato, progettato per essere facilmente sollevato e trasportato tramite carrello elevatore o gru. 

    `,
    surface_area: 6.25,
    dimensions: { length: 2.5, width: 2.5, height: 3.0 },
    features: [
      "condizionatore incluso",     
      "Pannelli PIR 10cm",
      "Rivestimento in alluminio",
      "Serramenti con serrande motorizzate"

    ],
    base_price: 6700,
    image_url: img51,
    gallery: [img52, img53, img54, img55, img56, img57, img58]
  },
  {
    
    id: "7",
    name: "modulo ad uso ufficio con servizi igienici",
    category: "ufficio", // Sistemato in minuscolo
    description: `
solamento d'Eccellenza: Pareti realizzate con pannelli PIR da 10 cm, garantendo un comfort termico eccezionale sia in estate che in inverno e un notevole risparmio energetico.
Design Contemporaneo: Un’estetica raffinata che combina una struttura solida in lamiera con un elegante rivestimento frontale in finto legno verticalizzato, ideale per integrarsi armoniosamente in contesti residenziali, turistici o aziendali.
Servizi Igienici Inclusi: Il modulo viene fornito pronto all'uso, con un bagno completo già integrato e impianti predisposti (carico/scarico acque).
Versatilità Senza Limiti: Perfetto come ufficio di rappresentanza, dependance per gli ospiti, casa vacanze o chiosco commerciale professionale.
🛠️ Specifiche Tecniche:
Struttura: Telaio in acciaio ad alta resistenza, progettato per durare nel tempo e facilitare il trasporto.
Infissi di Qualità: Porta d'ingresso vetrata e finestra a doppio vetro per la massima luminosità naturale e isolamento acustico.
Accessori: Predisposizione esterna per climatizzazione (split) inclusa, per un controllo totale del clima interno.
    `,
    surface_area: 18,
    dimensions: { length: 6.0, width: 3.0, height: 3.0 },
    features: [
      "condizionatore incluso",     
      "Pannelli PIR 10cm",
      "Rivestimento in alluminio",
      "servizi igienici completi",
      "modulo pronto all'uso"
    ],
    base_price: 13300,
    image_url: img62,
    gallery: [img61, img63, img64]
  },

];


