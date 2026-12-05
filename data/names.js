/* Arabic names and local synonyms.
 * Only names printed in a published source carry a `src`. Names without `src`
 * are general Arabic botanical names, shown as such.
 * `lat` = the name exactly as the source printed it in Latin letters, where it printed no Arabic.
 */
window.NAME_SOURCES = {
  qf1: { cite: "Abdel Bary 2013 — Flora of Qatar, Vol. 1: Dicotyledons", where: "Qatar", url: "https://ofid.qu.edu.qa/en-us/Research/esc/Documents/Books/The-Flora-of-Qatar-The-Dicotyledons.pdf", by: "Environmental Studies Center, Qatar University" },
  qf2: { cite: "Abdel Bary 2012 — Flora of Qatar, Vol. 2: Monocotyledons", where: "Qatar", url: "https://cic.qu.edu.qa/en-us/Research/esc/Documents/Books/Flora-of-Qatar-Monocotyledons.pdf", by: "Environmental Studies Center, Qatar University" },
  fao_qa: { cite: "FAO — Qatar country report on plant genetic resources", where: "Qatar", url: "https://www.fao.org/fileadmin/templates/agphome/documents/PGR/SoW1/east/QATAR.pdf", by: "FAO" },
  enature: { cite: "Qatar e-Nature — Mesquite", where: "Qatar", url: "https://www.enature.qa/specie/mesquite/", by: "Qatar e-Nature" },
  gisd: { cite: "IUCN Global Invasive Species Database — Prosopis juliflora", where: "Abu Dhabi", url: "https://www.iucngisd.org/gisd/pdf.php?sc=433", by: "IUCN SSC Invasive Species Specialist Group" },
  aub: { cite: "AUB Landscape Plants Database", where: "Arab region", url: "https://landscapeplants.aub.edu.lb/", by: "American University of Beirut" },
  okaz: { cite: "Okaz newspaper — article on mesquite (المسكيت)", where: "Saudi Arabia", url: "https://www.okaz.com.sa/articles/authors/2265406", by: "Okaz (press)" },
  alfawaz: { cite: "Alfawaz 2006 — Chemical composition of hummayd (Rumex vesicarius) grown in Saudi Arabia. J Food Compos Anal 19:552", where: "Saudi Arabia", url: "https://doi.org/10.1016/j.jfca.2004.09.004", by: "Peer-reviewed" },
  sabq: { cite: "Sabq — الحميض والحمصيص: نباتات برية", where: "Saudi Arabia", url: "https://sabq.org/article/pt9HMsK", by: "Sabq (press)" },
  alyasi: { cite: "Al-Yasi & Al-Qthanin 2024 — Front Plant Sci 15:1356917", where: "Saudi Arabia (southwest)", url: "https://doi.org/10.3389/fpls.2024.1356917", by: "Peer-reviewed" },
  ksa: { cite: "طبيعة السعودية (ksanature.com)", where: "Saudi Arabia", url: "https://www.ksanature.com/plants/", by: "Nature of Saudi Arabia website (Mohamed Hamed)" },
  col: { cite: "Catalogue of Life vernacular names (via GBIF) — Atriplex nummularia", where: "—", url: "https://www.gbif.org/species/3083652", by: "Catalogue of Life" }
};

/* Each entry: re = matches the taxon / allergen text; sci = what it covers;
 * ar = general Arabic name (no source needed: standard botanical Arabic);
 * local = [{ ar, lat, where, src, note }] published names. */
