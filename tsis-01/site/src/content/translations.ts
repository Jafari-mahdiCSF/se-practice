export type Lang = "en" | "ru" | "kk";

/**
 * One entry per language. The key is the code the site stores and sets on
 * `<html lang>`, so `kk` (Kazakh) is declared here and not only inside a label.
 */
export const LOCALES = {
  en: { label: "EN", htmlLang: "en", name: "English" },
  ru: { label: "RU", htmlLang: "ru", name: "Русский" },
  kk: { label: "KZ", htmlLang: "kk", name: "Қазақша" },
} as const satisfies Record<Lang, { label: string; htmlLang: string; name: string }>;

export const LANG_CODES = Object.keys(LOCALES) as Lang[];

const en = {
  meta: {
    title: "Mahdi Jafari — Developer portfolio",
    description: "Selected projects, skills and education of Mahdi Jafari in Almaty, Kazakhstan.",
  },
  nav: {
    about: "About",
    skills: "Skills",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    language: "Language",
    main: "Main navigation",
    footer: "Footer navigation",
  },
  hero: {
    status: "Open to opportunities",
    headline: ["Building digital", "experiences that", "solve real problems."],
    role: "Full-Stack Developer",
    description:
      "I build modern web applications, interactive interfaces and practical digital products — from the database to the last pixel.",
    primary: "Explore My Work",
    secondary: "Get In Touch",
    based: "Based in Almaty, KZ",
    scroll: "Scroll",
  },
  about: {
    label: "About",
    title: "A little about me.",
    intro:
      "I'm Mahdi, a full-stack developer and IT student at KBTU in Almaty. I enjoy turning ideas into functional digital products, exploring modern web technologies, and solving engineering problems through clean, maintainable code.",
    approachTitle: "Approach",
    approach:
      "I start from the problem, not the stack. I keep things simple, readable and easy to change — and I care about how a product feels to the person using it.",
    interestTitle: "Interests",
    interest:
      "Software engineering, system design and building useful products that people actually come back to.",
    location: "Location",
    locationValue: "Almaty, Kazakhstan",
    focus: "Current focus",
    focusValue: "Full-stack web development",
    study: "Studying",
    studyValue: "Information Technology, KBTU",
  },
  skills: {
    label: "Skills",
    title: "Tools I work with and keep learning.",
    note: "Technologies I use in my projects and continue to grow in.",
    groups: { frontend: "Frontend", backend: "Backend", database: "Database", tools: "Tools" },
  },
  projects: {
    label: "Selected work",
    title: "Featured projects.",
    live: "Live Demo",
    repo: "GitHub",
    soon: "Coming soon",
    stack: "Stack",
    proposedStack: "Planned technologies for this concept",
    items: {
      taskflow: {
        title: "TaskFlow",
        tag: "Team project",
        description: "A collaborative task management application developed as a team project.",
      },
      jobmatch: {
        title: "JobMatch AI",
        tag: "Concept — not built",
        description:
          "An early concept for an AI-assisted resume tool. No working application or results are available.",
      },
      vision: {
        title: "Computer Vision Project",
        tag: "Machine learning",
        description:
          "A face mask detection system developed using YOLOv8 and computer vision techniques.",
      },
    },
    mock: {
      todo: "To do",
      doing: "In progress",
      done: "Done",
      resume: "Resume",
      suggestions: "Suggestions",
      mask: "Mask",
      noMask: "No mask",
      preview: "Illustrative preview",
    },
  },
  education: {
    label: "Education",
    title: "Where I study.",
    institution: "Kazakhstan-British Technical University",
    short: "KBTU",
    field: "Information Technology",
    fieldLabel: "Field",
    location: "Almaty, Kazakhstan",
    locationLabel: "Location",
    status: "Currently studying",
  },
  contact: {
    label: "Contact",
    title: ["Have an interesting idea?", "Let's build it."],
    text: "I'm open to collaborations, internships and interesting projects. The best way to reach me is by email.",
    cta: "Send an email",
    email: "Email",
    formTitle: "Send a message",
    name: "Your name",
    message: "Message",
    send: "Prepare email",
    validation: {
      nameRequired: "Enter your name.",
      nameTooLong: "Keep your name under 100 characters.",
      emailInvalid: "Enter a valid email address.",
      messageRequired: "Enter a message.",
      messageTooLong: "Keep your message under 2,000 characters.",
    },
    emailFallback: "If your email app did not open, use the email link below.",
  },
  footer: {
    rights: "All rights reserved.",
    top: "Back to top",
    built: "Designed & built by Mahdi Jafari",
  },
};

type Dict = typeof en;

