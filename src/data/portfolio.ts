import type { PortfolioConfig, WallpaperId } from '@/types/os';

/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION
 * Sourced from Vivek Kumar's portfolio (https://vivekajee.com/),
 * agency profile (https://innovateria.in), and GitHub (github.com/Vnjvibhash).
 * ============================================================================
 */
export const PORTFOLIO_DATA: PortfolioConfig = {
  identity: {
    firstName: 'Vivek',
    fullName: 'Vivek Kumar',
    handle: '@vivekajee',
    username: 'vivek',
    machineName: 'MacBook-Pro',
    role: 'Software Developer & Mobile / Backend Architect',
    tagline:
      'Designing and engineering next-generation mobile applications, web platforms, and scalable backends.',
    location: 'Bengaluru, Karnataka, India',
    timezone: 'IST (UTC+5:30)',
    availability: 'Available for Remote Roles & Freelance',
    availableForHire: true,
    avatarPath: '/images/logo.jpg',
    email: 'vnjvibhash@gmail.com',
    phone: '+91 77629 74716',
    website: 'https://vivekajee.com',
    bio: [
      "I'm a passionate Software Developer with over 2 years of hands-on experience building dynamic, scalable, and user-friendly applications. From crafting elegant frontends with Flutter and React to developing robust backends using Node.js, Express, and Firebase, I specialize in creating end-to-end mobile and web solutions that deliver real impact.",
      'I founded Innovateria (innovateria.in) to ship production-ready cross-platform mobile apps, e-commerce admin portals, and RESTful API backends, alongside Play Store releases built in Flutter, Dart, Kotlin, and Native Android (Java).',
      'Academic Gold Medalist at Chandigarh University (2022–23) and 1st Runner-Up at the Rajasthan IT Day Hackathon (2023). Based in India and collaborating smoothly across global remote time zones.',
    ],
    hardwareSpecs: {
      chip: 'Flutter · React · Node.js Engine',
      memory: '3+ Years Engineering & Leadership',
      graphics: 'Mobile UI/UX, Figma & Liquid Glass',
      os: 'PortfolioOS 26.2 (Tahoe Edition)',
      serial: 'VJ-2026-VIVEKAJEE-COM',
    },
  },
  stats: [
    { label: 'Experience', value: '4+ Yrs', hint: 'Mobile, Web, Backend & Ops' },
    { label: 'Shipped Work', value: '30+', hint: 'GitHub, Production & Play Store' },
    { label: 'Collaboration', value: '100%', hint: 'Remote & On-site delivery' },
    { label: 'Downloads', value: '10K+', hint: 'First-month app traction' },
  ],
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com/Vnjvibhash',
      url: 'https://github.com/Vnjvibhash/',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/vivekajee',
      url: 'https://www.linkedin.com/in/vivekajee/',
      kind: 'linkedin',
    },
    {
      label: 'Instagram',
      handle: '@vivekajee',
      url: 'https://www.instagram.com/vivekajee/',
      kind: 'instagram',
    },
    {
      label: 'WhatsApp',
      handle: '+91 77629 74716',
      url: 'https://wa.me/917762974716',
      kind: 'whatsapp',
    },
    {
      label: 'Website',
      handle: 'vivekajee.com',
      url: 'https://vivekajee.com',
      kind: 'website',
    },
    {
      label: 'Agency',
      handle: 'innovateria.in',
      url: 'https://innovateria.in',
      kind: 'website',
    },
    {
      label: 'Email',
      handle: 'vnjvibhash@gmail.com',
      url: 'mailto:vnjvibhash@gmail.com',
      kind: 'email',
    },
  ],
  projects: [
    {
      id: 'shop-orbit',
      title: 'Shop-Orbit',
      subtitle: 'Modern Cross-Platform E-Commerce Mobile Platform',
      category: 'Flutter & Mobile',
      year: '2025',
      status: 'Production',
      featured: true,
      summary:
        'A modern e-commerce platform with seamless shopping experience, real-time Firebase sync, and intuitive UI.',
      description:
        'A modern e-commerce platform with seamless shopping experience and intuitive UI, engineered with Flutter and Dart for cross-platform Android and iOS delivery with real-time Firebase backend integration.',
      architecture:
        'Flutter Cross-Platform Client + Firebase Auth & Realtime Database + Payment Gateway Integration',
      highlights: [
        'Developed with Flutter for cross-platform support.',
        'Integrated Firebase for real-time database and authentication.',
        'Includes cart, wishlist, order tracking, and payment gateway integration.',
        'Optimized for performance and smooth UX.',
      ],
      metrics: [
        { label: 'Platform', value: 'Android/iOS' },
        { label: 'Backend', value: 'Firebase' },
        { label: 'Core Tech', value: 'Flutter' },
      ],
      techStack: ['Flutter', 'Firebase', 'Dart'],
      gradient: 'linear-gradient(135deg, #e11d48 0%, #7c3aed 55%, #0ea5e9 100%)',
      accentHex: '#e11d48',
      liveUrl: 'https://github.com/Vnjvibhash/Shop-Orbit',
      repoUrl: 'https://github.com/Vnjvibhash/Shop-Orbit',
    },
    {
      id: 'buddy-expense',
      title: 'BuddyExpense',
      subtitle: 'Smart Group Expense Tracker & Split Manager',
      category: 'Flutter & Mobile',
      year: '2025',
      status: 'Open Source',
      featured: true,
      summary:
        'Smart expense tracking app for friends and groups to manage shared costs effortlessly.',
      description:
        'Smart expense tracking app built with Flutter for Android & iOS allowing friends and groups to log shared costs, calculate splits automatically, and collaborate in real time via Firebase.',
      architecture:
        'Flutter Mobile App + Firebase Real-Time Sync + Split Calculation Engine',
      highlights: [
        'Built with Flutter for Android & iOS.',
        'Group-based expense tracking with split options.',
        'Data sync with Firebase for real-time collaboration.',
        'Clean and minimal UI for easy usage.',
      ],
      metrics: [
        { label: 'Platform', value: 'Cross-Plat' },
        { label: 'Sync', value: 'Real-Time' },
        { label: 'Stack', value: 'Flutter' },
      ],
      techStack: ['Flutter', 'Firebase'],
      gradient: 'linear-gradient(135deg, #059669 0%, #10b981 55%, #0ea5e9 100%)',
      accentHex: '#10b981',
      liveUrl: 'https://github.com/Vnjvibhash/BuddyExpense',
      repoUrl: 'https://github.com/Vnjvibhash/BuddyExpense',
    },
    {
      id: 'mediminder',
      title: 'MediMinder',
      subtitle: 'Personal Health & Medication Schedule Companion',
      category: 'Flutter & Mobile',
      year: '2024',
      status: 'Open Source',
      featured: false,
      summary:
        'A health companion app that reminds users to take medicines on time with dosage logs.',
      description:
        'A health companion app built with Flutter and Dart featuring scheduled local push notifications, dosage tracking, medical history logs, and persistent Firebase synchronization.',
      architecture:
        'Flutter & Dart + Local Notification Scheduler + Firebase Persistence',
      highlights: [
        'Built using Flutter and Dart.',
        'Schedule medicine reminders with notifications.',
        'Supports dosage tracking and logs history.',
        'Syncs data with Firebase for persistence.',
      ],
      metrics: [
        { label: 'Alerts', value: 'Scheduled' },
        { label: 'Tracking', value: 'Dosage Logs' },
        { label: 'Backend', value: 'Firebase' },
      ],
      techStack: ['Flutter', 'Firebase', 'Notifications', 'Dart'],
      gradient: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 52%, #34d399 100%)',
      accentHex: '#0ea5e9',
      liveUrl: 'https://github.com/Vnjvibhash/MediMinder',
      repoUrl: 'https://github.com/Vnjvibhash/MediMinder',
    },
    {
      id: 'soul-scripter',
      title: 'SoulScripter',
      subtitle: 'Creative Writing & Community Publishing Web App',
      category: 'Web & Full-Stack',
      year: '2024',
      status: 'Open Source',
      featured: true,
      summary:
        'A creative writing platform for poets and storytellers to write, share, and connect.',
      description:
        'A distraction-free creative writing web platform developed with React, JavaScript, and a Firebase backend where poets and storytellers publish works, receive likes and comments, and build community.',
      architecture:
        'React SPA + JavaScript + Firebase Auth & Cloud Firestore',
      highlights: [
        'Developed with React and Firebase backend.',
        'Users can write, share, and save their creative content.',
        'Integrated likes, comments, and community engagement.',
        'Minimalist UI for distraction-free writing.',
      ],
      metrics: [
        { label: 'Frontend', value: 'React' },
        { label: 'Backend', value: 'Firebase' },
        { label: 'Focus', value: 'Community' },
      ],
      techStack: ['React', 'Firebase', 'JavaScript'],
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 58%, #f97316 100%)',
      accentHex: '#8b5cf6',
      liveUrl: 'https://github.com/Vnjvibhash/SoulScripter',
      repoUrl: 'https://github.com/Vnjvibhash/SoulScripter',
    },
    {
      id: 'idvault',
      title: 'iDVault – Aadhaar Scanner & Manager',
      subtitle: 'OCR Document Extraction & Encrypted Record Vault',
      category: 'Flutter & Mobile',
      year: '2024',
      status: 'Open Source',
      featured: false,
      summary:
        'Flutter app to scan/upload Aadhaar cards, extract structured fields via OCR, and export backups.',
      description:
        'A Flutter utility app allowing users to scan or upload Aadhaar cards, extract text automatically using OCR image processing, store records securely with Firebase Realtime Database, and export backups.',
      architecture:
        'Flutter & Dart (Provider State) + OCR Image Pipeline + Firebase Realtime DB',
      highlights: [
        'Developed using Flutter & Dart with state-management.',
        'Integrated with Firebase Realtime Database for secure data storage.',
        'Implemented image processing / OCR for Aadhaar extraction.',
        'Allows exporting and backing up records securely.',
      ],
      metrics: [
        { label: 'Engine', value: 'OCR Scan' },
        { label: 'Storage', value: 'Encrypted' },
        { label: 'Framework', value: 'Flutter' },
      ],
      techStack: ['Flutter', 'Firebase', 'Dart', 'OCR'],
      gradient: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 55%, #3b82f6 100%)',
      accentHex: '#14b8a6',
      liveUrl: 'https://github.com/Vnjvibhash/iDVault',
      repoUrl: 'https://github.com/Vnjvibhash/iDVault',
    },
    {
      id: 'rangi-cabs',
      title: 'Rangi Cabs – Premium Travel Solutions',
      subtitle: 'Responsive Intercity & Local Cab Booking Platform',
      category: 'Web & Full-Stack',
      year: '2023',
      status: 'Production',
      featured: false,
      summary:
        'A responsive and interactive cab booking website built with modern frontend web technologies.',
      description:
        'A responsive multi-page cab booking and travel agency web platform engineered with HTML5, CSS3, Bootstrap, JavaScript, and jQuery with dynamic booking forms and location selection.',
      architecture:
        'HTML5 + CSS3 + Bootstrap Multi-Page Layout + jQuery Interactive Booking Engine',
      highlights: [
        'Developed a multi-page UI with clean, modern layouts using HTML5, CSS3, and Bootstrap.',
        'Used jQuery for smooth DOM manipulation, animations, and event handling.',
        'Integrated dynamic content such as booking forms and location inputs.',
        'Optimized for performance and responsiveness across devices.',
        'Focused on user-first design with intuitive navigation and visual flow.',
      ],
      metrics: [
        { label: 'UI Layer', value: 'Responsive' },
        { label: 'Pages', value: 'Multi-Page' },
        { label: 'Booking', value: 'Dynamic' },
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'jQuery'],
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 55%, #9333ea 100%)',
      accentHex: '#f59e0b',
      liveUrl: 'https://rangi-cabs.vercel.app',
      repoUrl: 'https://github.com/Vnjvibhash/RangiCabs',
    },
    {
      id: 'innovateria-admin',
      title: 'Innovateria Shop – Admin Panel',
      subtitle: 'E-Commerce Operations, Inventory & Analytics Portal',
      category: 'Web & Full-Stack',
      year: '2024',
      status: 'Production',
      featured: true,
      summary:
        'A React + Vite web admin panel for managing products, categories, users, orders, and analytics.',
      description:
        'A React + Vite administrative control center built for Innovateria Shop, featuring full CRUD workflows across categories, brands, products, and orders alongside real-time notifications and analytics.',
      architecture:
        'React + Vite Frontend + Bootstrap UI + Node.js REST API Integration',
      highlights: [
        'Built with React, Vite, and Bootstrap for fast and responsive UI.',
        'Supports CRUD operations on categories, brands, products, and orders.',
        'Includes real-time notifications and analytics dashboard.',
      ],
      metrics: [
        { label: 'Bundler', value: 'Vite' },
        { label: 'Operations', value: 'Full CRUD' },
        { label: 'Analytics', value: 'Real-Time' },
      ],
      techStack: ['React', 'Vite', 'Bootstrap', 'Node.js'],
      gradient: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 58%, #10b981 100%)',
      accentHex: '#4f46e5',
      liveUrl: 'https://github.com/Vnjvibhash/Innovateria-Shop-Admin-Panel',
      repoUrl: 'https://github.com/Vnjvibhash/Innovateria-Shop-Admin-Panel',
    },
    {
      id: 'innovateria-server',
      title: 'Innovateria Shop – Server APIs',
      subtitle: 'Production Node.js, Express & MongoDB Backend Engine',
      category: 'Backend & APIs',
      year: '2024',
      status: 'Production',
      featured: true,
      summary:
        'Node.js-based backend API server powering the Innovateria shopping platform.',
      description:
        'Scalable RESTful API backend built with Node.js, Express.js, MongoDB, and JWT authentication to power users, product catalogs, coupons, order lifecycles, and payment workflows.',
      architecture:
        'Node.js + Express.js REST Architecture + JWT Auth Middleware + MongoDB Atlas',
      highlights: [
        'Developed RESTful APIs for users, products, orders, coupons, and payments.',
        'Integrated JWT authentication and MongoDB database.',
        'Ensured secure and efficient endpoints for production usage.',
      ],
      metrics: [
        { label: 'Runtime', value: 'Node.js' },
        { label: 'Database', value: 'MongoDB' },
        { label: 'Security', value: 'JWT Auth' },
      ],
      techStack: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
      gradient: 'linear-gradient(135deg, #16a34a 0%, #0d9488 55%, #0284c7 100%)',
      accentHex: '#16a34a',
      liveUrl: 'https://innovateria-shop-server.vercel.app',
      repoUrl: 'https://github.com/Vnjvibhash/Innovateria-Shop-Server',
    },
    {
      id: 'whatsapp-status-saver',
      title: 'WhatsApp Status Saver (Android)',
      subtitle: 'Native Kotlin Media Saver Published on Google Play',
      category: 'Android Native',
      year: '2024',
      status: 'Play Store',
      featured: true,
      summary:
        'An Android app written in Kotlin enabling users to download and share WhatsApp statuses locally.',
      description:
        'Native Android utility application engineered in Kotlin and Android Studio with Scoped Storage handling, local gallery caching, one-tap status sharing, and Play Store release maintenance.',
      architecture:
        'Native Android (Kotlin) + Scoped Storage Media Engine + Direct Share Intent',
      highlights: [
        'Developed using Kotlin and Android Studio.',
        'Features a straightforward, user-friendly interface.',
        'Supports image/video download and direct sharing.',
        'Published on Play Store with regular user updates.',
      ],
      metrics: [
        { label: 'Language', value: 'Kotlin' },
        { label: 'Release', value: 'Play Store' },
        { label: 'Media', value: 'Img & Video' },
      ],
      techStack: ['Kotlin', 'Android', 'Git', 'Play Store'],
      gradient: 'linear-gradient(135deg, #15803d 0%, #22c55e 55%, #84cc16 100%)',
      accentHex: '#22c55e',
      liveUrl: 'https://github.com/Vnjvibhash/WhatsApp-Status-Downloader',
      repoUrl: 'https://github.com/Vnjvibhash/WhatsApp-Status-Downloader',
    },
    {
      id: 'emi-calculator-loanlens',
      title: 'EMI Calculator – LoanLens',
      subtitle: 'Clean-Architecture Flutter Loan & EMI Calculator App',
      category: 'Flutter & Mobile',
      year: '2024',
      status: 'Play Store',
      featured: false,
      summary:
        'Flutter mobile application to calculate loan EMIs with Clean Architecture and Android/iOS support.',
      description:
        'Published on Google Play (in.innovateria.loanlens), LoanLens is built in Flutter and Dart following Clean Architecture principles to compute monthly EMI schedules, interest breakdowns, and total payable amounts.',
      architecture:
        'Flutter & Dart + Clean Architecture Layers + Responsive Android/iOS UI',
      highlights: [
        'Developed with Flutter and Dart following clean architecture principles.',
        'Allows users to calculate EMI based on loan amount, interest rate, and tenure.',
        'Provides detailed breakdown of monthly payments and total payable amount.',
        'Responsive UI design for both Android and iOS platforms.',
        'Code structured for scalability, maintainability, and easy feature integration.',
      ],
      metrics: [
        { label: 'Release', value: 'Play Store' },
        { label: 'Pattern', value: 'Clean Arch' },
        { label: 'Targets', value: 'Android/iOS' },
      ],
      techStack: ['Flutter', 'Dart', 'Clean Architecture', 'Android', 'iOS'],
      gradient: 'linear-gradient(135deg, #0284c7 0%, #6366f1 55%, #a855f7 100%)',
      accentHex: '#6366f1',
      liveUrl: 'https://play.google.com/store/apps/details?id=in.innovateria.loanlens&hl=en_IN',
      repoUrl: 'https://play.google.com/store/apps/details?id=in.innovateria.loanlens&hl=en_IN',
    },
    {
      id: 'flutter-portfolio-app',
      title: 'Portfolio App (Flutter)',
      subtitle: 'Mobile Portfolio & Achievements App on Play Store',
      category: 'Flutter & Mobile',
      year: '2024',
      status: 'Play Store',
      featured: false,
      summary:
        'A Flutter-based portfolio app showcasing education, achievements, skills, and projects.',
      description:
        'Published on Google Play (in.innovateria.portfolio), powered by Flutter and Firebase Realtime Database to present academic background, technical skills, hackathon milestones, and project showcases on mobile.',
      architecture:
        'Flutter & Dart UI + Firebase Realtime Database Dynamic Sync',
      highlights: [
        'Built with Flutter and Firebase Realtime Database.',
        'Displays education, skills, achievements, and all projects.',
        'Includes smooth animations and responsive layouts.',
      ],
      metrics: [
        { label: 'Release', value: 'Play Store' },
        { label: 'Data', value: 'Firebase DB' },
        { label: 'Framework', value: 'Flutter' },
      ],
      techStack: ['Flutter', 'Firebase', 'Dart'],
      gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 52%, #fb923c 100%)',
      accentHex: '#ec4899',
      liveUrl: 'https://play.google.com/store/apps/details?id=in.innovateria.portfolio&hl=en_IN',
      repoUrl: 'https://play.google.com/store/apps/details?id=in.innovateria.portfolio&hl=en_IN',
    },
    {
      id: 'love-shayari-quote',
      title: 'Love Shayari & Quote – 2024',
      subtitle: 'Offline-Ready Native Android Content App on Play Store',
      category: 'Android Native',
      year: '2024',
      status: 'Play Store',
      featured: false,
      summary:
        'Native Android (Java) app offering categorized Hindi Shayari, quotes, and status updates.',
      description:
        'Published on Google Play (in.innovateria.hindishayari), built with Native Android (Java) and Firebase featuring offline caching, category browsing, and one-tap copy, favorite, and share controls.',
      architecture:
        'Native Android (Java) + Offline Local Cache + Firebase Content Sync',
      highlights: [
        'Includes categories like Love, Sad, Romantic, Friendship, and more.',
        'Easy-to-use interface with copy, share, and favorite options.',
        'Offline support so users can enjoy Shayari anytime, anywhere.',
        'Built with Native Android (Java) for smooth performance.',
      ],
      metrics: [
        { label: 'Language', value: 'Java' },
        { label: 'Mode', value: 'Offline Ready' },
        { label: 'Release', value: 'Play Store' },
      ],
      techStack: ['Android', 'Java', 'Firebase', 'UI/UX'],
      gradient: 'linear-gradient(135deg, #be123c 0%, #e11d48 52%, #fb7185 100%)',
      accentHex: '#be123c',
      liveUrl: 'https://play.google.com/store/apps/details?id=in.innovateria.hindishayari&hl=en_IN',
      repoUrl: 'https://play.google.com/store/apps/details?id=in.innovateria.hindishayari&hl=en_IN',
    },
    {
      id: 'ai-call-assistant',
      title: 'AI Call Assistant',
      subtitle: 'Flutter, Google Gemini AI & Native Android Telephony Assistant',
      category: 'Flutter & Mobile',
      year: '2026',
      status: 'Production',
      featured: true,
      summary:
        'Personal AI phone assistant built with Flutter, Riverpod, Drift SQLite, Gemini AI, and native Android Kotlin telephony modules.',
      description:
        'Production-ready AI call assistant combining Flutter state management (Riverpod) and local persistence (Drift SQLite) with Google Gemini AI and native Android Kotlin telephony services (InCallService, CallScreeningService, and AudioManager).',
      architecture:
        'Flutter + Riverpod + Drift SQLite + Google Gemini AI + Kotlin InCallService & CallScreeningService',
      highlights: [
        'Integrated native Android telephony modules via InCallService, CallScreeningService, and AudioManager.',
        'Connected Google Gemini AI for intelligent real-time call assistance.',
        'Built offline-capable structured local storage with Drift SQLite and Riverpod.',
      ],
      metrics: [
        { label: 'Core Stack', value: 'Flutter + Kotlin' },
        { label: 'AI Engine', value: 'Gemini AI' },
        { label: 'Storage', value: 'Drift SQLite' },
      ],
      techStack: ['Flutter', 'Dart', 'Kotlin', 'Riverpod', 'Drift SQLite', 'Gemini AI'],
      gradient: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #9333ea 100%)',
      accentHex: '#4f46e5',
      liveUrl: 'https://github.com/Vnjvibhash/AI-Call-Assistant',
      repoUrl: 'https://github.com/Vnjvibhash/AI-Call-Assistant',
    },
    {
      id: 'ed-world',
      title: 'ED-World',
      subtitle: 'Enterprise Next.js 15 App Router Web Platform',
      category: 'Web & Full-Stack',
      year: '2026',
      status: 'Production',
      featured: true,
      summary:
        'Enterprise web application re-engineered from a traditional Laravel MVC architecture into Next.js 15 App Router.',
      description:
        'Comprehensive enterprise web platform migrated and re-engineered from Laravel MVC into a modern, type-safe Next.js 15 App Router single-page architecture with TypeScript.',
      architecture:
        'Next.js 15 App Router + TypeScript SPA Architecture (Migrated from Laravel MVC)',
      highlights: [
        'Re-architected legacy Laravel MVC modules into Next.js 15 App Router workflows.',
        'Structured end-to-end TypeScript models and modular frontend components.',
        'Designed for enterprise performance and maintainable full-stack scaling.',
      ],
      metrics: [
        { label: 'Framework', value: 'Next.js 15' },
        { label: 'Language', value: 'TypeScript' },
        { label: 'Migration', value: 'Laravel → Next' },
      ],
      techStack: ['Next.js', 'TypeScript', 'React', 'App Router'],
      gradient: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 52%, #38bdf8 100%)',
      accentHex: '#1d4ed8',
      liveUrl: 'https://github.com/Vnjvibhash/ED-World',
      repoUrl: 'https://github.com/Vnjvibhash/ED-World',
    },
    {
      id: 'shubh-nimantran',
      title: 'Shubh Nimantran',
      subtitle: 'AI Hindi & English Wedding Invitation Website Builder',
      category: 'Web & Full-Stack',
      year: '2026',
      status: 'Production',
      featured: true,
      summary:
        'Upload a wedding card and couple photos to generate a mobile-first invitation website powered by Gemini Vision OCR, Next.js, and Firebase.',
      description:
        'Shubh Nimantran reads uploaded wedding cards in Hindi and English using Gemini Vision, pairs them with couple photos and Google Sign-In, and publishes shareable invitation websites featuring RSVP, countdowns, calendar links, and 3 responsive templates.',
      architecture:
        'Next.js + TypeScript + Firebase Auth/Store + Google Gemini Vision OCR (Hindi & English)',
      highlights: [
        'Uses Gemini Vision to extract event details from uploaded Hindi and English wedding cards.',
        'Includes Google Sign-In, RSVP forms, live countdown timers, and calendar event links.',
        'Ships with 3 customizable, mobile-first invitation templates.',
      ],
      metrics: [
        { label: 'OCR', value: 'Gemini Vision' },
        { label: 'Languages', value: 'Hindi & EN' },
        { label: 'Templates', value: '3 Themes' },
      ],
      techStack: ['Next.js', 'TypeScript', 'Firebase', 'Gemini Vision'],
      gradient: 'linear-gradient(135deg, #be185d 0%, #ec4899 52%, #f59e0b 100%)',
      accentHex: '#ec4899',
      liveUrl: 'https://github.com/Vnjvibhash/Shubh-Nimantran',
      repoUrl: 'https://github.com/Vnjvibhash/Shubh-Nimantran',
    },
    {
      id: 'print-hub',
      title: 'Print-Hub (SUVIR Printing)',
      subtitle: 'Full-Stack Web-to-Print E-Commerce & Studio Platform',
      category: 'Web & Full-Stack',
      year: '2026',
      status: 'Production',
      featured: true,
      summary:
        'Full-stack online printing, book binding, and merchandise platform with real-time pricing and automated file cleanup.',
      description:
        'Production web-to-print studio built for SUVIR Printing using Next.js App Router, React, TypeScript, and Firebase, offering live order pricing, spine thickness estimation, document upload pipelines, post-delivery auto-deletion, and admin order controls.',
      architecture:
        'Next.js App Router + TypeScript + Firebase Storage & Auth + Automated Print Estimators',
      highlights: [
        'Real-time print pricing engine and automated book spine thickness calculations.',
        'Privacy-focused document upload pipeline with automated post-delivery cleanup.',
        'Full administrative dashboard for managing custom print and merchandise orders.',
      ],
      metrics: [
        { label: 'Deployment', value: 'Vercel Live' },
        { label: 'Pricing', value: 'Real-Time' },
        { label: 'Framework', value: 'Next.js' },
      ],
      techStack: ['Next.js', 'React', 'TypeScript', 'Firebase'],
      gradient: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 52%, #4338ca 100%)',
      accentHex: '#0ea5e9',
      liveUrl: 'https://suvir-printing.vercel.app',
      repoUrl: 'https://github.com/Vnjvibhash/Print-Hub',
    },
    {
      id: 'needyzone',
      title: 'NeedyZone',
      subtitle: 'Business Security, CCTV & Networking Solutions Web Platform',
      category: 'Web & Full-Stack',
      year: '2026',
      status: 'Production',
      featured: false,
      summary:
        'TypeScript web platform showcasing business surveillance, CCTV/NVR hardware, and enterprise networking solutions.',
      description:
        'Modern TypeScript web storefront and catalog deployed on Vercel for NeedyZone, presenting security cameras, NVR hardware, networking gear, and deployment solutions.',
      architecture: 'TypeScript Web Application + Responsive Product Showcase on Vercel',
      highlights: [
        'Responsive catalog covering CCTV, NVR surveillance, and business networking equipment.',
        'Clean TypeScript architecture deployed on Vercel edge infrastructure.',
      ],
      metrics: [
        { label: 'Hosting', value: 'Vercel' },
        { label: 'Language', value: 'TypeScript' },
        { label: 'Domain', value: 'Security Tech' },
      ],
      techStack: ['TypeScript', 'React', 'Next.js', 'CSS'],
      gradient: 'linear-gradient(135deg, #1e293b 0%, #0284c7 55%, #06b6d4 100%)',
      accentHex: '#0284c7',
      liveUrl: 'https://needyzone.vercel.app',
      repoUrl: 'https://github.com/Vnjvibhash/NeedyZone',
    },
    {
      id: 'workerpass',
      title: 'WorkerPass',
      subtitle: 'Flutter Digital Gate Pass & Workforce Attendance System',
      category: 'Flutter & Mobile',
      year: '2026',
      status: 'Production',
      featured: false,
      summary:
        'Digital gate pass and real-time site attendance system built with Flutter for contract workers, security teams, and visitors.',
      description:
        'WorkerPass replaces manual paper entry registers with a secure, real-time Flutter mobile application to manage contractor check-ins, visitor passes, and site security verification.',
      architecture: 'Flutter Cross-Platform App + Real-Time Gate & Attendance Workflows',
      highlights: [
        'Replaces paper gate registers with fast digital pass generation and verification.',
        'Tracks contract workers, security personnel, and site visitors in real time.',
      ],
      metrics: [
        { label: 'Framework', value: 'Flutter' },
        { label: 'Domain', value: 'Access Control' },
        { label: 'Mode', value: 'Real-Time' },
      ],
      techStack: ['Flutter', 'Dart', 'Mobile UI', 'Security'],
      gradient: 'linear-gradient(135deg, #0f766e 0%, #059669 52%, #10b981 100%)',
      accentHex: '#059669',
      liveUrl: 'https://github.com/Vnjvibhash/WorkerPass',
      repoUrl: 'https://github.com/Vnjvibhash/WorkerPass',
    },
    {
      id: 'url-shield',
      title: 'URL Shield',
      subtitle: 'Customizable Android Link Sanitizer & Anti-Phishing Utility',
      category: 'Android Native',
      year: '2026',
      status: 'Open Source',
      featured: false,
      summary:
        'Native Java Android link intermediary that strips tracking/affiliate parameters, checks hosts, and guards against phishing links.',
      description:
        'URL Shield intercepts outgoing Android URLs to inspect hostnames, strip tracking query parameters and affiliate clutter, clean shared links, and protect users against phishing techniques.',
      architecture: 'Native Android (Java) Intent Filter + Link Parser & Host Security Checks',
      highlights: [
        'Removes URL trackers, affiliate parameters, and unnecessary query fragments.',
        'Inspects destination hosts and helps mitigate common mobile phishing patterns.',
        'Supports customizable link holding and sanitized sharing directly on Android.',
      ],
      metrics: [
        { label: 'Platform', value: 'Android Java' },
        { label: 'Focus', value: 'Link Privacy' },
        { label: 'License', value: 'Open Source' },
      ],
      techStack: ['Android', 'Java', 'Security', 'Privacy'],
      gradient: 'linear-gradient(135deg, #b91c1c 0%, #dc2626 52%, #f97316 100%)',
      accentHex: '#dc2626',
      liveUrl: 'https://github.com/Vnjvibhash/URL-Shield',
      repoUrl: 'https://github.com/Vnjvibhash/URL-Shield',
    },
    {
      id: 'meri-dukan',
      title: 'Meri Dukan — Retail POS & Inventory',
      subtitle: 'Cloud-Native POS, Billing & Inventory Desktop Application',
      category: 'Backend & APIs',
      year: '2026',
      status: 'Production',
      featured: false,
      summary:
        'Enterprise retail POS, billing, customer CRM, and inventory desktop system engineered in Python for specialty retail stores.',
      description:
        'Enterprise cloud-native desktop retail suite tailored for Indian Shringar, cosmetics, jewellery, and fashion accessories stores, handling point-of-sale billing, inventory tracking, customer profiles, and business reporting.',
      architecture: 'Python Desktop POS Engine + Cloud-Backed Inventory & Billing Modules',
      highlights: [
        'End-to-end POS billing, SKU inventory management, and customer CRM.',
        'Tailored workflows for multi-variant fashion, cosmetics, and jewellery stock.',
      ],
      metrics: [
        { label: 'Language', value: 'Python' },
        { label: 'Scope', value: 'POS + ERP' },
        { label: 'Sector', value: 'Retail Ops' },
      ],
      techStack: ['Python', 'POS Billing', 'Inventory CRM', 'Cloud Sync'],
      gradient: 'linear-gradient(135deg, #7e22ce 0%, #a855f7 52%, #ec4899 100%)',
      accentHex: '#9333ea',
      liveUrl: 'https://github.com/Vnjvibhash/Meri-Dukan',
      repoUrl: 'https://github.com/Vnjvibhash/Meri-Dukan',
    },
    {
      id: 'project-cost-calculator',
      title: 'Project Cost & Hiring Rate Calculator',
      subtitle: 'Decoupled Clean-Architecture SaaS Estimation App',
      category: 'Web & Full-Stack',
      year: '2026',
      status: 'Open Source',
      featured: false,
      summary:
        'TypeScript SaaS web application built with clean architecture and a decoupled, testable cost calculation engine.',
      description:
        'Interactive project estimation and hiring rate calculator separating pure domain pricing logic from modern SaaS presentation components for clean testability and predictable quotes.',
      architecture: 'TypeScript Clean Architecture + Pure Domain Calculation Engine',
      highlights: [
        'Decoupled, unit-testable rate and project estimation engine.',
        'Responsive SaaS interface for transparent client scope and budget breakdowns.',
      ],
      metrics: [
        { label: 'Language', value: 'TypeScript' },
        { label: 'Stars', value: '1 Star' },
        { label: 'Pattern', value: 'Clean Arch' },
      ],
      techStack: ['TypeScript', 'Clean Architecture', 'SaaS UI'],
      gradient: 'linear-gradient(135deg, #0369a1 0%, #0284c7 52%, #14b8a6 100%)',
      accentHex: '#0284c7',
      liveUrl: 'https://github.com/Vnjvibhash/Project-Cost-Calculator',
      repoUrl: 'https://github.com/Vnjvibhash/Project-Cost-Calculator',
    },
    {
      id: 'rasa-veda',
      title: 'RasaVeda — Brand Web Experience',
      subtitle: '120 FPS Scroll-Driven Ayurvedic Beverage Showcase',
      category: 'Web & Full-Stack',
      year: '2026',
      status: 'Production',
      featured: false,
      summary:
        'Scroll-driven interactive JavaScript showcase built for RasaVeda cold-pressed Vedic juices and Ayurvedic elixirs.',
      description:
        'High-frame-rate interactive product showcase engineered in JavaScript for RasaVeda, featuring fluid scroll-driven product storytelling and crisp visual pacing.',
      architecture: 'JavaScript 120 FPS Scroll-Driven Animation Pipeline',
      highlights: [
        '120 FPS scroll-synchronized motion and product storytelling transitions.',
        'Crafted specifically for RasaVeda Ayurvedic elixirs and cold-pressed beverages.',
      ],
      metrics: [
        { label: 'Frame Target', value: '120 FPS' },
        { label: 'Language', value: 'JavaScript' },
        { label: 'Motion', value: 'Scroll-Driven' },
      ],
      techStack: ['JavaScript', 'Scroll Animations', 'Web UI'],
      gradient: 'linear-gradient(135deg, #14532d 0%, #15803d 52%, #84cc16 100%)',
      accentHex: '#15803d',
      liveUrl: 'https://github.com/Vnjvibhash/Rasa-Veda',
      repoUrl: 'https://github.com/Vnjvibhash/Rasa-Veda',
    },
    {
      id: 'objectscan-lensforge',
      title: 'ObjectScan (LensForge)',
      subtitle: 'Flutter Camera-Based 3D Object Scanner & Exporter',
      category: 'Flutter & Mobile',
      year: '2025',
      status: 'Open Source',
      featured: false,
      summary:
        'Flutter mobile app scanning real-world objects via device cameras for multi-angle 3D reconstruction, viewing, and export.',
      description:
        'LensForge uses Flutter with native C++ processing to capture multi-angle imagery from smartphone cameras, reconstruct interactive 3D object previews, apply basic edits, and export models locally.',
      architecture: 'Flutter Mobile UI + Native C++ 3D Capture & Model Export Pipeline',
      highlights: [
        'Guided multi-angle camera capture workflow for physical objects.',
        'Interactive mobile 3D viewer with basic model inspection and local export.',
      ],
      metrics: [
        { label: 'Native Layer', value: 'C++ / Flutter' },
        { label: 'Stars', value: '1 Star' },
        { label: 'Output', value: '3D Models' },
      ],
      techStack: ['Flutter', 'C++', 'Dart', '3D Capture'],
      gradient: 'linear-gradient(135deg, #312e81 0%, #6366f1 52%, #38bdf8 100%)',
      accentHex: '#6366f1',
      liveUrl: 'https://github.com/Vnjvibhash/ObjectScan',
      repoUrl: 'https://github.com/Vnjvibhash/ObjectScan',
    },
    {
      id: 'quickorder',
      title: 'QuickOrder',
      subtitle: 'High-Performance React Native & TypeScript Ordering App',
      category: 'Flutter & Mobile',
      year: '2025',
      status: 'Open Source',
      featured: false,
      summary:
        'React Native and TypeScript ordering app built with scalable modular folders, reusable UI components, and optimized lists.',
      description:
        'QuickOrder focuses on responsive ordering UX using modern React Native TypeScript conventions, virtualized list performance, and reusable design primitives.',
      architecture: 'React Native + TypeScript Modular UI + Virtualized List Engine',
      highlights: [
        'Scalable feature-sliced TypeScript folder architecture and reusable components.',
        'Tuned scrolling and item rendering performance for high-item catalogs.',
      ],
      metrics: [
        { label: 'Framework', value: 'React Native' },
        { label: 'Language', value: 'TypeScript' },
        { label: 'Focus', value: 'Fast UX' },
      ],
      techStack: ['React Native', 'TypeScript', 'Mobile UI'],
      gradient: 'linear-gradient(135deg, #c2410c 0%, #ea580c 52%, #f59e0b 100%)',
      accentHex: '#ea580c',
      liveUrl: 'https://github.com/Vnjvibhash/QuickOrder',
      repoUrl: 'https://github.com/Vnjvibhash/QuickOrder',
    },
    {
      id: 'cyber-eye',
      title: 'Cyber Eye',
      subtitle: 'Flutter Digital Identity Analysis & Safety Scoring App',
      category: 'Flutter & Mobile',
      year: '2025',
      status: 'Open Source',
      featured: false,
      summary:
        'Flutter application for digital identity analysis, online profile evaluation, credit checks, and adaptive safety scoring.',
      description:
        'Cyber Eye delivers a clean light/dark Flutter interface giving users tools to evaluate online profiles, inspect digital identity hygiene, and assess safety scores.',
      architecture: 'Flutter Adaptive UI (Light/Dark) + Identity Safety Scoring Modules',
      highlights: [
        'Evaluates digital footprints, profile risk signals, and safety scores.',
        'Responsive Flutter layout supporting full light and dark system themes.',
      ],
      metrics: [
        { label: 'Framework', value: 'Flutter' },
        { label: 'Themes', value: 'Light & Dark' },
        { label: 'Domain', value: 'Cyber Safety' },
      ],
      techStack: ['Flutter', 'Dart', 'Security UX'],
      gradient: 'linear-gradient(135deg, #0f172a 0%, #334155 52%, #06b6d4 100%)',
      accentHex: '#06b6d4',
      liveUrl: 'https://github.com/Vnjvibhash/Cyber-Eye',
      repoUrl: 'https://github.com/Vnjvibhash/Cyber-Eye',
    },
    {
      id: 'whisperwind',
      title: 'WhisperWind — Offline Bluetooth Chat',
      subtitle: 'Secure Offline Peer-to-Peer Bluetooth Messenger in Flutter',
      category: 'Flutter & Mobile',
      year: '2025',
      status: 'Open Source',
      featured: false,
      summary:
        'Flutter peer-to-peer messaging app enabling fast, offline conversations directly over Bluetooth without internet access.',
      description:
        'WhisperWind provides decentralized offline nearby chat over Bluetooth radios with low-latency message relay in Flutter and Dart.',
      architecture: 'Flutter Mobile App + Bluetooth P2P Discovery & Offline Transport',
      highlights: [
        'Peer-to-peer messaging completely free of Wi-Fi or cellular connectivity.',
        'Fast device pairing and responsive offline chat interface.',
      ],
      metrics: [
        { label: 'Transport', value: 'Bluetooth' },
        { label: 'Community', value: '1 Star · 1 Fork' },
        { label: 'Mode', value: '100% Offline' },
      ],
      techStack: ['Flutter', 'Dart', 'Bluetooth', 'Offline P2P'],
      gradient: 'linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 52%, #67e8f9 100%)',
      accentHex: '#0284c7',
      liveUrl: 'https://github.com/Vnjvibhash/WhisperWind',
      repoUrl: 'https://github.com/Vnjvibhash/WhisperWind',
    },
    {
      id: 'django-auth-api',
      title: 'Django Auth REST API',
      subtitle: 'PostgreSQL, Email OTP, JWT & Cloudinary Backend Service',
      category: 'Backend & APIs',
      year: '2025',
      status: 'Open Source',
      featured: false,
      summary:
        'Django REST API backed by PostgreSQL and Cloudinary for email-based authentication, OTP verification, JWT sessions, and password resets.',
      description:
        'Production-oriented Python Django authentication backend built with a custom email-ID user model, PostgreSQL persistence, Cloudinary avatar uploads, Email OTP verification, JWT sign-in/logout, token rotation, and password reset endpoints.',
      architecture:
        'Django REST Framework + Custom Email User Model + PostgreSQL + Cloudinary + JWT',
      highlights: [
        'Email-as-unique-ID custom user model with SignUp avatar upload to Cloudinary.',
        'Complete Email OTP verification, JWT token refresh/logout, and reset flows.',
      ],
      metrics: [
        { label: 'Framework', value: 'Django REST' },
        { label: 'Database', value: 'PostgreSQL' },
        { label: 'Media CDN', value: 'Cloudinary' },
      ],
      techStack: ['Python', 'Django', 'PostgreSQL', 'JWT', 'Cloudinary'],
      gradient: 'linear-gradient(135deg, #064e3b 0%, #047857 52%, #10b981 100%)',
      accentHex: '#047857',
      liveUrl: 'https://github.com/Vnjvibhash/Django-API-with-PostgreSQL-Cloudinary',
      repoUrl: 'https://github.com/Vnjvibhash/Django-API-with-PostgreSQL-Cloudinary',
    },
    {
      id: 'food-delivery-api',
      title: 'Food Delivery REST API',
      subtitle: 'High-Throughput Node.js, Fastify & MongoDB Backend',
      category: 'Backend & APIs',
      year: '2024',
      status: 'Open Source',
      featured: false,
      summary:
        'Low-overhead backend API service for food delivery apps powered by Node.js, Fastify, and MongoDB.',
      description:
        'RESTful backend service engineered with Node.js, the Fastify web framework, and MongoDB schemas to handle restaurant menus, orders, and delivery workflows efficiently.',
      architecture: 'Node.js + Fastify High-Speed HTTP Server + MongoDB Persistence',
      highlights: [
        'Built with Fastify for minimal request overhead and schema-validated endpoints.',
        'Structured MongoDB models tailored for food delivery order flows.',
      ],
      metrics: [
        { label: 'Framework', value: 'Fastify' },
        { label: 'Database', value: 'MongoDB' },
        { label: 'Runtime', value: 'Node.js' },
      ],
      techStack: ['Node.js', 'Fastify', 'JavaScript', 'MongoDB'],
      gradient: 'linear-gradient(135deg, #9a3412 0%, #dc2626 52%, #f59e0b 100%)',
      accentHex: '#dc2626',
      liveUrl: 'https://github.com/Vnjvibhash/Food-Delivery-API',
      repoUrl: 'https://github.com/Vnjvibhash/Food-Delivery-API',
    },
    {
      id: 'phishing-detection-nn',
      title: 'Phishing Website Detector (Neural Net)',
      subtitle: 'Neural Network Classification System & Desktop GUI',
      category: 'Backend & APIs',
      year: '2023',
      status: 'Open Source',
      featured: false,
      summary:
        'Python neural-network security classifier with an interactive GUI to identify phishing URLs and malicious sites.',
      description:
        'End-to-end machine learning cybersecurity project pairing a trained neural network phishing URL detector in Python with a user-friendly desktop inspection GUI.',
      architecture: 'Python Neural Network Classifier + Desktop Inspection GUI',
      highlights: [
        'Earned 13 GitHub Stars and 2 Forks from the developer community.',
        'Combines feature extraction and neural network classification with an interactive GUI.',
      ],
      metrics: [
        { label: 'Stars', value: '13 Stars' },
        { label: 'Forks', value: '2 Forks' },
        { label: 'Language', value: 'Python' },
      ],
      techStack: ['Python', 'Neural Networks', 'Cybersecurity', 'GUI'],
      gradient: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 52%, #ec4899 100%)',
      accentHex: '#7c3aed',
      liveUrl: 'https://github.com/Vnjvibhash/Phishing-Website-Detection-Using-Neural-Network',
      repoUrl: 'https://github.com/Vnjvibhash/Phishing-Website-Detection-Using-Neural-Network',
    },
    {
      id: 'cu-worksheets',
      title: 'CU-WorkSheets (Chandigarh University)',
      subtitle: 'Open-Source CSE Academic Lab & Worksheet Repository',
      category: 'Backend & APIs',
      year: '2024',
      status: 'Open Source',
      featured: false,
      summary:
        'Community-backed Chandigarh University Computer Science worksheet and Jupyter Notebook archive with 22 stars and 11 forks.',
      description:
        'Most-starred open-source educational repository by Vivek Kumar on GitHub, providing structured Computer Science & Engineering worksheets and Jupyter Notebooks for Chandigarh University students.',
      architecture: 'Curated CSE Lab Solutions + Jupyter Notebook Academic Archive',
      highlights: [
        'Most-starred repository on GitHub profile (22 Stars, 11 Forks).',
        'Supports Chandigarh University CSE students across core lab curricula.',
      ],
      metrics: [
        { label: 'Stars', value: '22 Stars' },
        { label: 'Forks', value: '11 Forks' },
        { label: 'Format', value: 'Jupyter' },
      ],
      techStack: ['Jupyter Notebook', 'Python', 'CSE Labs', 'Open Source'],
      gradient: 'linear-gradient(135deg, #991b1b 0%, #dc2626 52%, #f59e0b 100%)',
      accentHex: '#dc2626',
      liveUrl: 'https://github.com/Vnjvibhash/CU-WorkSheets',
      repoUrl: 'https://github.com/Vnjvibhash/CU-WorkSheets',
    },
  ],
  experience: [
    {
      id: 'exp-cogent-patl',
      role: 'Project Assistant Team Leader',
      company: 'Cogent E Services',
      period: 'Oct 2026 — Present · 3 mos',
      location: 'Bengaluru, Karnataka, India · On-site',
      type: 'Full-time',
      summary:
        'Leading frontline project execution, team management, and operational delivery across enterprise banking workflows.',
      achievements: [
        'Driving daily operational coordination, team mentoring, and service-level consistency.',
        'Supporting cross-team alignment and quality benchmarks across customer engagements.',
      ],
      stack: ['Team Leadership', 'Team Management', 'Operations', 'Quality Benchmarks'],
    },
    {
      id: 'exp-cogent-finance',
      role: 'Finance Specialist',
      company: 'Cogent E Services',
      period: 'Oct 2024 — Present · 2 yrs 3 mos',
      location: 'Bengaluru, Karnataka, India',
      type: 'Full-time',
      summary:
        'Optimizing organizational infrastructure nodes and collaborating across cross-functional teams to support high-volume retail banking workflows.',
      achievements: [
        'Optimized network configurations for 50+ organizational nodes, improving connectivity and reducing downtime by 30%.',
        'Collaborated with cross-functional teams to streamline processes for 1M+ monthly customer inquiries.',
      ],
      stack: ['Strategic Communications', 'Retail Banking', 'Network Optimization', 'Process Streamlining'],
    },
    {
      id: 'exp-innovateria-founder',
      role: 'Founder',
      company: 'Innovateria',
      period: 'Mar 2023 — Present · 3 yrs 10 mos',
      location: 'Bengaluru, Karnataka, India · Remote',
      type: 'Self-employed',
      summary:
        'Founded and currently leading Innovateria, driving end-to-end product development, mobile app engineering, scalable Java/web backend architectures, and startup execution.',
      achievements: [
        'Spearheaded cross-platform mobile application development projects (Flutter, React Native, Kotlin/Java) and Play Store deployments.',
        'Architected scalable backend solutions using Java, Node.js, Express, MongoDB, MySQL, and Firebase.',
        'Managed full startup operations from concept and UI/UX design in Figma to production release and market growth.',
      ],
      stack: ['Start-up Leadership', 'Start-up Ventures', 'Java', 'Flutter', 'Node.js', 'Figma'],
    },
    {
      id: 'exp-freelance-dev',
      role: 'Mobile & Web Application Developer',
      company: 'Freelance',
      period: 'Jul 2024 — Present · 2 yrs 6 mos',
      location: 'Bangalore Urban, Karnataka, India · Remote',
      type: 'Freelance',
      summary:
        'Delivering cross-platform Android, iOS, and web solutions using Kotlin, Flutter, Firebase, MySQL, and Google APIs for global clients.',
      achievements: [
        'Achieved 10,000+ downloads within the first month on a WhatsApp Status Saver Android app, demonstrating strong market validation and user engagement.',
        'Built scalable, user-centric mobile and web products integrating Firebase, RESTful APIs, and Google APIs.',
        'Maintained high client satisfaction through strategic project planning and on-time delivery.',
      ],
      stack: ['Kotlin', 'Flutter', 'Firebase', 'MySQL', 'Google APIs', 'Android & iOS'],
    },
    {
      id: 'exp-cogent-sme',
      role: 'Subject Matter Expert – Axis Bank',
      company: 'Cogent E Services',
      period: 'Oct 2024 — Oct 2026 · 2 yrs 1 mo',
      location: 'Bangalore Urban, Karnataka, India · On-site',
      type: 'Full-time',
      summary:
        'Enhanced customer experience and operational performance for Axis Bank through structured query-resolution strategies, agent mentoring, and compliance oversight.',
      achievements: [
        'Implemented structured query-resolution strategies that improved service efficiency, reduced Average Handling Time (AHT), and boosted Net Promoter Score (NPS).',
        'Mentored frontline agents, provided process guidance, and enforced strict banking compliance and quality standards.',
        'Led knowledge-sharing initiatives, streamlined workflows, and resolved complex customer escalations.',
      ],
      stack: ['Axis Bank Compliance', 'RCA Analysis', 'Quality Standards', 'Agent Mentoring', 'NPS Growth'],
    },
    {
      id: 'exp-csi-member',
      role: 'Member',
      company: 'Computer Society Of India (CUSB)',
      period: 'Mar 2023 — Oct 2024 · 1 yr 8 mos',
      location: 'Chandigarh University · Hybrid',
      type: 'Full-time',
      summary:
        'Active technical society member participating in hackathons, collaborative engineering projects, and industry-driven tech events.',
      achievements: [
        'Participated in national and university hackathons (including Rajasthan IT Day Hackathon & E-Suraksha), sharpening algorithmic and system problem-solving.',
        'Collaborated with peer developers and industry professionals on emerging mobile and software engineering initiatives.',
      ],
      stack: ['Hackathons', 'Collaborative Engineering', 'Problem Solving', 'Community Leadership'],
    },
    {
      id: 'exp-wdm',
      role: 'Android App Developer',
      company: 'Web Digital Mantra IT Services Pvt. Ltd.',
      period: 'May 2022 — Aug 2022 · 4 mos',
      location: 'Bengaluru, India',
      type: 'Internship',
      summary:
        'Completed an intensive 45-day Android development internship followed by part-time engineering, shipping native Java Android applications end-to-end.',
      achievements: [
        'Built native Android apps in Java covering the full development lifecycle from UI/UX XML layouts to deployment.',
        'Integrated RESTful APIs and conducted code reviews, optimizing app code for 20% faster loading.',
        'Implemented PayU Money & RazorPay payment solutions alongside debugging and performance refactoring.',
      ],
      stack: ['Android (Java)', 'RESTful APIs', 'PayU Money', 'RazorPay', 'Code Review'],
    },
    {
      id: 'exp-connectwings-jse',
      role: 'Junior Software Engineer',
      company: 'Connectwings Infotech Private Limited',
      period: 'Nov 2020 — Aug 2021 · 10 mos',
      location: 'Mysore, Karnataka, India',
      type: 'Full-time',
      summary:
        'Delivered native Android, cross-platform mobile, and Laravel web solutions in a fast-paced startup environment using Git.',
      achievements: [
        'Built production projects utilizing Laravel, Ionic (Angular), React Native, native Android (Java), and Flutter.',
        'Integrated Google Maps, geolocation, and Firebase authentication systems into mobile applications.',
        'Implemented Paytm, PayU Money, and RazorPay payment gateways for end-to-end online checkout flows.',
      ],
      stack: ['Laravel', 'Ionic (Angular)', 'React Native', 'Flutter', 'Android (Java)', 'Google Maps', 'Firebase Auth', 'Payment Gateways'],
    },
    {
      id: 'exp-connectwings-intern',
      role: 'Software Engineer Intern',
      company: 'Connectwings Infotech Private Limited',
      period: 'Oct 2020 · 1 mo',
      location: 'Mysore, Karnataka, India',
      type: 'Internship',
      summary:
        'Expanded cross-platform mobile and full-stack web engineering skills across Ionic (Angular), React Native, Flutter, and Laravel.',
      achievements: [
        'Built cross-platform mobile modules with Ionic Framework, React Native, and Flutter.',
        'Developed backend and web features using Laravel to deliver scalable full-stack applications.',
      ],
      stack: ['Ionic Framework', 'React Native', 'Flutter', 'Laravel'],
    },
    {
      id: 'exp-connectwings-trainee',
      role: 'Internship Trainee (Game Developer)',
      company: 'Connectwings Infotech Private Limited',
      period: 'Jul — Aug 2020 · 1 mo',
      location: 'Mysore, Karnataka, India',
      type: 'Full-time',
      summary:
        'Served as Trainee Game Developer (July 23 – August 30) specializing in interactive browser-based game development with Phaser3.',
      achievements: [
        'Implemented interactive game mechanics and JavaScript-based game programming using the Phaser3 framework.',
        'Applied interactive design principles focused on player engagement.',
      ],
      stack: ['Phaser3', 'JavaScript', 'Game Mechanics', 'Software Development'],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Engineering (B.E.) in Computer Science & Engineering (CSE)',
      institution: 'Chandigarh University, Punjab, India',
      period: '2021 — 2024',
      highlights: [
        'Academic Gold Medalist (2022–23) for top academic performance in Computer Science & Engineering.',
        '1st Runner-Up at Rajasthan IT Day Hackathon (March 2023) — built Android financial inclusion app "Unnati", winning a ₹20-lakh Government of Rajasthan work order.',
        'Top 5 Finalist at the E-Suraksha Cybersecurity Hackathon organized by Chandigarh University.',
        'Focused on Software Architecture, Database Management Systems, Cloud Computing, and Networks.',
      ],
    },
    {
      degree: 'Diploma in Computer Science & Engineering (CSE)',
      institution: 'Hindustan Electronics Academy, Bengaluru, India',
      period: '2017 — 2020',
      highlights: [
        'Focused on Computer Science Fundamentals, Data Structures & Algorithms, and Software Engineering Basics.',
        'Built foundational Android Java and responsive web applications.',
      ],
    },
  ],
  skills: [
    {
      id: 'mobile',
      category: 'Mobile & Cross-Platform',
      description: 'Flutter, Dart, React Native & Native Android (Kotlin / Java)',
      cpuLoad: 95,
      items: [
        { name: 'Flutter & Dart', level: 96, years: '3+ yrs', detail: 'Clean Architecture, Provider, Play Store & iOS apps' },
        { name: 'Android Native (Kotlin & Java)', level: 92, years: '3+ yrs', detail: 'XML, Scoped Storage, Payment Gateways, Play Console' },
        { name: 'React Native & Ionic (Angular)', level: 88, years: '2+ yrs', detail: 'Cross-platform e-commerce, Phaser3 & mobile delivery' },
      ],
    },
    {
      id: 'frontend',
      category: 'Frontend & Web Engineering',
      description: 'React, Next.js, JavaScript, HTML5, CSS3 & UI Systems',
      cpuLoad: 92,
      items: [
        { name: 'React, Next.js & Vite', level: 93, years: '3+ yrs', detail: 'SPAs, App Router, Admin Panels & Dashboards' },
        { name: 'JavaScript & TypeScript', level: 92, years: '3+ yrs', detail: 'Modern ES6+, Redux Toolkit, Axios, Three.js' },
        { name: 'HTML5, CSS3, Bootstrap & jQuery', level: 94, years: '4+ yrs', detail: 'Responsive layouts, CSS Modules, Lightning CSS' },
      ],
    },
    {
      id: 'backend',
      category: 'Backend, APIs & Databases',
      description: 'Node.js, Express, Laravel, Django, Firebase & Databases',
      cpuLoad: 90,
      items: [
        { name: 'Node.js & Express.js', level: 92, years: '3+ yrs', detail: 'RESTful APIs, JWT Auth, E-commerce Server Engines' },
        { name: 'Firebase & Appwrite', level: 94, years: '3+ yrs', detail: 'Realtime DB, Firestore, Auth, Cloud Messaging' },
        { name: 'MongoDB, PostgreSQL, MySQL & SQLite', level: 88, years: '3+ yrs', detail: 'Schema design, query tuning & data modeling' },
        { name: 'Laravel, Python & Django', level: 82, years: '2+ yrs', detail: 'Web backends, API gateways & server integrations' },
      ],
    },
    {
      id: 'design-ops',
      category: 'Design, Payments & Workflow',
      description: 'Figma, Photoshop, Payment Gateways & Engineering Craft',
      cpuLoad: 88,
      items: [
        { name: 'Figma & Adobe Photoshop', level: 88, years: '3+ yrs', detail: 'UI/UX flows, Play Store assets & brand previews' },
        { name: 'Payment Integrations', level: 90, years: '3+ yrs', detail: 'Razorpay, Stripe, Paytm, PayU Money' },
        { name: 'Git, GitHub, Postman & Agile', level: 92, years: '4+ yrs', detail: 'Clean Code, Design Patterns, RCA & code reviews' },
      ],
    },
  ],
  notifications: [
    {
      id: 'notif-1',
      app: 'System',
      title: 'Welcome to Vivek Kumar’s PortfolioOS',
      body: 'Loaded 30 GitHub & Play Store projects, 10 LinkedIn career roles, and full education records.',
      time: 'Just now',
    },
    {
      id: 'notif-2',
      app: 'Safari',
      title: '30 Production & GitHub Projects Ready',
      body: 'Browse Shop-Orbit, Innovateria Shop APIs, WhatsApp Status Saver, and LoanLens inside Finder or Safari.',
      time: '1m ago',
    },
    {
      id: 'notif-3',
      app: 'Terminal',
      title: 'Interactive Shell Active',
      body: 'Run `neofetch`, `projects`, `cat about.txt`, or `open safari` inside Terminal.',
      time: '3m ago',
    },
  ],
};

