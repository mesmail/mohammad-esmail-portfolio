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
      tagline: "Senior Embedded Software Engineer",
      subline: "20+ years in software engineering, specialising in embedded firmware and IoT.",
      available: "Open to relocation with visa sponsorship",
      ctaResearch: "View research",
      ctaContact: "Contact me",
      ctaProjects: "View projects",
      ctaCV: "Download CV",
      stats: [
        { value: "20+", label: "Years in engineering" },
        { value: "8+", label: "In embedded systems" },
        { value: "10", label: "Largest team led" }
      ]
    },
    about: {
      label: "01 — About",
      title: "Senior embedded & IoT engineer.",
      p1: "Senior Embedded Software Engineer with 20+ years in software engineering, specialising in embedded firmware and IoT. Hands-on with C/C++, STM32, ESP32, FreeRTOS, MQTT, Modbus and CAN, from board bring-up to cloud integration.",
      p2: "Has led teams of up to 10 people and mentored developers.",
      factsTitle: "Quick facts",
      factLocation: "Based in",
      factExperience: "Experience",
      factStatus: "Status",
      statusValue: "Open to relocation with visa sponsorship"
    },
    expertise: {
      label: "03 — Skills",
      title: "Technical skills",
      subtitle: "Core technologies used across embedded, IoT and full-stack work."
    },
    research: {
      label: "02 — Research",
      title: "Research interest",
      intro: "Alongside my engineering work, I have a research interest in Federated TinyML for smart-building anomaly detection — how resource-constrained IoT devices can collaboratively detect abnormal conditions without sharing raw sensor data.",
      proposalLabel: "Research proposal & prototype",
      proposalTitle: "Federated TinyML for Smart-Building Anomaly Detection",
      proposalDesc: "A research proposal and early prototype combining Federated Learning, TinyML and ESP32-class microcontrollers for privacy-preserving, low-latency anomaly detection in smart buildings. This is a proposal and prototype, not a published paper.",
      stageNote: "Research proposal and prototype stage — not a published paper.",
      openLine: "Interested in Master's research opportunities.",
      prototypeLabel: "View prototype code",
      viewResearchLabel: "View in research",
      interestsLabel: "Research interests",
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
      label: "05 — Projects",
      title: "Selected projects",
      subtitle: "A selection of engineering and product work.",
      primaryLabel: "Featured project"
    },
    education: {
      label: "06 — Education",
      title: "Education & languages",
      certsLabel: "Certifications",
      languagesLabel: "Languages",
      availableLabel: "Certificate available on request"
    },
    certifications: {
      label: "07 — Certifications",
      title: "Certifications"
    },
    contact: {
      label: "08 — Contact",
      title: "Let's talk.",
      subtitle: "Open to senior embedded and IoT engineering roles, and open to relocation with visa sponsorship. Feel free to reach out by email or LinkedIn. Also open to Master's research opportunities in Edge AI, TinyML and Federated Learning."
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
      tagline: "مهندس برمجيات مدمجة أول",
      subline: "20+ عام في هندسة البرمجيات، بتخصّص في البرمجيات الثابتة المدمجة وإنترنت الأشياء.",
      available: "منفتح على الانتقال مع كفالة تأشيرة",
      ctaResearch: "عرض البحث",
      ctaContact: "تواصل معي",
      ctaProjects: "عرض المشاريع",
      ctaCV: "تحميل السيرة الذاتية",
      stats: [
        { value: "+20", label: "عاماً في الهندسة" },
        { value: "+8", label: "في الأنظمة المدمجة" },
        { value: "10", label: "أكبر فريق قُدته" }
      ]
    },
    about: {
      label: "01 — نبذة",
      title: "مهندس برمجيات مدمجة وإنترنت أشياء أول.",
      p1: "مهندس برمجيات مدمجة أول بخبرة تتجاوز 20 عاماً في هندسة البرمجيات، متخصّص في البرمجيات الثابتة المدمجة وإنترنت الأشياء. خبرة عملية في C/C++ و STM32 و ESP32 و FreeRTOS و MQTT و Modbus و CAN، من تشغيل اللوحات إلى التكامل السحابي.",
      p2: "قُدت فرقاً تصل إلى 10 أشخاص وأرشدت مطوّرين.",
      factsTitle: "معلومات سريعة",
      factLocation: "المقر",
      factExperience: "الخبرة",
      factStatus: "الحالة",
      statusValue: "منفتح على الانتقال مع كفالة تأشيرة"
    },
    expertise: {
      label: "03 — المهارات",
      title: "المهارات التقنية",
      subtitle: "التقنيات الأساسية المستخدَمة في الأعمال المدمجة وإنترنت الأشياء والتطوير الشامل."
    },
    research: {
      label: "02 — البحث",
      title: "اهتمام بحثي",
      intro: "إلى جانب عملي الهندسي، لديّ اهتمام بحثي في TinyML الفيدرالي لكشف الشذوذ في المباني الذكية — كيف يمكن لأجهزة إنترنت الأشياء المحدودة الموارد أن تكتشف الحالات الشاذة بشكل تعاوني دون مشاركة بياناتها الخام.",
      proposalLabel: "مقترح بحثي ونموذج أولي",
      proposalTitle: "TinyML الفيدرالي لكشف الشذوذ في المباني الذكية",
      proposalDesc: "مقترح بحثي ونموذج أولي مبكر يجمع بين التعلّم الفيدرالي و TinyML ومتحكمات من فئة ESP32 لكشف شذوذ منخفض الكمون يصون الخصوصية في المباني الذكية. هذا مقترح ونموذج أولي، وليس بحثاً منشوراً.",
      stageNote: "مرحلة مقترح ونموذج أولي — وليست بحثاً منشوراً.",
      openLine: "مهتم بفرص بحثية لدرجة الماجستير.",
      prototypeLabel: "عرض كود النموذج الأولي",
      viewResearchLabel: "عرض في قسم البحث",
      interestsLabel: "الاهتمامات البحثية",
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
      label: "05 — المشاريع",
      title: "مشاريع مختارة",
      subtitle: "مجموعة مختارة من الأعمال الهندسية والمنتجات.",
      primaryLabel: "مشروع مميّز"
    },
    education: {
      label: "06 — التعليم",
      title: "التعليم واللغات",
      certsLabel: "الشهادات المهنية",
      languagesLabel: "اللغات",
      availableLabel: "الشهادة متاحة عند الطلب"
    },
    certifications: {
      label: "07 — الشهادات",
      title: "الشهادات المهنية"
    },
    contact: {
      label: "08 — تواصل",
      title: "لنتحدّث.",
      subtitle: "منفتح على أدوار هندسة الأنظمة المدمجة وإنترنت الأشياء الأولى (Senior)، ومنفتح على الانتقال مع كفالة تأشيرة. تواصل معي عبر البريد الإلكتروني أو لينكدإن. ومنفتح أيضاً على فرص بحثية لدرجة الماجستير في ذكاء الحافة و TinyML والتعلّم الفيدرالي."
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
      tagline: "Engenheiro Sênior de Software Embarcado",
      subline: "20+ anos em engenharia de software, com especialização em firmware embarcado e IoT.",
      available: "Aberto a realocação com patrocínio de visto",
      ctaResearch: "Ver pesquisa",
      ctaContact: "Entre em contato",
      ctaProjects: "Ver projetos",
      ctaCV: "Baixar CV",
      stats: [
        { value: "20+", label: "Anos em engenharia" },
        { value: "8+", label: "Em sistemas embarcados" },
        { value: "10", label: "Maior equipe liderada" }
      ]
    },
    about: {
      label: "01 — Sobre",
      title: "Engenheiro sênior de embarcados e IoT.",
      p1: "Engenheiro Sênior de Software Embarcado com mais de 20 anos em engenharia de software, especializado em firmware embarcado e IoT. Experiência prática com C/C++, STM32, ESP32, FreeRTOS, MQTT, Modbus e CAN, do bring-up de placas à integração com a nuvem.",
      p2: "Liderou equipes de até 10 pessoas e mentorou desenvolvedores.",
      factsTitle: "Em resumo",
      factLocation: "Localização",
      factExperience: "Experiência",
      factStatus: "Situação",
      statusValue: "Aberto a realocação com patrocínio de visto"
    },
    expertise: {
      label: "03 — Competências",
      title: "Competências técnicas",
      subtitle: "Tecnologias centrais usadas em trabalhos embarcados, IoT e full-stack."
    },
    research: {
      label: "02 — Pesquisa",
      title: "Interesse de pesquisa",
      intro: "Além do meu trabalho de engenharia, tenho interesse de pesquisa em TinyML Federado para detecção de anomalias em edifícios inteligentes — como dispositivos IoT com recursos limitados podem detectar colaborativamente condições anômalas sem compartilhar dados brutos de sensores.",
      proposalLabel: "Proposta de pesquisa e protótipo",
      proposalTitle: "TinyML Federado para Detecção de Anomalias em Edifícios Inteligentes",
      proposalDesc: "Uma proposta de pesquisa e protótipo inicial que combina Aprendizado Federado, TinyML e microcontroladores da classe ESP32 para detecção de anomalias de baixa latência e preservação de privacidade em edifícios inteligentes. Trata-se de uma proposta e protótipo, não de um artigo publicado.",
      stageNote: "Estágio de proposta e protótipo — não é um artigo publicado.",
      openLine: "Interessado em oportunidades de pesquisa de mestrado.",
      prototypeLabel: "Ver código do protótipo",
      viewResearchLabel: "Ver na pesquisa",
      interestsLabel: "Interesses de pesquisa",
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
      label: "05 — Projetos",
      title: "Projetos selecionados",
      subtitle: "Uma seleção de trabalhos de engenharia e de produto.",
      primaryLabel: "Projeto em destaque"
    },
    education: {
      label: "06 — Formação",
      title: "Formação e idiomas",
      certsLabel: "Certificações",
      languagesLabel: "Idiomas",
      availableLabel: "Certificado disponível mediante solicitação"
    },
    certifications: {
      label: "07 — Certificações",
      title: "Certificações"
    },
    contact: {
      label: "08 — Contato",
      title: "Vamos conversar.",
      subtitle: "Aberto a vagas sênior de engenharia embarcada e IoT, e aberto a realocação com patrocínio de visto. Fique à vontade para entrar em contato por e-mail ou LinkedIn. Também aberto a oportunidades de pesquisa de mestrado em IA de Borda, TinyML e Aprendizado Federado."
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
    title_en: "Embedded",
    title_ar: "الأنظمة المدمجة",
    title_pt: "Embarcados",
    skills: ["C/C++", "STM32", "ESP32", "FreeRTOS", "Zephyr", "Board bring-up", "Low-level drivers", "Real-time systems"]
  },
  {
    title_en: "Protocols",
    title_ar: "البروتوكولات",
    title_pt: "Protocolos",
    skills: ["UART", "SPI", "I2C", "CAN", "Modbus", "MQTT", "REST"]
  },
  {
    title_en: "Software",
    title_ar: "البرمجيات",
    title_pt: "Software",
    skills: ["Python", "C#", "ASP.NET", "Django", "React", "SQL Server", "PostgreSQL"]
  },
  {
    title_en: "Tools & Platforms",
    title_ar: "الأدوات والمنصات",
    title_pt: "Ferramentas e Plataformas",
    skills: ["Linux", "Git", "CI/CD", "Docker", "AWS"]
  },
  {
    title_en: "Edge AI",
    title_ar: "ذكاء الحافة",
    title_pt: "IA de Borda",
    skills: ["TinyML", "Federated Learning", "Intrusion detection", "Anomaly detection"]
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
      "Deliver embedded, IoT and full-stack projects — firmware, system integration and cloud connectivity.",
      "Advise clients on modernising legacy systems, including migration from VB6 and on-premise platforms to the cloud."
    ],
    points_ar: [
      "تنفيذ مشاريع مدمجة وإنترنت أشياء وتطوير شامل — برمجيات ثابتة وتكامل أنظمة واتصال سحابي.",
      "تقديم الاستشارات لتحديث الأنظمة القديمة، بما في ذلك الترحيل من VB6 والمنصات المحلية إلى السحابة."
    ],
    points_pt: [
      "Entrego projetos embarcados, IoT e full-stack — firmware, integração de sistemas e conectividade em nuvem.",
      "Assessoro clientes na modernização de sistemas legados, incluindo migração de VB6 e plataformas on-premise para a nuvem."
    ]
  },
  {
    role_en: "Senior Embedded Software Engineer",
    role_ar: "مهندس برمجيات مدمجة أول",
    role_pt: "Engenheiro Sênior de Software Embarcado",
    company: "ELQUATOR Holding Berhad (Alternative Energy)",
    location: "Selangor, Malaysia",
    period: "Jan 2023 – Jul 2025",
    points_en: [
      "Designed and optimised STM32 and ESP32 firmware for renewable energy systems, increasing energy efficiency by 15%.",
      "Built diagnostic and monitoring tools in C/C++, reducing system downtime by 30%.",
      "Improved MQTT, Modbus and CAN communication; carried out board bring-up and low-level driver development."
    ],
    points_ar: [
      "تصميم وتحسين برمجيات STM32 و ESP32 الثابتة لأنظمة الطاقة المتجددة، مع زيادة كفاءة الطاقة بنسبة 15%.",
      "بناء أدوات تشخيص ومراقبة بلغة C/C++، مع تقليل توقّف النظام بنسبة 30%.",
      "تحسين اتصالات MQTT و Modbus و CAN؛ وإجراء تشغيل اللوحات وتطوير المُشغّلات منخفضة المستوى."
    ],
    points_pt: [
      "Projetei e otimizei firmware STM32 e ESP32 para sistemas de energia renovável, aumentando a eficiência energética em 15%.",
      "Desenvolvi ferramentas de diagnóstico e monitoramento em C/C++, reduzindo o tempo de inatividade em 30%.",
      "Melhorei a comunicação MQTT, Modbus e CAN; realizei bring-up de placas e drivers de baixo nível."
    ]
  },
  {
    role_en: "Freelance Software Engineer",
    role_ar: "مهندس برمجيات مستقل",
    role_pt: "Engenheiro de Software Freelance",
    company: "Independent client projects",
    location: "Malaysia",
    period: "2022",
    points_en: [
      "Built an event registration and ticketing system (Python, Django).",
      "Built a restaurant management and point-of-sale system (Django, React)."
    ],
    points_ar: [
      "بناء نظام تسجيل وتذاكر للفعاليات (Python، Django).",
      "بناء نظام إدارة مطاعم ونقاط بيع (Django، React)."
    ],
    points_pt: [
      "Desenvolvi um sistema de inscrição e bilhetagem de eventos (Python, Django).",
      "Desenvolvi um sistema de gestão de restaurante e ponto de venda (Django, React)."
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
      "Reduced latency by 40% in performance-critical systems through better algorithms and memory management.",
      "Built web applications and REST APIs (C#, ASP.NET, React) and embedded components in C/C++.",
      "Mentored four developers in clean coding, system design and debugging."
    ],
    points_ar: [
      "تقليل الكمون بنسبة 40% في الأنظمة حرجة الأداء عبر خوارزميات أفضل وإدارة ذاكرة.",
      "بناء تطبيقات ويب وواجهات REST (C#، ASP.NET، React) ومكوّنات مدمجة بلغة C/C++.",
      "إرشاد أربعة مطوّرين في الكود النظيف وتصميم الأنظمة وتنقيح الأخطاء."
    ],
    points_pt: [
      "Reduzi a latência em 40% em sistemas críticos de desempenho com melhores algoritmos e gestão de memória.",
      "Desenvolvi aplicações web e APIs REST (C#, ASP.NET, React) e componentes embarcados em C/C++.",
      "Orientei quatro desenvolvedores em código limpo, projeto de sistemas e depuração."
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
      "Directed development of an enterprise ERP system; led a five-person team and cut delivery time by 25%."
    ],
    points_ar: [
      "قيادة تطوير نظام تخطيط موارد مؤسسي؛ وقيادة فريق من خمسة أشخاص مع خفض زمن التسليم بنسبة 25%."
    ],
    points_pt: [
      "Dirigi o desenvolvimento de um ERP corporativo; liderei uma equipe de cinco pessoas e reduzi o tempo de entrega em 25%."
    ]
  },
  {
    role_en: "Development Team Lead",
    role_ar: "قائد فريق التطوير",
    role_pt: "Líder de Equipe de Desenvolvimento",
    company: "Syntronic",
    location: "Penang, Malaysia",
    period: "Oct 2016 – Jun 2017",
    points_en: [
      "Managed a team of 6–10 people delivering ASP.NET and AngularJS applications."
    ],
    points_ar: [
      "إدارة فريق من 6 إلى 10 أشخاص لتسليم تطبيقات ASP.NET و AngularJS."
    ],
    points_pt: [
      "Gerenciei uma equipe de 6 a 10 pessoas na entrega de aplicações ASP.NET e AngularJS."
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
      "Migrated legacy VB6 desktop applications to mobile apps."
    ],
    points_ar: [
      "ترحيل تطبيقات سطح المكتب القديمة VB6 إلى تطبيقات جوال."
    ],
    points_pt: [
      "Migrei aplicações desktop legadas em VB6 para aplicativos móveis."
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
      "Built fintech platforms with PHP, Node.js and AngularJS."
    ],
    points_ar: [
      "بناء منصات تقنية مالية بلغات PHP و Node.js و AngularJS."
    ],
    points_pt: [
      "Construí plataformas fintech com PHP, Node.js e AngularJS."
    ]
  }
];