const ru: Dict = {
  meta: {
    title: "Махди Джафари — портфолио разработчика",
    description: "Проекты, навыки и образование Махди Джафари из Алматы, Казахстан.",
  },
  nav: {
    about: "Обо мне",
    skills: "Навыки",
    projects: "Проекты",
    education: "Образование",
    contact: "Контакты",
    menu: "Меню",
    close: "Закрыть",
    language: "Язык",
    main: "Основная навигация",
    footer: "Навигация в подвале",
  },
  hero: {
    status: "Открыт к предложениям",
    headline: ["Создаю цифровые", "продукты, которые", "решают реальные задачи."],
    role: "Full-Stack разработчик",
    description:
      "Я создаю современные веб-приложения, интерактивные интерфейсы и практичные цифровые продукты — от базы данных до последнего пикселя.",
    primary: "Смотреть работы",
    secondary: "Связаться",
    based: "Алматы, Казахстан",
    scroll: "Листайте",
  },
  about: {
    label: "Обо мне",
    title: "Немного обо мне.",
    intro:
      "Я Махди — full-stack разработчик и студент направления IT в КБТУ, Алматы. Мне нравится превращать идеи в работающие цифровые продукты, изучать современные веб-технологии и решать инженерные задачи с помощью чистого и поддерживаемого кода.",
    approachTitle: "Подход",
    approach:
      "Я начинаю с задачи, а не с технологий. Стараюсь делать решения простыми, понятными и легко изменяемыми — и думаю о том, каково продуктом пользоваться.",
    interestTitle: "Интересы",
    interest:
      "Программная инженерия, проектирование систем и создание полезных продуктов, к которым хочется возвращаться.",
    location: "Город",
    locationValue: "Алматы, Казахстан",
    focus: "Текущий фокус",
    focusValue: "Full-stack веб-разработка",
    study: "Учёба",
    studyValue: "Информационные технологии, КБТУ",
  },
  skills: {
    label: "Навыки",
    title: "Инструменты, с которыми я работаю и продолжаю учиться.",
    note: "Технологии, которые я использую в своих проектах и продолжаю осваивать.",
    groups: {
      frontend: "Фронтенд",
      backend: "Бэкенд",
      database: "Базы данных",
      tools: "Инструменты",
    },
  },
  projects: {
    label: "Избранное",
    title: "Избранные проекты.",
    live: "Демо",
    repo: "GitHub",
    soon: "Скоро",
    stack: "Стек",
    proposedStack: "Планируемые технологии концепции",
    items: {
      taskflow: {
        title: "TaskFlow",
        tag: "Командный проект",
        description: "Приложение для совместного управления задачами, разработанное в команде.",
      },
      jobmatch: {
        title: "JobMatch AI",
        tag: "Концепция — не создано",
        description:
          "Ранняя концепция инструмента для резюме с поддержкой ИИ. Работающего приложения и результатов нет.",
      },
      vision: {
        title: "Проект по компьютерному зрению",
        tag: "Машинное обучение",
        description:
          "Система распознавания медицинских масок на лицах, созданная с помощью YOLOv8 и методов компьютерного зрения.",
      },
    },
    mock: {
      todo: "К работе",
      doing: "В процессе",
      done: "Готово",
      resume: "Резюме",
      suggestions: "Рекомендации",
      mask: "В маске",
      noMask: "Без маски",
      preview: "Иллюстративный макет",
    },
  },
  education: {
    label: "Образование",
    title: "Где я учусь.",
    institution: "Казахстанско-Британский технический университет",
    short: "КБТУ",
    field: "Информационные технологии",
    fieldLabel: "Направление",
    location: "Алматы, Казахстан",
    locationLabel: "Город",
    status: "Обучаюсь сейчас",
  },
  contact: {
    label: "Контакты",
    title: ["Есть интересная идея?", "Давайте воплотим её."],
    text: "Открыт к сотрудничеству, стажировкам и интересным проектам. Лучше всего написать мне на почту.",
    cta: "Написать письмо",
    email: "Почта",
    formTitle: "Отправить сообщение",
    name: "Ваше имя",
    message: "Сообщение",
    send: "Подготовить письмо",
    validation: {
      nameRequired: "Введите имя.",
      nameTooLong: "Имя должно содержать менее 100 символов.",
      emailInvalid: "Введите корректный адрес электронной почты.",
      messageRequired: "Введите сообщение.",
      messageTooLong: "Сообщение должно содержать менее 2 000 символов.",
    },
    emailFallback: "Если почтовое приложение не открылось, воспользуйтесь ссылкой на почту ниже.",
  },
  footer: {
    rights: "Все права защищены.",
    top: "Наверх",
    built: "Дизайн и разработка — Махди Джафари",
  },
};

