/* Cross-reactivity notes. Each note lists the plant/allergen ids (from data/names.js) it applies to,
 * a plain-language summary and the papers behind it. read: "abstract" = summary based on the PubMed abstract.
 */
window.CROSS = [
  {
    id: "chenopods", ids: ["salsola", "chenopodium", "chenofam", "amaranthus", "atriplex", "suaeda", "bassia"],
    title: "Goosefoot–amaranth family (Salsola, Chenopodium, Amaranthus, Kochia)",
    ar: "عائلة الرمراميات والقطيفيات: السالسولا (الحرض)، Chenopodium (ركب الجمل)، القطيفة",
    text: "These weeds share several IgE-binding proteins, so a patient is often skin-test positive to more than one of them. In one study, IgE to Amaranthus was partly inhibited by Salsola, Chenopodium and Kochia extracts (most by Salsola), and wheal sizes to Amaranthus correlated closely with the other three. Co-sensitization may therefore reflect cross-reactivity rather than separate exposures.",
    use: "Positive Salsola, Chenopodium and Amaranthus tests together often mean one family-level sensitization. Interpret against local exposure (Salsola and Amaranthus dominate Gulf and Najd counts).",
    refs: [
      { cite: "Tehrani 2010", title: "Immunochemical characterization of Amaranthus retroflexus pollen extract: extensive cross-reactive allergenic components among the four species of Amaranthaceae/Chenopodiaceae", journal: "Iran J Allergy Asthma Immunol (2010)", pmid: "20683102", read: "abstract" },
      { cite: "Würtzen 1995", title: "Characterization of Chenopodiales (Amaranthus retroflexus, Chenopodium album, Kochia scoparia, Salsola pestifer) pollen allergens", journal: "Allergy 50:489", doi: "10.1111/j.1398-9995.1995.tb01184.x", read: "abstract" }
    ]
  },
  {
    id: "bermuda", ids: ["cynodon", "grass"],
    title: "Bermuda grass vs temperate grasses (Timothy, rye)",
    ar: "النجيل (الثيل) مقابل النجيليات المعتدلة مثل التيموثي والشيلم",
    text: "Bermuda grass (Cynodon, a subtropical Chloridoideae grass) cross-reacts only partly with temperate Pooideae grasses such as Timothy and rye. In a Spanish study, a temperate grass mix did not inhibit IgE to Cynodon, while Cynodon almost completely inhibited the grass mix, suggesting Cynodon sensitization involves allergens not found in sweet grasses. Group 5 allergens, used to standardize temperate grass extracts, appear to be absent from subtropical grasses.",
    use: "In the Gulf, test Bermuda grass separately; a Timothy or grass-mix result does not stand in for it, and immunotherapy with temperate-grass extracts may not cover Bermuda sensitization.",
    refs: [
      { cite: "López-Matas 2016", title: "Relevance of allergenic sensitization to Cynodon dactylon and Phragmites communis: cross-reactivity with Pooideae grasses", journal: "J Investig Allergol Clin Immunol 26:295", doi: "10.18176/jiaci.0049", read: "abstract" },
      { cite: "Davies 2014", title: "Grass pollen allergens globally: the contribution of subtropical grasses to burden of allergic respiratory diseases", journal: "Clin Exp Allergy 44:790", doi: "10.1111/cea.12317", read: "abstract" },
      { cite: "Eusebius 2002", title: "Oligoclonal analysis of the atopic T cell response to the group 1 allergen of Cynodon dactylon (Bermuda grass) pollen", journal: "Int Arch Allergy Immunol 127:234", doi: "10.1159/000053868", read: "abstract" }
    ]
  },
  {
    id: "mesquite", ids: ["prosopis", "acacia", "legum"],
    title: "Mesquite (Prosopis) with acacia, other trees and legume foods",
    ar: "المسكيت مع السمر/الأكاسيا وأشجار أخرى والبقوليات",
    text: "An Iranian study found high IgE cross-reactivity between mesquite and acacia pollen. An Indian study found shared allergens between mesquite and Ailanthus, Cassia and Salvadora persica (arak/miswak tree) pollen. A purified 35 kDa mesquite allergen (vicilin-like) was fully inhibited by peanut and common bean and partly by soy, chickpea and other legumes in laboratory tests.",
    use: "Mesquite and acacia positives may overlap. Legume-food cross-reactivity is shown in vitro only; its clinical relevance is not established.",
    refs: [
      { cite: "Assarehzadegan 2015", title: "Immunochemical characterization of Prosopis juliflora pollen allergens and evaluation of cross-reactivity pattern with the most allergenic pollens in tropical areas", journal: "Iran J Allergy Asthma Immunol (2015)", pmid: "25530142", read: "abstract" },
      { cite: "Dhyani 2006", title: "Analysis of IgE binding proteins of mesquite (Prosopis juliflora) pollen and cross-reactivity with predominant tree pollens", journal: "Immunobiology 211:733", doi: "10.1016/j.imbio.2006.03.003", read: "abstract" },
      { cite: "Arora 2021", title: "Identification of a vicilin-like major allergen from Prosopis juliflora exhibiting cross-reactivity with legume food allergens", journal: "Mol Immunol 137:84", doi: "10.1016/j.molimm.2021.06.023", read: "abstract" }
    ]
  },
  {
    id: "datepalm", ids: ["palm"],
    title: "Date palm pollen with other pollens and foods",
    ar: "حبوب لقاح النخيل مع حبوب لقاح أخرى وأطعمة",
    text: "Date palm pollen has been reported to cross-react with Artemisia, rye, Timothy, acacia and Bermuda grass pollen, and date fruit shares epitopes with date pollen. A study of foods linked to oral allergy syndrome examined the role of carbohydrate chains and profilin in these cross-reactions.",
    use: "A positive date palm test in a patient sensitized to many pollens may reflect panallergens (profilin, carbohydrate determinants) rather than primary date palm allergy.",
    refs: [
      { cite: "Kwaasi 2002", title: "Cross-reactivities between date palm (Phoenix dactylifera L.) polypeptides and foods implicated in the oral allergy syndrome", journal: "Allergy 57:508", doi: "10.1034/j.1398-9995.2002.23308.x", read: "abstract" }
    ]
  },
  {
    id: "oleaceae", ids: ["olea", "oleaceae", "fraxinus"],
    title: "Olive family: olive, ash (Fraxinus), privet",
    ar: "الفصيلة الزيتونية: الزيتون والمُرّان",
    text: "Olive, ash, privet and lilac pollen extracts cross-react strongly, with six shared IgE-binding bands; the authors suggest olive extract alone for diagnosis of Oleaceae allergy. Birch and ash cross-react only partly.",
    use: "Olive extract usually covers ash (Fraxinus is planted in Riyadh).",
    refs: [
      { cite: "Pajarón 1997", title: "Cross-reactivity of Olea europaea with other Oleaceae species in allergic rhinitis and bronchial asthma", journal: "Allergy 52:829", doi: "10.1111/j.1398-9995.1997.tb02154.x", read: "abstract" },
      { cite: "Wahl 1996", title: "In vitro investigation of cross-reactivity between birch and ash pollen allergen extracts", journal: "J Allergy Clin Immunol 98:99", doi: "10.1016/s0091-6749(96)70231-2", read: "abstract" }
    ]
  },
  {
    id: "cypress", ids: ["juniperus", "cupressaceae"],
    title: "Cypress family: juniper (عرعر) and cypress",
    ar: "الفصيلة السروية: العرعر والسرو",
    text: "Cupressaceae species share a common pollen type, and their group 1 major allergens are 70–97% homologous across the family. A cross-reactive allergen is suspected in pollen–food syndromes with peach and citrus.",
    use: "In the southwest highlands, a cypress test is likely to reflect juniper (Juniperus procera) sensitization too.",
    refs: [
      { cite: "Charpin 2019", title: "Cypress pollinosis: from tree to clinic", journal: "Clin Rev Allergy Immunol 56:174", doi: "10.1007/s12016-017-8602-y", read: "abstract" }
    ]
  },
  {
    id: "moulds", ids: ["alternaria", "cladosporium", "fungi"],
    title: "Alternaria with Ulocladium, Stemphylium, Aspergillus and Cladosporium",
    ar: "فطر ألترناريا مع أولوكلاديوم وأسبرجيلوس وكلادوسبوريوم",
    text: "Proteins homologous to Alt a 1, the major Alternaria allergen, are made by the related moulds Ulocladium and Stemphylium, and Alt a 1 inhibited IgE binding to them. Minor cross-reactive allergens also link Alternaria with Aspergillus (Alt a 14 / Asp f 6) and Cladosporium (TCTP, about 4% of patients).",
    use: "Relevant in Riyadh, where Ulocladium caused more skin reactions than Cladosporium in one study. An Alternaria-positive patient may react to Ulocladium exposure.",
    refs: [
      { cite: "Gutiérrez-Rodríguez 2011", title: "Identification of allergens homologous to Alt a 1 from Stemphylium botryosum and Ulocladium botrytis", journal: "Med Mycol 49:892", doi: "10.3109/13693786.2011.576350", read: "abstract" },
      { cite: "Gabriel 2015", title: "Characterisation of Alternaria alternata manganese-dependent superoxide dismutase, a cross-reactive allergen homologue to Asp f 6", journal: "Immunobiology 220:851", doi: "10.1016/j.imbio.2015.01.006", read: "abstract" },
      { cite: "Rid 2009", title: "Alternaria alternata TCTP, a novel cross-reactive ascomycete allergen", journal: "Mol Immunol 46:3476", doi: "10.1016/j.molimm.2009.07.024", read: "abstract" }
    ]
  },
  {
    id: "mites", ids: ["mite"],
    title: "House dust mites vs Blomia tropicalis",
    ar: "عث غبار المنزل مقابل عث Blomia",
    text: "Most Blomia tropicalis allergens share only 30–40% sequence identity with their Dermatophagoides counterparts and show low IgE cross-reactivity; Blo t 5 is its major allergen.",
    use: "A Dermatophagoides result does not predict Blomia sensitization; test Blomia separately in humid coastal areas (it was tested in Kuwait).",
    refs: [
      { cite: "Chua 2007", title: "The Blomia tropicalis allergens", journal: "Protein Pept Lett 14:325", doi: "10.2174/092986607780363862", read: "abstract" }
    ]
  }
];
