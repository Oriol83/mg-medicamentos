/**
 * Medicamentos no recomendados o contraindicados en Miastenia Gravis.
 * Basado en International Consensus Guidance y MGFA (Myasthenia Gravis Foundation of America).
 * Siempre consulte con su médico antes de tomar o dejar cualquier medicamento.
 */
const MEDICAMENTOS_MG = [
  {
    id: 1,
    nombre: "Telitromicina",
    nombresAlternativos: ["Ketek"],
    categoria: "Antibiótico",
    nivelRiesgo: "evitar",
    usoNormal: "Neumonía adquirida en la comunidad.",
    sustitutos: ["Amoxicilina con ácido clavulánico", "Ceftriaxona", "Doxiciclina. Consultar con el médico según la infección."],
    descripcion: "Antibiótico para neumonía adquirida en la comunidad. La FDA tiene advertencia de 'caja negra' en MG. No debe usarse en pacientes con MG."
  },
  {
    id: 2,
    nombre: "Ciprofloxacino",
    nombresAlternativos: ["Cipro", "Ciloxan"],
    categoria: "Fluoroquinolona",
    nivelRiesgo: "evitar",
    usoNormal: "Infecciones bacterianas (urinarias, respiratorias, óseas, etc.).",
    sustitutos: ["Amoxicilina/clavulánico", "Ceftriaxona", "Trimetoprim-sulfametoxazol", "Nitrofurantoína (infecciones urinarias). Consultar con el médico según el tipo de infección."],
    descripcion: "Antibiótico de amplio espectro. La FDA tiene advertencia de caja negra en MG. Usar con extrema precaución o evitar."
  },
  {
    id: 3,
    nombre: "Moxifloxacino",
    nombresAlternativos: ["Avelox", "Vigamox"],
    categoria: "Fluoroquinolona",
    nivelRiesgo: "evitar",
    usoNormal: "Infecciones respiratorias, abdominales, oftálmicas.",
    sustitutos: ["Amoxicilina/clavulánico", "Ceftriaxona", "Doxiciclina. Consultar con el médico según la infección."],
    descripcion: "Antibiótico fluoroquinolona. Asociado a empeoramiento de MG. Advertencia FDA. Usar con extrema precaución o evitar."
  },
  {
    id: 4,
    nombre: "Levofloxacino",
    nombresAlternativos: ["Tavanic", "Levaquin"],
    categoria: "Fluoroquinolona",
    nivelRiesgo: "evitar",
    usoNormal: "Infecciones bacterianas (respiratorias, urinarias, piel, etc.).",
    sustitutos: ["Amoxicilina/clavulánico", "Ceftriaxona", "Doxiciclina. Consultar con el médico según la infección."],
    descripcion: "Antibiótico fluoroquinolona. Asociado a empeoramiento de MG. Advertencia FDA. Usar con extrema precaución o evitar."
  },
  {
    id: 5,
    nombre: "Toxina botulínica",
    nombresAlternativos: ["Botox", "Dysport", "Xeomin", "Bocouture"],
    categoria: "Neuromuscular",
    nivelRiesgo: "evitar",
    usoNormal: "Arrugas faciales, espasmos musculares, migraña crónica, hiperhidrosis.",
    sustitutos: ["Alternativas no farmacológicas o otros tratamientos según indicación (fisioterapia, otros analgésicos para migraña). Consultar con el médico; en MG está contraindicada."],
    descripcion: "Evitar en pacientes con MG. Puede provocar debilidad grave y crisis miasténica."
  },
  {
    id: 6,
    nombre: "D-penicilamina",
    nombresAlternativos: ["Metalcaptasa", "Cuprimine"],
    categoria: "Quelante",
    nivelRiesgo: "evitar",
    usoNormal: "Enfermedad de Wilson, raramente artritis reumatoide.",
    sustitutos: ["En Wilson: trientina, zinc. En artritis reumatoide: metotrexato, otros DMARDs. Siempre bajo supervisión del especialista."],
    descripcion: "Usada en enfermedad de Wilson y raramente en artritis reumatoide. Fuertemente asociada a causar MG. Evitar."
  },
  {
    id: 7,
    nombre: "Quinina",
    nombresAlternativos: ["Qualaquin"],
    categoria: "Antipalúdico",
    nivelRiesgo: "evitar",
    usoNormal: "Malaria; a veces calambres en piernas (no recomendado para esto).",
    sustitutos: ["Para calambres: estiramientos, hidratación, magnesio por vía oral (consultar dosis con el médico), quinina está prohibida en MG excepto malaria."],
    descripcion: "A veces usada para calambres en piernas. Prohibida excepto para malaria. Evitar en MG."
  },
  {
    id: 8,
    nombre: "Magnesio intravenoso",
    nombresAlternativos: ["Sulfato de magnesio IV"],
    categoria: "Mineral/Electrolito",
    nivelRiesgo: "evitar",
    usoNormal: "Eclampsia en embarazo, hipomagnesemia grave, torsade de pointes.",
    sustitutos: ["En hipomagnesemia leve: magnesio por vía oral con supervisión. En emergencias el médico valorará alternativas; evitar IV en MG salvo estricta necesidad."],
    descripcion: "Potencialmente peligroso si se administra por vía intravenosa (p. ej. eclampsia, hipomagnesemia). Usar solo si es absolutamente necesario y vigilar empeoramiento."
  },
  {
    id: 9,
    nombre: "Eritromicina",
    nombresAlternativos: ["Eritrocina", "Ilosone"],
    categoria: "Macrólido",
    nivelRiesgo: "precaucion",
    usoNormal: "Infecciones por bacterias grampositivas (respiratorias, piel, etc.).",
    sustitutos: ["Amoxicilina", "Amoxicilina/clavulánico", "Doxiciclina. Consultar con el médico según la infección."],
    descripcion: "Antibiótico macrólido para infecciones por grampositivos. Puede empeorar MG. Usar con precaución."
  },
  {
    id: 10,
    nombre: "Azitromicina",
    nombresAlternativos: ["Zitromax", "Azithral"],
    categoria: "Macrólido",
    nivelRiesgo: "precaucion",
    usoNormal: "Infecciones respiratorias, otitis, algunas infecciones de transmisión sexual.",
    sustitutos: ["Amoxicilina/clavulánico", "Doxiciclina", "Cefalosporinas. Consultar con el médico."],
    descripcion: "Antibiótico macrólido. Puede empeorar MG. Usar con precaución si no hay alternativa."
  },
  {
    id: 11,
    nombre: "Claritromicina",
    nombresAlternativos: ["Klacid", "Biaxin"],
    categoria: "Macrólido",
    nivelRiesgo: "precaucion",
    usoNormal: "Infecciones respiratorias, Helicobacter pylori, infecciones de piel.",
    sustitutos: ["Amoxicilina/clavulánico", "Doxiciclina", "Metronidazol (en H. pylori). Consultar con el médico."],
    descripcion: "Antibiótico macrólido. Puede empeorar MG. Usar con precaución."
  },
  {
    id: 12,
    nombre: "Gentamicina",
    nombresAlternativos: ["Garamicina", "Gentamicina Braun"],
    categoria: "Aminoglucósido",
    nivelRiesgo: "precaucion",
    usoNormal: "Infecciones graves por bacterias gramnegativas (sepsis, urinarias, etc.).",
    sustitutos: ["Ceftriaxona", "Ciprofloxacino (evitar en MG), meropenem u otros según antibiograma. Siempre bajo criterio médico."],
    descripcion: "Antibiótico para infecciones por gramnegativos. Puede empeorar MG. Usar con precaución solo si no hay alternativa."
  },
  {
    id: 13,
    nombre: "Neomicina",
    nombresAlternativos: [],
    categoria: "Aminoglucósido",
    nivelRiesgo: "precaucion",
    usoNormal: "Preparación intestinal antes de cirugía; a veces uso tópico.",
    sustitutos: ["Eritromicina base o neomicina oral en preparación intestinal (consultar con cirugía/anestesia); alternativas tópicas según indicación."],
    descripcion: "Aminoglucósido. Puede empeorar MG. Usar con precaución."
  },
  {
    id: 14,
    nombre: "Tobramicina",
    nombresAlternativos: ["Tobrex", "Nebcin"],
    categoria: "Aminoglucósido",
    nivelRiesgo: "precaucion",
    usoNormal: "Infecciones graves por gramnegativos; fibrosis quística; gotas oftálmicas.",
    sustitutos: ["Ceftazidima, meropenem (sistémico); colirios alternativos según el oftalmólogo. Consultar con el médico."],
    descripcion: "Aminoglucósido. Puede empeorar MG. Usar con precaución si no hay alternativa."
  },
  {
    id: 15,
    nombre: "Estreptomicina",
    nombresAlternativos: [],
    categoria: "Aminoglucósido",
    nivelRiesgo: "precaucion",
    usoNormal: "Tuberculosis (en combinación), brucelosis.",
    sustitutos: ["En tuberculosis: regímenes sin aminoglucósidos cuando sea posible; el neumólogo valorará. Consultar con el médico."],
    descripcion: "Aminoglucósido. Puede empeorar MG. Usar con precaución."
  },
  {
    id: 16,
    nombre: "Polimixina B",
    nombresAlternativos: [],
    categoria: "Antibiótico",
    nivelRiesgo: "precaucion",
    usoNormal: "Infecciones graves por bacterias multirresistentes (topical o sistémico).",
    sustitutos: ["Según antibiograma: carbapenems, ceftazidima/avibactam, etc. Siempre bajo criterio del médico."],
    descripcion: "Antibiótico. Puede empeorar MG. Usar con precaución."
  },
  {
    id: 17,
    nombre: "Colistina",
    nombresAlternativos: ["Colistimetato"],
    categoria: "Antibiótico",
    nivelRiesgo: "precaucion",
    usoNormal: "Infecciones graves por bacterias multirresistentes (p. ej. Pseudomonas).",
    sustitutos: ["Meropenem, ceftazidima/avibactam u otros según antibiograma. Consultar con el médico."],
    descripcion: "Antibiótico polimixina. Puede empeorar MG. Usar con precaución."
  },
  {
    id: 18,
    nombre: "Corticosteroides",
    nombresAlternativos: ["Prednisona", "Prednisolona", "Metilprednisolona", "Dexametasona", "Cortisona"],
    categoria: "Corticosteroide",
    nivelRiesgo: "vigilar",
    usoNormal: "Tratamiento estándar de MG; también asma, alergias, enfermedades autoinmunes, inflamación.",
    sustitutos: ["En MG suelen ser parte del tratamiento; no sustituir sin indicación del neurólogo. Vigilar empeoramiento las primeras 2 semanas."],
    descripcion: "Son un tratamiento estándar para MG, pero pueden causar empeoramiento transitorio en las primeras 2 semanas. Vigilar estrechamente."
  },
  {
    id: 19,
    nombre: "Procainamida",
    nombresAlternativos: ["Pronestyl", "Procanbid"],
    categoria: "Antiarrítmico",
    nivelRiesgo: "precaucion",
    usoNormal: "Arritmias cardíacas (fibrilación auricular, taquicardias).",
    sustitutos: ["Amiodarona", "Flecainida", "Propafenona", "Betabloqueantes (con precaución en MG). El cardiólogo valorará la opción más segura."],
    descripcion: "Usada para arritmias cardíacas. Puede empeorar MG. Usar con precaución."
  },
  {
    id: 20,
    nombre: "Desferrioxamina",
    nombresAlternativos: ["Desferal"],
    categoria: "Quelante",
    nivelRiesgo: "precaucion",
    usoNormal: "Hemocromatosis, sobrecarga de hierro, intoxicación por hierro.",
    sustitutos: ["Deferasirox", "deferiprona (quelantes orales). El hematólogo valorará según el caso."],
    descripcion: "Agente quelante para hemocromatosis. Puede empeorar MG. Usar con precaución."
  },
  {
    id: 21,
    nombre: "Bloqueadores beta",
    nombresAlternativos: ["Propranolol", "Atenolol", "Metoprolol", "Bisoprolol", "Nadolol", "Nebivolol"],
    categoria: "Cardiovascular",
    nivelRiesgo: "precaucion",
    usoNormal: "Hipertensión, cardiopatía, migraña, temblor, ansiedad.",
    sustitutos: ["IECAs (enalapril, ramipril)", "ARA-II (losartán)", "Bloqueantes de canales de calcio (con precaución en MG)", "Diuréticos. Para migraña: topiramato, etc. Consultar con el médico."],
    descripcion: "Usados en hipertensión, cardiopatía y migraña. Potencialmente peligrosos en MG. Pueden empeorar la debilidad. Usar con precaución."
  },
  {
    id: 22,
    nombre: "Estatinas",
    nombresAlternativos: ["Atorvastatina", "Pravastatina", "Rosuvastatina", "Simvastatina", "Lovastatina", "Crestor", "Lipitor", "Zocor"],
    categoria: "Hipolipemiante",
    nivelRiesgo: "precaucion",
    usoNormal: "Reducir colesterol y riesgo cardiovascular.",
    sustitutos: ["Ezetimiba", "Fibratos", "Resinas (colestiramina)", "PCSK9 (evolocumab, alirocumab). Si se necesita estatina, a la dosis más baja; consultar con el médico."],
    descripcion: "Para reducir colesterol. Pueden empeorar o precipitar MG. Usar con precaución si están indicadas, a la dosis más baja necesaria."
  },
  {
    id: 23,
    nombre: "Contraste yodado radiológico",
    nombresAlternativos: ["Medios de contraste iodados"],
    categoria: "Diagnóstico",
    nivelRiesgo: "precaucion",
    usoNormal: "Pruebas de imagen (TAC, angiografías, etc.) para visualizar estructuras.",
    sustitutos: ["RM sin contraste cuando sea posible; si se necesita contraste, usar con precaución e informar al radiólogo del diagnóstico de MG."],
    descripcion: "Informes antiguos documentan aumento de debilidad en MG; los contrastes modernos parecen más seguros. Usar con precaución y vigilar empeoramiento."
  },
  {
    id: 24,
    nombre: "Cloroquina",
    nombresAlternativos: ["Aralen"],
    categoria: "Antipalúdico/Antirreumático",
    nivelRiesgo: "precaucion",
    usoNormal: "Malaria, infecciones por amebas, lupus.",
    sustitutos: ["Para malaria: atovacuona/proguanil, mefloquina, etc. Para lupus/artritis: metotrexato, hidroxicloroquina (también con precaución en MG). Consultar con el médico."],
    descripcion: "Usada para malaria e infecciones por amebas. Puede empeorar o precipitar MG. Usar con precaución."
  },
  {
    id: 25,
    nombre: "Hidroxicloroquina",
    nombresAlternativos: ["Plaquenil", "Dolquine"],
    categoria: "Antipalúdico/Antirreumático",
    nivelRiesgo: "precaucion",
    usoNormal: "Malaria, artritis reumatoide, lupus.",
    sustitutos: ["Para artritis/lupus: metotrexato, sulfasalazina, otros DMARDs. El reumatólogo valorará; si es imprescindible hidroxicloroquina, usar con precaución."],
    descripcion: "Usada para malaria, artritis reumatoide y lupus. Puede empeorar o precipitar MG. Usar con precaución."
  },
  {
    id: 26,
    nombre: "Bloqueadores de canales de calcio",
    nombresAlternativos: ["Verapamilo", "Diltiazem", "Nifedipino", "Amlodipino", "Adalat", "Cardizem"],
    categoria: "Cardiovascular",
    nivelRiesgo: "precaucion",
    usoNormal: "Hipertensión, angina, arritmias (verapamilo, diltiazem).",
    sustitutos: ["IECAs", "ARA-II", "Diuréticos", "Alfa-bloqueantes. El médico valorará según cardiopatía e hipertensión."],
    descripcion: "Usados en hipertensión y cardiopatía. Pueden afectar la unión neuromuscular. Usar con precaución."
  },
  {
    id: 27,
    nombre: "Inhibidores del punto de control inmunitario",
    nombresAlternativos: ["Pembrolizumab", "Nivolumab", "Ipilimumab", "Atezolizumab", "Avelumab", "Durvalumab", "Keytruda", "Opdivo", "Yervoy", "Tecentriq", "Bavencio", "Imfinzi"],
    categoria: "Inmunoterapia (cáncer)",
    nivelRiesgo: "vigilar",
    usoNormal: "Tratamiento de ciertos cánceres (melanoma, pulmón, etc.).",
    sustitutos: ["Quimioterapia clásica u otras opciones según el tumor. La decisión debe ser conjunta entre oncólogo y neurólogo; no suspender sin indicación."],
    descripcion: "Inmunoterapia para cáncer. Efecto adverso raro: pueden causar o empeorar MG. El inicio suele ser en 2-12 semanas. Pacientes con MG y cáncer deben hablar con oncólogo y neurólogo. Si hay empeoramiento, contactar al neurólogo y oncólogo de inmediato."
  },
  {
    id: 28,
    nombre: "Relajantes musculares (bloqueantes neuromusculares)",
    nombresAlternativos: ["Vecuronio", "Rocuronio", "Succinilcolina", "Cisatracurio", "Atracurio"],
    categoria: "Anestesia",
    nivelRiesgo: "precaucion",
    usoNormal: "Relajación muscular durante cirugía y anestesia general.",
    sustitutos: ["El anestesista puede usar dosis más bajas, monitorización neuromuscular y antagonistas; es imprescindible informar siempre del diagnóstico de MG antes de cualquier intervención."],
    descripcion: "Usados en anestesia. Pueden prolongar el bloqueo neuromuscular en MG. Informar siempre al anestesista del diagnóstico de MG."
  },
  {
    id: 29,
    nombre: "Lidocaína (en altas dosis IV)",
    nombresAlternativos: ["Xilocaína IV"],
    categoria: "Anestésico local",
    nivelRiesgo: "vigilar",
    usoNormal: "Anestesia local; antiarrítmico en urgencias; infusión en dolor.",
    sustitutos: ["Anestesia local a dosis habituales suele ser segura; en contextos de anestesia/urgencias el médico usará la dosis mínima necesaria. Informar del diagnóstico de MG."],
    descripcion: "En dosis altas por vía intravenosa puede afectar la transmisión neuromuscular. Usar con precaución en contextos de anestesia."
  },
  {
    id: 30,
    nombre: "Litio",
    nombresAlternativos: ["Carbonato de litio", "Plenur", "Priadel"],
    categoria: "Estabilizador del ánimo",
    nivelRiesgo: "precaucion",
    usoNormal: "Trastorno bipolar, depresión resistente.",
    sustitutos: ["Valproato", "Lamotrigina", "Carbamazepina", "Antipsicóticos atípicos. El psiquiatra valorará; si se mantiene litio, vigilar fuerza y síntomas de MG."],
    descripcion: "Algunos informes de empeoramiento de debilidad en MG. Usar con precaución y vigilar síntomas."
  },
  {
    id: 31,
    nombre: "Morfina y opioides",
    nombresAlternativos: ["Morfina", "Fentanilo", "Tramadol", "Codeína", "Oxicodona", "Metadona", "Buprenorfina", "OxyContin", "Durogesic"],
    categoria: "Analgésico opioide",
    nivelRiesgo: "precaucion",
    usoNormal: "Dolor moderado a intenso; analgesia postoperatoria.",
    sustitutos: ["Paracetamol", "Antiinflamatorios no esteroideos (ibuprofeno, naproxeno) a dosis habituales. Para dolor intenso el médico valorará la dosis mínima eficaz de opioide y vigilancia respiratoria."],
    descripcion: "Pueden causar depresión respiratoria, que en pacientes con MG puede ser especialmente peligrosa. Usar con precaución, a la dosis mínima necesaria y con vigilancia; informar siempre del diagnóstico de MG."
  },
  {
    id: 32,
    nombre: "Barbitúricos",
    nombresAlternativos: ["Fenobarbital", "Tiopental", "Pentobarbital", "Luminal", "Tiopental sódico"],
    categoria: "Sedante / Antiepiléptico",
    nivelRiesgo: "precaucion",
    usoNormal: "Epilepsia, sedación, anestesia, insomnio (en desuso).",
    sustitutos: ["En epilepsia: levetiracetam, lamotrigina, valproato, carbamazepina (valorar con neurólogo). Para sedación: alternativas según indicación. Consultar siempre con el médico."],
    descripcion: "Deprimen el sistema nervioso central y pueden afectar la función respiratoria y la transmisión neuromuscular. Usar con precaución en MG y vigilar síntomas."
  }
];