const kk: Dict = {
  meta: {
    title: "Махди Жафари — әзірлеуші портфолиосы",
    description: "Алматыдағы Махди Жафаридің жобалары, дағдылары және білімі.",
  },
  nav: {
    about: "Мен туралы",
    skills: "Дағдылар",
    projects: "Жобалар",
    education: "Білім",
    contact: "Байланыс",
    menu: "Мәзір",
    close: "Жабу",
    language: "Тіл",
    main: "Негізгі навигация",
    footer: "Төменгі навигация",
  },
  hero: {
    status: "Ұсыныстарға ашықпын",
    headline: ["Нақты мәселелерді", "шешетін цифрлық", "өнімдер жасаймын."],
    role: "Full-Stack әзірлеуші",
    description:
      "Заманауи веб-қосымшалар, интерактивті интерфейстер және пайдалы цифрлық өнімдер жасаймын — дерекқордан бастап соңғы пиксельге дейін.",
    primary: "Жұмыстарымды көру",
    secondary: "Хабарласу",
    based: "Алматы, Қазақстан",
    scroll: "Төмен",
  },
  about: {
    label: "Мен туралы",
    title: "Өзім туралы қысқаша.",
    intro:
      "Мен Махдимін — full-stack әзірлеуші және Алматыдағы ҚБТУ-дың IT бағытының студентімін. Идеяларды жұмыс істейтін цифрлық өнімдерге айналдыруды, заманауи веб-технологияларды зерттеуді және инженерлік мәселелерді таза әрі қолдауға ыңғайлы кодпен шешуді ұнатамын.",
    approachTitle: "Тәсіл",
    approach:
      "Мен технологиядан емес, мәселеден бастаймын. Шешімдерді қарапайым, түсінікті әрі өзгертуге оңай етуге тырысамын және өніммен жұмыс істеу адамға қандай әсер беретінін ойлаймын.",
    interestTitle: "Қызығушылықтар",
    interest:
      "Бағдарламалық инженерия, жүйелерді жобалау және адамдар қайта оралатын пайдалы өнімдер жасау.",
    location: "Қала",
    locationValue: "Алматы, Қазақстан",
    focus: "Қазіргі бағыт",
    focusValue: "Full-stack веб-әзірлеу",
    study: "Оқу",
    studyValue: "Ақпараттық технологиялар, ҚБТУ",
  },
  skills: {
    label: "Дағдылар",
    title: "Жұмыс істейтін және үйреніп жүрген құралдарым.",
    note: "Жобаларымда қолданатын және әрі қарай меңгеріп жүрген технологиялар.",
    groups: { frontend: "Фронтенд", backend: "Бэкенд", database: "Дерекқор", tools: "Құралдар" },
  },
  projects: {
    label: "Таңдаулы",
    title: "Таңдаулы жобалар.",
    live: "Демо",
    repo: "GitHub",
    soon: "Жақында",
    stack: "Стек",
    proposedStack: "Тұжырымдамаға жоспарланған технологиялар",
    items: {
      taskflow: {
        title: "TaskFlow",
        tag: "Командалық жоба",
        description: "Командада әзірленген, тапсырмаларды бірлесіп басқаруға арналған қосымша.",
      },
      jobmatch: {
        title: "JobMatch AI",
        tag: "Тұжырымдама — жасалмаған",
        description:
          "Жасанды интеллект көмегімен түйіндеме жасау құралының бастапқы тұжырымдамасы. Жұмыс істейтін қосымша да, нәтижелер де жоқ.",
      },
      vision: {
        title: "Компьютерлік көру жобасы",
        tag: "Машиналық оқыту",
        description:
          "YOLOv8 және компьютерлік көру әдістері арқылы жасалған бетперде тағуды анықтау жүйесі.",
      },
    },
    mock: {
      todo: "Орындалатын",
      doing: "Орындалуда",
      done: "Дайын",
      resume: "Түйіндеме",
      suggestions: "Ұсыныстар",
      mask: "Бетпердемен",
      noMask: "Бетпердесіз",
      preview: "Иллюстрациялық макет",
    },
  },
  education: {
    label: "Білім",
    title: "Қайда оқимын.",
    institution: "Қазақстан-Британ техникалық университеті",
    short: "ҚБТУ",
    field: "Ақпараттық технологиялар",
    fieldLabel: "Бағыт",
    location: "Алматы, Қазақстан",
    locationLabel: "Қала",
    status: "Қазір оқып жүрмін",
  },
  contact: {
    label: "Байланыс",
    title: ["Қызықты идеяңыз бар ма?", "Бірге жүзеге асырайық."],
    text: "Ынтымақтастыққа, тағылымдамаларға және қызықты жобаларға ашықпын. Маған электрондық пошта арқылы жазған дұрыс.",
    cta: "Хат жазу",
    email: "Пошта",
    formTitle: "Хабарлама жіберу",
    name: "Атыңыз",
    message: "Хабарлама",
    send: "Хатты дайындау",
    validation: {
      nameRequired: "Атыңызды енгізіңіз.",
      nameTooLong: "Атыңыз 100 таңбадан қысқа болсын.",
      emailInvalid: "Дұрыс электрондық пошта мекенжайын енгізіңіз.",
      messageRequired: "Хабарлама енгізіңіз.",
      messageTooLong: "Хабарлама 2 000 таңбадан қысқа болсын.",
    },
    emailFallback:
      "Пошта қолданбасы ашылмаса, төмендегі электрондық пошта сілтемесін пайдаланыңыз.",
  },
  footer: {
    rights: "Барлық құқықтар қорғалған.",
    top: "Жоғарыға",
    built: "Дизайн және әзірлеу — Махди Джафари",
  },
};

export const translations: Record<Lang, Dict> = { en, ru, kk };
export type Translation = Dict;
