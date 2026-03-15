
export const APP_NAME = "Svuota Frigo";
export const DAILY_LIMIT = 3;

export const QUICK_IDEAS = [
  { label: "🥚 Uova + Formaggio", ingredients: ["Uova", "Parmigiano", "Pepe"] },
  { label: "🍅 Pasta + Pomodoro", ingredients: ["Pasta", "Pomodori", "Basilico", "Aglio"] },
  { label: "🍝 Carbonara", ingredients: ["Pasta", "Guanciale", "Uova", "Pecorino", "Pepe"] },
  { label: "🐟 Tonno + Ceci", ingredients: ["Tonno", "Ceci", "Limone", "Prezzemolo"] },
  { label: "🍗 Pollo + Yogurt", ingredients: ["Petto di pollo", "Yogurt greco", "Curry", "Riso"] },
  { label: "🥔 Patate + Rosmarino", ingredients: ["Patate", "Rosmarino", "Aglio", "Olio d'oliva"] }
];

export const CULINARY_GLOSSARY: Record<string, string> = {
  "listarelle": "Taglio a striscioline sottili e lunghe (circa 0.5cm), tipico per il guanciale o le verdure, per garantire una cottura uniforme.",
  "julienne": "Tecnica di taglio che consiste nel ridurre verdure o altri cibi in bastoncini molto sottili (fiammiferi) di circa 2mm.",
  "rosola": "Cuocere a fiamma medio-alta con un grasso (olio o burro) per creare una crosticina dorata e saporita sulla superficie.",
  "rosolare": "Cuocere a fiamma medio-alta con un grasso (olio o burro) per creare una crosticina dorata e saporita sulla superficie.",
  "mantecare": "Emulsionare la pasta o il riso a fuoco spento con grassi (burro, formaggio) e un po' di acqua di cottura per creare una crema densa.",
  "sfumare": "Versare un liquido (vino, aceto) in una padella rovente per deglassare il fondo e aggiungere aroma, lasciando evaporare l'alcol.",
  "al dente": "Cuocere la pasta in modo che rimanga soda al centro quando la si morde, non molle.",
  "q.b.": "Quanto Basta. Aggiungi l'ingrediente a tuo gusto personale finché il sapore non ti soddisfa.",
  "emulsione": "Mescolare energicamente due liquidi che normalmente non si legano (come olio e acqua/limone) fino a renderli una crema omogenea.",
  "sbianchire": "Immergere brevemente (1-2 min) verdure in acqua bollente e poi in acqua ghiacciata per fissarne il colore e la consistenza.",
  "sobbollire": "Cuocere un liquido mantenendolo appena sotto il punto di ebollizione (bolle piccole e lente).",
  "dorare": "Cuocere fino a quando l'ingrediente assume un colore giallo-oro intenso.",
  "brunoise": "Taglio a dadini minuscoli (1-2mm), partendo solitamente da un taglio a julienne.",
  "dadini": "Taglio a cubetti regolari, più grandi della brunoise, ideali per soffritti o insalate.",
  "marinare": "Lasciare un alimento riposare in un liquido aromatico (acido + grasso + aromi) per insaporirlo e ammorbidirlo.",
  "ridurre": "Far bollire un liquido (salsa, fondo) per far evaporare l'acqua e concentrare i sapori, rendendolo più denso."
};

