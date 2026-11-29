import { Lang } from './projects';

export const COPY: Record<
  Lang,
  {
    nav: { projects: string; about: string; contact: string };
    hero: {
      greeting: string;
      subtitle: string;
      cta: string;
      handNote: string;
      bubbleTop: string;
      bubbleBottom: string;
      tagGithub: string;
      tagSites: string;
      tagLab: string;
    };
    projects: {
      heading: string;
      subheading: string;
      allSitesLabel: string;
      openSite: string;
      viewGithub: string;
      loadInMonitor: string;
      activeInMonitor: string;
      notesTitle: string;
      moreOssTitle: string;
      moreOssSub: string;
      allReposBtn: string;
    };
    about: {
      heading: string;
      lead: string;
      body: string;
      stackTitle: string;
      stacks: { title: string; items: string }[];
      polaroidCaption: string;
      polaroidSub: string;
      githubCta: string;
    };
    contact: {
      heading: string;
      intro: string;
      letterTitle: string;
      letterPart1: string;
      namePlaceholder: string;
      letterPart2: string;
      emailPlaceholder: string;
      letterPart3: string;
      msgPlaceholder: string;
      sendBtn: string;
      sendingBtn: string;
      sentTitle: string;
      sentHint: string;
      resetBtn: string;
      validationErr: string;
      sendFailedErr: string;
      copyEmail: string;
      copied: string;
      infoTitle: string;
      linksTitle: string;
      location: string;
      availability: string;
      footer: string;
    };
  }