export const earlierExperience = [
  {
    role_en: "Team Leader",
    role_ar: "قائد فريق",
    role_pt: "Líder de Equipe",
    company: "TECHNOLEAD",
    location: "Syria",
    period: "2008 – 2012"
  },
  {
    role_en: "Senior Software Engineer",
    role_ar: "مهندس برمجيات أول",
    role_pt: "Engenheiro Sênior de Software",
    company: "ITAS Group (ICS)",
    location: "Syria",
    period: "2005 – 2008"
  },
  {
    role_en: "Software Engineer",
    role_ar: "مهندس برمجيات",
    role_pt: "Engenheiro de Software",
    company: "Al Rashid Software",
    location: "Syria",
    period: "2003 – 2005"
  }
];

// Featured research & engineering projects — genuine public repositories.
// `status` arrays clearly separate implemented work from planned research.
export const projects = [
  {
    title_en: "Federated TinyML for Smart-Building Anomaly Detection",
    title_ar: "TinyML الفيدرالي لكشف الشذوذ في المباني الذكية",
    title_pt: "TinyML Federado para Detecção de Anomalias em Edifícios Inteligentes",
    title: "Federated TinyML for Smart-Building Anomaly Detection",
    role_en: "Research proposal & prototype",
    role_ar: "مقترح بحثي ونموذج أولي",
    role_pt: "Proposta de pesquisa e protótipo",
    period: "2024 – Present",
    link: "#research",
    tech: ["Federated Learning", "TinyML", "ESP32", "Python"],
    desc_en: "A research proposal and early prototype combining Federated Learning, TinyML and ESP32-class microcontrollers for low-latency, privacy-preserving anomaly detection in smart buildings. A proposal and prototype, not a published paper.",
    desc_ar: "مقترح بحثي ونموذج أولي مبكر يجمع بين التعلّم الفيدرالي و TinyML ومتحكمات من فئة ESP32 لكشف شذوذ منخفض الكمون يصون الخصوصية في المباني الذكية. هذا مقترح ونموذج أولي، وليس بحثاً منشوراً.",
    desc_pt: "Uma proposta de pesquisa e protótipo inicial que combina Aprendizado Federado, TinyML e microcontroladores da classe ESP32 para detecção de anomalias de baixa latência e preservação de privacidade em edifícios inteligentes. Uma proposta e protótipo, não um artigo publicado.",
    status_en: [],
    status_ar: [],
    status_pt: []
  },
  {
    title: "Smart Grid Cybersecurity",
    role_en: "AI / security engineer",
    role_ar: "مهندس ذكاء اصطناعي / أمن",
    role_pt: "Engenheiro de IA / segurança",
    period: "2024 – Present",
    link: "",
    tech: ["Python", "Machine Learning", "Feature Selection"],
    desc_en: "AI-based intrusion detection for smart grid and IoT systems, aimed at improving early threat detection.",
    desc_ar: "كشف اختراق قائم على الذكاء الاصطناعي للشبكات الذكية وأنظمة إنترنت الأشياء، بهدف تحسين الكشف المبكر عن التهديدات.",
    desc_pt: "Detecção de intrusão baseada em IA para redes elétricas inteligentes e sistemas IoT, para melhorar a detecção precoce de ameaças.",
    status_en: [],
    status_ar: [],
    status_pt: []
  },
  {
    title: "Betmoon — Small-Business Platform",
    role_en: "Freelance · system architect",
    role_ar: "عمل حر · مهندس نظام",
    role_pt: "Freelance · arquiteto de sistemas",
    period: "2023 – 2024",
    link: "",
    tech: ["Django", "React", "AWS", "Stripe", "Celery"],
    desc_en: "A small-business platform for payments, invoicing and automation.",
    desc_ar: "منصّة للشركات الصغيرة للمدفوعات والفوترة والأتمتة.",
    desc_pt: "Uma plataforma para pequenas empresas para pagamentos, faturamento e automação.",
    status_en: [],
    status_ar: [],
    status_pt: []
  },
  {
    title: "E-commerce API",
    role_en: "Backend engineer",
    role_ar: "مهندس خوادم",
    role_pt: "Engenheiro backend",
    period: "2023 – 2025",
    link: "https://github.com/mesmail/ecommerceAPI",
    tech: ["Django REST", "React", "PostgreSQL", "Docker"],
    desc_en: "Backend with integrated payments and order management for small businesses.",
    desc_ar: "خادم خلفي مع مدفوعات مدمجة وإدارة طلبات للشركات الصغيرة.",
    desc_pt: "Backend com pagamentos integrados e gestão de pedidos para pequenas empresas.",
    status_en: [],
    status_ar: [],
    status_pt: []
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
  { title: "Master CIW Enterprise Developer", issuer: "Certified Internet Web Professional", year: "2004" },
  { title: "CIW Application Developer", issuer: "Certified Internet Web Professional", year: "2004" },
  { title: "CIW Object-Oriented Analysis and Design", issuer: "Certified Internet Web Professional", year: "2004" },
  { title: "CIW Web Languages", issuer: "Certified Internet Web Professional", year: "2004" },
  { title: "English — IELTS General Training", issuer: "Overall Band 5.5 (CEFR B2)", year: "2025" }
];

export const languages = [
  { name_en: "Arabic", name_ar: "العربية", name_pt: "Árabe", level_en: "Native", level_ar: "اللغة الأم", level_pt: "Nativo" },
  { name_en: "English", name_ar: "الإنجليزية", name_pt: "Inglês", level_en: "IELTS 5.5 · B2", level_ar: "آيلتس 5.5 · B2", level_pt: "IELTS 5.5 · B2" },
  { name_en: "Portuguese", name_ar: "البرتغالية", name_pt: "Português", level_en: "Intermediate", level_ar: "متوسّط", level_pt: "Intermediário" }
];

export const contactChannels = [
  { type: "email", label_en: "Email", label_ar: "البريد", label_pt: "E-mail", value: "eng.mohesmail@gmail.com", href: "mailto:eng.mohesmail@gmail.com" },
  { type: "linkedin", label_en: "LinkedIn", label_ar: "لينكدإن", label_pt: "LinkedIn", value: "in/mohammad-esmail", href: "https://www.linkedin.com/in/mohammad-esmail/" },
  { type: "github", label_en: "GitHub", label_ar: "غيت هب", label_pt: "GitHub", value: "github.com/mesmail", href: "https://github.com/mesmail/" }
];
