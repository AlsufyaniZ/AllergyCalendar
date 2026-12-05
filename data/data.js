/* Gulf Allergen Calendar — evidence data
 * Source: "Saudi & Gulf Pollen and Allergen Evidence" sheet (revision 17, Dec 2026).
 * Every row comes from a published study listed in STUDIES. Values are as the papers report them.
 * Month arrays run Jan..Dec. null = not reported (NOT zero).
 */
const _ = null;

window.ZONES = [
  { id: "redsea", ar: "ساحل البحر الأحمر",   name: "Red Sea coast",          color: "#2a7fb8", note: "Hot, very humid coastal lowland; high dust-mite exposure." },
  { id: "jizan", ar: "الساحل الجنوبي للبحر الأحمر",    name: "Southern Red Sea coast", color: "#16a3a3", note: "Hot humid coast with tropical vegetation; differs from Jeddah." },
  { id: "westhigh", ar: "المرتفعات الغربية", name: "Western highlands",      color: "#7a9b2e", note: "Plateau about 1,800 m, cooler, agricultural." },
  { id: "swhigh", ar: "المرتفعات الجنوبية الغربية",   name: "Southwest highlands",    color: "#3f8a4f", note: "High altitude, rainfall, junipers and farms." },
  { id: "central", ar: "الوسطى (نجد)",  name: "Central (Najd)",         color: "#c4822b", note: "Inland desert, dry, irrigated farms and urban greening." },
  { id: "north", ar: "الشمال",    name: "North",                  color: "#a8613a", note: "Inland agricultural plateau; highest Amaranthus counts recorded." },
  { id: "gulf", ar: "ساحل الخليج",     name: "Gulf coast",             color: "#8a5bb5", note: "Eastern Province and the Gulf states share a humid desert-coast environment." },
  { id: "uaeinland", ar: "داخل الإمارات",name: "UAE inland",             color: "#c0507a", note: "Inland 'garden city' with heavy irrigation and planting." },
  { id: "oman", ar: "عُمان",     name: "Oman",                   color: "#5c6bc0", note: "Gulf of Oman coast with mountains behind." }
];

window.PLACES = [
  { id: "jeddah",  name: "Jeddah", ar: "جدة",          country: "Saudi Arabia", zone: "redsea",   ll: [21.49, 39.19] },
  { id: "makkah",  name: "Makkah", ar: "مكة المكرمة",          country: "Saudi Arabia", zone: "redsea",   ll: [21.42, 39.83] },
  { id: "jizan",   name: "Jizan", ar: "جازان",           country: "Saudi Arabia", zone: "jizan",    ll: [16.89, 42.55] },
  { id: "taif",    name: "Taif", ar: "الطائف",            country: "Saudi Arabia", zone: "westhigh", ll: [21.27, 40.42] },
  { id: "abha",    name: "Abha", ar: "أبها",            country: "Saudi Arabia", zone: "swhigh",   ll: [18.22, 42.50] },
  { id: "khamis",  name: "Khamis Mushait", ar: "خميس مشيط",  country: "Saudi Arabia", zone: "swhigh",   ll: [18.31, 42.73] },
  { id: "riyadh",  name: "Riyadh", ar: "الرياض",          country: "Saudi Arabia", zone: "central",  ll: [24.71, 46.68] },
  { id: "qassim",  name: "Qassim", ar: "القصيم",          country: "Saudi Arabia", zone: "central",  ll: [26.33, 43.97] },
  { id: "hail",    name: "Hail", ar: "حائل",            country: "Saudi Arabia", zone: "north",    ll: [27.52, 41.69] },
  { id: "alkhobar", name: "Al-Khobar / Dhahran", ar: "الخبر / الظهران", country: "Saudi Arabia", zone: "gulf", ll: [26.28, 50.21] },
  { id: "dammam",  name: "Dammam", ar: "الدمام",          country: "Saudi Arabia", zone: "gulf",     ll: [26.43, 50.10] },
  { id: "hofuf",   name: "Hofuf (Al-Ahsa)", ar: "الهفوف (الأحساء)", country: "Saudi Arabia", zone: "gulf",     ll: [25.38, 49.59],
    note: "Inland date-palm oasis, not coastal. In 1990s data its Prosopis skin-test rate was the lowest of four Saudi regions (11%), Alternaria about 10%, and pollen counts were low. Read Gulf-coast data with this in mind." },
  { id: "kuwait",  name: "Kuwait City", ar: "مدينة الكويت",     country: "Kuwait",       zone: "gulf",     ll: [29.37, 47.98] },
  { id: "bahrain", name: "Bahrain", ar: "البحرين",         country: "Bahrain",      zone: "gulf",     ll: [26.21, 50.58] },
  { id: "doha",    name: "Doha", ar: "الدوحة",            country: "Qatar",        zone: "gulf",     ll: [25.29, 51.53] },
  { id: "alkhor",  name: "Al Khor", ar: "الخور",         country: "Qatar",        zone: "gulf",     ll: [25.68, 51.50] },
  { id: "abudhabi", name: "Abu Dhabi", ar: "أبوظبي",       country: "UAE",          zone: "gulf",     ll: [24.45, 54.38] },
  { id: "alain",   name: "Al Ain", ar: "العين",          country: "UAE",          zone: "uaeinland",ll: [24.21, 55.74] },
  { id: "muscat",  name: "Muscat", ar: "مسقط",          country: "Oman",         zone: "oman",     ll: [23.59, 58.41] },
  { id: "southwest", name: "Southwest region (Aseer, Jazan, Al Baha)", ar: "المنطقة الجنوبية الغربية (عسير، جازان، الباحة)", country: "Saudi Arabia", zone: "swhigh", ll: null }
];

/* Study register. read: full | abstract | sr (via systematic review) | conf (conference abstract)
 * flag: shown to users as a caution */