window.NAMES = [
  { id: "prosopis", re: /prosopis|mesquite/i, sci: "Prosopis juliflora (mesquite)", ar: "بروسوبس",
    local: [
      { ar: "الغاف الخليجي، الغاف، الغاف الرمادي الخليجي، شجرة الحياة", where: "P. cineraria (native ghaf, a different species)", src: "ksa", url: "https://www.ksanature.com/plants/prosopis_cineraria/", note: "Not P. juliflora; listed so the names are not confused.", other: true },
      { ar: "الينبوت، الغاف، العاقول، عرق، الخروبة", where: "P. farcta (native, a different species)", src: "ksa", url: "https://www.ksanature.com/plants/prosopis_farcta/", note: "Al-Frayh 1989 names P. farcta among Riyadh's legumes.", other: true },
      { ar: "المسكيت", where: "Saudi Arabia", src: "okaz" },
      { ar: "غاف عسيلي الأزهار", where: "Arab region (landscape name)", src: "aub" },
      { lat: "Ghuweif", ar: "غويف", where: "Qatar", src: "qf1", note: "Printed in Latin letters only; Arabic spelling ours." },
      { lat: "Ghwoef", where: "Qatar", src: "enature" },
      { lat: "uweif", where: "Abu Dhabi", src: "gisd" }
    ] },
  { id: "acacia", re: /acacia/i, sci: "Acacia", ar: "أكاسيا",
    local: [
      { ar: "السمر (المفرد: السمرة)", where: "Vachellia (Acacia) tortilis", src: "ksa", url: "https://www.ksanature.com/plants/vachellia_tortilis/" },
      { lat: "Samr", ar: "سمر", where: "Qatar (A. tortilis)", src: "qf1", note: "Printed in Latin letters only." },
      { lat: "Salam", ar: "سلم", where: "Qatar (A. ehrenbergiana)", src: "qf1", note: "Printed in Latin letters only." }
    ] },
  { id: "palm", re: /date palm|phoenix|palms?\b|palmae/i, sci: "Phoenix dactylifera (date palm)", ar: "نخيل",
    local: [
      { ar: "نخيل التمر، النخيل", where: "Saudi Arabia", src: "ksa", url: "https://www.ksanature.com/plants/phoenix_dactylifera/" }, { ar: "نخيل", lat: "Nakeel", where: "Qatar", src: "qf2" } ] },
  { id: "amaranthus", re: /amaranthus|pigweed/i, sci: "Amaranthus", ar: "قطيفة",
    local: [
      { ar: "القطيفة، قطيفة نحيلة، قطيفة خضراء، سندر", where: "Saudi Arabia (A. viridis)", src: "ksa", url: "https://www.ksanature.com/plants/amaranthus_viridis/" }, { ar: "صمغة ريح، خايسه", lat: "Samghat reeh, Khaisa", where: "Qatar (A. viridis and other species)", src: "qf1" } ] },
  { id: "chenopodium", re: /chenopodium(?!aceae)|lamb'?s quarter/i, sci: "Chenopodium (goosefoot)", ar: "رِجل الإوز",
    local: [
      { ar: "ركب الجمل، الزربيح، رمرام أبيض، الزربيخ الابيضى، عترة، ذنب الكلب، عيفجان، مفرثة، الهرش", where: "Saudi Arabia (C. album)", src: "ksa", url: "https://www.ksanature.com/plants/chenopodium_album/" },
      { ar: "الخبيثة، العويجمان", where: "Saudi Arabia (C. murale)", src: "ksa", url: "https://www.ksanature.com/plants/chenopodiastrum_murale/", note: "The page's description also gives الزربيخ، الرمرام، القطف، عفينة، العطنة." }, { ar: "صمغة ريح، خايسه", lat: "Samghat reeh, Kheisa", where: "Qatar (C. album, C. murale)", src: "qf1" } ] },
  { id: "chenofam", re: /chenopodiaceae|amaranthaceae|chenopod-|chenopod pollen/i, sci: "Chenopodiaceae / Amaranthaceae (goosefoot family)", ar: "الفصيلة الرمرامية (القطيفية)", local: [] },
  { id: "salsola", re: /salsola|russian thistle/i, sci: "Salsola", ar: "حمض",
    local: [
      { ar: "الحرض الشائك، الشوك الروسي المتدحرج", where: "Saudi Arabia (S. kali, introduced)", src: "ksa", url: "https://www.ksanature.com/plants/salsola_kali/" },
      { ar: "الثرمد، أخريط", where: "Saudi Arabia (S. imbricata = Caroxylon imbricatum)", src: "ksa", url: "https://www.ksanature.com/plants/caroxylon_imbricatum/" }, { ar: "خريط، حمض زفر", lat: "Khereit, Hamd zephyr", where: "Qatar (S. imbricata)", src: "qf1" } ] },
  { id: "atriplex", re: /atriplex|saltbush/i, sci: "Atriplex (saltbush)", ar: "قطف",
    local: [
      { ar: "رغل", where: "Saudi Arabia (A. leucoclada)", src: "ksa", url: "https://www.ksanature.com/plants/atriplex_leucoclada/" },
      { ar: "القطف، الرغل الملحي", where: "Saudi Arabia (A. halimus)", src: "ksa", url: "https://www.ksanature.com/plants/atriplex_halimus/" },
      { ar: "رغل", lat: "Raghal", where: "Qatar (A. leucoclada)", src: "qf1" },
      { ar: "رغل دائري", where: "A. nummularia", src: "col" }
    ] },
  { id: "suaeda", re: /suaeda/i, sci: "Suaeda", ar: null,
    local: [
      { ar: "الطحماء، السويدا، السُّوَّاد، الحمض", where: "Saudi Arabia (S. vermiculata)", src: "ksa", url: "https://www.ksanature.com/plants/suaeda_vermiculata/" }, { ar: "سويد", lat: "Suwaid", where: "Qatar (S. vermiculata)", src: "qf1" }, { ar: "جلمان، إخريط، حمض", where: "Qatar (S. aegyptiaca)", src: "qf1" } ] },
  { id: "bassia", re: /bassia|kochia/i, sci: "Bassia / Kochia", ar: null,
    local: [ { ar: "قطينة", lat: "Qutaina", where: "Qatar (B. eriophora)", src: "qf1" }, { ar: "غبيره، هيثم", where: "Qatar (B. muricata)", src: "qf1" } ] },
  { id: "artemisia", re: /artemisia|mugwort/i, sci: "Artemisia (wormwood, mugwort)", ar: "شيح",
    local: [
      { ar: "الألاء، العاذر", where: "Saudi Arabia (A. monosperma)", src: "ksa", url: "https://www.ksanature.com/plants/artemisia_monosperma/" },
      { ar: "الشيح", where: "Saudi Arabia (A. sieberi)", src: "ksa", url: "https://www.ksanature.com/plants/artemisia_sieberi/" }, { ar: "شيح", lat: "Sheeh", where: "Qatar (A. herba-alba)", src: "qf1" } ] },
  { id: "ambrosia", re: /ambrosia|ragweed/i, sci: "Ambrosia (ragweed)", ar: "أمبروسيا", local: [] },
  { id: "compositae", re: /compositae/i, sci: "Asteraceae (daisy family)", ar: "الفصيلة المركبة", local: [] },
  { id: "plantago", re: /plantago|plantain|plantaginaceae/i, sci: "Plantago (plantain)", ar: "لسان الحمل",
    local: [
      { ar: "القرطية، الينم، القريطة، القريطا", where: "Saudi Arabia (P. ciliata)", src: "ksa", url: "https://www.ksanature.com/plants/plantago_ciliata/" },
      { ar: "بزر قطوناء، الربلة، القاطونة، الينم، القريطة، مشيطة", where: "Saudi Arabia (P. ovata)", src: "ksa", url: "https://www.ksanature.com/plants/plantago_ovata/" },
      { ar: "الحسار، الربلة، أم لحية، خنانة النعجة", where: "Saudi Arabia (P. amplexicaulis)", src: "ksa", url: "https://www.ksanature.com/plants/plantago_amplexicaulis/" }, { ar: "لسان الحمل، ربلة", lat: "Lesan al hamal, Rabla", where: "Qatar (P. ciliata and others)", src: "qf1" }, { ar: "ربلة المسطاح", where: "Qatar (P. amplexicaulis)", src: "qf1" } ] },
  { id: "ricinus", re: /ricinus|castor/i, sci: "Ricinus communis (castor bean)", ar: "خروع",
    local: [
      { ar: "الخروع، الجار، الجَرْوَى، الخَنْشَع، الزَّيت", where: "Saudi Arabia", src: "ksa", url: "https://www.ksanature.com/plants/ricinus_communis/" }, { ar: "خروع", lat: "Khirwi", where: "Qatar", src: "qf1" } ] },
  { id: "rumex", re: /rumex|polygonaceae|dock/i, sci: "Rumex vesicarius (bladder dock)", ar: "حميض",
    local: [
      { ar: "الحماض، الحميض", where: "Saudi Arabia", src: "ksa", url: "https://www.ksanature.com/plants/rumex_vesicarius/" },
      { ar: "حميض", lat: "Homeid", where: "Qatar", src: "qf1" },
      { lat: "Hummayd", where: "Saudi Arabia", src: "alfawaz" },
      { ar: "حماض، حمصيص", where: "Saudi Arabia", src: "sabq", note: "The source describes حمصيص as a second kind of حميض." }
    ] },
  { id: "cynodon", re: /cynodon|bermuda/i, sci: "Cynodon dactylon (Bermuda grass)", ar: "نجيل",
    local: [
      { ar: "الثيل، النجيل", where: "Saudi Arabia", src: "ksa", url: "https://www.ksanature.com/plants/cynodon_dactylon/" }, { ar: "نجيل، تيل", lat: "Najeel, Teel", where: "Qatar", src: "qf2" }, { lat: "Nejil, Najm, Thayiel", ar: "نجيل، نجم، ثيل", where: "Qatar", src: "fao_qa", note: "Printed in Latin letters only." } ] },
  { id: "grass", re: /grass|poaceae|gramineae|timothy|\brye\b|cereals/i, sci: "Poaceae (grasses)", ar: "النجيليات", local: [] },
  { id: "cyperus", re: /cyperus|sedge|cyperaceae/i, sci: "Cyperus (sedges)", ar: "سُعد",
    local: [
      { ar: "الثداء، المصاص، سعد، سعيد، عشوب، قسيس", where: "Saudi Arabia (C. conglomeratus)", src: "ksa", url: "https://www.ksanature.com/plants/cyperus_conglomeratus/" },
      { ar: "السعد، سعيد، سعد الحمار، سعد مستدير، سعدي، السعدي، مجصة", where: "Saudi Arabia (C. rotundus)", src: "ksa", url: "https://www.ksanature.com/plants/cyperus_rotundus/" }, { ar: "سعد", lat: "Saed", where: "Qatar (C. rotundus)", src: "qf2" }, { ar: "رشا، تنده", lat: "Rasha, Tunda", where: "Qatar (C. conglomeratus)", src: "qf2" } ] },
  { id: "juniperus", re: /juniperus|juniper/i, sci: "Juniperus procera (juniper)", ar: "عرعر",
    local: [
      { ar: "العرعر، العرعر السروي، العرعرة؛ الثمرة: القَحْقَح", where: "Saudi Arabia", src: "ksa", url: "https://www.ksanature.com/plants/juniperus_procera/" }, { lat: "Arar", ar: "عرعر", where: "Saudi Arabia (southwest)", src: "alyasi" } ] },
  { id: "cupressaceae", re: /cupressaceae/i, sci: "Cupressaceae (cypress family)", ar: "الفصيلة السروية", local: [] },
  { id: "conocarpus", re: /conocarpus/i, sci: "Conocarpus", ar: "دمس",
    local: [ { lat: "Damas", ar: "دمس", where: "Gulf (C. lancifolius)", src: "aub" }, { ar: "دمس قائم", where: "C. erectus", src: "aub" } ] },
  { id: "olea", re: /\bolea\b|olive(?! family)/i, sci: "Olea (olive)", ar: "زيتون", local: [
      { ar: "العتم (الزيتون البري)، العُتُم، العِتْم، العَتَم، العِيْتِيْم، العَتَمْتَم", where: "Saudi Arabia (wild olive)", src: "ksa", url: "https://www.ksanature.com/plants/olea_europaea/" }
    ] },
  { id: "eucalyptus", re: /eucalyptus/i, sci: "Eucalyptus", ar: "كينا (كافور)", local: [] },
  { id: "betula", re: /betulaceae|birch/i, sci: "Betulaceae (birch family)", ar: "الفصيلة البتولية", local: [] },
  { id: "ulmaceae", re: /ulmaceae/i, sci: "Ulmaceae (elm family)", ar: "الفصيلة الدردارية", local: [] },
  { id: "populus", re: /populus|cottonwood/i, sci: "Populus (poplar)", ar: "حور", local: [
      { ar: "الحور، الغرب، الحور الفراتي", where: "P. euphratica", other: true, src: "ksa", url: "https://www.ksanature.com/plants/populus_euphratica/", note: "The page notes it is not recorded in the Kingdom's flora." }
    ] },
  { id: "fraxinus", re: /fraxinus/i, sci: "Fraxinus (ash)", ar: "مُرّان", local: [] },
  { id: "casuarina", re: /casuarina/i, sci: "Casuarina", ar: "كازوارينا", local: [] },
  { id: "brassicaceae", re: /brassicaceae/i, sci: "Brassicaceae (mustard family)", ar: "الفصيلة الصليبية",
    local: [ { ar: "جرجير", lat: "Jargeer", where: "Qatar (Eruca)", src: "qf1" }, { ar: "جلجلان، كناد البر، قلقلان، جرقيس", where: "Qatar (Savignya parviflora)", src: "qf1" } ] },
  { id: "legum", re: /leguminosae|fabaceae/i, sci: "Fabaceae (legume family)", ar: "الفصيلة البقولية", local: [] },
  { id: "oleaceae", re: /oleaceae/i, sci: "Oleaceae (olive family)", ar: "الفصيلة الزيتونية", local: [] },
  { id: "alternaria", re: /alternaria/i, sci: "Alternaria (mould)", ar: "فطر ألترناريا", local: [] },
  { id: "cladosporium", re: /cladosporium/i, sci: "Cladosporium (mould)", ar: "فطر كلادوسبوريوم", local: [] },
  { id: "smut", re: /smut|ustilago/i, sci: "Smut spores (Ustilago)", ar: "جراثيم فطريات التفحم", local: [] },
  { id: "fungi", re: /fungal|fungi\b/i, sci: "Fungal spores", ar: "جراثيم الفطريات (العفن)", local: [] },
  { id: "mite", re: /mite|pteronyssinus|farinae/i, sci: "House dust mite", ar: "عث غبار المنزل", local: [] },
  { id: "pollen", re: /total pollen|all pollen|herbaceous pollen|tree pollen/i, sci: "Pollen (all types)", ar: "حبوب اللقاح", local: [] }
];
