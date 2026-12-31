// Trilingual content for Mohammad Esmail's academic research portfolio.
// UI strings are language-keyed (en / ar / pt); structured data carries
// _en / _ar / _pt fields. Arabic is RTL; English and Portuguese are LTR.
//
// Positioning note (accuracy): Mohammad is a "Prospective Master's Researcher"
// — seeking admission to a Master's research programme, NOT currently enrolled
// and NOT holding a Master's degree. Never claim otherwise.

export const LANGS = ['en', 'ar', 'pt'];

export const ui = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      expertise: "Skills",
      research: "Research",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      certifications: "Certifications",
      contact: "Contact",
      menu: "Menu"
    },
    hero: {
      tagline: "Embedded AI & IoT Engineer · Prospective Master's Researcher",
      subline: "20+ years in software engineering — 10+ in embedded systems, IoT and system integration. My research interests focus on Federated Learning, TinyML and Edge AI — privacy-preserving intelligence for resource-constrained IoT devices.",
      available: "Seeking a Master's research opportunity",
      ctaResearch: "View research",
      ctaContact: "Contact me",
      ctaProjects: "View projects",
      ctaCV: "Download academic CV",
      stats: [
        { value: "20+", label: "Years in engineering" },
        { value: "10+", label: "In embedded systems" },
        { value: "Edge AI", label: "Research focus" },
        { value: "MSc", label: "Research applicant" }
      ]
    },
    about: {
      label: "01 — About",
      title: "From embedded systems to on-device intelligence.",
      p1: "I am an embedded software and IoT engineer with over 20 years of professional experience across firmware, embedded systems, IoT, system integration and backend development — from low-level C/C++ on STM32 and ESP32 microcontrollers to cloud-connected platforms.",
      p2: "I am seeking a Master's research opportunity in Artificial Intelligence, focusing on Federated Learning, TinyML and Edge AI — privacy-preserving, resource-efficient intelligence that runs directly on constrained IoT devices. My goal is to investigate efficient federated anomaly detection for smart buildings, combining distributed learning with practical embedded deployment.",
      factsTitle: "Quick facts",
      factLocation: "Based in",
      factExperience: "Experience",
      factStatus: "Status",
      statusValue: "Prospective Master's Researcher"
    },
    expertise: {
      label: "02 — Skills",
      title: "Technical skills",
      subtitle: "Shown only where supported by real experience or project evidence — tools proposed for future research are labelled as such in the research section."
    },
    research: {
      label: "03 — Research",
      title: "Research profile",
      intro: "I am seeking a Master's research opportunity in Federated Learning, TinyML and Edge AI. My proposed research investigates how resource-constrained IoT edge devices can collaboratively detect abnormal conditions in smart buildings without sharing their raw sensor data.",
      proposalLabel: "Proposed research title",
      proposalTitle: "Federated TinyML for Privacy-Preserving Anomaly Detection in Smart Buildings",
      proposalDesc: "A proposed Master's research direction combining Federated Learning, TinyML and ESP32-class microcontrollers for privacy-preserving, low-latency anomaly detection in smart buildings.",
      interestsLabel: "Research interests",
      backgroundLabel: "Background & motivation",
      problemLabel: "Problem statement",
      objectivesLabel: "Research objectives",
      questionsLabel: "Research questions",
      questionsNote: "Proposed research questions — not completed findings.",
      methodologyLabel: "Proposed methodology",
      contributionsLabel: "Expected contributions",
      techLabel: "Research technologies",
      statusLabel: "Current project status",
      proposedTag: "Proposed",
      implementedTag: "Implemented",
      plannedTag: "Planned"
    },
    experience: {
      label: "04 — Experience",
      title: "Professional experience",
      earlierLabel: "Earlier experience",
      present: "Present"
    },
    projects: {
      label: "05 — Research projects",
      title: "Research & engineering projects",
      subtitle: "Public repositories. Implemented work and planned research are clearly distinguished; simulation results are not presented as real-world measurements.",
      primaryLabel: "Primary research project"
    },
    education: {
      label: "06 — Education",
      title: "Academic background",
      certsLabel: "Certifications"
    },
    certifications: {
      label: "07 — Certifications",
      title: "Certifications"
    },
    contact: {
      label: "08 — Contact",
      title: "Open to Master's supervision & research collaboration.",
      subtitle: "I am currently seeking a Master's research opportunity in Federated Learning, TinyML and Edge AI. I welcome discussions with academic supervisors and research groups working on distributed intelligence, IoT, embedded AI and privacy-preserving machine learning."
    },
    footer: {
      rights: "© 2026 Mohammad Esmail. All rights reserved.",
      rightsSuffix: "All rights reserved."
    }
  },

  ar: {
    nav: {
      home: "الرئيسية",
      about: "نبذة",
      expertise: "المهارات",
      research: "البحث",
      experience: "الخبرة",
      projects: "المشاريع",
      education: "التعليم",
      certifications: "الشهادات",
      contact: "تواصل",
      menu: "القائمة"
    },
    hero: {
      tagline: "مهندس ذكاء اصطناعي مدمج وإنترنت الأشياء · باحث ماجستير مُرتقَب",
      subline: "20+ عام في هندسة البرمجيات — 10+ في الأنظمة المدمجة وإنترنت الأشياء وتكامل الأنظمة. تتركّز اهتماماتي البحثية في التعلّم الفيدرالي و TinyML وذكاء الحافة — ذكاء يصون الخصوصية للأجهزة المحدودة الموارد.",
      available: "أبحث عن فرصة بحثية لدرجة الماجستير",
      ctaResearch: "عرض البحث",
      ctaContact: "تواصل معي",
      ctaProjects: "عرض المشاريع",
      ctaCV: "تحميل السيرة الأكاديمية",
      stats: [
        { value: "+20", label: "عاماً في الهندسة" },
        { value: "+10", label: "في الأنظمة المدمجة" },
        { value: "ذكاء الحافة", label: "محور البحث" },
        { value: "ماجستير", label: "متقدّم للبحث" }
      ]
    },
    about: {
      label: "01 — نبذة",
      title: "من الأنظمة المدمجة إلى الذكاء على الجهاز.",
      p1: "مهندس برمجيات مدمجة وإنترنت الأشياء بخبرة تتجاوز 20 عاماً في البرمجيات الثابتة والأنظمة المدمجة وإنترنت الأشياء وتكامل الأنظمة وتطوير الخوادم — من لغة C/C++ منخفضة المستوى على متحكمات STM32 و ESP32 إلى المنصات المتصلة بالسحابة.",
      p2: "أسعى للحصول على فرصة بحثية لدرجة الماجستير في الذكاء الاصطناعي، مع التركيز على التعلّم الفيدرالي و TinyML وذكاء الحافة — ذكاء يصون الخصوصية وكفؤ في الموارد يعمل مباشرةً على أجهزة إنترنت الأشياء المحدودة. هدفي دراسة كشف الشذوذ الفيدرالي الكفؤ في المباني الذكية، بالجمع بين التعلّم الموزّع والنشر العملي على الأنظمة المدمجة.",
      factsTitle: "معلومات سريعة",
      factLocation: "المقر",
      factExperience: "الخبرة",
      factStatus: "الحالة",
      statusValue: "باحث ماجستير مُرتقَب"
    },
    expertise: {
      label: "02 — المهارات",
      title: "المهارات التقنية",
      subtitle: "تُعرض فقط حيث تدعمها خبرة فعلية أو دليل من مشروع — أما الأدوات المقترحة للبحث المستقبلي فتُوسم بذلك في قسم البحث."
    },
    research: {
      label: "03 — البحث",
      title: "الملف البحثي",
      intro: "أبحث عن فرصة بحثية لدرجة الماجستير في التعلّم الفيدرالي و TinyML وذكاء الحافة. يدرس بحثي المقترح كيف يمكن لأجهزة إنترنت الأشياء المحدودة الموارد أن تكتشف الحالات الشاذة في المباني الذكية بشكل تعاوني دون مشاركة بياناتها الخام.",
      proposalLabel: "عنوان البحث المقترح",
      proposalTitle: "TinyML الفيدرالي لكشف الشذوذ الصائن للخصوصية في المباني الذكية",
      proposalDesc: "اتجاه بحثي مقترح لدرجة الماجستير يجمع بين التعلّم الفيدرالي و TinyML ومتحكمات من فئة ESP32 لكشف شذوذ منخفض الكمون يصون الخصوصية في المباني الذكية.",
      interestsLabel: "الاهتمامات البحثية",
      backgroundLabel: "الخلفية والدافع",
      problemLabel: "صياغة المشكلة",
      objectivesLabel: "أهداف البحث",
      questionsLabel: "أسئلة البحث",
      questionsNote: "أسئلة بحثية مقترحة — وليست نتائج مكتملة.",
      methodologyLabel: "المنهجية المقترحة",
      contributionsLabel: "الإسهامات المتوقعة",
      techLabel: "تقنيات البحث",
      statusLabel: "حالة المشروع الحالية",
      proposedTag: "مقترح",
      implementedTag: "مُنفَّذ",
      plannedTag: "مخطَّط"
    },
    experience: {
      label: "04 — الخبرة",
      title: "الخبرة المهنية",
      earlierLabel: "خبرات سابقة",
      present: "الآن"
    },
    projects: {
      label: "05 — مشاريع بحثية",
      title: "مشاريع بحثية وهندسية",
      subtitle: "مستودعات عامة. يُميَّز بوضوح بين العمل المُنفَّذ والبحث المخطَّط؛ ولا تُقدَّم نتائج المحاكاة على أنها قياسات واقعية.",
      primaryLabel: "المشروع البحثي الأساسي"
    },
    education: {
      label: "06 — التعليم",
      title: "الخلفية الأكاديمية",
      certsLabel: "الشهادات المهنية"
    },
    certifications: {
      label: "07 — الشهادات",
      title: "الشهادات المهنية"
    },
    contact: {
      label: "08 — تواصل",
      title: "منفتح على إشراف الماجستير والتعاون البحثي.",
      subtitle: "أبحث حالياً عن فرصة بحثية لدرجة الماجستير في التعلّم الفيدرالي و TinyML وذكاء الحافة. وأرحّب بالنقاش مع المشرفين الأكاديميين وفرق البحث العاملة في الذكاء الموزّع وإنترنت الأشياء والذكاء المدمج والتعلّم الآلي الصائن للخصوصية."
    },
    footer: {
      rights: "© 2026 محمد إسماعيل. جميع الحقوق محفوظة.",
      rightsSuffix: "جميع الحقوق محفوظة."
    }
  },

  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      expertise: "Competências",
      research: "Pesquisa",
      experience: "Experiência",
      projects: "Projetos",
      education: "Formação",
      certifications: "Certificações",
      contact: "Contato",
      menu: "Menu"
    },
    hero: {
      tagline: "Engenheiro de IA Embarcada e IoT · Futuro Pesquisador de Mestrado",
      subline: "20+ anos em engenharia de software — 10+ em sistemas embarcados, IoT e integração de sistemas. Meus interesses de pesquisa concentram-se em Aprendizado Federado, TinyML e IA de Borda — inteligência que preserva a privacidade em dispositivos IoT com recursos limitados.",
      available: "Em busca de uma oportunidade de pesquisa de mestrado",
      ctaResearch: "Ver pesquisa",
      ctaContact: "Entre em contato",
      ctaProjects: "Ver projetos",
      ctaCV: "Baixar CV acadêmico",
      stats: [
        { value: "20+", label: "Anos em engenharia" },
        { value: "10+", label: "Em sistemas embarcados" },
        { value: "IA de Borda", label: "Foco de pesquisa" },
        { value: "Mestrado", label: "Candidato à pesquisa" }
      ]
    },
    about: {
      label: "01 — Sobre",
      title: "De sistemas embarcados à inteligência diretamente nos dispositivos.",
      p1: "Sou engenheiro de software embarcado e IoT com mais de 20 anos de experiência profissional em firmware, sistemas embarcados, IoT, integração de sistemas e desenvolvimento backend — de C/C++ de baixo nível em microcontroladores STM32 e ESP32 a plataformas conectadas à nuvem.",
      p2: "Busco uma oportunidade de pesquisa de mestrado em Inteligência Artificial, com foco em Aprendizado Federado, TinyML e IA de Borda — inteligência eficiente e que preserva a privacidade, executada diretamente em dispositivos IoT com recursos limitados. Meu objetivo é investigar a detecção federada e eficiente de anomalias em edifícios inteligentes, unindo aprendizado distribuído e implantação embarcada prática.",
      factsTitle: "Em resumo",
      factLocation: "Localização",
      factExperience: "Experiência",
      factStatus: "Situação",
      statusValue: "Futuro Pesquisador de Mestrado"
    },
    expertise: {
      label: "02 — Competências",
      title: "Competências técnicas",
      subtitle: "Exibidas apenas quando sustentadas por experiência real ou evidência de projeto — ferramentas propostas para pesquisa futura são identificadas como tal na seção de pesquisa."
    },
    research: {
      label: "03 — Pesquisa",
      title: "Perfil de pesquisa",
      intro: "Busco uma oportunidade de pesquisa de mestrado em Aprendizado Federado, TinyML e IA de Borda. Minha pesquisa proposta investiga como dispositivos IoT de borda com recursos limitados podem detectar colaborativamente condições anômalas em edifícios inteligentes sem compartilhar seus dados brutos de sensores.",
      proposalLabel: "Título de pesquisa proposto",
      proposalTitle: "TinyML Federado para Detecção de Anomalias com Preservação de Privacidade em Edifícios Inteligentes",
      proposalDesc: "Uma direção de pesquisa de mestrado proposta que combina Aprendizado Federado, TinyML e microcontroladores da classe ESP32 para detecção de anomalias de baixa latência e preservação de privacidade em edifícios inteligentes.",
      interestsLabel: "Interesses de pesquisa",
      backgroundLabel: "Contexto e motivação",
      problemLabel: "Definição do problema",
      objectivesLabel: "Objetivos da pesquisa",
      questionsLabel: "Questões de pesquisa",
      questionsNote: "Questões de pesquisa propostas — não são resultados concluídos.",
      methodologyLabel: "Metodologia proposta",
      contributionsLabel: "Contribuições esperadas",
      techLabel: "Tecnologias de pesquisa",
      statusLabel: "Situação atual do projeto",
      proposedTag: "Proposto",
      implementedTag: "Implementado",
      plannedTag: "Planejado"
    },
    experience: {
      label: "04 — Experiência",
      title: "Experiência profissional",
      earlierLabel: "Experiências anteriores",
      present: "Atual"
    },
    projects: {
      label: "05 — Projetos de pesquisa",
      title: "Projetos de pesquisa e engenharia",
      subtitle: "Repositórios públicos. O trabalho implementado e a pesquisa planejada são claramente distinguidos; resultados de simulação não são apresentados como medições reais.",
      primaryLabel: "Projeto de pesquisa principal"
    },
    education: {
      label: "06 — Formação",
      title: "Formação acadêmica",
      certsLabel: "Certificações"
    },
    certifications: {
      label: "07 — Certificações",
      title: "Certificações"
    },
    contact: {
      label: "08 — Contato",
      title: "Aberto a orientação de mestrado e colaboração em pesquisa.",
      subtitle: "Busco atualmente uma oportunidade de pesquisa de mestrado em Aprendizado Federado, TinyML e IA de Borda. Tenho interesse em conversar com orientadores acadêmicos e grupos de pesquisa que atuam em inteligência distribuída, IoT, IA embarcada e aprendizado de máquina com preservação de privacidade."
    },
    footer: {
      rights: "© 2026 Mohammad Esmail. Todos os direitos reservados.",
      rightsSuffix: "Todos os direitos reservados."
    }
  }
};

