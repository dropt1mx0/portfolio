import taskhubShot from '../assets/screenshots/taskhub.png';
import decompflowShot from '../assets/screenshots/decompflow.png';
import holylandShot from '../assets/screenshots/holyland.png';
import forge3dShot from '../assets/screenshots/forge3d.png';
import monolithShot from '../assets/screenshots/monolith.png';
import shieldguardShot from '../assets/screenshots/shieldguard.png';

export type Lang = 'ru' | 'en';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  screenshot: string;
  category: { ru: string; en: string };
  tagline: { ru: string; en: string };
  description: { ru: string; en: string };
  highlights: { ru: string[]; en: string[] };
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  accent: string;
  badgeText: { ru: string; en: string };
}

export interface ExtraRepo {
  id: string;
  name: string;
  url: string;
  lang: string;
  description: { ru: string; en: string };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'taskhub',
    index: '01',
    name: 'TaskHub',
    screenshot: taskhubShot,
    category: { ru: 'Web3 · Telegram Mini App', en: 'Web3 · Telegram Mini App' },
    tagline: {
      ru: 'Инфраструктура микрозадач и USDT-наград на базе TON и Telegram',
      en: 'Decentralized microtask execution & USDT reward ecosystem on TON & Telegram',
    },
    description: {
      ru: 'Полноценная платформа (DROP HUB) для выполнения верифицированных задач с автоматическим эскроу на блокчейне TON, системой репутации Trust Level и единым бэкендом для Web и Telegram Mini App.',
      en: 'Full-stack platform (DROP HUB) for verified task execution with automated TON blockchain escrow settlements, Trust Level reputation progression, and unified Web + Telegram Mini App.',
    },
    highlights: {
      ru: [
        'Интеграция TON Connect & USDT выплаты',
        'Единый FastAPI + Aiogram 3 бэкенд',
        'Trust Level и антифрод-верификация',
      ],
      en: [
        'TON Connect & automated USDT settlements',
        'Unified FastAPI + Aiogram 3 backend',
        'Trust Level reputation & verification',
      ],
    },
    stack: ['React 19', 'TypeScript', 'FastAPI', 'Aiogram 3', 'TON Connect'],
    liveUrl: 'https://taskhub.dropt1m.workers.dev/',
    accent: '#22c55e',
    badgeText: { ru: 'САЙТ №1 · LIVE', en: 'SITE #1 · LIVE' },
  },
  {
    id: 'decompflow',
    index: '02',
    name: 'DecompFlow',
    screenshot: decompflowShot,
    category: { ru: 'AI Reverse Engineering Studio', en: 'AI Reverse Engineering Studio' },
    tagline: {
      ru: 'Автономная AI-студия и CLI для реверс-инжиниринга и анализа бинарников',
      en: 'Autonomous AI-powered reverse engineering studio & multi-model orchestrator',
    },
    description: {
      ru: 'Мультиагентный оркестратор на базе LangGraph и DeepSeek-R1, объединяющий Ghidra, Mandiant Capa, Radare2 и Playwright MCP для глубокой декомпиляции, поиска возможностей и реконструкции кода.',
      en: 'Multi-agent orchestrator powered by LangGraph and DeepSeek-R1, uniting Ghidra, Mandiant Capa, Radare2, and Playwright MCP for deep binary decompilation and feature reconstruction.',
    },
    highlights: {
      ru: [
        'Оркестрация LangGraph + DeepSeek-R1',
        'MCP-интеграция с Ghidra, Capa и Radare2',
        'Кроссплатформенные установщики и CLI',
      ],
      en: [
        'LangGraph + DeepSeek-R1 agent pipeline',
        'Ghidra, Mandiant Capa & Radare2 via MCP',
        'Cross-platform desktop & CLI installers',
      ],
    },
    stack: ['TypeScript', 'LangGraph', 'DeepSeek', 'Ghidra', 'Radare2'],
    liveUrl: 'https://dropt1mx0.github.io/DecompFlow/',
    githubUrl: 'https://github.com/dropt1mx0/DecompFlow',
    accent: '#f97316',
    badgeText: { ru: 'САЙТ №2 · OSS', en: 'SITE #2 · OSS' },
  },
  {
    id: 'holyland',
    index: '03',
    name: 'HolyLand Store',
    screenshot: holylandShot,
    category: { ru: 'E-Commerce · Brand Storefront', en: 'E-Commerce · Brand Storefront' },
    tagline: {
      ru: 'Многоязычный интернет-магазин украшений и мерча «вещи со смыслом»',
      en: 'Multilingual accessories & community merch storefront built for Holy Land',
    },
    description: {
      ru: 'Тёплая авторская витрина для комьюнити Holy Land: каталог аксессуаров и одежды, интерактивный конструктор кастомного мерча, корзина, переключение тем и мультиязычность (UK / RU / EN) на Cloudflare Workers.',
      en: 'Crafted editorial storefront for Holy Land community featuring accessories, interactive custom-merch builder, slide-out cart, dark/light themes, and UK/RU/EN localization on Cloudflare Workers.',
    },
    highlights: {
      ru: [
        'Конструктор индивидуального мерча',
        'Полная локализация UK / RU / EN и темы',
        'Быстрый edge-хостинг на Cloudflare Workers',
      ],
      en: [
        'Interactive custom merch request builder',
        'Seamless UK / RU / EN i18n & dual themes',
        'Edge-served via Cloudflare Workers',
      ],
    },
    stack: ['Cloudflare Workers', 'JavaScript', 'CSS System', 'i18n', 'Admin UI'],
    liveUrl: 'https://holyland-store.dropt1m.workers.dev/',
    accent: '#d97706',
    badgeText: { ru: 'САЙТ №3 · SHOP', en: 'SITE #3 · SHOP' },
  },
  {
    id: 'forge3d',
    index: '04',
    name: 'Forge3D Studio',
    screenshot: forge3dShot,
    category: { ru: 'Rust · Native 3D Engine', en: 'Rust · Native 3D Engine' },
    tagline: {
      ru: 'Независимый нативный 3D-редактор и движок с нуля на Rust и wgpu',
      en: 'Independent open-source native 3D creation studio built from first principles in Rust',
    },
    description: {
      ru: 'Модульная 9-крейтовая архитектура (forge-core, forge-math, forge-geometry, forge-scene, forge-gpu, forge-render): собственный GPU-вьюпорт на wgpu и WGSL-шейдерах, гизмо трансформаций и .forge сцены.',
      en: 'Modular 9-crate Rust 2024 architecture (forge-core through forge-render) featuring a custom wgpu + WGSL viewport, orbit/pan/zoom camera, transform gizmos, scene outliner, and .forge serialization.',
    },
    highlights: {
      ru: [
        'Чистый GPU-рендеринг на wgpu + WGSL',
        '9-крейтовая архитектура от математики до UI',
        'Нативный тёмный редактор на egui / eframe',
      ],
      en: [
        'Custom wgpu + WGSL rendering pipeline',
        'Clean 9-crate modular Rust workspace',
        'Native dark graphite UI via egui / eframe',
      ],
    },
    stack: ['Rust 2024', 'wgpu', 'WGSL', 'glam', 'egui'],
    githubUrl: 'https://github.com/dropt1mx0/Forge3D-Studio',
    accent: '#38bdf8',
    badgeText: { ru: 'RUST · 3D', en: 'RUST · 3D' },
  },
  {
    id: 'monolith',
    index: '05',
    name: 'Monolith Detailing',
    screenshot: monolithShot,
    category: { ru: 'Web · Luxury Studio Landing', en: 'Web · Luxury Studio Landing' },
    tagline: {
      ru: 'Премиальный лендинг автодетейлинг-ателье с Before/After инспекцией ЛКП и конфигуратором',
      en: 'Precision auto detailing studio landing with Before/After paint inspection & bay configurator',
    },
    description: {
      ru: 'Тёмный архитектурный сайт для детейлинг-студии в Майами: интерактивный слайдер инспекции ЛКП (CRI 96+), калькулятор пакетов PPF и керамики 9H, модальное бронирование бокса и 6 языков (EN/RU/DE/FR/ES/ZH).',
      en: 'Dark architectural storefront for a Miami detailing studio featuring an interactive CRI 96+ paint inspection slider, PPF & 9H ceramic package estimator, bay booking modal, and 6-language i18n.',
    },
    highlights: {
      ru: [
        'Интерактивный Before / After слайдер ЛКП',
        'Калькулятор пакетов PPF, 9H и полировки',
        'Полная локализация на 6 языков + бронь бокса',
      ],
      en: [
        'Interactive Before / After paint inspection slider',
        'Live PPF, Ceramic 9H & paint correction estimator',
        '6-language i18n & studio bay booking modal',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite 7', '6-Lang i18n', 'CSS Tokens'],
    liveUrl: 'https://dropt1mx0.github.io/monolith-detailing/',
    githubUrl: 'https://github.com/dropt1mx0/monolith-detailing',
    accent: '#ea580c',
    badgeText: { ru: 'САЙТ №5 · LIVE', en: 'SITE #5 · LIVE' },
  },
  {
    id: 'shieldguard',
    index: '06',
    name: 'ShieldGuard Pest',
    screenshot: shieldguardShot,
    category: { ru: 'Web · Illustrated Brand Landing', en: 'Web · Illustrated Brand Landing' },
    tagline: {
      ru: 'Иллюстрированный лендинг сервиса защиты от вредителей (Остин, Техас) со scroll-анимацией',
      en: 'Illustrated US pest-control & premise treatment landing page with scroll-driven spray chase',
    },
    description: {
      ru: 'Выразительный сайт для ShieldGuard Pest Solutions: интерактивная скролл-сцена со спреем, интерактивный подбор проблемы Problem Finder, карта сервисной зоны Центрального Техаса и запись на бесплатную инспекцию.',
      en: 'Playful illustrated site for ShieldGuard Pest Solutions featuring a scroll-driven spray-can chase animation, interactive Problem Finder, Greater Austin service coverage, and free inspection booking.',
    },
    highlights: {
      ru: [
        'Scroll-driven анимация погони со спреем и FX-тумблер',
        'Интерактивный Problem Finder и калькулятор инспекции',
        'Адаптивные SVG-иллюстрации и плавные переходы',
      ],
      en: [
        'Scroll-driven spray-can chase & FX toggle',
        'Interactive Problem Finder & inspection booking',
        'Custom SVG illustrations & layered transitions',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite 7', 'Scroll FX', 'SVG Art'],
    liveUrl: 'https://dropt1mx0.github.io/shieldguard-pest-solutions/',
    githubUrl: 'https://github.com/dropt1mx0/shieldguard-pest-solutions',
    accent: '#15803d',
    badgeText: { ru: 'САЙТ №6 · LIVE', en: 'SITE #6 · LIVE' },
  },
];

export const EXTRA_REPOS: ExtraRepo[] = [
  {
    id: 'reframe',
    name: 'reframe-for-all-ai',
    url: 'https://github.com/dropt1mx0/reframe-for-all-ai',
    lang: 'AI Architecture Skill',
    description: {
      ru: 'Универсальный /reframe + /sharpen скилл для Claude Code, Cursor, Gemini и ChatGPT.',
      en: 'Universal /reframe + /sharpen architectural skill turning vibe-coding ideas into specs.',
    },
  },
  {
    id: 'koala',
    name: 'LazyKoala-Prise-Tracker',
    url: 'https://github.com/dropt1mx0/LazyKoala-Prise-Tracker',
    lang: 'Python · Aiogram 3',
    description: {
      ru: 'Быстрый Telegram-бот для отслеживания курсов BTC, ETH и SOL в реальном времени.',
      en: 'Calm & fast Telegram bot for live BTC, ETH, and SOL prices built with Aiogram 3.',
    },
  },
  {
    id: 'crypto-bot',
    name: 'daily-crypto-price-bot',
    url: 'https://github.com/dropt1mx0/daily-crypto-price-bot',
    lang: 'Python · Telegram',
    description: {
      ru: 'Ежедневный крипто-бот с двуязычным поиском тикеров и конвертацией в фиат.',
      en: 'Daily Telegram bot for crypto prices, bilingual lookups, and fiat conversions.',
    },
  },
];