export const SUGGESTED_INGREDIENTS = [
  // --- VERDURA ---
  { name: "Pomodori", desc: "Base per sughi e insalate" },
  { name: "Zucchine", desc: "Perfette per contorni e pasta" },
  { name: "Cipolla", desc: "Indispensabile per il soffritto" },
  { name: "Patate", desc: "Al forno, fritte o purè" },
  { name: "Carote", desc: "Croccanti e dolci" },
  { name: "Aglio", desc: "L'anima del sapore" },
  { name: "Melanzane", desc: "Per parmigiana o pasta" },
  { name: "Peperoni", desc: "Colorati e gustosi" },
  { name: "Spinaci", desc: "Ricchi di ferro" },
  { name: "Broccoli", desc: "Salutari e versatili" },
  { name: "Funghi", desc: "Sapore di bosco" },
  { name: "Insalata", desc: "Fresca e leggera" },
  { name: "Rucola", desc: "Amarognola e piccante" },
  { name: "Radicchio", desc: "Ottimo al forno o risotto" },
  { name: "Zucca", desc: "Dolce e autunnale" },
  { name: "Asparagi", desc: "Eleganti e saporiti" },
  { name: "Carciofi", desc: "Re dell'inverno" },
  { name: "Cavolfiore", desc: "Ottimo al forno" },
  { name: "Verza", desc: "Per zuppe e stufati" },
  { name: "Finocchi", desc: "Digestivi e croccanti" },
  { name: "Cetrioli", desc: "Freschezza estiva" },
  { name: "Sedano", desc: "Per brodi e soffritti" },
  { name: "Porro", desc: "Dolce alternativa alla cipolla" },
  { name: "Piselli", desc: "Dolci e amati dai bimbi" },
  { name: "Fagiolini", desc: "Lessi o in umido" },
  { name: "Bietole", desc: "Delicate e leggere" },
  { name: "Cime di rapa", desc: "Sapore deciso" },

  // --- FRUTTA ---
  { name: "Mele", desc: "Uno spuntino classico" },
  { name: "Banane", desc: "Energia immediata" },
  { name: "Limoni", desc: "Per condire o dolci" },
  { name: "Arance", desc: "Vitamina C pura" },
  { name: "Fragole", desc: "Dolci e rosse" },
  { name: "Mirtilli", desc: "Superfood antiossidante" },
  { name: "Lamponi", desc: "Delicati e profumati" },
  { name: "Avocado", desc: "Grassi buoni" },
  { name: "Pere", desc: "Dolci e succose" },
  { name: "Kiwi", desc: "Vitamina e colore" },
  { name: "Pesche", desc: "Profumo d'estate" },
  { name: "Albicocche", desc: "Piccole e dolci" },
  { name: "Uva", desc: "Bianca o nera" },
  { name: "Melone", desc: "Fresco antipasto" },
  { name: "Anguria", desc: "Idratazione estiva" },
  { name: "Ananas", desc: "Esotico e digestivo" },

  // --- PROTEINE & SALUMI ---
  { name: "Uova", desc: "Base per frittate e dolci" },
  { name: "Pollo", desc: "Carne bianca versatile" },
  { name: "Tacchino", desc: "Magro e leggero" },
  { name: "Manzo", desc: "Per arrosti o hamburger" },
  { name: "Maiale", desc: "Braciole o arrosto" },
  { name: "Salsiccia", desc: "Gustosa e speziata" },
  { name: "Guanciale", desc: "Il re della carbonara" },
  { name: "Pancetta", desc: "Cubetti per soffritti" },
  { name: "Speck", desc: "Affumicato e saporito" },
  { name: "Prosciutto Crudo", desc: "Stagionato e dolce" },
  { name: "Prosciutto Cotto", desc: "Delicato e versatile" },
  { name: "Mortadella", desc: "Profumata e golosa" },
  { name: "Salame", desc: "Per antipasti rustici" },
  { name: "Bresaola", desc: "Leggera e proteica" },
  { name: "Wurstel", desc: "Veloce e sfizioso" },
  { name: "Tonno", desc: "In scatola o fresco" },
  { name: "Salmone", desc: "Ricco di Omega-3" },
  { name: "Gamberi", desc: "Perfetti per risotti" },
  { name: "Merluzzo", desc: "Pesce bianco delicato" },
  { name: "Acciughe", desc: "Umami puro" },
  { name: "Tofu", desc: "Alternativa vegetale" },
  { name: "Lenticchie", desc: "Legumi nutrienti" },
  { name: "Fagioli", desc: "Borlotti, cannellini o neri" },
  { name: "Ceci", desc: "Hummus o zuppe" },

  // --- LATTICINI ---
  { name: "Mozzarella", desc: "Cuore filante" },
  { name: "Parmigiano", desc: "Il re dei formaggi" },
  { name: "Pecorino", desc: "Sapore deciso e salato" },
  { name: "Latte", desc: "Colazione e dolci" },
  { name: "Burro", desc: "Per mantecare" },
  { name: "Panna", desc: "Da cucina o fresca" },
  { name: "Yogurt", desc: "Greco o naturale" },
  { name: "Ricotta", desc: "Leggera e cremosa" },
  { name: "Gorgonzola", desc: "Sapore deciso" },
  { name: "Provola", desc: "Affumicata e filante" },
  { name: "Feta", desc: "Per insalate greche" },
  { name: "Mascarpone", desc: "Cremoso per tiramisù" }, 
  { name: "Stracchino", desc: "Morbido e spalmabile" },

  // --- CARBOIDRATI & DISPENSA ---
  { name: "Pasta", desc: "Il classico italiano" },
  { name: "Riso", desc: "Per risotti o insalate" },
  { name: "Pane", desc: "Fresco o tostato" },
  { name: "Pancarrè", desc: "Per toast veloci" },
  { name: "Piadina", desc: "Pranzo veloce" },
  { name: "Farina", desc: "Base per impasti" },
  { name: "Pangrattato", desc: "Per panature" },
  { name: "Polenta", desc: "Comfort food" },
  { name: "Couscous", desc: "Pronto in 5 minuti" },
  { name: "Farro", desc: "Ottimo per insalate" },
  { name: "Passata", desc: "Base rossa" },
  { name: "Concentrato", desc: "Sapore intenso" },
  { name: "Olio d'oliva", desc: "L'oro liquido" },
  { name: "Aceto", desc: "Balsamico o di mele" },
  { name: "Olive", desc: "Nere o verdi" },
  { name: "Capperi", desc: "Sapidità mediterranea" },
  { name: "Pesto", desc: "Genovese o rosso" },
  { name: "Besciamella", desc: "Per lasagne e gratin" },
  { name: "Maionese", desc: "Salsa cremosa" },
  { name: "Senape", desc: "Tocco piccante" },
  { name: "Salsa di soia", desc: "Per piatti orientali" },
  { name: "Latte di cocco", desc: "Per curry e dolci" },
  { name: "Dado da cucina", desc: "Classico, vegetale o carne" },
  { name: "Preparato per brodo", desc: "Granulare o liquido" },
  { name: "Amido di mais", desc: "Per addensare salse" },
  { name: "Fecola di patate", desc: "Per dolci soffici" },
  { name: "Bicarbonato", desc: "Per lievitazione o pulizia" },
  
  // --- FRUTTA SECCA & EXTRA ---
  { name: "Noci", desc: "Croccantezza" },
  { name: "Mandorle", desc: "Intere o a lamelle" },
  { name: "Pinoli", desc: "Per il pesto" },
  { name: "Pistacchi", desc: "Salati o dolci" },
  { name: "Uvetta", desc: "Dolcezza naturale" },
  { name: "Cioccolato", desc: "Fondente o al latte" },
  { name: "Cacao", desc: "Amaro in polvere" },
  { name: "Miele", desc: "Dolcificante naturale" },
  { name: "Zucchero", desc: "Bianco o di canna" },
  { name: "Lievito di birra", desc: "Fresco o secco" },
  { name: "Lievito per dolci", desc: "Vanigliato o istantaneo" },
  { name: "Caffè", desc: "La carica mattutina" },

  // --- ERBE FRESCHE & MEDITERRANEE ---
  { name: "Basilico", desc: "Profumo d'Italia" },
  { name: "Prezzemolo", desc: "Va su tutto" },
  { name: "Rosmarino", desc: "Per arrosti e patate" },
  { name: "Salvia", desc: "Burro e salvia" },
  { name: "Menta", desc: "Freschezza mediterranea" },
  { name: "Origano", desc: "Indispensabile sulla pizza" },
  { name: "Timo", desc: "Delicato e aromatico" },
  { name: "Maggiorana", desc: "Simile all'origano ma dolce" },
  { name: "Erba cipollina", desc: "Sapore delicato di cipolla" },
  { name: "Alloro", desc: "Per brodi e stufati" },
  { name: "Dill / Aneto", desc: "Ottimo con pesce e yogurt" },
  { name: "Dragoncello", desc: "Tocco francese" },
  { name: "Finocchietto", desc: "Sapore di anice" },

  // --- SPEZIE INTERNAZIONALI ---
  { name: "Paprika", desc: "Dolce, piccante o affumicata" },
  { name: "Curry", desc: "Miscele indiane aromatiche" },
  { name: "Curcuma", desc: "L'oro giallo della salute" },
  { name: "Cumino", desc: "Base per taco e piatti arabi" },
  { name: "Coriandolo", desc: "Fresco o in semi (Cilantro)" },
  { name: "Zenzero", desc: "Fresco o in polvere (Ginger)" },
  { name: "Peperoncino", desc: "Calore e piccantezza" },
  { name: "Cannella", desc: "Per dolci o piatti orientali" },
  { name: "Noce moscata", desc: "Per besciamella e ripieni" },
  { name: "Chiodi di garofano", desc: "Speziati e intensi" },
  { name: "Anice stellato", desc: "Bello e profumato" },
  { name: "Cardamomo", desc: "Elegante e balsamico" },
  { name: "Zafferano", desc: "Il re dei risotti" },
  { name: "Wasabi", desc: "Potenza giapponese" },
  { name: "Sumac", desc: "Acidulo (Medio Oriente)" },
  { name: "Za'atar", desc: "Mix di erbe e sesamo" },
  { name: "Garam Masala", desc: "Calore indiano" },
  { name: "Ras el Hanout", desc: "Anima del Marocco" },
  { name: "Harissa", desc: "Pasta piccante tunisina" },
  { name: "Shichimi Togarashi", desc: "7 spezie giapponesi" },
  { name: "Pimento", desc: "Allspice (Pepe della Giamaica)" },
  { name: "Vanish / Vaniglia", desc: "Estratto o bacca" },
  { name: "Sale", desc: "Quanto basta" },
  { name: "Pepe", desc: "Macinato fresco" }
];