export interface WallpaperOption {
  id: WallpaperId;
  name: string;
  subtitle: string;
  previewGradient: string;
}

export const WALLPAPERS: WallpaperOption[] = [
  {
    id: 'tahoe-liquid',
    name: 'Tahoe Liquid Blue',
    subtitle: 'Signature refractive waves',
    previewGradient: 'linear-gradient(135deg, #0b1d48 0%, #1d4ed8 42%, #38bdf8 78%, #bae6fd 100%)',
  },
  {
    id: 'crimson-silk',
    name: 'Crimson Silk',
    subtitle: 'Matched to Brand Logo',
    previewGradient: 'linear-gradient(135deg, #1f0610 0%, #881337 42%, #e11d48 76%, #fb7185 100%)',
  },
  {
    id: 'sequoia-sunrise',
    name: 'Sequoia Sunrise',
    subtitle: 'Warm alpine dusk & amber mist',
    previewGradient: 'linear-gradient(135deg, #1e1b4b 0%, #9d174d 40%, #f97316 78%, #fde047 100%)',
  },
  {
    id: 'sonoma-aurora',
    name: 'Sonoma Aurora',
    subtitle: 'Emerald & teal kinetic currents',
    previewGradient: 'linear-gradient(135deg, #042f2e 0%, #0f766e 44%, #10b981 76%, #67e8f9 100%)',
  },
  {
    id: 'obsidian-depth',
    name: 'Obsidian Pro',
    subtitle: 'Minimalist studio graphite',
    previewGradient: 'linear-gradient(135deg, #09090b 0%, #18181b 45%, #312e81 82%, #4c1d95 100%)',
  },
];