// ---------------------------------------------------------------------------
// Structured research profile (centre-piece of the academic portfolio).
// Rendered by the Research section independently of the database so the full
// proposal is always visible. RQs and methodology are clearly PROPOSED.
// ---------------------------------------------------------------------------
export const researchProfile = {
  en: {
    background:
      "Smart buildings are increasingly instrumented with many resource-constrained IoT sensors. Detecting abnormal conditions — equipment faults, intrusions, abnormal energy use — usually means streaming raw sensor data to the cloud, which raises privacy, bandwidth and latency concerns. Federated Learning combined with TinyML offers an alternative: devices learn collaboratively while their raw data never leaves the building.",
    problem:
      "How can resource-constrained IoT edge devices collaboratively detect abnormal conditions in smart buildings without sharing their raw sensor data, while respecting the memory, computation and energy limits of microcontroller-class hardware?",
    objectives: [
      "Design a federated anomaly-detection framework for smart-building IoT using lightweight neural networks.",
      "Evaluate Federated Averaging (FedAvg) under Non-IID sensor data.",
      "Quantify communication overhead as the number of edge clients grows.",
      "Deploy and validate lightweight models within ESP32-class memory and compute constraints.",
      "Characterise the trade-offs between detection accuracy, model size, latency and communication cost."
    ],
    questions: [
      { id: "RQ1", text: "Can Federated Learning achieve anomaly-detection performance comparable to centralized learning in smart building IoT environments?" },
      { id: "RQ2", text: "How does Non-IID sensor data affect federated anomaly-detection performance?" },
      { id: "RQ3", text: "What is the communication overhead of FedAvg as the number of edge clients increases?" },
      { id: "RQ4", text: "Can lightweight neural networks be deployed within the memory and computational constraints of ESP32-class microcontrollers?" },
      { id: "RQ5", text: "What trade-offs exist between detection accuracy, model size, latency, and communication cost?" }
    ],
    methodology: [
      "Data: real and simulated smart-building sensor streams, partitioned Non-IID across clients.",
      "Models: lightweight autoencoders and tiny neural networks for unsupervised anomaly detection.",
      "Federation: Federated Averaging (FedAvg) with communication-efficiency techniques.",
      "Deployment: quantization and a TinyML runtime (e.g. TFLite Micro) on ESP32, with MQTT over TLS for secure messaging.",
      "Evaluation: detection accuracy (precision / recall / F1, AUROC), model size and memory, inference latency, communication cost and energy."
    ],
    contributions: [
      "An open, reproducible federated TinyML anomaly-detection framework for smart buildings.",
      "An empirical characterisation of Non-IID impact and of communication-versus-accuracy trade-offs on microcontroller-class hardware.",
      "Practical deployment guidelines for privacy-preserving edge AI in buildings."
    ],
    technologies: ["Federated Learning (FedAvg)", "TinyML", "Autoencoders", "Python", "ESP32", "MQTT over TLS", "Edge AI", "Anomaly Detection"],
    status: [
      { state: "implemented", text: "Initial anomaly-detection prototype (Python, Isolation Forest)." },
      { state: "implemented", text: "IoT sensor simulation and Python inference components." },
      { state: "planned", text: "Federated Learning aggregation — designed, not yet implemented." },
      { state: "planned", text: "ESP32 on-device deployment — planned, not yet validated on hardware." }
    ]
  },
  ar: {
    background:
      "تتزايد في المباني الذكية أجهزة استشعار إنترنت الأشياء المحدودة الموارد. وكشف الحالات الشاذة — أعطال المعدّات والاختراقات والاستهلاك غير الطبيعي للطاقة — يعني عادةً إرسال البيانات الخام إلى السحابة، ما يثير مخاوف الخصوصية وعرض النطاق والكمون. ويقدّم الجمع بين التعلّم الفيدرالي و TinyML بديلاً: تتعلّم الأجهزة تعاونياً دون أن تغادر بياناتها الخام المبنى.",
    problem:
      "كيف يمكن لأجهزة إنترنت الأشياء المحدودة الموارد أن تكتشف الحالات الشاذة في المباني الذكية بشكل تعاوني دون مشاركة بياناتها الخام، مع احترام قيود الذاكرة والحوسبة والطاقة لعتاد من فئة المتحكمات الدقيقة؟",
    objectives: [
      "تصميم إطار لكشف الشذوذ الفيدرالي لإنترنت الأشياء في المباني الذكية باستخدام شبكات عصبية خفيفة.",
      "تقييم المتوسط الفيدرالي (FedAvg) في ظل بيانات استشعار غير متطابقة التوزيع (Non-IID).",
      "قياس عبء الاتصال مع تزايد عدد عملاء الحافة.",
      "نشر النماذج الخفيفة والتحقق منها ضمن قيود ذاكرة وحوسبة من فئة ESP32.",
      "توصيف المفاضلات بين دقة الكشف وحجم النموذج والكمون وكلفة الاتصال."
    ],
    questions: [
      { id: "RQ1", text: "هل يمكن للتعلّم الفيدرالي تحقيق أداء كشف شذوذ يضاهي التعلّم المركزي في بيئات إنترنت الأشياء بالمباني الذكية؟" },
      { id: "RQ2", text: "كيف تؤثّر بيانات الاستشعار غير متطابقة التوزيع (Non-IID) في أداء كشف الشذوذ الفيدرالي؟" },
      { id: "RQ3", text: "ما عبء الاتصال في FedAvg مع تزايد عدد عملاء الحافة؟" },
      { id: "RQ4", text: "هل يمكن نشر شبكات عصبية خفيفة ضمن قيود الذاكرة والحوسبة لمتحكمات من فئة ESP32؟" },
      { id: "RQ5", text: "ما المفاضلات القائمة بين دقة الكشف وحجم النموذج والكمون وكلفة الاتصال؟" }
    ],
    methodology: [
      "البيانات: تدفقات استشعار حقيقية ومُحاكاة للمباني الذكية، مُقسَّمة بتوزيع غير متطابق عبر العملاء.",
      "النماذج: مُرمِّزات ذاتية خفيفة وشبكات عصبية صغيرة لكشف الشذوذ دون إشراف.",
      "الاتحاد: المتوسط الفيدرالي (FedAvg) مع تقنيات لكفاءة الاتصال.",
      "النشر: التكميم وزمن تشغيل TinyML (مثل TFLite Micro) على ESP32، مع MQTT عبر TLS للمراسلة الآمنة.",
      "التقييم: دقة الكشف (الدقة/الاستدعاء/F1، AUROC)، وحجم النموذج والذاكرة، وكمون الاستدلال، وكلفة الاتصال والطاقة."
    ],
    contributions: [
      "إطار مفتوح وقابل لإعادة الإنتاج لكشف الشذوذ بـ TinyML الفيدرالي في المباني الذكية.",
      "توصيف تجريبي لأثر البيانات غير متطابقة التوزيع ولمفاضلة الاتصال مقابل الدقة على عتاد من فئة المتحكمات.",
      "إرشادات عملية لنشر ذكاء الحافة الصائن للخصوصية في المباني."
    ],
    technologies: ["التعلّم الفيدرالي (FedAvg)", "TinyML", "المُرمِّزات الذاتية", "Python", "ESP32", "MQTT عبر TLS", "ذكاء الحافة", "كشف الشذوذ"],
    status: [
      { state: "implemented", text: "نموذج أولي لكشف الشذوذ (Python، Isolation Forest)." },
      { state: "implemented", text: "محاكاة أجهزة استشعار إنترنت الأشياء ومكوّنات استدلال بلغة Python." },
      { state: "planned", text: "تجميع التعلّم الفيدرالي — مُصمَّم ولم يُنفَّذ بعد." },
      { state: "planned", text: "النشر على ESP32 — مخطَّط ولم يُتحقَّق منه على العتاد بعد." }
    ]
  },
  pt: {
    background:
      "Edifícios inteligentes são cada vez mais instrumentados com muitos sensores IoT de recursos limitados. Detectar condições anômalas — falhas de equipamento, intrusões, uso anormal de energia — normalmente exige transmitir dados brutos de sensores à nuvem, o que levanta questões de privacidade, largura de banda e latência. O Aprendizado Federado combinado com TinyML oferece uma alternativa: os dispositivos aprendem de forma colaborativa, enquanto seus dados brutos nunca deixam o edifício.",
    problem:
      "Como dispositivos IoT de borda com recursos limitados podem detectar colaborativamente condições anômalas em edifícios inteligentes sem compartilhar seus dados brutos de sensores, respeitando os limites de memória, computação e energia de hardware da classe de microcontroladores?",
    objectives: [
      "Projetar um arcabouço de detecção federada de anomalias para IoT de edifícios inteligentes usando redes neurais leves.",
      "Avaliar o Federated Averaging (FedAvg) sob dados de sensores Não-IID.",
      "Quantificar a sobrecarga de comunicação à medida que cresce o número de clientes de borda.",
      "Implantar e validar modelos leves dentro das restrições de memória e computação da classe ESP32.",
      "Caracterizar os compromissos entre acurácia de detecção, tamanho do modelo, latência e custo de comunicação."
    ],
    questions: [
      { id: "RQ1", text: "O Aprendizado Federado pode alcançar desempenho de detecção de anomalias comparável ao do aprendizado centralizado em ambientes IoT de edifícios inteligentes?" },
      { id: "RQ2", text: "Como os dados de sensores Não-IID afetam o desempenho da detecção federada de anomalias?" },
      { id: "RQ3", text: "Qual é a sobrecarga de comunicação do FedAvg à medida que o número de clientes de borda aumenta?" },
      { id: "RQ4", text: "Redes neurais leves podem ser implantadas dentro das restrições de memória e computação de microcontroladores da classe ESP32?" },
      { id: "RQ5", text: "Quais compromissos existem entre acurácia de detecção, tamanho do modelo, latência e custo de comunicação?" }
    ],
    methodology: [
      "Dados: fluxos de sensores reais e simulados de edifícios inteligentes, particionados de forma Não-IID entre os clientes.",
      "Modelos: autoencoders leves e redes neurais pequenas para detecção de anomalias não supervisionada.",
      "Federação: Federated Averaging (FedAvg) com técnicas de eficiência de comunicação.",
      "Implantação: quantização e um runtime TinyML (por exemplo, TFLite Micro) no ESP32, com MQTT sobre TLS para mensagens seguras.",
      "Avaliação: acurácia de detecção (precisão / revocação / F1, AUROC), tamanho do modelo e memória, latência de inferência, custo de comunicação e energia."
    ],
    contributions: [
      "Um arcabouço aberto e reprodutível de detecção de anomalias com TinyML federado para edifícios inteligentes.",
      "Uma caracterização empírica do impacto de dados Não-IID e dos compromissos entre comunicação e acurácia em hardware da classe de microcontroladores.",
      "Diretrizes práticas de implantação para IA de borda com preservação de privacidade em edifícios."
    ],
    technologies: ["Aprendizado Federado (FedAvg)", "TinyML", "Autoencoders", "Python", "ESP32", "MQTT sobre TLS", "IA de Borda", "Detecção de Anomalias"],
    status: [
      { state: "implemented", text: "Protótipo inicial de detecção de anomalias (Python, Isolation Forest)." },
      { state: "implemented", text: "Simulação de sensores IoT e componentes de inferência em Python." },
      { state: "planned", text: "Agregação de Aprendizado Federado — projetada, ainda não implementada." },
      { state: "planned", text: "Implantação embarcada em ESP32 — planejada, ainda não validada em hardware." }
    ]
  }
};

