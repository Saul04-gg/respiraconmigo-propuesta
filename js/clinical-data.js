// Contenidos editoriales definitivos basados en el Plan Maestro
// MedicAer Canarias · Clínica Respira Conmigo

window.CLINICAL_PAGES = {
  "/fisioterapia-respiratoria-tenerife": {
    eyebrow: "Clínica Respira Conmigo · Tenerife",
    title: "Fisioterapia Respiratoria en Tenerife",
    quote: "Valoramos antes de tratar.",
    lead: "La fisioterapia respiratoria puede ayudarte a manejar secreciones, mejorar la movilidad torácica, entrenar la musculatura respiratoria y recuperar capacidad funcional. La primera consulta permite conocer tus síntomas, antecedentes y objetivos.",
    ctaLabel: "Solicitar valoración",
    ctaMode: "cita",
    image: "assets/clinic/sala-tratamiento-1.jpg",
    imageAlt: "Sala de tratamiento de fisioterapia respiratoria en Clínica Respira Conmigo",
    colLeftTitle: "Qué incluye una valoración respiratoria",
    colLeftItems: [
      "Revisión detallada de síntomas, antecedentes médicos, tratamientos actuales y objetivos del paciente.",
      "Valoración del patrón respiratorio, frecuencia, trabajo respiratorio y auscultación.",
      "Control de saturación de oxígeno (SpO₂), respuesta al esfuerzo y tolerancia funcional.",
      "Medición de fuerza muscular respiratoria (PIM y PEM) y eficacia de la tos cuando está indicado.",
      "Diseño de un plan individualizado, objetivos claros y reevaluación periódica de la evolución."
    ],
    colRightTitle: "A quién puede ayudar",
    colRightItems: [
      "Bebés, niños y adolescentes con mocos recurrentes, secreciones, bronquiectasias o secuelas de prematuridad.",
      "Adultos con EPOC, asma, bronquiectasias, enfermedad intersticial (EPID) o secuelas tras neumonía u hospitalización.",
      "Personas con dificultad respiratoria nasal, rinitis o sinusitis persistente.",
      "Pacientes en prehabilitación antes de cirugía torácica/abdominal o en recuperación postoperatoria y oncológica.",
      "Deportistas y personas con desacondicionamiento físico o debilidad muscular respiratoria."
    ],
    relatedLinks: [
      { label: "Pediatría y Prematuridad", route: "#/pediatria" },
      { label: "Adultos y Readaptación", route: "#/adultos" },
      { label: "Bronquiectasias", route: "#/bronquiectasias" },
      { label: "Vía Aérea Superior", route: "#/via-aerea-superior" },
      { label: "Musculatura Respiratoria", route: "#/musculatura-respiratoria" },
      { label: "Prehabilitación y Oncología", route: "#/prehabilitacion" }
    ]
  },

  "/pediatria": {
    eyebrow: "Área Pediátrica · Bebés, Niños y Adolescentes",
    title: "Pediatría y Prematuridad",
    quote: "Cada niño respira de una forma diferente.",
    lead: "Atendemos a bebés, niños y adolescentes con necesidades respiratorias, desde dificultades de manejo de secreciones hasta enfermedades crónicas y secuelas de la prematuridad. Adaptamos la valoración y las técnicas a la edad y situación clínica. No todos los niños con mocos o catarros necesitan fisioterapia.",
    ctaLabel: "Pedir cita pediátrica",
    ctaMode: "cita",
    image: "assets/clinic/pediatria-bebes.jpg",
    imageAlt: "Atención de fisioterapia respiratoria pediátrica adaptada a bebés",
    colLeftTitle: "Situaciones que valoramos",
    colLeftItems: [
      "Procesos respiratorios recurrentes y dificultad en el manejo de secreciones.",
      "Tos poco eficaz o fatiga asociada a la respiración.",
      "Bronquiectasias, fibrosis quística y patología neuromuscular infantil.",
      "Secuelas respiratorias de la prematuridad.",
      "Vía aérea superior: congestión nasal persistente y respiración oral."
    ],
    colRightTitle: "Cómo trabajamos con las familias",
    colRightItems: [
      "Valoración adaptada a cada etapa: patrón respiratorio, auscultación, saturación, tos y PIM/PEM cuando proceda.",
      "Técnicas suaves adaptadas a la edad del bebé, niño o adolescente.",
      "Higiene nasal adaptada, nebulización/aerosolterapia y dispositivos espaciadores cuando estén indicados.",
      "Ejercicio terapéutico adaptado en niños mayores.",
      "Educación familiar práctica sobre cuidados en casa y signos para consultar."
    ],
    catalogHint: {
      text: "En MedicAer disponemos de cámaras de inhalación pediátricas Vortex, mascarillas adaptadas, soluciones salinas y pulsioxímetros pediátricos.",
      route: "#/catalogo?cat=via-aerea",
      btn: "Ver dispositivos pediátricos"
    }
  },

  "/adultos": {
    eyebrow: "Área Adultos · Readaptación Funcional",
    title: "Adultos y Readaptación Respiratoria",
    quote: "Valorar para saber qué necesita cada persona.",
    lead: "Atendemos a personas con EPOC, asma, bronquiectasias, enfermedad intersticial, patología neuromuscular y secuelas de hospitalización, entre otras situaciones. Trabajamos el control respiratorio, la movilidad, el manejo de secreciones y la capacidad física según la valoración.",
    ctaLabel: "Solicitar valoración",
    ctaMode: "cita",
    image: "assets/clinic/adultos-caminata.jpg",
    imageAlt: "Readaptación respiratoria y recuperación funcional en adultos",
    colLeftTitle: "Condiciones frecuentes en consulta",
    colLeftItems: [
      "EPOC, asma, bronquiectasias y enfermedades pulmonares intersticiales (EPID).",
      "Secuelas tras neumonía, ingresos hospitalarios o infecciones respiratorias.",
      "Debilidad muscular respiratoria y enfermedades neuromusculares.",
      "Disnea persistente, fatiga y desacondicionamiento físico.",
      "Recuperación tras cirugía torácica, abdominal o cardiaca."
    ],
    colRightTitle: "Pilares del tratamiento individual",
    colRightItems: [
      "Técnicas de aclaramiento mucociliar y control de la tos.",
      "Reeducación del patrón respiratorio, expansión pulmonar y movilidad torácica.",
      "Valoración y entrenamiento de la musculatura respiratoria.",
      "Ejercicio adaptado, progresivo y monitorizado (SpO₂, frecuencia cardiaca, disnea y fatiga).",
      "Educación en autocuidado para recuperar autonomía en el día a día."
    ],
    catalogHint: {
      text: "Consulta en MedicAer dispositivos de entrenamiento respiratorio, OPEP y pulsioximetría orientados tras valoración.",
      route: "#/catalogo",
      btn: "Explorar catálogo MedicAer"
    }
  },

  "/bronquiectasias": {
    eyebrow: "Especialidad Clínica · Manejo de Secreciones",
    title: "Bronquiectasias y Aclaramiento",
    quote: "Respirar mejor también implica manejar mejor las secreciones.",
    lead: "Valoramos la tos, las secreciones, la disnea y la capacidad funcional. Enseñamos técnicas de aclaramiento adaptadas, con dispositivos OPEP cuando estén indicados, y pautas de ejercicio y entrenamiento respiratorio. El objetivo es favorecer la autonomía y el autocuidado, no generar dependencia de la clínica.",
    ctaLabel: "Pedir cita",
    ctaMode: "cita",
    image: "assets/clinic/sala-tratamiento-2.jpg",
    imageAlt: "Sala clínica para enseñanza de técnicas de aclaramiento de secreciones",
    colLeftTitle: "Valoración específica",
    colLeftItems: [
      "Características y localización de las secreciones bronquiales.",
      "Eficacia de la tos, patrón ventilatorio y movilidad de la caja torácica.",
      "Percepción de disnea, tolerancia al esfuerzo y fuerza muscular respiratoria.",
      "Revisión de la técnica inhalatoria y secuencia correcta de medicación/higiene."
    ],
    colRightTitle: "Estrategias y autonomía del paciente",
    colRightItems: [
      "Drenaje autógeno, ELTGOL, ciclo activo de técnicas respiratorias y espiraciones lentas.",
      "Entrenamiento en huffing y tos dirigida eficaz con menor fatiga.",
      "Selección y enseñanza de dispositivos de presión espiratoria positiva oscilante (OPEP: Shaker, Flutter, Acapella) cuando estén indicados.",
      "Integración con ejercicio físico adaptado y entrenamiento muscular respiratorio."
    ],
    catalogHint: {
      text: "¿Tu fisioterapeuta ha indicado un dispositivo OPEP como Shaker o Flow-Ball? Consulta las referencias disponibles.",
      route: "#/catalogo?cat=secreciones",
      btn: "Ver dispositivos OPEP en MedicAer"
    }
  },

  "/via-aerea-superior": {
    eyebrow: "Especialidad Clínica · Nariz y Senos Paranasales",
    title: "Vía Aérea Superior",
    quote: "La respiración empieza antes de llegar al pulmón.",
    lead: "Valoramos dificultades de respiración nasal, secreciones persistentes y problemas asociados a rinitis o sinusitis. Enseñamos higiene nasal y control respiratorio; utilizamos nebulización y otras herramientas complementarias cuando proceda, en coordinación con ORL, Alergología o Neumología.",
    ctaLabel: "Solicitar valoración",
    ctaMode: "cita",
    image: "assets/clinic/pediatria-nebulizaciones.jpg",
    imageAlt: "Tratamiento y cuidados de vía aérea superior y nebulización",
    colLeftTitle: "Motivos frecuentes de consulta",
    colLeftItems: [
      "Rinitis, sinusitis, congestión u obstrucción nasal crónica.",
      "Dificultad para respirar por la nariz durante el día o el descanso nocturno.",
      "Secreciones retronasales persistentes y procesos de repetición.",
      "Intolerancia o incomodidad con mascarilla CPAP por congestión nasal."
    ],
    colRightTitle: "Abordaje clínico",
    colRightItems: [
      "Enseñanza de higiene nasal adaptada a la edad y situación anatómica.",
      "Aerosolterapia y nebulización dirigida a vía aérea superior cuando esté indicada.",
      "Reeducación de la respiración nasal y del patrón respiratorio.",
      "Fotobiomodulación como herramienta complementaria en casos seleccionados tras valoración."
    ],
    catalogHint: {
      text: "Accesorios de higiene nasal marina Quinton, nebulización sinusal PARI LC Sprint Sinus y cámaras espaciadoras.",
      route: "#/catalogo?cat=via-aerea",
      btn: "Ver soluciones para vía aérea"
    }
  },

  "/musculatura-respiratoria": {
    eyebrow: "Evaluación y Entrenamiento · PIM y PEM",
    title: "Musculatura Respiratoria",
    quote: "Medir antes de entrenar.",
    lead: "Medimos la fuerza inspiratoria y espiratoria mediante PIM y PEM cuando está indicado. A partir de los resultados, diseñamos un entrenamiento con cargas individualizadas, progresión y reevaluación. No todos los pacientes necesitan un dispositivo ni la misma intensidad.",
    ctaLabel: "Valorar mi fuerza respiratoria",
    ctaMode: "cita",
    image: "assets/clinic/tecnologia-respiratoria.jpg",
    imageAlt: "Equipamiento de valoración de fuerza muscular respiratoria PIM y PEM",
    showPimPemWidget: true,
    colLeftTitle: "Por qué medimos PIM y PEM",
    colLeftItems: [
      "La PIM (Presión Inspiratoria Máxima) evalúa la fuerza del diafragma y los músculos inspiratorios.",
      "La PEM (Presión Espiratoria Máxima) evalúa la fuerza espiratoria, clave para una tos eficaz.",
      "Permite detectar debilidad real antes de prescribir cargas de entrenamiento.",
      "Facilita reevaluar objetivamente la evolución y ajustar el programa de forma segura."
    ],
    colRightTitle: "Indicaciones posibles",
    colRightItems: [
      "EPOC, bronquiectasias y patología respiratoria crónica con disnea o fatiga.",
      "Enfermedades neuromusculares y tos poco eficaz.",
      "Preparación prequirúrgica (prehabilitación) y recuperación tras cirugía.",
      "Desacondicionamiento tras hospitalización prolongada o mejora del rendimiento deportivo."
    ],
    catalogHint: {
      text: "Conoce los entrenadores inspiratorios POWERbreathe y espiratorios EX1-EMT que orientamos tras la medición PIM/PEM.",
      route: "#/catalogo?cat=musculatura",
      btn: "Ver entrenadores respiratorios"
    }
  },

  "/prehabilitacion": {
    eyebrow: "Cirugía Torácica, Abdominal y Oncología",
    title: "Prehabilitación y Oncología",
    quote: "Preparar antes. Recuperar mejor después.",
    lead: "Acompañamos a personas antes y después de cirugía torácica y durante la recuperación de procesos oncológicos. Valoramos disnea, fuerza respiratoria y capacidad funcional, también ante secuelas respiratorias tras radioterapia, siempre con coordinación médica cuando sea necesaria.",
    ctaLabel: "Solicitar valoración",
    ctaMode: "cita",
    image: "assets/clinic/instalaciones-equipo.jpg",
    imageAlt: "Atención respiratoria prequirúrgica y postoperatoria en Clínica Respira Conmigo",
    colLeftTitle: "Prehabilitación antes de la cirugía",
    colLeftItems: [
      "Optimización del patrón respiratorio y entrenamiento muscular previo (PIM/PEM).",
      "Mejora de la tolerancia al esfuerzo y preparación funcional.",
      "Aprendizaje previo de técnicas de expansión pulmonar, tos protegida y manejo de secreciones.",
      "Trabajo de movilidad torácica y escapular antes de la intervención."
    ],
    colRightTitle: "Postoperatorio y recuperación oncológica",
    colRightItems: [
      "Aplicable según valoración en cirugía torácica, lobectomía, neumonectomía, abdominal, cardiaca o mastectomía.",
      "Recuperación de volumen pulmonar, movilidad torácica/escapular y control de secreciones.",
      "Abordaje de cicatrices, dolor torácico o secuelas respiratorias tras radioterapia.",
      "Ejercicio monitorizado progresivo adaptado al momento clínico del paciente."
    ]
  },

  "/ejercicio-adaptado": {
    eyebrow: "Readaptación Física Monitorizada",
    title: "Ejercicio Adaptado y Monitorizado",
    quote: "No se trata solo de hacer ejercicio. Se trata de saber qué ejercicio necesita cada persona, cuánto y cómo progresarlo.",
    lead: "Ofrecemos ejercicio adaptado a la capacidad de cada persona, con control de síntomas, saturación y frecuencia cardiaca cuando procede. Los programas combinan fuerza, resistencia, educación y estrategias respiratorias. Disponemos de opciones individuales y grupos reducidos, sujetos a valoración previa y disponibilidad.",
    ctaLabel: "Consultar programas",
    ctaMode: "cita",
    image: "assets/clinic/ejercicio-esfuerzo.jpg",
    imageAlt: "Área de ejercicio adaptado y monitorizado en Respira Conmigo",
    colLeftTitle: "Qué monitorizamos en cada sesión",
    colLeftItems: [
      "Saturación de oxígeno (SpO₂) en reposo y durante el esfuerzo.",
      "Frecuencia cardiaca y respuesta cardiovascular al ejercicio.",
      "Escalas de disnea percibida y fatiga muscular.",
      "Tolerancia al esfuerzo y técnica de respiración durante la carga."
    ],
    colRightTitle: "Estructura del programa",
    colRightItems: [
      "Valoración inicial obligatoria para establecer el punto de partida seguro.",
      "Combinación individualizada de fuerza periférica, resistencia aeróbica y control ventilatorio.",
      "Modalidad individual o en grupos reducidos según perfil clínico y disponibilidad.",
      "Reevaluación periódica para ajustar intensidades y fomentar hábitos duraderos."
    ]
  },

  "/fotobiomodulacion": {
    eyebrow: "Recurso Terapéutico Complementario",
    title: "Fotobiomodulación",
    quote: "La tecnología es una herramienta. La valoración clínica sigue siendo lo más importante.",
    lead: "La fotobiomodulación de baja intensidad puede formar parte de un plan terapéutico individualizado en casos seleccionados. Su indicación depende de la valoración clínica, la evidencia disponible y las contraindicaciones. No sustituye el diagnóstico ni el tratamiento médico.",
    ctaLabel: "Consultar indicación",
    ctaMode: "cita",
    image: "assets/clinic/sala-consulta.jpg",
    imageAlt: "Consulta de valoración clínica previa a fotobiomodulación",
    colLeftTitle: "Ámbitos de uso seleccionado tras valoración",
    colLeftItems: [
      "Determinados problemas de vía aérea superior, rinitis y sinusitis.",
      "Cicatrices tras cirugía torácica o intervenciones que afecten al tórax.",
      "Dolor y alteraciones sensitivas tras determinados procesos quirúrgicos.",
      "Procesos dolorosos relacionados con la mecánica respiratoria y recuperación tisular."
    ],
    colRightTitle: "Criterio clínico transparente",
    colRightItems: [
      "Nunca se aplica como solución universal ni como eje único del tratamiento.",
      "Siempre se integra dentro de un razonamiento clínico global tras explorar al paciente.",
      "Se revisan posibles contraindicaciones y coordinación con el especialista médico cuando procede.",
      "Se combina con terapia manual, reeducación respiratoria o ejercicio según objetivos."
    ]
  }
};