window.STUDIES = {
  hasnain2007: { cite: "Hasnain 2007", title: "Prevalence of airborne allergenic Amaranthus viridis pollen in seven different regions of Saudi Arabia", journal: "Ann Saudi Med 27:259", doi: "10.5144/0256-4947.2007.259", read: "full" },
  hasnain2005: { cite: "Hasnain 2005", title: "One-year pollen and spore calendars of Saudi Arabia: Al-Khobar, Abha and Hofuf", journal: "Aerobiologia 21:241", doi: "10.1007/s10453-005-9000-0", read: "full" },
  hasnain2016: { cite: "Hasnain 2016", title: "Airborne weed pollen in relation to allergic rhinitis in Riyadh, Saudi Arabia", journal: "Br J Med Med Res", doi: "10.9734/bjmmr/2016/24644", read: "full",
    flag: "Journal's peer-review quality has been questioned. Used for season shapes; monthly values only in the paper's charts." },
  hasnain2013: { cite: "Hasnain 2013", title: "A study of outdoor aeroallergens in Riyadh, Saudi Arabia", journal: "World Allergy Organ J 6(S1):P30", doi: "10.1186/1939-4551-6-S1-P30", read: "conf",
    flag: "Conference abstract. Reports date palm 31% of pollen at the developed site." },
  alnahdi1989: { cite: "al-Nahdi 1989", title: "An aerobiological survey of allergens in Al Khobar, Saudi Arabia", journal: "Allergie et Immunologie 21:278", pmid: "2789674", read: "full",
    flag: "Pollen described in words only. Alternaria Oct–Dec values conflict with Hasnain 1998." },
  alfrayh1989: { cite: "Al-Frayh 1989", title: "A 12-month aerobiological survey of pollen in Riyadh", journal: "Ann Saudi Med 9:443", doi: "10.5144/0256-4947.1989.443", read: "full" },
  alfrayh1999: { cite: "Al-Frayh 1999", title: "Human sensitization to Prosopis juliflora antigen in Saudi Arabia", journal: "Ann Saudi Med 19:331", doi: "10.5144/0256-4947.1999.331", read: "full",
    flag: "Table 2 percentages are computed on Table 1 patient numbers, not the n in its header; Jizan n differs between Tables 1 and 4." },
  hasnain1998: { cite: "Hasnain 1998", title: "Airborne Alternaria spores: potential allergic sensitizers in Saudi Arabia", journal: "Ann Saudi Med 18:497", doi: "10.5144/0256-4947.1998.497", read: "full" },
  hasnain1994: { cite: "Hasnain 1994", title: "Cladosporium as an airborne allergen in Saudi Arabia", journal: "Ann Saudi Med 14:142", doi: "10.5144/0256-4947.1994.142", read: "full",
    flag: "Skin-test figures equal the fungal-group means of Al-Frayh 1992 (same children), so may not be Cladosporium-specific." },
  hasnain2004: { cite: "Hasnain 2004", title: "Cladosporium and respiratory allergy: diagnostic implications in Saudi Arabia", journal: "Mycopathologia 157:171", doi: "10.1023/b:myco.0000020592.72238.a6", read: "full" },
  alsuwaine1999: { cite: "Al-Suwaine 1999", title: "Seasonal incidence of airborne fungal allergens in Riyadh, Saudi Arabia", journal: "Mycopathologia 145:15", doi: "10.1023/a:1007073130294", read: "full" },
  hasnain2012: { cite: "Hasnain 2012", title: "Sensitization to indigenous pollen and molds and other outdoor and indoor allergens in allergic patients from Saudi Arabia, UAE and Sudan", journal: "World Allergy Organ J 5:59", doi: "10.1097/WOX.0b013e31825a73cd", read: "full",
    flag: "Most per-site values are only in figures; text values used." },
  almogren2009: { cite: "Almogren 2009", title: "Airway allergy and skin reactivity to aeroallergens in Riyadh", journal: "Saudi Med J 30:392", doi: "10.15537/1658-3175.4660", read: "full",
    flag: "Abstract percentages do not match Table 3; table values used." },
  alfrayh1992: { cite: "Al-Frayh 1992", title: "A comparative study of immediate skin test reactivity to inhalant allergens in asthmatic children of two different regions in Saudi Arabia", journal: "Ann Saudi Med 12:468", doi: "10.5144/0256-4947.1992.468", read: "full",
    flag: "Group percentages are of positive reactions, not of patients; single-allergen rates only in charts." },
  koshak2006: { cite: "Koshak 2006", title: "Skin test reactivity to indoor allergens correlates with asthma severity in Jeddah, Saudi Arabia", journal: "Allergy Asthma Clin Immunol 2:11", doi: "10.1186/1710-1492-2-1-11", read: "full" },
  suliaman1997: { cite: "Suliaman 1997", title: "Pattern of immediate type hypersensitivity reactions in the Eastern Province, Saudi Arabia", journal: "Ann Allergy Asthma Immunol 78:415", doi: "10.1016/S1081-1206(10)63205-X", read: "full" },
  alkhater2017: { cite: "AlKhater 2017", title: "Sensitization to common aeroallergens in asthmatic children in the Eastern Region of Saudi Arabia", journal: "Saudi J Med Med Sci 5:133", doi: "10.4103/1658-631X.204876", read: "full" },
  alghamdi2022: { cite: "Al-Ghamdi 2022", title: "Specific aeroallergen sensitization associated with current rhinitis among adults in southwestern Saudi Arabia", journal: "Medicine 101:e30384", doi: "10.1097/MD.0000000000030384", read: "full",
    flag: "Population sample: rates are lower than in clinic patients. Regions pooled." },
  asseri2025: { cite: "Asseri 2025", title: "Sensitization patterns to aeroallergens and food allergens among children with atopic asthma in southwestern Saudi Arabia", journal: "Children 12:573", doi: "10.3390/children12050573", read: "full",
    flag: "Test panel had no local weeds (Salsola, Chenopodium, Prosopis)." },
  behbehani2004: { cite: "Behbehani 2004", title: "Seasonal variation in allergic rhinitis and its correlation with outdoor allergens in Kuwait", journal: "Int Arch Allergy Immunol 133:164", doi: "10.1159/000076622", read: "full",
    flag: "Paper prints the unit as 'per mm³'; read as per m³." },
  qasem2008: { cite: "Qasem 2008", title: "Meteorological factors, aeroallergens and asthma-related visits in Kuwait", journal: "Ann Saudi Med 28:435", doi: "10.5144/0256-4947.2008.435", read: "full" },
  halwagy1994: { cite: "Halwagy 1994", title: "Airborne pollen of Kuwait City, Kuwait, 1975–1987", journal: "Grana 33:333", doi: "10.1080/00173139409429021", read: "full",
    flag: "Table III's Chenopodiaceae and Prosopis rows contradict the paper's text and may be swapped." },
  aldousari2018: { cite: "Al-Dousari 2018", title: "Pollen in aeolian dust with relation to allergy and asthma in Kuwait", journal: "Aerobiologia 34:325", doi: "10.1007/s10453-018-9516-8", read: "full",
    flag: "Passive deposition traps: not comparable with volumetric counts." },
  aldowaisan2004: { cite: "Al-Dowaisan 2004", title: "Salsola pollen as a predominant cause of respiratory allergies in Kuwait", journal: "Ann Allergy Asthma Immunol 92:262", doi: "10.1016/S1081-1206(10)61558-X", read: "full" },
  ezeamuzie1997: { cite: "Ezeamuzie 1997", title: "Prevalence of allergic sensitization to inhalant allergens among blood donors in Kuwait", journal: "Allergy 52:1194", doi: "10.1111/j.1398-9995.1997.tb02523.x", read: "full" },
  alnesf2022: { cite: "Al-Nesf 2022", title: "Aerobiological monitoring in a desert type ecosystem: two sampling stations of two cities (2017–2020) in Qatar", journal: "PLoS One 17:e0270975", doi: "10.1371/journal.pone.0270975", read: "full" },
  alnesf2020: { cite: "Al-Nesf 2020", title: "The association between airborne pollen monitoring and sensitization in the hot desert climate", journal: "Clin Transl Allergy 10:35", doi: "10.1186/s13601-020-00339-6", read: "full" },
  alnesf2022s: { cite: "Al-Nesf 2022 (schools)", title: "The correlation between middle schoolchildren allergic symptoms and airborne particle season", journal: "Medicine 101:e29210", doi: "10.1097/MD.0000000000029210", read: "full" },
  gharbi2022: { cite: "Gharbi 2022", title: "First volumetric records of airborne Cladosporium and Alternaria spores in the atmosphere of Al Khor (northern Qatar)", journal: "Aerobiologia 38:391", doi: "10.1007/s10453-022-09746-7", read: "full" },
  thalappil2023: { cite: "Thalappil 2023", title: "Aeroallergens sensitization pattern in atopic patients in Qatar: a retrospective study", journal: "Qatar Med J (suppl)", doi: "10.5339/qmj.2023.sqac.2", read: "conf",
    flag: "Conference abstract." },
  zahraldin2021: { cite: "Zahraldin 2021", title: "Sensitization to common allergens among children with asthma and allergic rhinitis in Qatar", journal: "J Asthma Allergy 14:287", doi: "10.2147/JAA.S295228", read: "full" },
  almehdi2005: { cite: "Almehdi 2005", title: "Aerobiological studies and low allergenicity of date-palm pollen in the UAE", journal: "Int J Environ Health Res 15:217", doi: "10.1080/09603120500105745", read: "full" },
  lestringant1999: { cite: "Lestringant 1999", title: "A clinical study of airborne allergens in the United Arab Emirates", journal: "Allergie et Immunologie 31:263", pmid: "10572581", read: "full" },
  altamemi2008: { cite: "Al-Tamemi 2008", title: "The pattern of sensitisation to inhalant allergens in Omani patients with asthma, allergic rhinitis and rhinoconjunctivitis", journal: "Sultan Qaboos Univ Med J 8:319", doi: "10.18295/2075-0528.2742", read: "full" },
  hasan2015: { cite: "Hasan 2015", title: "Prevalence of inhalant and food allergies after skin prick testing in patients with resistant allergic rhinitis in warm humid weather", journal: "Bahrain Med Bull 37(2)", doi: "10.12816/0014420", read: "full",
    flag: "Abstract and results disagree on D. pteronyssinus (42% vs 33%); 33% used." },
  khurram2025: { cite: "Khurram 2025", title: "Aeroallergen sensitivity patterns in Gulf countries: a systematic review", journal: "Clin Transl Allergy 15:e70033", doi: "10.1002/clt2.70033", read: "full",
    flag: "Systematic review: used to find studies and cross-check." }
};

/* Seasons. p = place ids, t = taxon, g = group, m = measure, v = Jan..Dec,
 * pk = peak / season as reported, yr = sampling years, meth = method, s = study, n = notes */