export const expertise = [
  {
    title_en: "Embedded Systems",
    title_ar: "الأنظمة المدمجة",
    title_pt: "Sistemas Embarcados",
    skills: ["C", "C++", "STM32", "ESP32", "FreeRTOS", "Embedded Software Engineering"]
  },
  {
    title_en: "AI & Research",
    title_ar: "الذكاء الاصطناعي والبحث",
    title_pt: "IA e Pesquisa",
    skills: ["Machine Learning", "Edge AI", "TinyML", "Federated Learning", "Anomaly Detection", "Privacy-Preserving AI"]
  },
  {
    title_en: "IoT & Infrastructure",
    title_ar: "إنترنت الأشياء والبنية التحتية",
    title_pt: "IoT e Infraestrutura",
    skills: ["MQTT", "IoT Systems", "System Integration", "Cloud-Connected Systems"]
  },
  {
    title_en: "Software Engineering",
    title_ar: "هندسة البرمجيات",
    title_pt: "Engenharia de Software",
    skills: ["Python", "Backend Development", "REST APIs", "Django REST Framework"]
  }
];

export const researchInterests = {
  en: ["Federated Learning", "TinyML", "Edge AI", "Embedded Intelligence", "Smart Building IoT", "Privacy-Preserving ML", "Distributed Intelligence", "Anomaly Detection"],
  ar: ["التعلّم الفيدرالي", "TinyML", "ذكاء الحافة", "الذكاء المدمج", "إنترنت الأشياء للمباني الذكية", "تعلّم آلي يصون الخصوصية", "الذكاء الموزّع", "كشف الشذوذ"],
  pt: ["Aprendizado Federado", "TinyML", "IA de Borda", "Inteligência Embarcada", "IoT de Edifícios Inteligentes", "ML com Privacidade", "Inteligência Distribuída", "Detecção de Anomalias"]
};