window.EDUCATIONAL_RESOURCES = [
  {
    id: "via-aerea-sueno",
    topic: "Vía aérea y sueño",
    title: "Rinitis, congestión nasal y CPAP: por qué la nariz importa",
    excerpt: "La obstrucción nasal dificulta el descanso y puede reducir la tolerancia a la terapia CPAP. Cómo valorar la respiración nasal.",
    routeContext: "#/via-aerea-superior",
    body: [
      "La nariz es la puerta de entrada natural del aire: lo filtra, lo calienta y lo humidifica antes de llegar a los pulmones. Cuando existe rinitis, congestión persistente o respiración oral habitual, el sueño se fragmenta y la adaptación a dispositivos como la CPAP se vuelve mucho más incómoda.",
      "Antes de modificar presiones o abandonar el tratamiento, conviene valorar la permeabilidad nasal, revisar la técnica de higiene nasal y comprobar el tipo de mascarilla y humidificación en coordinación con tu equipo médico."
    ]
  },
  {
    id: "lavado-nasal",
    topic: "Higiene nasal",
    title: "Lavado nasal: cuándo puede ayudar y cómo hacerlo correctamente",
    excerpt: "Criterios prácticos para realizar lavados nasales sin irritación en bebés, niños y adultos.",
    routeContext: "#/pediatria",
    body: [
      "El lavado nasal ayuda a arrastrar mucosidad, alérgenos y partículas irritantes, mejorando el confort respiratorio. Sin embargo, no todas las edades ni todas las situaciones requieren la misma presión ni la misma solución (isotónica frente a hipertónica).",
      "En consulta enseñamos a familias y adultos cómo posicionarse, qué volumen emplear y cuándo es preferible evitar lavados excesivos si existe inflamación aguda o molestia ótica."
    ]
  },
  {
    id: "sinusitis-fisio",
    topic: "Vía aérea superior",
    title: "Sinusitis y fisioterapia respiratoria: qué puede aportar",
    excerpt: "Cuándo tiene sentido acompañar el tratamiento médico con higiene nasal, nebulización específica y trabajo del patrón respiratorio.",
    routeContext: "#/via-aerea-superior",
    body: [
      "En cuadros de rinosinusitis recurrente o crónica, el manejo coordinado con Otorrinolaringología y Alergología es fundamental. La fisioterapia respiratoria puede aportar educación en drenaje e higiene nasal, técnicas de aerosolterapia dirigida a senos paranasales cuando está indicada y reeducación hacia una respiración nasal funcional."
    ]
  },
  {
    id: "aclaramiento-bronquiectasias",
    topic: "Bronquiectasias",
    title: "Técnicas de aclaramiento en bronquiectasias",
    excerpt: "Del drenaje autógeno al huffing: estrategias para movilizar secreciones favoreciendo tu autonomía diaria.",
    routeContext: "#/bronquiectasias",
    body: [
      "Las personas con bronquiectasias necesitan herramientas eficaces y sostenibles para manejar sus secreciones sin agotarse con accesos continuos de tos. Técnicas como el drenaje autógeno, ELTGOL o el ciclo activo se adaptan a la mecánica de cada pulmón.",
      "El objetivo de la clínica es enseñarte a reconocer tus sensaciones, combinar adecuadamente los tiempos de inhalación, aclaramiento y ejercicio, y utilizar dispositivos OPEP solo cuando aportan un beneficio real."
    ]
  },
  {
    id: "pim-pem",
    topic: "Musculatura respiratoria",
    title: "Qué son PIM y PEM y cuándo tiene sentido entrenar",
    excerpt: "Por qué medir la fuerza inspiratoria y espiratoria antes de iniciar un entrenamiento con carga.",
    routeContext: "#/musculatura-respiratoria",
    body: [
      "La PIM (Presión Inspiratoria Máxima) y la PEM (Presión Espiratoria Máxima) son mediciones sencillas y no invasivas que reflejan la fuerza de la musculatura encargada de inspirar y de generar una tos eficaz.",
      "Medir antes de entrenar evita trabajar a ciegas: permite confirmar si existe debilidad real, calcular la carga inicial de dispositivos como POWERbreathe o EX1-EMT y verificar objetivamente la mejoría tras unas semanas."
    ]
  },
  {
    id: "pediatria-bebes",
    topic: "Pediatría",
    title: "Fisioterapia respiratoria en bebés y prehabilitación quirúrgica",
    excerpt: "Cuándo está indicada la fisioterapia respiratoria infantil y qué aporta prepararse antes de una cirugía torácica o abdominal.",
    routeContext: "#/pediatria",
    body: [
      "En pediatría, la primera regla es la prudencia clínica: no todo catarro necesita fisioterapia. Cuando hay acúmulo de secreciones que dificulta el descanso o la alimentación, antecedentes de prematuridad o patología crónica, valoramos al bebé en un entorno tranquilo junto a su familia.",
      "Del mismo modo, en adultos que afrontan una cirugía torácica o abdominal, unas pocas sesiones de prehabilitación antes de la operación mejoran la fuerza muscular, el control del patrón respiratorio y la recuperación posterior."
    ]
  }
];