export const RECIPE_JSON_SCHEMA = {
  description: "Lista di ricette generate",
  type: "OBJECT",
  properties: {
    recipes: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING", description: "Nome della ricetta, moderno e invitante. Includi una emoji all'inizio se appropriato." },
          description: { type: "STRING", description: "Una breve e accattivante descrizione narrativa del piatto (max 2 frasi)." },
          time_minutes: { type: "NUMBER", description: "Tempo di preparazione in minuti" },
          difficulty: { type: "STRING", description: "Livello difficoltà", enum: ["Facile", "Media", "Difficile"] },
          calories_estimate: { type: "NUMBER", description: "Calorie stimate per porzione" },
          used_ingredients: { type: "ARRAY", items: { type: "STRING" }, description: "Lista ingredienti UTILIZZATI con QUANTITÀ STIMATE per 2 persone (es: '160g Spaghetti', '200ml Passata', '2 cucchiai Olio')" },
          missing_optional_ingredients: { type: "ARRAY", items: { type: "STRING" }, description: "Max 3 ingredienti extra necessari ma comuni, con quantità stimate" },
          steps: { type: "ARRAY", items: { type: "STRING" }, description: "Procedimento dettagliato. Includi riferimenti precisi alle quantità nei passaggi." },
          tips: { type: "ARRAY", items: { type: "STRING" }, description: "1 o 2 consigli utili" },
          diet_tags: { type: "ARRAY", items: { type: "STRING" }, description: "Tag dietetici applicabili" }
        },
        required: ["title", "description", "time_minutes", "difficulty", "calories_estimate", "used_ingredients", "steps"]
      }
    }
  }
};