export const experience = [
  {
    role_en: "Founder & Principal Consultant",
    role_ar: "المؤسِّس والمستشار الرئيسي",
    role_pt: "Fundador e Consultor Principal",
    company: "NGISST (Software & Embedded Systems Consultancy)",
    location: "Selangor, Malaysia",
    period: "Jul 2025 – Present",
    points_en: [
      "Founded an embedded-systems, IoT and full-stack software consultancy, delivering firmware, system integration and cloud-connectivity engagements for SME and enterprise clients.",
      "Developed AI-based intrusion-detection models for smart-grid and IoT infrastructure, improving early threat detection in resource-constrained environments.",
      "Architected a scalable e-commerce backend (Django REST, React, PostgreSQL, Docker) with integrated payments and order management.",
      "Advised clients on legacy-system modernization, including migration paths from VB6 and on-premise architectures to cloud-integrated platforms."
    ],
    points_ar: [
      "تأسيس شركة استشارات في الأنظمة المدمجة وإنترنت الأشياء والبرمجيات الشاملة، وتقديم خدمات البرمجيات الثابتة وتكامل الأنظمة والاتصال السحابي لعملاء من الشركات الصغيرة والمؤسسات.",
      "تطوير نماذج كشف اختراق قائمة على الذكاء الاصطناعي للشبكات الذكية وبنية إنترنت الأشياء، لتحسين الكشف المبكر عن التهديدات في البيئات محدودة الموارد.",
      "تصميم خادم خلفي قابل للتوسّع للتجارة الإلكترونية (Django REST، React، PostgreSQL، Docker) مع مدفوعات مدمجة وإدارة طلبات.",
      "تقديم الاستشارات في تحديث الأنظمة القديمة، بما في ذلك مسارات الترحيل من VB6 والبنى المحلية إلى منصات متكاملة مع السحابة."
    ],
    points_pt: [
      "Fundei uma consultoria de sistemas embarcados, IoT e software full-stack, entregando firmware, integração de sistemas e conectividade em nuvem para clientes PME e corporativos.",
      "Desenvolvi modelos de detecção de intrusão baseados em IA para redes elétricas inteligentes e infraestrutura IoT, melhorando a detecção precoce de ameaças em ambientes de recursos limitados.",
      "Arquitetei um backend de e-commerce escalável (Django REST, React, PostgreSQL, Docker) com pagamentos integrados e gestão de pedidos.",
      "Assessorei clientes na modernização de sistemas legados, incluindo migração de VB6 e arquiteturas on-premise para plataformas integradas à nuvem."
    ]
  },
  {
    role_en: "Senior Embedded Software Engineer",
    role_ar: "مهندس برمجيات مدمجة أول",
    role_pt: "Engenheiro Sênior de Software Embarcado",
    company: "ELQUATOR Holding Berhad (Renewable Energy)",
    location: "Semenyih, Selangor, Malaysia",
    period: "Jan 2023 – Jul 2025",
    points_en: [
      "Designed and optimized embedded firmware for renewable-energy systems on STM32 and ESP32 families.",
      "Built diagnostic and monitoring tools in C/C++ (UART, SPI, I2C) to reduce system downtime.",
      "Enhanced IoT communication (MQTT, Modbus, CAN bus) for reliable distributed data transmission.",
      "Integrated embedded systems with the cloud via secure RESTful and MQTT APIs; performed board bring-up and low-level driver development."
    ],
    points_ar: [
      "تصميم وتحسين البرمجيات الثابتة المدمجة لأنظمة الطاقة المتجددة على عائلات STM32 و ESP32.",
      "بناء أدوات تشخيص ومراقبة بلغة C/C++ (UART، SPI، I2C) لتقليل وقت تعطل النظام.",
      "تحسين اتصالات إنترنت الأشياء (MQTT، Modbus، CAN bus) لنقل بيانات موزّع موثوق.",
      "دمج الأنظمة المدمجة مع السحابة عبر واجهات RESTful و MQTT آمنة؛ وإجراء تشغيل اللوحات وتطوير المُشغّلات منخفضة المستوى."
    ],
    points_pt: [
      "Projetei e otimizei firmware embarcado para sistemas de energia renovável nas famílias STM32 e ESP32.",
      "Desenvolvi ferramentas de diagnóstico e monitoramento em C/C++ (UART, SPI, I2C) para reduzir o tempo de inatividade.",
      "Aprimorei a comunicação IoT (MQTT, Modbus, CAN bus) para transmissão distribuída e confiável de dados.",
      "Integrei sistemas embarcados à nuvem via APIs RESTful e MQTT seguras; realizei bring-up de placas e desenvolvimento de drivers de baixo nível."
    ]
  },
  {
    role_en: "Senior Software Development Engineer",
    role_ar: "مهندس تطوير برمجيات أول",
    role_pt: "Engenheiro Sênior de Desenvolvimento de Software",
    company: "Suria Beam",
    location: "Kuala Lumpur, Malaysia",
    period: "Oct 2018 – Mar 2022",
    points_en: [
      "Optimized performance-critical systems through efficient algorithms and memory management.",
      "Implemented embedded software in C/C++ with a focus on reliability and real-time behavior.",
      "Mentored a team of four in clean code, system design and debugging; built end-to-end links from embedded modules to cloud dashboards (ASP.NET, React, C#)."
    ],
    points_ar: [
      "تحسين أنظمة حرجة الأداء عبر خوارزميات كفؤة وإدارة ذاكرة.",
      "تنفيذ برمجيات مدمجة بلغة C/C++ مع التركيز على الموثوقية والسلوك في الزمن الحقيقي.",
      "إرشاد فريق من أربعة أشخاص في الكود النظيف وتصميم الأنظمة وتنقيح الأخطاء؛ وبناء روابط شاملة من الوحدات المدمجة إلى لوحات السحابة (ASP.NET، React، C#)."
    ],
    points_pt: [
      "Otimizei sistemas críticos de desempenho por meio de algoritmos eficientes e gerenciamento de memória.",
      "Implementei software embarcado em C/C++ com foco em confiabilidade e comportamento em tempo real.",
      "Orientei uma equipe de quatro pessoas em código limpo, projeto de sistemas e depuração; criei integrações ponta a ponta de módulos embarcados a painéis na nuvem (ASP.NET, React, C#)."
    ]
  },
  {
    role_en: "Principal Software Engineer",
    role_ar: "مهندس برمجيات رئيسي",
    role_pt: "Engenheiro de Software Principal",
    company: "NGIS",
    location: "Remote (Saudi Arabia)",
    period: "Jul 2017 – Oct 2018",
    points_en: [
      "Directed development of an enterprise-grade ERP (finance, HR, inventory, operations), improving scalability and automating core workflows.",
      "Led a five-member team through the full SDLC with Agile and CI/CD. (Java, Python, Go, Docker, Kubernetes, Terraform, AWS)"
    ],
    points_ar: [
      "قيادة تطوير نظام تخطيط موارد مؤسسي (مالية، موارد بشرية، مخزون، عمليات)، مع تحسين القابلية للتوسع وأتمتة سير العمل الأساسي.",
      "قيادة فريق من خمسة أعضاء عبر دورة حياة التطوير الكاملة بمنهجية Agile و CI/CD. (Java، Python، Go، Docker، Kubernetes، Terraform، AWS)"
    ],
    points_pt: [
      "Dirigi o desenvolvimento de um ERP corporativo (finanças, RH, estoque, operações), melhorando a escalabilidade e automatizando fluxos essenciais.",
      "Liderei uma equipe de cinco pessoas por todo o ciclo de vida de desenvolvimento com Agile e CI/CD. (Java, Python, Go, Docker, Kubernetes, Terraform, AWS)"
    ]
  },
  {
    role_en: "Development Team Lead",
    role_ar: "قائد فريق التطوير",
    role_pt: "Líder de Equipe de Desenvolvimento",
    company: "Syntronic (Engineering Design)",
    location: "Penang, Malaysia",
    period: "Oct 2016 – Jun 2017",
    points_en: [
      "Managed a cross-functional team of 6–10 delivering enterprise ASP.NET and AngularJS apps.",
      "Improved database performance through query optimization and indexing."
    ],
    points_ar: [
      "إدارة فريق متعدد التخصّصات من 6 إلى 10 أعضاء لتسليم تطبيقات ASP.NET و AngularJS مؤسسية.",
      "تحسين أداء قاعدة البيانات عبر تحسين الاستعلامات والفهرسة."
    ],
    points_pt: [
      "Gerenciei uma equipe multidisciplinar de 6 a 10 pessoas na entrega de aplicações corporativas ASP.NET e AngularJS.",
      "Melhorei o desempenho do banco de dados por meio de otimização de consultas e indexação."
    ]
  },
  {
    role_en: "Senior Software Engineer",
    role_ar: "مهندس برمجيات أول",
    role_pt: "Engenheiro Sênior de Software",
    company: "InfoConnect Sdn Bhd (Insurance)",
    location: "Selangor, Malaysia",
    period: "Oct 2014 – Sep 2016",
    points_en: [
      "Led migration from legacy VB6 desktop apps to cross-platform mobile applications.",
      "Improved query performance through optimized database structures. (VB6, C++, C#, Xamarin, ASP.NET MVC, SQL Server, AWS)"
    ],
    points_ar: [
      "قيادة الترحيل من تطبيقات سطح المكتب القديمة VB6 إلى تطبيقات جوال متعددة المنصات.",
      "تحسين أداء الاستعلامات عبر هياكل قواعد بيانات مُحسّنة. (VB6، C++، C#، Xamarin، ASP.NET MVC، SQL Server، AWS)"
    ],
    points_pt: [
      "Liderei a migração de aplicações desktop legadas em VB6 para aplicativos móveis multiplataforma.",
      "Melhorei o desempenho de consultas por meio de estruturas de banco de dados otimizadas. (VB6, C++, C#, Xamarin, ASP.NET MVC, SQL Server, AWS)"
    ]
  },
  {
    role_en: "Software Consultant",
    role_ar: "مستشار برمجيات",
    role_pt: "Consultor de Software",
    company: "Nova Founders Capital (Fintech)",
    location: "Kuala Lumpur, Malaysia",
    period: "Jun 2013 – Sep 2014",
    points_en: [
      "Built fintech platforms (PHP, Node.js, AngularJS) and created reusable libraries to speed up delivery."
    ],
    points_ar: [
      "بناء منصات تقنية مالية (PHP، Node.js، AngularJS) وإنشاء مكتبات قابلة لإعادة الاستخدام لتسريع التسليم."
    ],
    points_pt: [
      "Construí plataformas fintech (PHP, Node.js, AngularJS) e criei bibliotecas reutilizáveis para acelerar as entregas."
    ]
  }
];

