import bostaimage from "/src/assets/bosta.png"; // Import the image
import fixiezimage from "/src/assets/Fixiez.svg";
import movieAppimage from "/src/assets/movie_app.jpg";
import togetherimage from "/src/assets/together.png";
import phoneimage from "/src/assets/phone.jpeg";
import newsAppimage from "/src/assets/News.jpg";
import uixfyImage from "/src/assets/uixfy.svg";
import elecadiIcon from "/src/assets/elecadi-icon.png";
import rateelTaxiIcon from "/src/assets/rateel-taxi-icon.jpg";
import canSpeechIcon from "/src/assets/can-speech-icon.png";
import rentcarzIcon from "/src/assets/rentcarz-icon.png";
import fahsyPartnersIcon from "/src/assets/fahsy-partners-icon.png";
import egyGymIcon from "/src/assets/egy-gym-icon.png";
import memoryChatIcon from "/src/assets/memorychat-icon.png";
import asaarAlsouqIcon from "/src/assets/asaar-alsouq-icon.png";

const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      greeting: "Hello, I'm",
      name: "Yahia Samir",
      title: "Flutter Developer",
      description:
        "Flutter engineer with 2+ years of experience and 7+ production apps on Android and iOS, with a Kotlin & Swift background. I build offline-first, scalable apps with Clean Architecture, BLoC, Supabase, Firebase and PowerSync, shipped to apps with 10K+ total downloads.",
      contactBtn: "Contact Me",
      projectsBtn: "View Projects",
      resumeBtn: "My Resume",
    },
    about: {
      title: "About Me",
      subtitle:
        "A dedicated developer with a passion for creating impactful digital solutions",
      paragraphs: [
        "Flutter engineer with 2+ years of experience delivering 7+ production mobile applications across Android and iOS. Strong background in Clean Architecture, SOLID principles, offline-first systems, and scalable Flutter development.",
        "I build and maintain production apps with BLoC, Supabase, Firebase, PowerSync and CI/CD, deploying across mobile and desktop. The apps I've worked on have 10K+ total downloads, and I care about performance, reliability, and user experience.",
      ],
      details: {
        age: "Age",
        experience: "Experience",
        email: "Email",
        location: "Location",
        languages: "Languages",
        availability: "Availability",
        years: "years",
        locationValue: "Egypt",
        languagesValue: "English, Arabic",
        availabilityValue: "Available",
      },
      contactBtn: "Let's Talk",
    },
    experience: {
      title: "Education & Experience",
      educationTab: "Education",
      workTab: "Work Experience",
      education: [
        {
          degree: "Bachelor of Computer Science",
          institution: "Suez Canal University",
          date: "2018 - 2022",
          description:
            "GPA: 3.15 (Very Good). Graduation project: Excellent.",
        },
      ],
      work: [
        {
          position: "Flutter Developer",
          company: "MemoryChat (Remote)",
          date: "Jun 2026 – Present",
          description:
            "• Developing an AI-powered, subscription-based app with Flutter, Supabase, and PowerSync across mobile and desktop platforms. • Implementing offline-first synchronization, voice recording/playback, and real-time data experiences.",
        },
        {
          position: "Flutter Developer (Freelance)",
          company: "Self-Employed — Alexandria, Egypt",
          date: "Oct 2024 – Present",
          description:
            "• Architected and delivered cross-platform Flutter apps using Clean Architecture, SOLID, and the Repository pattern. • Integrated REST APIs (Dio), Firebase (Auth, Firestore, FCM), and Supabase (PostgreSQL, Auth, Storage, Edge Functions). • Configured Flutter Flavors (dev/staging/prod) with environment variables for API keys and feature flags. • Profiled and optimized performance with Flutter DevTools; wrote unit, widget, and integration tests.",
        },
        {
          position: "Mobile Developer (Android & iOS)",
          company: "Ebdaa Digital Technology — Doha, Qatar (Remote)",
          date: "Jan 2026 – Apr 2026",
          description:
            "• Developed native Android (Kotlin) and iOS (Swift) apps using Clean Architecture and Firebase services. • Worked with GitHub Actions, Fastlane, app signing, deployment workflows, and store release management.",
        },
        {
          position: "IT Specialist – Reserve Officer",
          company: "Egyptian Armed Forces",
          date: "Oct 2022 – Oct 2024",
          description:
            "• Managed IT infrastructure and resolved technical issues, maintaining 99% system uptime. • Automated internal workflows, improving operational efficiency by 20%.",
        },
        {
          position: "Flutter & iOS Intern",
          company: "Information Technology Institute (ITI)",
          date: "Jul 2020 – Aug 2021",
          description:
            "• Built mobile features with Flutter and native iOS (Swift/UIKit). • Implemented reusable UI components using MVC and MVVM.",
        },
      ],
    },
    projects: {
      title: "My Projects",
      subtitle:
        "Here are some of the projects I've worked on. Each one has taught me valuable lessons and helped me grow as a developer.",
      items: [
        {
          title: "MemoryChat — AI Memory Platform",
          description:
            "AI-powered chat and memory-saving platform with subscription-based monetization and offline-first sync across mobile and desktop.",
          image: memoryChatIcon,
          technologies: ["Flutter", "Supabase", "PowerSync", "AI", "BLoC", "Offline-first"],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=app.memorychat.app",
        },
        {
          title: "Egy Gym App",
          description:
            "Multi-role gym management platform (Admin, Coach, Reception, Trainee) with workout programs, BMR-based nutrition plans, body analytics, real push notifications, and a full Arabic RTL UI.",
          image: egyGymIcon,
          technologies: ["Flutter", "Supabase", "Firebase FCM", "BLoC/Cubit", "Clean Architecture"],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.egy_gym.app",
          appStoreUrl: "https://apps.apple.com/eg/app/egy-gym-app/id6768382862",
        },
        {
          title: "Asaar Alsouq — Market Prices Tracker",
          description:
            "Tracks everyday market prices with offline-first data and real-time price alerts.",
          image: asaarAlsouqIcon,
          technologies: ["Flutter", "Offline-first", "Real-time Price Alerts"],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.asaaralsouq.app",
        },
        {
          title: "Elecadi",
          description:
            "Electronics e-commerce app: product browsing, purchasing, and order tracking.",
          image: elecadiIcon,
          technologies: ["Flutter", "Flutter Flavors", "Performance Optimization", "Store Release"],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.elcadi.app.com",
          appStoreUrl: "https://apps.apple.com/us/app/elecadi/id6468905939",
        },
        {
          title: "Rateel Taxi",
          description:
            "Taxi booking with ride requests, payments, and real-time driver tracking.",
          image: rateelTaxiIcon,
          technologies: ["Flutter", "Real-time Tracking", "Payment Integration", "Dart Streams"],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.codeCraft.rateelTaxi",
        },
        {
          title: "CAN — Speech Therapy Platform",
          description:
            "Connects users with speech therapy specialists and centers with a clean, accessible UI.",
          image: canSpeechIcon,
          technologies: [
            "Flutter",
            "Clean Architecture",
            "Bloc",
            "REST APIs",
            "Offline-first",
          ],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.can.canelmarg",
        },
        {
          title: "Rentcarz.com",
          description:
            "Car rental marketplace: browse vehicles, book rentals, and manage reservations — Android & iOS.",
          image: rentcarzIcon,
          technologies: [
            "Kotlin",
            "Swift",
            "Firebase",
            "REST APIs",
            "Clean Architecture",
          ],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.ebdaa.carrent",
          appStoreUrl: "https://apps.apple.com/us/app/rentcarz-com/id6744922629",
        },
        {
          title: "Fahsy Partners",
          description:
            "Partner app for Qatar’s Fahsy vehicle inspection network: assignments, reports, and field workflows.",
          image: fahsyPartnersIcon,
          technologies: [
            "Kotlin",
            "Swift",
            "Firebase",
            "REST APIs",
            "Maps",
          ],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.qat.inspector",
          appStoreUrl:
            "https://apps.apple.com/us/app/fahsy-partners-%D8%B4%D8%B1%D9%83%D8%A7%D8%A1-%D9%81%D8%AD%D8%B5%D9%8A/id6741736665",
        },
        {
          title: "Fixiez App",
          description:
            "Home services app for booking maintenance technicians, with a wallet and rating system.",
          image: fixiezimage,
          technologies: [
            "Flutter",
            "Clean Architecture",
            "Dio",
            "Bloc",
            "Wallet & Rating System",
          ],
          githubUrl: "https://github.com/yahia-SA/fixiez",
          liveUrl: "https://github.com/yahia-SA/fixiez",
        },
        {
          title: "Together App",
          description:
            "A social App connecting people with shared interests and activities.",
          image: togetherimage,
          technologies: [
            "Flutter",
            "Rest API",
            "Shared Preferences",
            "Dio",
            "Bloc",
          ],
          githubUrl: "https://github.com/yahia-SA/together/tree/yahia",
          liveUrl: "https://github.com/yahia-SA/together/tree/yahia",
        },
        {
          title: "Bosta Task",
          description:
            "A shipment tracking and management system with real-time updates.",
          image: bostaimage,
          technologies: ["Ios", "RxSwift", "Moya"],
          githubUrl: "https://github.com/yahia-SA/BostaTask",
          liveUrl: "https://github.com/yahia-SA/BostaTask",
        },
        {
          title: "Movie App",
          description:
            "A modern movie browsing application with advanced search features.",
          image: movieAppimage,
          technologies: ["Flutter", "API Integration", "Responsive Design"],
          githubUrl: "https://github.com/yahia-SA/api-MovieApp-",
          liveUrl: "https://github.com/yahia-SA/api-MovieApp-",
        },
        {
          title: "Simple Contacts List App",
          description: "A simple contacts list app built with Swift.",
          image: phoneimage,
          technologies: ["Swift", "UIkit"],
          githubUrl: "https://github.com/yahia-SA/ContactsListApp",
          liveUrl: "https://github.com/yahia-SA/ContactsListApp",
        },
        {
          title: "News App",
          description:
            "A news app displaying the latest news from various sources.",
          image: newsAppimage,
          technologies: [
            "Flutter",
            "Bloc",
            "ScreenUtil",
            "EasyLocalization",
            "CachedNetworkImage",
            "Dio",
          ],
          githubUrl: "https://github.com/yahia-SA/news_app",
          liveUrl: "https://github.com/yahia-SA/news_app",
        },
        {
          title: "UIXFY Studio",
          description:
            "A creative UI/UX design studio specializing in building seamless, user-centered digital experiences that combine design excellence with functionality.",
          image: uixfyImage,
          technologies: [
            "Flutter",
            "Bloc",
            "ScreenUtil",
          ],
          githubUrl: "https://uixfy-studio.vercel.app/",
          // githubUrl: "https://github.com/yahia-SA/uixfy_studio",
          liveUrl: "https://uixfy-studio.vercel.app/",
        },

      ],
    },
    skills: {
      title: "Skills & Expertise",
      subtitle:
        "I've gained a wide range of skills throughout my career. Here's a comprehensive overview of my technical and professional capabilities.",
      technicalTitle: "Technical Skills",
      professionalTitle: "Professional Skills",
      languagesTitle: "Languages",
      technical: [
        { name: "Flutter / Dart", level: 95 },
        { name: "BLoC / Cubit, Riverpod, Provider", level: 92 },
        { name: "Clean Architecture, MVVM, SOLID", level: 90 },
        { name: "Supabase & PowerSync", level: 88 },
        { name: "Firebase (Auth, Firestore, FCM, Functions)", level: 90 },
        { name: "REST APIs, Dio, Retrofit", level: 92 },
        { name: "Kotlin", level: 88 },
        { name: "Swift (UIKit, SwiftUI)", level: 90 },
        { name: "Hive, SQLite, SharedPreferences", level: 88 },
        { name: "Unit & Widget Testing", level: 80 },
        { name: "CI/CD (GitHub Actions, Codemagic, Fastlane)", level: 82 },
        { name: "App Release (Play Console, App Store Connect)", level: 88 },
        { name: "Performance (Flutter DevTools)", level: 85 },
        { name: "Git & Code Review", level: 88 },
      ],
      professional: [
        { name: "Problem Solving", level: 95 },
        { name: "Project Management", level: 85 },
        { name: "Team Collaboration", level: 90 },
        { name: "Communication", level: 90 },
        { name: "Agile / Scrum", level: 85 },
      ],
      languages: [
        { name: "English", level: 90 },
        { name: "Arabic", level: 100 },
      ],
    },
    contact: {
      title: "Contact Me",
      subtitle:
        "Have a project in mind or just want to say hello? Feel free to reach out!",
      formTitle: "Send Me a Message",
      getInTouchTitle: "Get in Touch",
      getInTouchText:
        "Feel free to contact me through any of these platforms. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
      availabilityTitle: "Work Availability",
      availabilityText:
        "I'm currently available for freelance work or full-time positions. If you have a project that you want to get started or think you need my help with something, then get in touch.",
      viewPortfolioBtn: "View My Portfolio",
      form: {
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
        send: "Send Message",
        sending: "Sending...",
        nameError: "Please enter your name",
        emailRequiredError: "Please enter your email",
        emailInvalidError: "Please enter a valid email",
        subjectError: "Please enter a subject",
        messageError: "Please enter your message",
        successMessage:
          "Thank you for your message! I'll get back to you as soon as possible.",
      },
    },
    footer: {
      copyright: "All Rights Reserved.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "عنّي",
      experience: "الخبرة",
      projects: "المشاريع",
      skills: "المهارات",
      contact: "اتصل بي",
    },
    hero: {
      greeting: "مرحبًا، أنا",
      name: "يحيى سمير",
      title: "مطوّر Flutter",
      description:
        "مطوّر Flutter بخبرة تزيد عن سنتين وأكثر من 7 تطبيقات منشورة على أندرويد و iOS، مع خلفية في Kotlin و Swift. أبني تطبيقات قابلة للتوسع تعمل دون اتصال باستخدام Clean Architecture و BLoC و Supabase و Firebase و PowerSync، لتطبيقات تجاوز مجموع تنزيلاتها 10 آلاف.",
      contactBtn: "اتصل بي",
      projectsBtn: "عرض المشاريع",
      resumeBtn: "السيرة الذاتية",
    },
    about: {
      title: "عنّي",
      subtitle: "مطور مكرس له شغف بإنشاء حلول رقمية ذات تأثير",
      paragraphs: [
        "مطوّر Flutter بخبرة تزيد عن سنتين، سلّمت أكثر من 7 تطبيقات موبايل منشورة على أندرويد و iOS. لدي خلفية قوية في Clean Architecture ومبادئ SOLID والأنظمة التي تعمل دون اتصال وتطوير Flutter القابل للتوسع.",
        "أبني تطبيقات إنتاجية وأصونها باستخدام BLoC و Supabase و Firebase و PowerSync و CI/CD، وأنشرها على الموبايل وسطح المكتب. تجاوز مجموع تنزيلات التطبيقات التي عملت عليها 10 آلاف، وأهتم بالأداء والاعتمادية وتجربة المستخدم.",
      ],
      details: {
        age: "العمر",
        experience: "الخبرة",
        email: "البريد الإلكتروني",
        location: "الموقع",
        languages: "اللغات",
        availability: "التوافر",
        years: "سنة",
        locationValue: "مصر",
        languagesValue: "الإنجليزية، العربية",
        availabilityValue: "متاح",
      },
      contactBtn: "لنلتقي",
    },
    experience: {
      title: "التعليم والخبرة",
      educationTab: "التعليم",
      workTab: "الخبرة العملية",
      education: [
        {
          degree: "بكاليروس في علوم الحاسوب",
          institution: "جامعة قناة السويس",
          date: "2018 - 2022",
          description:
            "المعدل: 3.15 (جيد جدًا). مشروع التخرج: ممتاز.",
        },
      ],
      work: [
        {
          position: "مطوّر Flutter",
          company: "MemoryChat (عن بُعد)",
          date: "يونيو 2026 – حتى الآن",
          description:
            "• أطوّر تطبيقًا مدعومًا بالذكاء الاصطناعي قائمًا على الاشتراكات باستخدام Flutter و Supabase و PowerSync على الموبايل وسطح المكتب. • أنفّذ مزامنة تعمل دون اتصال، وتسجيل الصوت وتشغيله، وتجارب بيانات لحظية.",
        },
        {
          position: "مطوّر Flutter (عمل حر)",
          company: "عمل حر — الإسكندرية، مصر",
          date: "أكتوبر 2024 – حتى الآن",
          description:
            "• صمّمت وسلّمت تطبيقات Flutter متعددة المنصات باستخدام Clean Architecture و SOLID ونمط Repository. • دمجت واجهات REST (Dio) و Firebase (Auth، Firestore، FCM) و Supabase (PostgreSQL، Auth، Storage، Edge Functions). • أعددت Flutter Flavors (dev/staging/prod) مع متغيرات بيئة لمفاتيح API ومفاتيح الميزات. • حلّلت الأداء وحسّنته بـ Flutter DevTools، وكتبت اختبارات وحدة وواجهة وتكامل.",
        },
        {
          position: "مطوّر موبايل (أندرويد و iOS)",
          company: "إبداع للتكنولوجيا الرقمية — الدوحة، قطر (عن بُعد)",
          date: "يناير 2026 – أبريل 2026",
          description:
            "• طوّرت تطبيقات أندرويد (Kotlin) و iOS (Swift) أصلية وفق Clean Architecture وخدمات Firebase. • عملت مع GitHub Actions و Fastlane وتوقيع التطبيقات وسير عمل النشر وإدارة الإصدارات على المتاجر.",
        },
        {
          position: "أخصائي تقنية معلومات — ضابط احتياط",
          company: "القوات المسلحة المصرية",
          date: "أكتوبر 2022 – أكتوبر 2024",
          description:
            "• أدرت البنية التحتية التقنية وحللت المشكلات، مع الحفاظ على تشغيل الأنظمة بنسبة 99%. • أتمتة سير العمل الداخلي ورفع الكفاءة التشغيلية بنسبة 20%.",
        },
        {
          position: "متدرب Flutter و iOS",
          company: "معهد تكنولوجيا المعلومات (ITI)",
          date: "يوليو 2020 – أغسطس 2021",
          description:
            "• طوّرت ميزات موبايل بـ Flutter و iOS الأصلي (Swift/UIKit). • نفّذت مكوّنات واجهة قابلة لإعادة الاستخدام بـ MVC و MVVM.",
        },
      ],
    },
    projects: {
      title: "مشاريعي",
      subtitle:
        "إليك بعض المشاريع التي عملت عليها. كل واحد منها علمني دروسًا قيمة وساعدني على النمو كمطور.",
      items: [
        {
          title: "MemoryChat — منصة ذاكرة بالذكاء الاصطناعي",
          description:
            "منصة محادثة وحفظ ذكريات مدعومة بالذكاء الاصطناعي، باشتراكات مدفوعة ومزامنة تعمل دون اتصال على الموبايل وسطح المكتب.",
          image: memoryChatIcon,
          technologies: ["فلاتر", "Supabase", "PowerSync", "ذكاء اصطناعي", "BLoC", "يعمل دون اتصال"],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=app.memorychat.app",
        },
        {
          title: "تطبيق إيجي جيم (Egy Gym App)",
          description:
            "منصة متكاملة لإدارة الصالات الرياضية بأربعة أدوار (مدير، مدرب، استقبال، متدرب)، تشمل برامج التمارين وخطط تغذية مبنية على BMR وتحليلات الجسم وإشعارات فورية وواجهة عربية كاملة من اليمين لليسار.",
          image: egyGymIcon,
          technologies: [
            "فلاتر",
            "سوبابيس",
            "إشعارات فايربيس",
            "بلوك (BLoC/Cubit)",
            "Clean Architecture",
          ],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.egy_gym.app",
          appStoreUrl: "https://apps.apple.com/eg/app/egy-gym-app/id6768382862",
        },
        {
          title: "أسعار السوق — متابعة أسعار السوق",
          description:
            "يتابع أسعار السوق اليومية مع بيانات تعمل دون اتصال وتنبيهات فورية بتغيّر الأسعار.",
          image: asaarAlsouqIcon,
          technologies: ["فلاتر", "يعمل دون اتصال", "تنبيهات أسعار لحظية"],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.asaaralsouq.app",
        },
        {
          title: "إليكادي (Elecadi)",
          description:
            "تطبيق تجارة إلكترونية للإلكترونيات: تصفّح المنتجات والشراء وتتبّع الطلبات.",
          image: elecadiIcon,
          technologies: [
            "فلاتر",
            "Flutter Flavors",
            "تحسين الأداء",
            "النشر على المتاجر",
          ],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.elcadi.app.com",
          appStoreUrl: "https://apps.apple.com/us/app/elecadi/id6468905939",
        },
        {
          title: "راتيل تاكسي (Rateel Taxi)",
          description:
            "حجز سيارات أجرة مع طلبات الرحلات والدفع وتتبّع السائق لحظيًا.",
          image: rateelTaxiIcon,
          technologies: ["فلاتر", "تتبّع لحظي", "بوابات دفع", "Dart Streams"],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.codeCraft.rateelTaxi",
        },
        {
          title: "CAN — منصة علاج النطق",
          description:
            "يربط المستخدمين بأخصائيي علاج النطق والمراكز بواجهة نظيفة وسهلة الوصول.",
          image: canSpeechIcon,
          technologies: [
            "فلاتر",
            "Clean Architecture",
            "Bloc",
            "REST APIs",
            "يعمل دون اتصال",
          ],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.can.canelmarg",
        },
        {
          title: "Rentcarz.com",
          description:
            "سوق لتأجير السيارات: تصفّح المركبات، احجز التأجير، وأدر الحجوزات — أندرويد وآيفون.",
          image: rentcarzIcon,
          technologies: [
            "Kotlin",
            "Swift",
            "Firebase",
            "REST APIs",
            "Clean Architecture",
          ],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.ebdaa.carrent",
          appStoreUrl: "https://apps.apple.com/us/app/rentcarz-com/id6744922629",
        },
        {
          title: "Fahsy Partners — شركاء فحصي",
          description:
            "تطبيق للشركاء في شبكة فحصي لمركبات قطر: المهام، التقارير، وسير العمل الميداني.",
          image: fahsyPartnersIcon,
          technologies: [
            "Kotlin",
            "Swift",
            "Firebase",
            "REST APIs",
            "خرائط",
          ],
          googlePlayUrl:
            "https://play.google.com/store/apps/details?id=com.qat.inspector",
          appStoreUrl:
            "https://apps.apple.com/us/app/fahsy-partners-%D8%B4%D8%B1%D9%83%D8%A7%D8%A1-%D9%81%D8%AD%D8%B5%D9%8A/id6741736665",
        },
        {
          title: "تطبيق Fixiez",
          description: "تطبيق خدمات منزلية لحجز فنيي الصيانة، مع محفظة ونظام تقييم.",
          image: fixiezimage,
          technologies: [
            "فلاتر",
            "Clean Architecture",
            "Dio",
            "Bloc",
            "محفظة ونظام تقييم",
          ],
          githubUrl: "https://github.com/yahia-SA/fixiez",
          liveUrl: "https://github.com/yahia-SA/fixiez",
        },
        {
          title: "تطبيق Together",
          description:
            "تطبيق اجتماعية تربط الأشخاص ذوي الاهتمامات والأنشطة المشتركة.",
          image: togetherimage,
          technologies: [
            "فلاتر",
            "REST API",
            "Shared Preferences",
            "Dio",
            "Bloc",
          ],
          githubUrl: "https://github.com/yahia-SA/together/tree/yahia",
          liveUrl: "https://github.com/yahia-SA/together/tree/yahia",
        },
        {
          title: "Bosta Task",
          description: "نظام تتبع وإدارة الشحنات مع تحديثات فورية.",
          image: bostaimage,
          technologies: ["آيفون", "RxSwift", "Moya"],
          githubUrl: "https://github.com/yahia-SA/BostaTask",
          liveUrl: "https://github.com/yahia-SA/BostaTask",
        },
        {
          title: "تطبيق الأفلام",
          description: "تطبيق حديث لاستعراض الأفلام مع ميزات بحث متقدمة.",
          image: movieAppimage,
          technologies: ["فلاتر", "API Integration", "تصميم مرن"],
          githubUrl: "https://github.com/yahia-SA/api-MovieApp-",
          liveUrl: "https://github.com/yahia-SA/api-MovieApp-",
        },
        {
          title: "تطبيق قائمة جهات الاتصال البسيطة",
          description: "تطبيق قائمة جهات اتصال بسيط تم إنشاؤه باستخدام Swift.",
          image: phoneimage,
          technologies: ["Swift", "UIkit"],
          githubUrl: "https://github.com/yahia-SA/ContactsListApp",
          liveUrl: "https://github.com/yahia-SA/ContactsListApp",
        },
        {
          title: "تطبيق الاخبار",
          description: "تطبيق يعرض الاخبار الحديثة من مصادر مختلفة.",
          image: newsAppimage,
          technologies: [
            "فلاتر",
            "API Integration",
            "Bloc",
            "ScreenUtil",
            "EasyLocalization",
            "CachedNetworkImage",
            "Dio",
            "تصميم مرن",
          ],
          githubUrl: "https://github.com/yahia-SA/news_app",
          liveUrl: "https://github.com/yahia-SA/news_app",
        },
        {
          title: "UIXFY Studio",
          description:
            "استوديو تصميم UI/UX إبداعي متخصص في بناء تجارب رقمية سلسة وموجهة للمستخدم تجمع بين التميز في التصميم والوظائف.",
          image: uixfyImage,
          technologies: [
            "فلاتر",
            "Bloc",
            "ScreenUtil",
          ],
          githubUrl: "https://uixfy-studio.vercel.app/",
          // githubUrl: "https://github.com/yahia-SA/uixfy_studio",
          liveUrl: "https://uixfy-studio.vercel.app/",
        },
      ],
    },
    skills: {
      title: "المهارات والخبرة",
      subtitle:
        "لقد اكتسبت مجموعة واسعة من المهارات طوال مسيرتي المهنية. إليك نظرة شاملة على قدراتي التقنية والمهنية.",
      technicalTitle: "المهارات التقنية",
      professionalTitle: "المهارات المهنية",
      languagesTitle: "اللغات",
      technical: [
        { name: "فلاتر / دارت", level: 95 },
        { name: "BLoC / Cubit، Riverpod، Provider", level: 92 },
        { name: "Clean Architecture، MVVM، SOLID", level: 90 },
        { name: "Supabase و PowerSync", level: 88 },
        { name: "Firebase (Auth، Firestore، FCM، Functions)", level: 90 },
        { name: "واجهات REST، Dio، Retrofit", level: 92 },
        { name: "كوتلين", level: 88 },
        { name: "سويفت (UIKit، SwiftUI)", level: 90 },
        { name: "Hive، SQLite، SharedPreferences", level: 88 },
        { name: "اختبارات الوحدة والواجهة", level: 80 },
        { name: "CI/CD (GitHub Actions، Codemagic، Fastlane)", level: 82 },
        { name: "نشر التطبيقات (Play Console، App Store Connect)", level: 88 },
        { name: "الأداء (Flutter DevTools)", level: 85 },
        { name: "Git ومراجعة الكود", level: 88 },
      ],
      professional: [
        { name: "حل المشكلات", level: 95 },
        { name: "إدارة المشاريع", level: 85 },
        { name: "التعاون الجماعي", level: 90 },
        { name: "التواصل", level: 90 },
        { name: "أجايل / سكرم", level: 85 },
      ],
      languages: [
        { name: "الإنجليزية", level: 90 },
        { name: "العربية", level: 100 },
      ],
    },
    contact: {
      title: "اتصل بي",
      subtitle:
        "هل لديك مشروع في بالك أو ترغب فقط في تحية؟ لا تتردد في التواصل!",
      formTitle: "أرسل لي رسالة",
      getInTouchTitle: "تواصل معي",
      getInTouchText:
        "لا تتردد في التواصل معي عبر أي من هذه المنصات. أنا دائمًا منفتح لمناقشة المشاريع الجديدة أو الأفكار الإبداعية أو الفرص لتكون جزءًا من رؤيتك.",
      availabilityTitle: "توفر العمل",
      availabilityText:
        "أنا حاليًا متاح للعمل الحر أو المناصب بدوام كامل. إذا كان لديك مشروع ترغب في البدء به أو تعتقد أنك بحاجة إلى مساعدتي في شيء ما، فتواصل معي.",
      viewPortfolioBtn: "عرض محفظتي",
      form: {
        name: "الاسم",
        email: "البريد الإلكتروني",
        subject: "الموضوع",
        message: "الرسالة",
        send: "إرسال الرسالة",
        sending: "جاري الإرسال...",
        nameError: "يرجى إدخال اسمك",
        emailRequiredError: "يرجى إدخال بريدك الإلكتروني",
        emailInvalidError: "يرجى إدخال بريد إلكتروني صحيح",
        subjectError: "يرجى إدخال الموضوع",
        messageError: "يرجى إدخال رسالتك",
        successMessage: "شكرًا لرسالتك! سأرد عليك في أقرب وقت ممكن.",
      },
    },
    footer: {
      copyright: "جميع الحقوق محفوظة.",
    },
  },
};

export default translations;