window.FAQS_DATA = [
  {
    q: "¿Necesito derivación médica?",
    a: "No siempre. Depende del motivo de consulta y de la situación clínica. Si durante la valoración detectamos que es necesaria una valoración médica o de otro profesional, lo indicaremos y coordinaremos."
  },
  {
    q: "¿Qué ocurre en la primera valoración?",
    a: "Revisamos síntomas, antecedentes, tratamientos y necesidades. Según el caso podemos valorar patrón respiratorio, auscultación, saturación, tos, musculatura respiratoria (PIM/PEM), tolerancia al esfuerzo y capacidad funcional."
  },
  {
    q: "¿La fisioterapia respiratoria es solo para enfermedad pulmonar?",
    a: "No. También puede estar indicada en vía aérea superior, debilidad muscular respiratoria, preparación o recuperación de cirugía, desacondicionamiento o dificultades relacionadas con el ejercicio."
  },
  {
    q: "¿Se puede hacer fisioterapia respiratoria en bebés?",
    a: "Sí, cuando existe indicación clínica. La valoración y las técnicas se adaptan a la edad, al momento clínico y a la comodidad del bebé y su familia. No todos los niños con mocos o catarros necesitan tratamiento."
  },
  {
    q: "¿Qué son PIM y PEM?",
    a: "Son medidas de fuerza muscular inspiratoria y espiratoria que ayudan a valorar objetivamente si existe debilidad y si puede estar indicado un entrenamiento específico con cargas individualizadas."
  },
  {
    q: "¿Cuántas sesiones necesitaré?",
    a: "No existe un número estándar. Depende del problema, los objetivos y la respuesta al tratamiento. Tras la primera valoración podemos orientarte sobre la frecuencia más adecuada, favoreciendo siempre tu autonomía."
  },
  {
    q: "¿El ejercicio está controlado?",
    a: "Sí. Cuando se incorpora ejercicio terapéutico o readaptación, se adapta a cada persona y puede monitorizarse mediante saturación de oxígeno (SpO₂), frecuencia cardiaca, disnea, fatiga y respuesta al esfuerzo."
  },
  {
    q: "¿Puedo comprar directamente un dispositivo de MedicAer en la web?",
    a: "Puedes explorar las referencias y sus características. Para confirmar disponibilidad y gestionar tu consulta, contacta con MedicAer. Cuando un dispositivo requiere orientación o adaptación, recomendamos solicitar asesoramiento antes de elegir."
  }
];