const BURK = "Burkard 7-day volumetric";
const Q22 = "Hirst-type volumetric (Lanzoni)";
window.SEASONS = [
  // Hasnain 2007 — Amaranthus viridis, 7 cities
  { p: ["jeddah"], t: "Amaranthus viridis", g: "weed", m: "% of all pollen that month", v: [15,24,14,10,47,55,50,84,20,87,75,68], pk: "Main season Aug–Nov; max 167/m³", yr: "2000–2001", meth: BURK, s: "hasnain2007", n: "September value (20%) sits oddly between 84% and 87% as printed. Share of total, not a concentration." },
  { p: ["alkhobar"], t: "Amaranthus viridis", g: "weed", m: "% of all pollen that month", v: [48,31,11,17,50,48,60,68,76,89,65,49], pk: "Main season Aug–Nov; max 622/m³", yr: "1998–1999", meth: BURK, s: "hasnain2007" },
  { p: ["dammam"], t: "Amaranthus viridis", g: "weed", m: "% of all pollen that month", v: [44,42,10,18,24,18,20,36,83,78,51,43], pk: "Main season Aug–Nov; max 212/m³", yr: "1999–2000", meth: BURK, s: "hasnain2007" },
  { p: ["hail"], t: "Amaranthus viridis", g: "weed", m: "% of all pollen that month", v: [18,7,3,1,2,3,5,48,96,52,78,62], pk: "Main season Aug–Nov; max 1,827–3,000/m³ (highest of 7 sites)", yr: "1996–1997", meth: BURK, s: "hasnain2007" },
  { p: ["qassim"], t: "Amaranthus viridis", g: "weed", m: "% of all pollen that month", v: [31,38,28,21,45,41,31,56,85,85,80,67], pk: "Main season Aug–Nov; max 1,115/m³", yr: "1997–1998", meth: BURK, s: "hasnain2007" },
  { p: ["taif"], t: "Amaranthus viridis", g: "weed", m: "% of all pollen that month", v: [1,2,2,0.5,0.1,0.4,3,9,80,84,25,6], pk: "Main season Aug–Nov; max 1,289/m³", yr: "1995–1996", meth: BURK, s: "hasnain2007" },
  { p: ["jizan"], t: "Amaranthus viridis", g: "weed", m: "% of all pollen that month", v: [3,3,0,0.4,0.3,2,0,26,61,56,7,0], pk: "Main season Aug–Nov; max 96/m³", yr: "1994–1995", meth: BURK, s: "hasnain2007" },

  // Jizan Prosopis
  { p: ["jizan"], t: "Prosopis juliflora (mesquite)", g: "tree", m: "Max hourly count /m³ that month", v: [8,8,8,96,8,24,8,8,40,24,24,0], pk: "Sharp peak in April (96/m³); smaller rise in September (40/m³)", yr: "Dec 1995–Nov 1996", meth: BURK + ", Chest Diseases Hospital, Gizan", s: "alfrayh1999", n: "Monthly maxima, not means. The only Saudi monthly Prosopis series found." },

  // al-Nahdi 1989
  { p: ["alkhobar"], t: "Total pollen (Chenopodiaceae, grasses, Ambrosia most common)", g: "mixed", m: "Season shape", v: [_,_,_,"high",_,"low","low","low",_,"peak",_,_], pk: "Double season: autumn peak in October, low in summer, rising again in spring", yr: "Jun–Dec 1987", meth: BURK, s: "alnahdi1989", n: "Pollen is described in words only; month cells follow that description." },

  // Hasnain 2016 summary
  { p: ["riyadh"], t: "All pollen by group", g: "mixed", m: "Share by group", v: [_,_,_,_,_,_,_,_,_,_,_,_], pk: "Weeds 71% / trees 19% / grasses 10% (city centre); 67 / 23 / 10% (airport). Two weed seasons: spring and autumn", yr: "2012", meth: "Two Burkard 7-day traps, 40 km apart", s: "hasnain2016" },

  // Kuwait
  { p: ["kuwait"], t: "Total pollen", g: "mixed", m: "Monthly mean count /m³", v: [5.87,6.28,27.68,32.7,11.41,15.96,7.74,5.65,36.22,32.88,6.47,3.21], pk: "Highest September, then October and April", yr: "2003", meth: "Burkard volumetric, 1 station", s: "qasem2008" },
  { p: ["kuwait"], t: "Total pollen (driven by chenopod-amaranth pollen)", g: "mixed", m: "Mean daily count /m³ (selected months)", v: [3.7,_,_,41.8,_,_,_,_,104,124,_,_], pk: "Sep 104 ± 45, Oct 124 ± 92, Apr 41.8 ± 26.9, Jan 3.7 ± 1.0. Chenopod-amaranth pollen drives the Sep–Oct peak; grasses the smaller Apr–May peak", yr: "1996–2000", meth: "Burkard volumetric, 1 station (Al-Mansouriya)", s: "behbehani2004", n: "New allergic-rhinitis referrals tracked total pollen (r = 0.77) and chenopod pollen (r = 0.75), not grass or tree pollen." },
  { p: ["kuwait"], t: "Chenopodiaceae, Poaceae, Cyperaceae, Fabaceae, Plantaginaceae", g: "mixed", m: "Season shape", v: ["low","low",_,"high","high",_,"low","low",_,"high","high",_], pk: "Higher peak Apr–May (Cyperaceae ~34%, Chenopodiaceae ~24%, grasses ~20%); lower peak Oct–Nov led by Chenopodiaceae (45–57%) and Fabaceae", yr: "Aug 2009–Aug 2011", meth: "Passive deposition traps, 28 sites", s: "aldousari2018", n: "Allergy-patient counts correlated with Malvaceae and Compositae pollen." },

  // Qatar
  { p: ["doha"], t: "Amaranthaceae", g: "weed", m: "Season shape", v: [_,_,_,_,_,_,_,"high","high","high",_,_], pk: "51.1% of all pollen; season ~14 weeks, moderate levels 3rd week Aug–3rd week Oct", yr: "May 2017–May 2020", meth: Q22, s: "alnesf2022", n: "Daily counts low (low 1–9, moderate 10–49, high ≥50/m³). Dust on tapes may cause undercounting." },
  { p: ["alkhor"], t: "Amaranthaceae", g: "weed", m: "Season shape", v: [_,_,_,_,_,_,_,"high","high","high",_,_], pk: "58.5% of all pollen; season ~39 weeks; peaks last week Aug and 3rd week Sep; max 36/m³ (Sep 2017)", yr: "May 2017–May 2020", meth: Q22, s: "alnesf2022", n: "A smaller late-January peak noted in Al-Nesf 2020." },
  { p: ["doha"], t: "Poaceae (grasses)", g: "grass", m: "Season shape", v: [_,"high","high",_,_,_,_,_,_,_,_,_], pk: "19.8% of all pollen; present ~22 weeks; highest Feb–Mar", yr: "May 2017–May 2020", meth: Q22, s: "alnesf2022", n: "A smaller Nov–Dec peak noted in Al-Nesf 2020." },
  { p: ["alkhor"], t: "Poaceae (grasses)", g: "grass", m: "Season shape", v: [_,"high","high",_,_,_,_,_,_,_,_,_], pk: "15.0% of all pollen; present ~28 weeks; peak 8/m³ (Mar 2018)", yr: "May 2017–May 2020", meth: Q22, s: "alnesf2020" },
  { p: ["doha"], t: "Herbaceous pollen (all)", g: "mixed", m: "% of the year's herb pollen that month", v: [_,_,15,_,_,_,_,9,26,16,_,_], pk: "Lowest May–Jul; rises again early November; secondary peak March", yr: "May 2017–May 2020", meth: Q22, s: "alnesf2022", n: "Only months stated in the text are filled." },
  { p: ["alkhor"], t: "Herbaceous pollen (all)", g: "mixed", m: "% of the year's herb pollen that month", v: [_,_,7,_,_,_,_,21,33,17,_,_], pk: "Lowest May–Jul; rises again early November", yr: "May 2017–May 2020", meth: Q22, s: "alnesf2022", n: "Only months stated in the text are filled." },
  { p: ["doha","alkhor"], t: "Tree pollen (Prosopis, date palm, Conocarpus, Casuarina, Cupressaceae)", g: "tree", m: "Season shape", v: [_,_,"high",_,_,_,_,_,"high","high","high",_], pk: "Peaks Sep–Nov and March; Prosopis 5.3% (Doha) / 3.5% (Al Khor), date palm 2.5% / 2.3%", yr: "May 2017–May 2020", meth: Q22, s: "alnesf2022", n: "Tree seasons rarely exceed 3 weeks. Prosopis showed no clear peak in 2017–19." },
  { p: ["doha","alkhor"], t: "Other weeds: Brassicaceae, Plantago, Artemisia, Cyperaceae", g: "weed", m: "Share of total", v: [_,_,_,_,_,_,_,_,_,_,_,_], pk: "Doha / Al Khor: Brassicaceae 3.6/1.6%, Plantago 2.3/2.1%, Artemisia 2.0/1.7%, Cyperaceae 1.7/1.7%", yr: "May 2017–May 2020", meth: Q22, s: "alnesf2022" },

  // UAE
  { p: ["alain"], t: "Date palm (Phoenix dactylifera)", g: "tree", m: "Season shape", v: [_,"present","peak","end",_,_,_,_,_,_,_,_], pk: "Late Feb–early Apr; highest 10–20 March (one farm ~760/m³); none after the first week of April. ~90/m³ at the farm edge, ~0 by 210 m", yr: "Feb–Apr 2003", meth: "Rotorod sampler at 1.8 m inside farms", s: "almehdi2005", n: "Exposure is local: mainly farm workers and people living next to palm farms." },

  // Alternaria
  { p: ["jeddah"], t: "Alternaria", g: "fungus", m: "% of all fungal spores that month", v: [1.8,2.3,1.2,1,0.8,1.8,1.5,2.8,1.7,2.3,1,2.4], pk: "Mean 1.7%; max hourly >500 spores/m³ (highest of all sites)", yr: "1987–1988", meth: BURK, s: "hasnain1998", n: "Share of spores, not a concentration. Kingdom-wide concentration peaks were April and October." },
  { p: ["alkhobar"], t: "Alternaria", g: "fungus", m: "% of all fungal spores that month", v: [3.3,2.7,5.3,4.4,2.8,7,2.6,4.5,6.6,2.6,1.9,4.1], pk: "Mean 4.0%; max hourly close to 500 spores/m³", yr: "1987–1988", meth: BURK, s: "hasnain1998" },
  { p: ["riyadh"], t: "Alternaria", g: "fungus", m: "% of all fungal spores that month", v: [6.4,6.6,7.8,9.6,7.4,3.8,1.9,5.1,2.2,5.2,4.4,6], pk: "Mean 5.5%, highest April; max hourly >350 spores/m³", yr: "1986–1987", meth: BURK, s: "hasnain1998", n: "A second Riyadh site over 3 years: means 4.0%, 3.2%, 2.7%." },
  { p: ["alkhobar"], t: "Alternaria", g: "fungus", m: "% of all fungal spores that month", v: [_,_,_,_,_,7,2.6,4.5,6.6,18.8,9.6,18], pk: "Rises Oct–Dec", yr: "Jun–Dec 1987", meth: BURK, s: "alnahdi1989", n: "Jun–Sep match Hasnain 1998 but Oct–Dec do not (18.8/9.6/18.0 here vs 2.6/1.9/4.1)." },
  { p: ["alkhor"], t: "Alternaria", g: "fungus", m: "Season shape", v: [_,_,_,"peak",_,_,_,_,_,_,_,_], pk: "Present all year; highest April 2019, peak 125/m³", yr: "May 2017–May 2019", meth: "Hirst-type 7-day volumetric", s: "gharbi2022", n: "Same April peak as the Saudi Alternaria data." },

  // Cladosporium
  { p: ["jeddah"], t: "Cladosporium", g: "fungus", m: "% of all fungal spores that month", v: [19.6,18.4,27.8,13.3,10.8,45.2,65.7,67,57,47.7,26.2,51.9], pk: "Mean 37.5%; one peak Jun–Sep (Jul–Aug highest). Monthly means ~600/m³ in Jul–Aug; hourly maxima often near or above 3,000/m³", yr: "1987–1988", meth: BURK, s: "hasnain1994", n: "Summer, not winter, is Jeddah's Cladosporium season (Hasnain 2004 shows the same data)." },
  { p: ["alkhobar"], t: "Cladosporium", g: "fungus", m: "% of all fungal spores that month", v: [56.6,66.4,36.5,32.5,32.1,18.8,35.3,18.6,31.6,46.2,65.6,53.6], pk: "Mean 41.2%; three peaks Feb, May and Nov. Hourly max ~14,000/m³ in Feb", yr: "1987–1988", meth: BURK, s: "hasnain1994" },
  { p: ["riyadh"], t: "Cladosporium", g: "fungus", m: "% of all fungal spores that month", v: [12.5,27.6,39.4,14,9.2,8.5,37,26.2,23.5,24.8,33.8,40], pk: "Mean ~25%. Low densities, minor peak November; above 3,000/m³ only once at each site", yr: "1986–1987", meth: BURK, s: "hasnain1994", n: "Indoors in Riyadh homes Cladosporium was 24% of fungal colonies, second to Penicillium." },
  { p: ["alkhor"], t: "Cladosporium", g: "fungus", m: "Season shape", v: [_,_,_,_,_,_,_,_,_,_,"peak",_], pk: "Present all year; highest November 2018, peak 1,003/m³", yr: "May 2017–May 2019", meth: "Hirst-type 7-day volumetric", s: "gharbi2022" },
  { p: ["riyadh"], t: "Viable fungi (Cladosporium 41%, Penicillium 19%, Aspergillus 18%, Alternaria 6%)", g: "fungus", m: "Season shape", v: ["high","high",_,_,_,"low","low","low",_,_,_,"high"], pk: "Total fungi highest Dec–Feb, lowest Jun–Aug. Aspergillus is the exception: highest summer–autumn", yr: "About May 1990–Apr 1991", meth: "Burkard personal volumetric culture sampler, 2 sites", s: "alsuwaine1999" },
  { p: ["alkhobar"], t: "Smut spores (Ustilago)", g: "fungus", m: "% of all fungal spores that month", v: [_,_,_,_,_,34.3,32.2,38,31.9,17,9.1,11.6], pk: "Second most common spore group; highest Jun–Sep", yr: "Jun–Dec 1987", meth: BURK, s: "alnahdi1989" },
  { p: ["kuwait"], t: "Total fungal spores", g: "fungus", m: "Monthly mean count /m³", v: [68.53,28.3,20.42,43.49,66.99,72.36,50.18,44.97,49.36,64.39,70.95,196.03], pk: "Peak December (196/m³), the month with most asthma ER visits", yr: "2003", meth: "Burkard volumetric, 1 station", s: "qasem2008" },
  { p: ["doha"], t: "Total pollen and fungal spores", g: "mixed", m: "Season shape", v: [_,_,_,_,_,_,_,_,"pollen peak",_,"spore peak",_], pk: "Pollen peak September (29.8% of the year's pollen); spores peak November (19.3%). Children's rhinitis rose in November, asthma in December", yr: "May 2017–May 2018", meth: "Volumetric 7-day trap", s: "alnesf2022s" },

  // Hasnain 2016 Riyadh taxa
  { p: ["riyadh"], t: "Amaranthus viridis", g: "weed", m: "Season shape", v: [_,"high","high",_,_,_,_,_,"high","high",_,_], pk: "17.4% (centre) / 15.4% (airport) of pollen; two seasons Feb–Mar and Sep–Oct; max ~900/m³ centre vs 120/m³ airport", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2016" },
  { p: ["riyadh"], t: "Atriplex nummularia (saltbush)", g: "weed", m: "Season shape", v: [_,_,"spring","spring","spring",_,_,_,_,_,_,_], pk: "11.3% / 9.8% of pollen; spring peak, max 800/m³", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2016", n: "Paper says 'spring'; shown as Mar–May." },
  { p: ["riyadh"], t: "Chenopodium murale", g: "weed", m: "Season shape", v: ["winter","winter",_,_,_,_,_,_,_,_,_,"winter"], pk: "8.5% / 5.4%; highest in the cool months", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2016", n: "Paper says 'winter'; shown as Dec–Feb." },
  { p: ["riyadh"], t: "Salsola imbricata", g: "weed", m: "Peak count", v: [_,_,_,_,_,_,_,_,_,_,_,_], pk: "6.4% (centre) / 13.4% (airport): more common in open land; max 200/m³ airport, 140/m³ centre", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2016", n: "Season not stated in the text." },
  { p: ["riyadh"], t: "Artemisia monosperma", g: "weed", m: "Season shape", v: [_,_,"spring","spring","spring",_,_,_,_,_,_,_], pk: "8.3% / 7%; higher in spring", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2016", n: "Paper says 'spring'; shown as Mar–May." },
  { p: ["riyadh"], t: "Plantago boissieri", g: "weed", m: "Season shape", v: [_,"high","high",_,_,_,_,_,_,_,_,_], pk: "6.4% / 5.1%; seen in Feb and Mar", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2016" },
  { p: ["riyadh"], t: "Ricinus communis (castor bean)", g: "weed", m: "Season shape", v: ["high",_,_,_,_,_,_,_,_,"high","peak","high"], pk: "4% / 2.8%; highest in November; city centre Oct–Jan, airport Nov only", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2016" },
  { p: ["riyadh"], t: "Rumex vesicarius (bladder dock)", g: "weed", m: "Season shape", v: [_,_,_,"high","high","high","high",_,_,_,_,_], pk: "4.5% / 3.1%; mostly Apr–Jul", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2016" },
  { p: ["riyadh"], t: "Grasses and trees (Prosopis, date palm, Fraxinus, Conocarpus)", g: "mixed", m: "Share of total", v: [_,_,_,_,_,_,_,_,_,_,_,_], pk: "Grass 10.3% / 8.9%; Prosopis 7.3% / 7.8%; date palm 4.3% / 5.1%; Fraxinus 2.6% / 4%; Conocarpus 2.4% / 3.2%", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2016", n: "No seasons reported for these." },

  { p: ["riyadh"], t: "Date palm (Phoenix dactylifera)", g: "tree", m: "Share of total", v: [_,_,_,_,_,_,_,_,_,_,_,_], pk: "31% of all pollen at the developed (city) site", yr: "2012", meth: "Two Burkard 7-day traps", s: "hasnain2013", n: "Same 2012 data set as Hasnain 2016, which gives 4.3–5.1% for date palm: the two figures disagree." },

  // Halwagy Kuwait 12 years
  { p: ["kuwait"], t: "Total pollen", g: "mixed", m: "Season shape", v: [_,_,_,"high","high",_,_,_,"high","high",_,_], pk: "Highest Apr–May and Sep–Oct, spring usually higher; lows in summer and winter. Daily mean 297/m³ in a wet year (1978), 59/m³ in a drought year (1986)", yr: "Mar 1975–Feb 1987", meth: "Hirst volumetric, daily", s: "halwagy1994", n: "Longest series in the region. Rainfall drives year-to-year totals." },
  { p: ["kuwait"], t: "Chenopodiaceae", g: "weed", m: "% of all pollen that month (12-yr average)", v: [43.7,26.8,13.9,11.9,16.5,26.6,23.3,18.5,26.4,32.1,38.3,38], pk: "37.4% of the 12-year total; dominates Jun–Nov, highest Sep–Oct (abstract)", yr: "1975–1987", meth: "Hirst volumetric", s: "halwagy1994", n: "CHECK: the paper's text says Chenopodiaceae reached 61.8% in August, the reverse of this printed table row. May be swapped with Prosopis." },
  { p: ["kuwait"], t: "Prosopis", g: "tree", m: "% of all pollen that month (12-yr average)", v: [30,26.8,10,6.3,14.7,24.2,46.2,61.8,60.1,58.9,53.5,46.5], pk: "24.0% of the 12-year total; two peaks, lower May–Jun and higher October (abstract)", yr: "1975–1987", meth: "Hirst volumetric", s: "halwagy1994", n: "May be swapped with the Chenopodiaceae row in the printed table. Cultivated; flowers Mar–Nov." },
  { p: ["kuwait"], t: "Poaceae (grasses)", g: "grass", m: "% of all pollen that month (12-yr average)", v: [11.2,19.6,22.2,24.6,16.3,11.8,9.2,7.9,5.2,4.1,3.9,7], pk: "15.9% of total; abundant in spring", yr: "1975–1987", meth: "Hirst volumetric", s: "halwagy1994" },
  { p: ["kuwait"], t: "Cyperus (sedge)", g: "weed", m: "% of all pollen that month (12-yr average)", v: [5,5.4,14.4,36.5,35.9,25,11.3,5.3,3.5,2.3,1.7,2.1], pk: "11.5% of total; Apr–May, mainly Cyperus conglomeratus", yr: "1975–1987", meth: "Hirst volumetric", s: "halwagy1994" },
  { p: ["kuwait"], t: "Plantago", g: "weed", m: "% of all pollen that month (12-yr average)", v: [3.8,7.2,20,11.6,9.4,6.3,4.5,2.8,1.9,0.7,0.8,2.2], pk: "5.6% of total; peak March", yr: "1975–1987", meth: "Hirst volumetric", s: "halwagy1994" },
  { p: ["kuwait"], t: "Brassicaceae", g: "weed", m: "% of all pollen that month (12-yr average)", v: [3.8,7.1,10.6,4.8,4.6,3.9,3.3,2.3,1.8,1.2,1,2.1], pk: "3.3% of total; peak March", yr: "1975–1987", meth: "Hirst volumetric", s: "halwagy1994" },

  // Hasnain 2005 classes
  { p: ["alkhobar"], t: "Amaranthus viridis", g: "weed", m: "Class", v: ["++","++","+","+","++","+","+","+++","+++","+++","+++","+++"], pk: "Present all year; 26–50/m³ Aug–Dec", yr: "Aug 1987–Jul 1988", meth: BURK, s: "hasnain2005" },
  { p: ["alkhobar"], t: "Plantago", g: "weed", m: "Class", v: ["+","++","++","++","+","+","+",_,"+",_,_,_], pk: "Feb–Apr", yr: "Aug 1987–Jul 1988", meth: BURK, s: "hasnain2005" },
  { p: ["alkhobar"], t: "Chenopodium album", g: "weed", m: "Class", v: ["+","+",_,"+","+","+","+","+","+","+","+","+"], pk: "Low level most of the year", yr: "Aug 1987–Jul 1988", meth: BURK, s: "hasnain2005" },
  { p: ["alkhobar"], t: "Prosopis, Bermuda grass, Cyperus rotundus", g: "mixed", m: "Class", v: ["+","+","+","+","+","+","+","+","+","+","+","+"], pk: "Each at low level (1–10/m³) every month", yr: "Aug 1987–Jul 1988", meth: BURK, s: "hasnain2005", n: "Ricinus present 11 of 12 months; date palm 9 of 12." },
  { p: ["abha"], t: "Plantago", g: "weed", m: "Class", v: [_,_,_,"+++","+",_,_,_,_,_,_,_], pk: "April peak (26–50/m³), the highest class recorded in Abha", yr: "Jul 1991–Jun 1992", meth: BURK, s: "hasnain2005" },
  { p: ["abha"], t: "Juniperus", g: "tree", m: "Class", v: [_,"+","++","++","+",_,_,_,_,_,"+",_], pk: "Feb–May, peak Mar–Apr", yr: "Jul 1991–Jun 1992", meth: BURK, s: "hasnain2005", n: "Local tree of the southwest highlands." },
  { p: ["abha"], t: "Betulaceae", g: "tree", m: "Class", v: ["+","+","+","+","+",_,_,_,_,_,"+","++"], pk: "Nov–May, highest December", yr: "Jul 1991–Jun 1992", meth: BURK, s: "hasnain2005" },
  { p: ["abha"], t: "Eucalyptus", g: "tree", m: "Class", v: ["+","+","+","+","++","++",_,_,_,_,"+","+"], pk: "Nov–Jun, highest May–Jun", yr: "Jul 1991–Jun 1992", meth: BURK, s: "hasnain2005" },
  { p: ["abha"], t: "Ulmaceae", g: "tree", m: "Class", v: [_,_,_,"+","++","+",_,_,_,_,_,_], pk: "Apr–Jun, peak May", yr: "Jul 1991–Jun 1992", meth: BURK, s: "hasnain2005" },
  { p: ["abha"], t: "Bermuda grass and other Poaceae", g: "grass", m: "Class", v: [_,_,"+","+","+","+","+","+","+",_,"+","+"], pk: "Bermuda Mar–Sep and Nov–Dec; other grasses Mar–Jun and Nov", yr: "Jul 1991–Jun 1992", meth: BURK, s: "hasnain2005", n: "Month cells show Bermuda." },
  { p: ["abha"], t: "Chenopodiaceae", g: "weed", m: "Class", v: ["+",_,"+","+","+","+","+","+","+","+","+","+"], pk: "Low level almost all year; Acacia Apr–Jul and Nov; Artemisia Sep–Dec", yr: "Jul 1991–Jun 1992", meth: BURK, s: "hasnain2005", n: "Amaranthus viridis seen only in October in Abha." },
  { p: ["hofuf"], t: "Populus", g: "tree", m: "Class", v: [_,_,_,"+","++","+",_,_,_,_,_,_], pk: "Apr–Jun, peak May", yr: "Aug 1992–Jul 1993", meth: BURK, s: "hasnain2005" },
  { p: ["hofuf"], t: "Rumex vesicarius", g: "weed", m: "Class", v: [_,_,_,_,_,_,"+",_,_,"++","+","+"], pk: "Jul, Oct–Dec; peak October", yr: "Aug 1992–Jul 1993", meth: BURK, s: "hasnain2005" },
  { p: ["hofuf"], t: "Salsola", g: "weed", m: "Class", v: [_,_,_,_,"+","+","+","+","+","+",_,_], pk: "May–Oct", yr: "Aug 1992–Jul 1993", meth: BURK, s: "hasnain2005", n: "Only site of the three where Salsola was recorded. Atriplex Aug–Oct." },
  { p: ["hofuf"], t: "Chenopodiaceae", g: "weed", m: "Class", v: ["+","+","+",_,"+","+","+","+","+","+","+","+"], pk: "Low level almost all year; C. album Mar, May, Sep–Nov", yr: "Aug 1992–Jul 1993", meth: BURK, s: "hasnain2005" },
  { p: ["hofuf"], t: "Poaceae (grasses)", g: "grass", m: "Class", v: [_,_,_,"+","+","+","+","+","+","+","+","+"], pk: "Apr–Dec", yr: "Aug 1992–Jul 1993", meth: BURK, s: "hasnain2005", n: "Bermuda grass not recorded at Hofuf." },
  { p: ["hofuf"], t: "Cyperus rotundus; Betulaceae; Artemisia", g: "mixed", m: "Class", v: ["+","+","+","+","+","+",_,"+","+","+","+","++"], pk: "Cyperus Mar–Jun & Dec; Betulaceae Jan–Mar & Dec (++ in Dec); Artemisia Aug–Dec", yr: "Aug 1992–Jul 1993", meth: BURK, s: "hasnain2005", n: "Month cells show any of the three." },
  { p: ["alkhobar","abha","hofuf"], t: "Fungal spores (Cladosporium, smuts, Alternaria)", g: "fungus", m: "Share of total", v: [_,_,_,_,_,_,_,_,_,_,_,_], pk: "Cladosporium very frequent (>200/m³) all year at all three; smut spores very frequent most of the year; Alternaria mostly 1–50/m³, up to 101–200 in Hofuf in May", yr: "1987–1993", meth: BURK, s: "hasnain2005" },

  // Al-Frayh 1989 Riyadh calendar
  { p: ["riyadh"], t: "Total pollen", g: "mixed", m: "Monthly mean count /m³", v: [_,_,_,_,18.8,8.8,6.8,4.7,17,50.2,10.1,_], pk: "Two seasons: spring Mar–May and a higher autumn peak in October. Hourly peaks up to ~300/m³ (304/m³, 24 Oct 1987). Autumn pollen clouds in early morning for 5–6 h; spring peaks later in the morning for 2–3 h", yr: "Nov 1986–Nov 1987", meth: BURK + ", rooftop", s: "alfrayh1989", n: "Jan–Apr and Dec only in a chart. Up to 50% of grains could not be identified (dust damage), so counts are underestimates." },
  { p: ["riyadh"], t: "Chenopodiaceae", g: "weed", m: "Max hourly count /m³ (peak month)", v: [_,_,_,_,_,_,_,_,_,148,_,_], pk: "Most common pollen (score 36). ≥10/m³ in at least 1 hour every month; peaks spring and autumn", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" },
  { p: ["riyadh"], t: "Grasses (Gramineae)", g: "grass", m: "Max hourly count /m³ (peak month)", v: [_,_,_,_,52,_,_,_,_,_,_,_], pk: "Rank 2. Present all year; ≥10/m³ every month except January", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989", n: "Year-round release linked to irrigation." },
  { p: ["riyadh"], t: "Plantago (plantain)", g: "weed", m: "Max hourly count /m³ (peak month)", v: [_,_,_,_,_,_,_,_,_,81,_,_], pk: "Rank 3", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" },
  { p: ["riyadh"], t: "Artemisia", g: "weed", m: "Max hourly count /m³ (peak month)", v: [_,_,_,_,_,_,_,_,_,_,24,_], pk: "Rank 4. Low all year, autumn peak; 10–20/m³ in 4–5 months", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" },
  { p: ["riyadh"], t: "Ambrosia", g: "weed", m: "Max hourly count /m³ (peak month)", v: [_,_,_,_,_,_,_,_,_,14,_,_], pk: "Rank 5. Low all year, autumn peak", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989", n: "Cross-reactivity with US/European ragweed unknown (authors)." },
  { p: ["riyadh"], t: "Other Compositae", g: "weed", m: "Max hourly count /m³ (peak month)", v: [_,_,_,_,14,_,_,_,_,_,_,_], pk: "Rank 6", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" },
  { p: ["riyadh"], t: "Cyperaceae (sedges)", g: "weed", m: "Max hourly count /m³ (peak month)", v: [_,_,_,_,129,_,_,_,_,_,_,_], pk: "Rank 7. Short, sharp season", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" },
  { p: ["riyadh"], t: "Oleaceae (olive family)", g: "tree", m: "Max hourly count /m³ (peak month)", v: [_,29,_,_,_,_,_,_,_,_,_,_], pk: "Rank 8", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" },
  { p: ["riyadh"], t: "Betulaceae", g: "tree", m: "Max hourly count /m³ (peak month)", v: [_,_,_,_,_,_,_,_,_,_,19,_], pk: "Rank 9", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989", n: "Not among the paper's local plant families: source plant unclear." },
  { p: ["riyadh"], t: "Cupressaceae", g: "tree", m: "Max hourly count /m³ (peak month)", v: [_,_,19,_,_,_,_,_,_,_,_,_], pk: "Rank 10", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" },
  { p: ["riyadh"], t: "Palms (incl. date palm)", g: "tree", m: "Max hourly count /m³ (peak month)", v: [_,_,33,"present","present",_,_,_,_,_,_,_], pk: "Rank 11. Present only March–May", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" },
  { p: ["riyadh"], t: "Polygonaceae (Rumex)", g: "weed", m: "Max hourly count /m³ (peak month)", v: [_,_,_,_,24,_,_,_,_,_,_,_], pk: "Rank 12", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" },
  { p: ["riyadh"], t: "Leguminosae (Acacia, Prosopis)", g: "tree", m: "Max hourly count /m³ (peak month)", v: [_,_,_,19,_,_,_,_,_,_,_,_], pk: "Rank 13. ≥10/m³ in spring months", yr: "Nov 1986–Nov 1987", meth: BURK, s: "alfrayh1989" }
];

/* Sensitization. p = place, a = allergen, pct = % positive, den = of whom, pop = population, n, test, yr, s, note */
const H12POP = "Allergic respiratory patients, 14–49 y";
window.SENS = [
  // Almogren 2009, Riyadh
  { p: "riyadh", a: "Prosopis juliflora (mesquite)", pct: 62.9, den: "The 105 who reacted to any allergen", pop: "Saudi children and adults with asthma or rhinitis", n: 139, test: "SPT", yr: "2003–2004", s: "almogren2009", note: "Adults 64.0%, children 60.9%." },
  { p: "riyadh", a: "House dust mite", pct: 61.0, den: "The 105 who reacted", pop: "Children and adults with asthma or rhinitis", n: 139, test: "SPT", yr: "2003–2004", s: "almogren2009", note: "Adults 71.8%, children 43.9%. Cat 31.2% / 43.9%; cockroach 17.1% / 14.6%." },
  { p: "riyadh", a: "Bermuda grass", pct: 47.6, den: "The 105 who reacted", pop: "Children and adults with asthma or rhinitis", n: 139, test: "SPT", yr: "2003–2004", s: "almogren2009", note: "Adults 59.3%, children 29.2%." },
  { p: "riyadh", a: "Chenopodium album", pct: 44.8, den: "The 105 who reacted", pop: "Children and adults with asthma or rhinitis", n: 139, test: "SPT", yr: "2003–2004", s: "almogren2009", note: "Adults 51.5%, children 34.1%." },
  { p: "riyadh", a: "Salsola kali", pct: 41.0, den: "The 105 who reacted", pop: "Children and adults with asthma or rhinitis", n: 139, test: "SPT", yr: "2003–2004", s: "almogren2009", note: "Adults 31.2%, children 56%. Date palm 20.3% / 46.3%; Atriplex 20.3% / 31.7%." },
  // Hasnain 2012
  { p: "riyadh", a: "Date palm pollen", pct: 35, den: "All tested at the site", pop: H12POP, n: 108, test: "SPT", yr: "Not stated", s: "hasnain2012", note: "Highest date-palm rate in the study (overall 12%)." },
  { p: "riyadh", a: "Bermuda grass", pct: 31, den: "All tested at the site", pop: H12POP, n: 108, test: "SPT", yr: "Not stated", s: "hasnain2012" },
  { p: "riyadh", a: "Salsola imbricata (local extract)", pct: 30, den: "All tested at the site", pop: H12POP, n: 108, test: "SPT, local extract", yr: "Not stated", s: "hasnain2012" },
  { p: "riyadh", a: "Prosopis juliflora (local extract)", pct: 24, den: "All tested at the site", pop: H12POP, n: 108, test: "SPT, local extract", yr: "Not stated", s: "hasnain2012" },
  { p: "riyadh", a: "Chenopodium murale (local extract)", pct: 24, den: "All tested at the site", pop: H12POP, n: 108, test: "SPT, local extract", yr: "Not stated", s: "hasnain2012" },
  { p: "jeddah", a: "House dust mite", pct: 30, den: "All tested at the site", pop: H12POP, n: 129, test: "SPT", yr: "Not stated", s: "hasnain2012" },
  { p: "jeddah", a: "Bermuda grass", pct: 3, den: "All tested at the site", pop: H12POP, n: 129, test: "SPT", yr: "Not stated", s: "hasnain2012", note: "Lowest grass rate of the six sites." },
  { p: "dammam", a: "Prosopis juliflora (local extract)", pct: 19, den: "All tested at the site", pop: H12POP, n: 103, test: "SPT, local extract", yr: "Not stated", s: "hasnain2012", note: "19% in Results, 20% in Discussion." },
  { p: "khamis", a: "Salsola imbricata (local extract)", pct: 2, den: "All tested at the site", pop: H12POP, n: 40, test: "SPT, local extract", yr: "Not stated", s: "hasnain2012", note: "Cladosporium, Aspergillus and Alternaria were 0% here." },
  { p: "abudhabi", a: "House dust mite", pct: 46, den: "All tested at the site", pop: H12POP, n: 62, test: "SPT", yr: "Not stated", s: "hasnain2012" },
  { p: "abudhabi", a: "Salsola imbricata (local extract)", pct: 5, den: "All tested at the site", pop: H12POP, n: 62, test: "SPT, local extract", yr: "Not stated", s: "hasnain2012", note: "Date palm 2%; Cladosporium 0%." },
  // Al-Frayh 1999 Prosopis
  { p: "qassim", a: "Prosopis juliflora", pct: 76.1, den: "All tested (105/138)", pop: "Allergic patients with asthma", n: 138, test: "SPT, P. juliflora 1:20", yr: "Published 1999", s: "alfrayh1999", note: "Other pollens: C. album 79.0%, Salsola 78.3%, Atriplex 71.0%, Bermuda 69.6%, date palm 52.9%, Timothy 45.7%, olive 39.1%. Separate RAST (regions pooled): 32/284 (11.3%) Prosopis-positive." },
  { p: "jizan", a: "Prosopis juliflora", pct: 37.5, den: "All tested (24/64)", pop: "Allergic patients with asthma", n: 64, test: "SPT, P. juliflora 1:20", yr: "Published 1999", s: "alfrayh1999", note: "Other pollens (n = 11 only): C. album, date palm, olive, Rumex 81.8%; Atriplex, Bermuda, Timothy, Salsola 72.7%." },
  { p: "abha", a: "Prosopis juliflora", pct: 29.1, den: "All tested (50/172)", pop: "Allergic patients with asthma", n: 172, test: "SPT, P. juliflora 1:20", yr: "Published 1999", s: "alfrayh1999", note: "Other pollens: Bermuda 34.3%, C. album 32.6%, Atriplex 30.8%, date palm 23.8%, olive 21.5%, Timothy 17.4%, Salsola 16.9%." },
  { p: "hofuf", a: "Prosopis juliflora", pct: 11.1, den: "All tested (11/99)", pop: "Allergic patients with asthma", n: 99, test: "SPT, P. juliflora 1:20", yr: "Published 1999", s: "alfrayh1999", note: "Other pollens: date palm 19.2%, Salsola 13.1%, olive 7.1%, C. album 5.1%, Bermuda 3.0%." },
  // Hasnain 1998 Alternaria SPT
  { p: "qassim", a: "Alternaria", pct: 13.0, den: "All tested (18/138)", pop: "Allergic patients", n: 138, test: "SPT", yr: "Published 1998", s: "hasnain1998", note: "Mostly mild reactions." },
  { p: "abha", a: "Alternaria", pct: 16.9, den: "All tested (29/172)", pop: "Allergic patients", n: 172, test: "SPT", yr: "Published 1998", s: "hasnain1998" },
  { p: "jizan", a: "Alternaria", pct: 54.5, den: "All tested (6/11)", pop: "Allergic patients", n: 11, test: "SPT", yr: "Published 1998", s: "hasnain1998", note: "Very small n." },
  { p: "hofuf", a: "Alternaria", pct: 10.1, den: "All tested (10/99)", pop: "Allergic patients", n: 99, test: "SPT", yr: "Published 1998", s: "hasnain1998" },
  { p: "jeddah", a: "Alternaria", pct: 10.9, den: "All tested (6/55)", pop: "Allergic patients", n: 55, test: "SPT", yr: "Published 1998", s: "hasnain1998" },
  { p: "makkah", a: "Alternaria", pct: 45.4, den: "All tested (64/141)", pop: "Allergic patients", n: 141, test: "SPT", yr: "Published 1998", s: "hasnain1998", note: "Highest of six regions; nearly all mild." },
  // Hasnain 1994 Cladosporium SPT
  { p: "makkah", a: "Cladosporium herbarum", pct: 31.3, den: "As reported (see caution)", pop: "Asthmatic children 6–13 y", n: 120, test: "SPT", yr: "Published 1994", s: "hasnain1994", note: "Equals the fungal-group mean of Al-Frayh 1992 (same children); the paper's chart suggests about 32/120 (~27%)." },
  { p: "riyadh", a: "Cladosporium herbarum", pct: 5.8, den: "As reported (see caution)", pop: "Asthmatic children 6–13 y", n: 120, test: "SPT", yr: "Published 1994", s: "hasnain1994", note: "The chart suggests about 4/120. Ulocladium and Alternaria caused more reactions in Riyadh." },
  // Al-Frayh 1992
  { p: "makkah", a: "D. farinae (dust mite)", pct: 56.3, den: "Unclear: % of positive reactions, not of patients", pop: "Asthmatic children 6–13 y", n: 120, test: "SPT, 24 allergens", yr: "Published 1992", s: "alfrayh1992", note: "Any allergen 87/120 (72.5%). Group means: indoor 43.9%, fungi 31.3%, pollen 15.4%. Rye grass and Bermuda the most common pollens; acacia, corn and mugwort higher than in Riyadh." },
  { p: "riyadh", a: "D. farinae (dust mite)", pct: 10.0, den: "Unclear: as above", pop: "Asthmatic children 6–13 y", n: 120, test: "SPT, 24 allergens", yr: "Published 1992", s: "alfrayh1992", note: "Any allergen 71/120 (59.2%). Group means: indoor 32.6%, fungi 5.8%, pollen 9.3%." },
  // Koshak
  { p: "jeddah", a: "D. pteronyssinus (dust mite)", pct: 87, den: "The 113 who tested positive (98/113)", pop: "Adult and adolescent asthmatics", n: 151, test: "SPT, indoor allergens only", yr: "1997–1999", s: "koshak2006", note: "Of all 151 (derived): Dp 64.9%, Df 62.9%, cat 33.1%, cockroach 25.2%. No pollen tested." },
  // Eastern Province
  { p: "alkhobar", a: "Chenopodium album", pct: 53, den: "Saudi patients positive to ≥1 inhalant", pop: "Saudi allergy-clinic patients (Dhahran)", n: 806, test: "SPT", yr: "1992–1994", s: "suliaman1997", note: "Kochia 51.6%, mesquite 46.0%, cottonwood 38.7%, alfalfa 36.2%, D. farinae 35.9%, cockroach 34.6%, Bermuda 28.7%, acacia 28.7%, ragweed 20.1%, date palm 18.3%, cat 17.4%, Alternaria 13.0%." },
  { p: "alkhobar", a: "Salsola kali", pct: 48, den: "All 100 children", pop: "Saudi asthmatic children 5–14 y", n: 100, test: "SPT, 20 allergens", yr: "2011–2012", s: "alkhater2017", note: "C. album 23%, Artemisia 19%, Plantago 17%, Amaranthus 16%, ragweed 8%; Timothy 23%, rye 12%, Bermuda 10%; Prosopis 19%, acacia 17%, date palm 11%; HDM 54%, cat 53%, cockroach 26%; Aspergillus 21%, Alternaria 21%, Cladosporium 13%." },
  // Kuwait
  { p: "kuwait", a: "Salsola", pct: 76.7, den: "Allergic patients (≥1 positive test, n = 403)", pop: "Asthma or allergic rhinitis, 5–60 y", n: 451, test: "SPT", yr: "2002–2003", s: "aldowaisan2004", note: "C. album 57.6%, Bermuda 38.2%, Dp 37.5%, American cockroach 33.2%, Df 29.5%, cat 26.3%, Amaranthus 25.8%, grass mix 22.1%, Prosopis 19.1%, Artemisia 7.7%, ragweed 7.4%, Alternaria 5.9%, date palm 4.7%. Salsola gave the largest wheals." },
  { p: "kuwait", a: "Bermuda grass", pct: 53.6, den: "Phadiatop-positive donors (n = 112; 23.7% of all 505)", pop: "Young adult blood donors (population sample)", n: 505, test: "Phadiatop + CAP-RAST", yr: "Published 1997", s: "ezeamuzie1997", note: "Of the 112: Dp 52.7%, C. album 50.9%, mesquite 39.3%, cajuput tree 25.0%, mold mix 13.4%." },
  // Qatar
  { p: "doha", a: "Chenopodium (Amaranthaceae)", pct: 66.2, den: "Pollen-sensitized patients only (n = 204)", pop: "Adult allergy-clinic patients", n: 940, test: "SPT", yr: "2017–2019", s: "alnesf2020", note: "Of all 940: pollen 21.7%, mite 34.5%, fungi 5.1%. Among the 204: Poaceae 55.9%, Bermuda 50%, Russian thistle 49%, rough pigweed 45.6%, mesquite 18.1%." },
  { p: "doha", a: "Russian thistle (Salsola)", pct: 24, den: "All tested", pop: "Adult allergy-clinic patients, 12–87 y", n: 554, test: "SPT, 20 aeroallergens", yr: "2022", s: "thalappil2023", note: "Dp 49.5%, Df 38.6%, cat 37.3%, rough pigweed 19%, Bermuda 11%." },
  { p: "doha", a: "D. pteronyssinus (dust mite)", pct: 38.1, den: "All 473 (all had ≥1 positive SPT)", pop: "Children 2–14 y with asthma or rhinitis", n: 473, test: "SPT", yr: "2008–2014", s: "zahraldin2021", note: "Df 29%, cat 22.6%, Alternaria 18.8%, American cockroach 18.4%, dog 14%, Cladosporium 8.5%, grass mix 8.5%. Weed pollens not reported." },
  // UAE
  { p: "alain", a: "Chenopodiaceae", pct: 45.2, den: "All 263, positive on SPT or RAST", pop: "UAE nationals with suspected respiratory allergy", n: 263, test: "SPT (n = 244) + RAST (n = 258)", yr: "1995–1996", s: "lestringant1999", note: "Any allergen 71.8%, any pollen 61.6%. Bermuda 33%, Prosopis 23.5%, mites 30.4%, cockroach 11%, cat 8.3%. SPT alone: Salsola kali 33.2%, Kochia 25.8%, Bermuda 16.8%, Prosopis 10.2%. 87% lived inland." },
  { p: "alain", a: "Date palm pollen", pct: 2.3, den: "All tested", pop: "Airborne-allergic patients", n: 477, test: "RAST (UniCAP)", yr: "2003", s: "almehdi2005", note: "Grass pollen 16.1%, mesquite 12.4%." },
  // Oman, Bahrain
  { p: "muscat", a: "Mesquite (Prosopis)", pct: 35.7, den: "All tested on panel 2", pop: "Omani patients with asthma, rhinitis or rhinoconjunctivitis", n: 305, test: "SPT", yr: "2004–2006", s: "altamemi2008", note: "Dp 50.8%, Df 47.9%, Salsola kali 34.4%, cockroach 32.1%, Bermuda 19.7%, grass mix 18%, cat 13.8%, Alternaria 3.9%." },
  { p: "bahrain", a: "D. pteronyssinus (dust mite)", pct: 33, den: "All 600 tested", pop: "Patients with allergic rhinitis referred for SPT", n: 600, test: "SPT", yr: "2008–2012", s: "hasan2015", note: "D. farinae 16%, storage mite 14%." },
  { p: "bahrain", a: "Salsola kali", pct: 21, den: "All 600 tested", pop: "Patients with allergic rhinitis (48% Bahraini, 43% other Gulf)", n: 600, test: "SPT", yr: "2008–2012", s: "hasan2015", note: "Chenopodium 15%, mugwort 13%, date palm 11%, cat 11%, cereals 10%, horse 8%. Weeds 42%, trees 18%, grasses 15%." },
  // Southwest
  { p: "southwest", a: "Ragweed", pct: 17.5, den: "All adults tested", pop: "Adults at primary care centres (population sample)", n: 969, test: "Specific IgE panel", yr: "2018", s: "alghamdi2022" },
  { p: "southwest", a: "Date palm", pct: 15.3, den: "All adults tested", pop: "Adults at primary care centres", n: 969, test: "Specific IgE", yr: "2018", s: "alghamdi2022" },
  { p: "southwest", a: "D. pteronyssinus (dust mite)", pct: 15.2, den: "All adults tested", pop: "Adults at primary care centres", n: 969, test: "Specific IgE", yr: "2018", s: "alghamdi2022", note: "D. farinae 10.4%. Molds under 1%." },
  { p: "southwest", a: "Bermuda grass", pct: 14.2, den: "All adults tested", pop: "Adults at primary care centres", n: 969, test: "Specific IgE", yr: "2018", s: "alghamdi2022", note: "Timothy 12.8%." },
  { p: "southwest", a: "Russian thistle (Salsola)", pct: 13.4, den: "All adults tested", pop: "Adults at primary care centres", n: 969, test: "Specific IgE", yr: "2018", s: "alghamdi2022", note: "Chenopodium 13.3%, pigweed 10.4%." },
  { p: "southwest", a: "Mesquite (Prosopis)", pct: 11.7, den: "All adults tested", pop: "Adults at primary care centres", n: 969, test: "Specific IgE", yr: "2018", s: "alghamdi2022", note: "Linked to current rhinitis (OR 1.52)." },
  { p: "abha", a: "Grass pollen (Timothy, rye)", pct: 54, den: "All 194 children", pop: "Children 3–12 y with atopic asthma", n: 194, test: "EUROLINE specific IgE", yr: "2024–2025", s: "asseri2025", note: "Animal dander 65% (cat 47.4%), HDM 26%, weed pollen (mugwort, birch) 26%, molds 18%." }
];