export const earlierExperience = [
  {
    role_en: "Project Management Coordinator",
    role_ar: "منسّق إدارة المشاريع",
    role_pt: "Coordenador de Gestão de Projetos",
    company: "TECHNOLEAD (Total Automation)",
    location: "Damascus, Syria",
    period: "Aug 2007 – Jan 2009"
  },
  {
    role_en: "Programmer",
    role_ar: "مبرمج",
    role_pt: "Programador",
    company: "Al Rasheed for Computers & Industry",
    location: "Damascus, Syria",
    period: "Jul 2004 – Aug 2005"
  }
];

// Featured research & engineering projects — genuine public repositories.
// `status` arrays clearly separate implemented work from planned research.
export const projects = [
  {
    title: "Federated Edge AI",
    role_en: "Research prototype · Edge AI engineer",
    role_ar: "نموذج بحثي أولي · مهندس ذكاء الحافة",
    role_pt: "Protótipo de pesquisa · engenheiro de IA de Borda",
    period: "2024 – Present",
    link: "https://github.com/mesmail/federated-edge-ai",
    tech: ["Python", "Isolation Forest", "FastAPI", "MQTT", "Sensor Simulation"],
    desc_en: "An initial prototype exploring anomaly detection for IoT edge devices using Python, Isolation Forest, FastAPI, MQTT and sensor simulation. The foundation for the proposed federated TinyML research.",
    desc_ar: "نموذج أولي يستكشف كشف الشذوذ لأجهزة إنترنت الأشياء على الحافة باستخدام Python و Isolation Forest و FastAPI و MQTT ومحاكاة الاستشعار. وهو الأساس للبحث المقترح في TinyML الفيدرالي.",
    desc_pt: "Protótipo inicial que explora a detecção de anomalias em dispositivos IoT de borda usando Python, Isolation Forest, FastAPI, MQTT e simulação de sensores. É a base para a pesquisa proposta em TinyML federado.",
    status_en: ["Implemented: initial anomaly-detection prototype", "Implemented: IoT sensor simulation + Python inference", "Planned: Federated Learning (not yet implemented)", "Planned: ESP32 deployment (not yet validated)"],
    status_ar: ["مُنفَّذ: نموذج أولي لكشف الشذوذ", "مُنفَّذ: محاكاة استشعار إنترنت الأشياء + استدلال Python", "مخطَّط: التعلّم الفيدرالي (لم يُنفَّذ بعد)", "مخطَّط: النشر على ESP32 (لم يُتحقَّق منه بعد)"],
    status_pt: ["Implementado: protótipo inicial de detecção de anomalias", "Implementado: simulação de sensores IoT + inferência em Python", "Planejado: Aprendizado Federado (ainda não implementado)", "Planejado: implantação em ESP32 (ainda não validada)"]
  },
  {
    title: "Smart Grid Cybersecurity",
    role_en: "Researcher & AI engineer",
    role_ar: "باحث ومهندس ذكاء اصطناعي",
    role_pt: "Pesquisador e engenheiro de IA",
    period: "2024 – Present",
    link: "",
    tech: ["Python", "Machine Learning", "Feature Selection", "Cybersecurity"],
    desc_en: "AI-based intrusion-detection models for smart grids and IoT systems, aimed at improving early threat detection and infrastructure resilience.",
    desc_ar: "نماذج كشف اختراق قائمة على الذكاء الاصطناعي للشبكات الذكية وأنظمة إنترنت الأشياء، بهدف تحسين الكشف المبكر عن التهديدات ومرونة البنية التحتية.",
    desc_pt: "Modelos de detecção de intrusão baseados em IA para redes elétricas inteligentes e sistemas IoT, visando melhorar a detecção precoce de ameaças e a resiliência da infraestrutura.",
    status_en: ["Research stage: intrusion-detection models (Python, ML).", "Simulation / research — no production deployment claimed."],
    status_ar: ["مرحلة بحثية: نماذج كشف اختراق (Python، تعلّم آلي).", "محاكاة / بحث — دون ادّعاء نشر إنتاجي."],
    status_pt: ["Fase de pesquisa: modelos de detecção de intrusão (Python, ML).", "Simulação / pesquisa — sem implantação em produção."]
  },
  {
    title: "Chiller Efficiency Research",
    role_en: "Research project · modelling & simulation",
    role_ar: "مشروع بحثي · نمذجة ومحاكاة",
    role_pt: "Projeto de pesquisa · modelagem e simulação",
    period: "2024",
    link: "https://github.com/mesmail/NLPIR_paper_chiller_efficiency",
    tech: ["Python", "Modelling", "Simulation", "Load Forecasting"],
    desc_en: "A research-oriented project on chiller efficiency: modelling and simulation for load forecasting and energy-related analysis.",
    desc_ar: "مشروع بحثي حول كفاءة المبرّدات: نمذجة ومحاكاة للتنبؤ بالأحمال والتحليل المرتبط بالطاقة.",
    desc_pt: "Projeto de pesquisa sobre eficiência de chillers: modelagem e simulação para previsão de carga e análise energética.",
    status_en: ["Simulation-based results only — not real-world facility measurements."],
    status_ar: ["نتائج قائمة على المحاكاة فقط — وليست قياسات واقعية من منشأة."],
    status_pt: ["Resultados baseados apenas em simulação — não são medições reais de instalações."]
  },
  {
    title: "E-commerce API",
    role_en: "Full-stack / backend engineer",
    role_ar: "مهندس ويب شامل / خوادم",
    role_pt: "Engenheiro full-stack / backend",
    period: "2023 – 2025",
    link: "https://github.com/mesmail/ecommerceAPI",
    tech: ["Django REST", "Python", "REST APIs", "PostgreSQL"],
    desc_en: "A backend engineering project demonstrating API development and software architecture with the Django REST Framework.",
    desc_ar: "مشروع هندسة خوادم يوضّح تطوير واجهات برمجية ومعمارية برمجيات باستخدام Django REST Framework.",
    desc_pt: "Projeto de engenharia backend que demonstra desenvolvimento de APIs e arquitetura de software com o Django REST Framework.",
    status_en: ["Implemented: REST API backend and software architecture."],
    status_ar: ["مُنفَّذ: خادم خلفي بواجهات REST ومعمارية برمجية."],
    status_pt: ["Implementado: backend de API REST e arquitetura de software."]
  },
  {
    title: "Betmoon — Smart Business Platform",
    role_en: "CTO & System Architect",
    role_ar: "المدير التقني ومهندس النظام",
    role_pt: "CTO e Arquiteto de Sistemas",
    period: "2023 – 2024",
    link: "",
    tech: ["Django", "React", "AWS", "Stripe", "Celery"],
    desc_en: "A cloud SaaS platform integrating payments, invoicing and automation tools to streamline operations for small businesses.",
    desc_ar: "منصّة SaaS سحابية تدمج المدفوعات والفوترة وأدوات الأتمتة لتبسيط عمليات الشركات الصغيرة.",
    desc_pt: "Uma plataforma SaaS em nuvem que integra pagamentos, faturamento e ferramentas de automação para otimizar as operações de pequenas empresas.",
    status_en: ["Implemented: cloud SaaS platform (payments, invoicing, automation)."],
    status_ar: ["مُنفَّذ: منصّة SaaS سحابية (مدفوعات، فوترة، أتمتة)."],
    status_pt: ["Implementado: plataforma SaaS em nuvem (pagamentos, faturamento, automação)."]
  }
];