> = {
  ru: {
    nav: {
      projects: 'ПРОЕКТЫ',
      about: 'ОБО МНЕ',
      contact: 'КОНТАКТ',
    },
    hero: {
      greeting: 'Привет!',
      subtitle:
        'dropt1m — разработчик и инженер продуктов. Место, где оживают веб-платформы, AI-инструменты, Telegram-экосистемы и интерактивные интерфейсы.',
      cta: 'Написать',
      handNote: 'Есть идея? Го кодить!',
      bubbleTop: 'Код, дизайн и',
      bubbleBottom: 'чистый крафт!',
      tagGithub: 'GitHub',
      tagSites: 'Мои сайты',
      tagLab: 'AI & Web3',
    },
    projects: {
      heading: 'Проекты и сайты',
      subheading:
        'Кликай по карточкам или переключай экраны прямо в мониторе — у каждого проекта живая ссылка и исходный код.',
      allSitesLabel: 'Избранные проекты',
      openSite: 'Открыть сайт',
      viewGithub: 'GitHub',
      loadInMonitor: 'Показать в мониторе',
      activeInMonitor: 'Сейчас на экране',
      notesTitle: 'Фишки проекта',
      moreOssTitle: 'Ещё на GitHub',
      moreOssSub: 'Дополнительные утилиты, AI-скиллы и Telegram-боты в открытом доступе:',
      allReposBtn: 'Все репозитории',
    },
    about: {
      heading: 'Кто такой dropt1m',
      lead: 'Что нужно, чтобы идея превратилась в живой продукт? Точная архитектура, смелый визуал и упорство до последней строчки.',
      body: 'Я проектирую и собираю проекты полного цикла — от edge-сайтов на Cloudflare Workers и Web3-экосистем в Telegram до интерактивных брендовых лендингов и автономных AI-агентов для реверс-инжиниринга.',
      stackTitle: 'Основной стек',
      stacks: [
        { title: 'Frontend & Web', items: 'React 19 · TypeScript · CSS Systems · Vite · Cloudflare Workers' },
        { title: 'Backend & Bots', items: 'Python · FastAPI · Aiogram 3 · SQLAlchemy · TON Connect' },
        { title: 'AI & Automation', items: 'LangGraph · DeepSeek · Ghidra MCP · Playwright' },
        { title: 'Motion & Craft', items: 'Custom SVG Art · Scroll FX · Multi-Lang i18n · Design Tokens' },
      ],
      polaroidCaption: 'dropt1m — indie builder',
      polaroidSub: 'Web · AI · Bots · TON',
      githubCta: 'Профиль GitHub',
    },
    contact: {
      heading: 'Связаться',
      intro: 'Открыт к интересным проектам, коллаборациям и разработке под ключ. Отправь письмо прямо из конверта!',
      letterTitle: 'Дорогой dropt1m...',
      letterPart1: 'Меня зовут',
      namePlaceholder: 'твоё имя',
      letterPart2: ', можешь ответить мне на',
      emailPlaceholder: 'email@domain.com',
      letterPart3: '. Я хотел бы обсудить:',
      msgPlaceholder: 'расскажи про сайт, бота, AI-инструмент или идею...',
      sendBtn: 'ОТПРАВИТЬ',
      sendingBtn: 'ОТПРАВЛЯЕМ...',
      sentTitle: 'Письмо отправлено!',
      sentHint: 'Сообщение ушло напрямую на dropt1m.sup@gmail.com без почтового клиента.',
      resetBtn: 'Написать ещё',
      validationErr: 'Заполни имя, корректный email и пару слов о задаче.',
      sendFailedErr: 'Не удалось отправить через форму — скопируй адрес справа и напиши напрямую.',
      copyEmail: 'Копировать email',
      copied: 'Скопировано!',
      infoTitle: 'Контакты',
      linksTitle: 'Площадки и проекты',
      location: 'Remote · Worldwide',
      availability: 'Открыт к новым проектам',
      footer: '© 2026 dropt1m · Все ссылки ведут на реальные проекты.',
    },
  },
  en: {
    nav: {
      projects: 'PROJECTS',
      about: 'ABOUT',
      contact: 'CONTACT',
    },
    hero: {
      greeting: 'Hello!',
      subtitle:
        'dropt1m is a full-stack & product developer. The place where web platforms, AI studios, Telegram ecosystems & interactive web experiences come to life.',
      cta: 'Contact',
      handNote: 'Need a builder? Let’s talk!',
      bubbleTop: 'Pure craft,',
      bubbleBottom: 'zero shortcuts!',
      tagGithub: 'GitHub',
      tagSites: 'Live Sites',
      tagLab: 'AI & Web3',
    },
    projects: {
      heading: 'Sites & Projects',
      subheading:
        'Switch projects inside the suspended showcase monitor or explore every live site and repository below.',
      allSitesLabel: 'Featured Works',
      openSite: 'Open Live Site',
      viewGithub: 'GitHub',
      loadInMonitor: 'Preview in Monitor',
      activeInMonitor: 'On Screen',
      notesTitle: 'Engineering Notes',
      moreOssTitle: 'More on GitHub',
      moreOssSub: 'Additional open-source AI skills, utilities, and Telegram bots:',
      allReposBtn: 'All Repositories',
    },
    about: {
      heading: 'Meet dropt1m',
      lead: 'What does it take to turn an ambitious idea into a real product? Crisp architecture, tactile UI, and relentless shipping.',
      body: 'I design and engineer end-to-end digital products — from edge-hosted storefronts on Cloudflare Workers and TON Web3 ecosystems to interactive brand experiences and autonomous AI reverse-engineering studios.',
      stackTitle: 'Core Stack',
      stacks: [
        { title: 'Frontend & Web', items: 'React 19 · TypeScript · CSS Systems · Vite · Cloudflare Workers' },
        { title: 'Backend & Bots', items: 'Python · FastAPI · Aiogram 3 · SQLAlchemy · TON Connect' },
        { title: 'AI & Automation', items: 'LangGraph · DeepSeek · Ghidra MCP · Playwright' },
        { title: 'Motion & Craft', items: 'Custom SVG Art · Scroll FX · Multi-Lang i18n · Design Tokens' },
      ],
      polaroidCaption: 'dropt1m — indie builder',
      polaroidSub: 'Web · AI · Bots · TON',
      githubCta: 'GitHub Profile',
    },
    contact: {
      heading: 'Contact',
      intro: 'Open for ambitious builds, collaborations, and product engineering. Drop a note straight into the envelope!',
      letterTitle: 'Dear dropt1m...',
      letterPart1: 'My name is',
      namePlaceholder: 'your name',
      letterPart2: ', you can mail me back at',
      emailPlaceholder: 'email@domain.com',
      letterPart3: '. I would like to:',
      msgPlaceholder: 'tell me about your site, bot, AI tool, or idea...',
      sendBtn: 'SEND',
      sendingBtn: 'SENDING...',
      sentTitle: 'Sealed & Delivered!',
      sentHint: 'Your message was sent directly to dropt1m.sup@gmail.com without needing a mail client.',
      resetBtn: 'Write another',
      validationErr: 'Please fill in your name, a valid email, and a short message.',
      sendFailedErr: 'Could not send right now — please copy the email on the right.',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      infoTitle: 'Direct',
      linksTitle: 'Links & Live Sites',
      location: 'Remote · Worldwide',
      availability: 'Available for projects',
      footer: '© 2026 dropt1m · Every link points to a live site or repository.',
    },
  },
};