/**
 * Returns metadata (emoji) for a given ingredient name.
 */
export const getIngredientMetadata = (name: string): { emoji: string; displayName: string; image?: string } => {
  const n = name.toLowerCase();

  // Determine Emoji
  let emoji = "🥘";

  // --- PRIORITÀ ALTA (Risoluzione Conflitti) ---
  if (n.includes("cipoll") || n.includes("scalogno") || n.includes("porr")) emoji = "🧅";
  else if (n.includes("polenta") || n.includes("mais") || n.includes("amido")) emoji = "🌽";
  else if (n.includes("melanzan")) emoji = "🍆";
  else if (n.includes("pesca") || n.includes("pesche") || n.includes("albicocc")) emoji = "🍑";
  else if (n.includes("anguria") || n.includes("cocomero")) emoji = "🍉";

  // --- PROTEINE ---
  else if (n.includes("uov")) emoji = "🥚";
  else if (n.includes("pollo") || n.includes("polli") || n.includes("tacchin") || n.includes("ali di") || n.includes("fusi di")) emoji = "🍗";
  else if (n.includes("manz") || n.includes("maial") || n.includes("carn") || n.includes("bistecca") || n.includes("vitell") || n.includes("macinato")) emoji = "🥩";
  else if (n.includes("salsicci") || n.includes("mortadella") || n.includes("salame") || n.includes("bresaola")) emoji = "🥩";
  else if (n.includes("wurstel") || n.includes("hot dog")) emoji = "🌭";
  else if (n.includes("guanciale") || n.includes("pancetta") || n.includes("prosciutto") || n.includes("speck") || n.includes("bacon")) emoji = "🥓";
  else if (n.includes("tonno") || n.includes("salmone") || n.includes("pesce") || n.includes("alici") || n.includes("merluzzo") || n.includes("acciugh") || n.includes("branzino") || n.includes("orata")) emoji = "🐟";
  else if (n.includes("gamber") || n.includes("scamp") || n.includes("mazzancoll")) emoji = "🦐";
  else if (n.includes("calamar") || n.includes("polp") || n.includes("seppi")) emoji = "🦑";
  else if (n.includes("cozz") || n.includes("vongol")) emoji = "🦪";
  else if (n.includes("ceci") || n.includes("fagiol") || n.includes("lenticchi") || n.includes("pisell") || n.includes("soia")) emoji = "🫘";
  else if (n.includes("tofu") || n.includes("seitan")) emoji = "🧊";

  // --- LATTICINI ---
  else if (n.includes("latte") || n.includes("panna") || n.includes("yogurt") || n.includes("mascarpone") || n.includes("besciamella")) emoji = "🥛";
  else if (n.includes("formaggio") || n.includes("parmigiano") || n.includes("pecorino") || n.includes("grana") || n.includes("mozzarella") || n.includes("provola") || n.includes("burro") || n.includes("ricotta") || n.includes("feta") || n.includes("gorgonzola") || n.includes("stracchino")) emoji = "🧀";

  // --- VERDURE & AROMI ---
  else if (n.includes("pomodor") || n.includes("passata") || n.includes("salsa") || n.includes("concentrato") || n.includes("ketchup")) emoji = "🍅";
  else if (n.includes("patat") || n.includes("gnocch") || n.includes("fecola")) emoji = "🥔";
  else if (n.includes("carot")) emoji = "🥕";
  else if (n.includes("agli")) emoji = "🧄";
  else if (n.includes("zucchine") || n.includes("cetriol")) emoji = "🥒";
  else if (n.includes("peperon") || n.includes("peperoncino") || n.includes("paprika") || n.includes("paparika") || n.includes("harissa") || n.includes("togarashi")) emoji = "🌶️";
  else if (n.includes("funghi") || n.includes("porcin") || n.includes("champignon")) emoji = "🍄";
  else if (n.includes("insalata") || n.includes("lattuga") || n.includes("spinaci") || n.includes("rucola") || n.includes("verza") || n.includes("cavol") || n.includes("asparag") || n.includes("sedano") || n.includes("finocchi") || n.includes("bietol") || n.includes("rapa") || n.includes("radicchio") || n.includes("carciof") || n.includes("basilico") || n.includes("prezzemolo") || n.includes("origano") || n.includes("rosmarino") || n.includes("salvia") || n.includes("menta") || n.includes("zenzero") || n.includes("pesto") || n.includes("timo") || n.includes("alloro") || n.includes("maggiorana") || n.includes("cipollina") || n.includes("aneto") || n.includes("dragoncello") || n.includes("coriandolo") || n.includes("finocchietto") || n.includes("curry") || n.includes("curcuma") || n.includes("cumino") || n.includes("za'atar") || n.includes("sumac")) emoji = "🌿";
  else if (n.includes("oliva") || n.includes("olive") || n.includes("olio") || n.includes("capper")) emoji = "🫒";
  else if (n.includes("zucca")) emoji = "🎃";
  else if (n.includes("dado") || n.includes("brodo")) emoji = "🥣";
  
  // --- FRUTTA ---
  else if (n.includes("melone")) emoji = "🍈";
  else if (n.includes("ananas")) emoji = "🍍";
  else if (n.includes("mela")) emoji = "🍎";
  else if (n.includes("pera")) emoji = "🍐";
  else if (n.includes("uva") || n.includes("mirtill")) emoji = "🍇";
  else if (n.includes("fragol") || n.includes("lampon")) emoji = "🍓";
  else if (n.includes("kiwi")) emoji = "🥝";
  else if (n.includes("banana")) emoji = "🍌";
  else if (n.includes("ciliegi")) emoji = "🍒";
  else if (n.includes("cocco")) emoji = "🥥";
  else if (n.includes("avocado")) emoji = "🥑";

  // --- CARBOIDRATI ---
  else if (n.includes("pasta") || n.includes("spaghet") || n.includes("fusill") || n.includes("penn") || n.includes("rigaton") || n.includes("couscous") || n.includes("farro") || n.includes("orzo") || n.includes("lasagn")) emoji = "🍝";
  else if (n.includes("riso") || n.includes("risotto") || n.includes("zafferano")) emoji = "🍚";
  else if (n.includes("pane") || n.includes("panin") || n.includes("crostini") || n.includes("bruschett") || n.includes("pangrattato") || n.includes("toast") || n.includes("piadina") || n.includes("lievito") || n.includes("focaccia")) emoji = "🍞";
  else if (n.includes("farina")) emoji = "🌾";

  // --- CONDIMENTI & EXTRA ---
  else if (n.includes("sale") || n.includes("pepe") || n.includes("cannella") || n.includes("noce moscata") || n.includes("garofano") || n.includes("anice") || n.includes("cardamomo") || n.includes("masala") || n.includes("pimento") || n.includes("spezie") || n.includes("bicarbonato")) emoji = "🧂";
  else if (n.includes("zucchero") || n.includes("miele") || n.includes("sciroppo") || n.includes("marmellata")) emoji = "🍯";
  else if (n.includes("aceto") || n.includes("vino")) emoji = "🍷";
  else if (n.includes("cioccolat") || n.includes("cacao") || n.includes("nutella")) emoji = "🍫";
  else if (n.includes("caffè")) emoji = "☕";
  else if (n.includes("noce") || n.includes("noci") || n.includes("mandorl") || n.includes("pistacch") || n.includes("pinoli") || n.includes("nocciol") || n.includes("arachid")) emoji = "🥜";
  else if (n.includes("vaniglia") || n.includes("vanish")) emoji = "🍦";
  else if (n.includes("wasabi") || n.includes("senape") || n.includes("maionese")) emoji = "🥫";

  return { emoji, displayName: name };
};