// No se publican testimonios sin una fuente comprobable.
window.REVIEWS_DATA = [];

window.CLINIC_GALLERY = [
  {
    src: "assets/clinic/sala-consulta.jpg",
    title: "Sala de Valoración Clínica",
    caption: "Exploración inicial, historia clínica, auscultación y valoración funcional."
  },
  {
    src: "assets/clinic/sala-tratamiento-1.jpg",
    title: "Salas de Tratamiento Individual",
    caption: "Espacios luminosos y tranquilos para técnicas respiratorias personalizadas."
  },
  {
    src: "assets/clinic/gimnasio-readaptacion.jpg",
    title: "Gimnasio y Readaptación al Esfuerzo",
    caption: "Zona equipada para fuerza, resistencia y ejercicio adaptado monitorizado."
  },
  {
    src: "assets/clinic/pediatria-soplar.jpg",
    title: "Atención Pediátrica Adaptada",
    caption: "Trabajo respetuoso adaptado a bebés, niños y adolescentes junto a sus familias."
  },
  {
    src: "assets/clinic/tecnologia-respiratoria.jpg",
    title: "Tecnología de Apoyo Clínico",
    caption: "Equipos de medición PIM/PEM, pulsioximetría y soporte terapéutico."
  },
  {
    src: "assets/clinic/sala-tratamiento-2.jpg",
    title: "Educación y Autocuidado",
    caption: "Enseñanza práctica de dispositivos de inhalación, OPEP y manejo en domicilio."
  },
  {
    src: "assets/clinic/instalaciones-equipo.jpg",
    title: "Instalaciones en Santa Cruz",
    caption: "C/ Pérez de Rozas, 34, con plaza de aparcamiento reservada para pacientes."
  },
  {
    src: "assets/clinic/pediatria-prematuros.jpg",
    title: "Seguimiento en Prematuridad",
    caption: "Valoración específica y acompañamiento familiar desde los primeros meses."
  }
];