/**
 * Medicamentos que generalmente se consideran seguros en Miastenia Gravis (riesgo bajo).
 * Lista orientativa: siempre consulte con su médico. Basado en guías y fuentes como MGFA y literatura.
 */
const MEDICAMENTOS_SEGUROS = [
  { categoria: "Analgésicos y antitérmicos", nombres: ["Paracetamol (acetaminofeno)"], notas: "Analgésico y antitérmico de primera elección en MG a dosis habituales." },
  { categoria: "Antiinflamatorios no esteroideos (AINEs)", nombres: ["Ibuprofeno", "Naproxeno", "Diclofenaco", "Ácido acetilsalicílico"], notas: "Suelen usarse sin problemas a dosis habituales. En tratamientos prolongados o dosis altas, consulte con su médico." },
  { categoria: "Antibióticos – Penicilinas", nombres: ["Amoxicilina", "Ampicilina", "Penicilina V", "Amoxicilina con ácido clavulánico (Augmentine)"], notas: "Considerados de riesgo bajo en MG. Son alternativas habituales a fluoroquinolonas y macrólidos." },
  { categoria: "Antibióticos – Cefalosporinas", nombres: ["Cefalexina", "Cefuroxima", "Ceftriaxona", "Cefixima", "Cefaclor"], notas: "Generalmente seguros en MG. Opción frecuente para infecciones bacterianas." },
  { categoria: "Otros antibióticos", nombres: ["Vancomicina", "Cloranfenicol", "Metronidazol"], notas: "No se asocian típicamente a empeoramiento de MG; usar según indicación médica." },
  { categoria: "Antihipertensivos (ejemplos)", nombres: ["Enalapril", "Ramipril", "Losartán", "Valsartán", "Amlodipino (con precaución en algunas guías)", "Hidroclorotiazida"], notas: "IECAs, ARA-II y diuréticos suelen ser opciones preferidas frente a betabloqueantes. Siempre bajo criterio del médico." },
  { categoria: "Otros", nombres: ["Omeprazol y otros inhibidores de la bomba de protones", "Laxantes no magnésicos (plantago, lactulosa)", "Antihistamínicos (loratadina, cetirizina) a dosis habituales"], notas: "Uso habitual en muchos pacientes con MG. Ante dudas, consulte con su neurólogo o médico." }
];