export const education = [
  {
    degree_en: "BSc, Computer Systems Engineering",
    degree_ar: "بكالوريوس، هندسة أنظمة الحاسوب",
    degree_pt: "Bacharelado em Engenharia de Sistemas de Computação",
    institution: "University of Sunderland, UK",
    detail_en: "Classification: Ordinary / Unclassified. Studied and assessed in English at Mamoun International Center, Damascus. Graduated 2011.",
    detail_ar: "التصنيف: عادي / غير مصنّف. دُرِست وقُيِّمت باللغة الإنجليزية في مركز مأمون الدولي، دمشق. التخرّج 2011.",
    detail_pt: "Classificação: Ordinary / Unclassified (sem menção honrosa). Cursado e avaliado em inglês no Mamoun International Center, Damasco. Concluído em 2011.",
    period: "2008 – 2011"
  },
  {
    degree_en: "Advanced Technician Diploma, Information Processing",
    degree_ar: "دبلوم تقني متقدم، معالجة المعلومات",
    degree_pt: "Diploma Técnico Avançado em Processamento de Informação",
    institution: "City & Guilds (London Institute)",
    detail_en: "",
    detail_ar: "",
    detail_pt: "",
    period: "2000 – 2002"
  }
];

export const certifications = [
  { title: "Career Readiness Mentorship", issuer: "Global Mentorship Initiative", year: "2025" },
  { title: "Master CIW Enterprise Developer", issuer: "Certified Internet Web Professional (via New Horizons)", year: "2004" },
  { title: "CIW Application Developer", issuer: "Fundamentals of CGI using Perl + Dynamic Server Pages", year: "2004" },
  { title: "CIW Object-Oriented Analysis and Design", issuer: "Certified Internet Web Professional", year: "2004" },
  { title: "CIW Web Languages", issuer: "JavaScript & Perl Fundamentals", year: "2004" },
  { title: "Java Programming 275", issuer: "New Horizons Computer Learning Centers", year: "2004" },
  { title: "English — IELTS General Training", issuer: "Overall Band 5.5 (CEFR B2)", year: "2025" }
];

export const contactChannels = [
  { type: "whatsapp", label_en: "WhatsApp", label_ar: "واتساب", label_pt: "WhatsApp", value: "wa.me/601165052660", href: "https://wa.me/601165052660" },
  { type: "email", label_en: "Email", label_ar: "البريد", label_pt: "E-mail", value: "moh.esmail@gmail.com", href: "mailto:moh.esmail@gmail.com" },
  { type: "linkedin", label_en: "LinkedIn", label_ar: "لينكدإن", label_pt: "LinkedIn", value: "in/mohammad-esmail", href: "https://www.linkedin.com/in/mohammad-esmail/" },
  { type: "github", label_en: "GitHub", label_ar: "غيت هب", label_pt: "GitHub", value: "github.com/mesmail", href: "https://github.com/mesmail/" }
];
