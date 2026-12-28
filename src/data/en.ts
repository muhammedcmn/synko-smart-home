import type { Dictionary } from './tr';

export const en: Dictionary = {
  lang: 'en',
  brand: 'SYNKO',
  meta: {
    siteName: 'SYNKO Smart Home',
    homeTitle: 'SYNKO — Smart Home Ecosystem & Central Control',
    homeDesc:
      'SYNKO unifies lighting, climate, security, and automation into one minimalist monochrome smart home control ecosystem.',
    ecosystemTitle: 'Ecosystem — SYNKO Smart Home Architecture',
    ecosystemDesc:
      'Explore the local-first SYNKO smart home architecture supporting Matter, Thread, and Zigbee 3.0 protocols.',
    shopTitle: 'Shop — SYNKO Smart Home Device Catalog',
    shopDesc:
      'Browse and filter SYNKO HUB, smart thermostat, 4K security camera, motion sensor, and smart lock devices with a live setup estimator.',
    scenarioTitle: 'Home Security Scenario — SYNKO Bundle Details',
    scenarioDesc:
      'Technical specifications, included hardware, scaling options, and pricing for the SYNKO Home Security bundle.',
    contactTitle: 'Contact — SYNKO Smart Home Consultation',
    contactDesc:
      'Reach out to the SYNKO team for smart home planning, installation quotes, or technical integration questions.',
    privacyTitle: 'Privacy Policy — SYNKO Smart Home',
    privacyDesc:
      'SYNKO smart home privacy principles, local-first data storage approach, and contact form data handling notice.',
    termsTitle: 'Terms of Use — SYNKO Smart Home',
    termsDesc:
      'Terms of use, design attribution, and academic demonstration scope for the SYNKO Smart Home web application.',
  },
  nav: {
    skipToContent: 'Skip to main content',
    home: 'Home',
    ecosystem: 'Ecosystem',
    shop: 'Shop',
    scenario: 'Scenarios',
    contact: 'Contact',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langSwitchLabel: 'Switch language',
    breadcrumbLabel: 'Breadcrumb',
  },
  home: {
    heroHeadline: 'Everything, in sync.',
    heroIntro:
      'Your home should adapt to you, not the other way around — bringing together comfort, calm, and intelligent simplicity in one seamless experience.',
    heroCta: 'See it in Action',
    ecosystemKicker: 'SYNKO',
    ecosystemTitle: 'Designed to Work as One.',
    ecosystemDesc:
      'SYNKO brings compatible smart home devices into one intelligent ecosystem. Lighting, climate, security, and automation stay connected through a single intuitive hub.',
    ecosystemCta: 'Explore the Ecosystem',
    ecosystemHint: 'Select a subsystem to inspect live specifications.',
    glanceKicker: 'SYNKO',
    glanceTitle: 'Your entire home at a glance.',
    glanceDesc:
      'The SYNKO dashboard brings your key home systems into one interface. Lighting, climate, security, and active scenes are always visible without switching apps.',
    glanceFeatures: [
      {
        title: 'ROOMS',
        text: 'Devices are grouped by space: living room, bedroom, kitchen, and more.',
      },
      {
        title: 'QUICK ACTIONS',
        text: 'Your most-used controls are available instantly without opening extra menus.',
      },
      {
        title: 'CURRENT STATUS',
        text: 'Temperature, lighting, locks, and energy usage update in real time.',
      },
      {
        title: 'SCENARIOS',
        text: 'Combine multiple actions into a single command and run them together.',
      },
    ],
    dashboardLabel: 'INTERACTIVE CONTROL PREVIEW',
    dashboardTemp: 'Temperature',
    dashboardLight: 'Lighting',
    dashboardPower: 'Live Power',
    dashboardLock: 'Security',
    dashboardDevices: 'Devices Online',
    darkBandKicker: 'Every scenario is a set of actions defined by you.',
    darkBandTitle: 'ONE COMMAND INSTEAD OF MULTIPLE ACTIONS.',
    darkBandDesc:
      'SYNKO scenarios coordinate several systems at once. Lighting, climate, and security respond together as one connected environment.',
    darkBandTags: ['CONTROL', 'COMFORT', 'FREEDOM'],
    mosaicTitle: 'Designed for the way you live.',
    mosaicSubtitle: 'Effortless technology. Hardware built to blend quietly into architectural spaces.',
    buildTitle: 'Build Your Smart Home. Your Way.',
    buildDesc:
      'Discover modular devices designed to make everyday living easier, calmer, and more connected. Choose exactly what fits your home.',
    buildCta: 'Explore Devices',
    simpleTitle: 'Smart Living. Made Simple.',
    simpleDesc:
      'Explore ready-made smart home systems tailored for different lifestyles. From essential control to full automation in one kit.',
    simpleCta: 'Explore Solutions',
  },
  ecosystem: {
    breadcrumb: ['Home', 'System', 'Ecosystem'],
    title: 'One ecosystem. Total home harmony.',
    subtitle:
      'SYNKO connects climate, lighting, security, and automation into one seamless local-first system so daily living feels effortless and efficient.',
    label: 'Ecosystem',
    pillarsList: ['Comfort', 'Security', 'Automation', 'Convenience', 'Energy efficiency'],
    overviewText:
      'Instead of isolated apps working separately, every SYNKO device communicates intelligently. When a room clears out, lighting softens, climate settles into eco balance, and perimeter protection arms automatically — even offline.',
    exploreCta: 'Explore Shop',
    cards: [
      {
        num: '01',
        title: 'Comfort',
        text: 'Circadian dimming and whisper-quiet room-level climate keep every living space effortlessly balanced.',
      },
      {
        num: '02',
        title: 'Security',
        text: 'Local-encrypted 4K video, biometric access, and smoke/motion sensors protect your home without cloud lock-in.',
      },
      {
        num: '03',
        title: 'Automation',
        text: 'Twelve built-in routines and a visual rule engine adapt lighting, shades, and locks to your daily rhythm.',
      },
      {
        num: '04',
        title: 'Energy efficiency',
        text: 'Live wattage telemetry and automatic eco setbacks reduce heating and lighting energy waste by up to 24%.',
      },
    ],
    protocolsTitle: 'Technical Compatibility & Architecture',
    protocolsDesc:
      'Open standards ensure your installation scales cleanly across current and future smart hardware.',
    protocols: [
      { name: 'Matter 1.3', role: 'Cross-Platform', detail: 'Seamless interoperability with Apple Home, Google Home, and local control.' },
      { name: 'Thread Mesh', role: 'Low Latency', detail: 'Self-healing low-power mesh network across walls and floors.' },
      { name: 'Zigbee 3.0', role: 'Broad Ecosystem', detail: 'Native support for hundreds of certified sensors and relays.' },
      { name: 'Local-First', role: 'Offline Resilient', detail: 'All core schedules and security automations continue without internet.' },
      { name: 'AES-256', role: 'End-to-End Encrypted', detail: 'Encrypted inter-device transport and private local video storage.' },
    ],
    ctaBannerTitle: 'Find the right bundle for your space.',
    ctaBannerBtn: 'View Home Security Bundle',
  },
  shop: {
    breadcrumb: ['Home', 'Shop'],
    title: 'Modular Hardware Catalog',
    subtitle: 'Select individual devices to fit your rooms or assemble a complete starter setup.',
    catalogLabel: 'CATALOG',
    foundLabel: 'products found',
    typeLabel: 'TYPE',
    sortLabel: 'SORTING',
    sortFeatured: 'Featured',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    filters: {
      all: 'All',
      hub: 'Hub',
      sensors: 'Sensors',
      climate: 'Climate',
      security: 'Security',
    },
    addToSetup: 'Add to Setup',
    addedToSetup: 'Added',
    removeLabel: 'Remove',
    setupTitle: 'SETUP SUMMARY',
    setupEmpty: 'Add devices from the catalog to estimate your setup.',
    setupTotal: 'Estimated Total',
    setupItems: 'selected devices',
    setupCta: 'Request Quote',
    setupClear: 'Clear',
  },
  scenario: {
    breadcrumb: ['Home', 'Scenarios', 'Home Security'],
    code: '01 / 03',
    title: 'Home Security',
    subtitle:
      'Combines access control, indoor monitoring, smoke and motion detection, and central alarm orchestration in one architectural bundle.',
    scaleLabel: 'SELECT HOME SCALE',
    scales: [
      {
        id: 'apt',
        label: 'Apartment (1–2 Bed)',
        price: 549,
        coverage: 'Up to 120 m² · 4 zones',
        devices: '1× SYNKO HUB, 1× Smart Lock, 1× 4K Camera, 1× Motion Sensor, 1× Smoke Detector',
      },
      {
        id: 'large',
        label: 'Large Flat (3–4 Bed)',
        price: 789,
        coverage: 'Up to 220 m² · 8 zones',
        devices: '1× SYNKO HUB, 1× Smart Lock, 2× 4K Camera, 3× Motion Sensor, 2× Smoke Detector',
      },
      {
        id: 'villa',
        label: 'House / Villa',
        price: 1190,
        coverage: 'Up to 450 m² · 16 zones',
        devices: '2× SYNKO HUB, 2× Smart Lock, 4× 4K Camera, 5× Motion Sensor, 3× Smoke Detector',
      },
    ],
    specs: {
      bundle: 'Bundle',
      bundleVal: 'Home Security Starter Kit',
      devices: 'Included Devices',
      systemType: 'System Type',
      systemTypeVal: 'Local-First Wireless Mesh',
      coverage: 'Coverage',
      connectivity: 'Connectivity',
      connectivityVal: 'Matter, Thread, Zigbee 3.0, Ethernet',
      installation: 'Installation',
      installationVal: 'Certified installer or plug-and-play (45 min)',
      availability: 'Availability',
      availabilityVal: 'In stock · Ships in 2 business days',
      setPrice: 'SET PRICE',
    },
    ctaPrimary: 'Request Setup Quote',
    ctaSecondary: 'Browse All Devices',
    relatedTitle: 'Related Scenarios',
    related: [
      {
        code: '02 / 03',
        title: 'Everyday Comfort',
        desc: 'Coordinate welcome lighting, shading automation, and calm evening routines effortlessly.',
        price: '€ 429',
        href: '/en/shop/?category=hub',
      },
      {
        code: '03 / 03',
        title: 'Climate & Energy',
        desc: 'Lower heating costs with room-by-room precision thermostats and live power telemetry.',
        price: '€ 389',
        href: '/en/shop/?category=climate',
      },
      {
        code: 'CUSTOM',
        title: 'Smart Lighting',
        desc: 'Sculpt architectural lighting with wireless rotary dimmers and daylight synchronization.',
        price: '€ 319',
        href: '/en/ecosystem/#lighting',
      },
    ],
  },
  contact: {
    breadcrumb: ['Home', 'Contact'],
    title: 'Let’s plan your smart home.',
    subtitle:
      'Send us a message regarding a new installation, system expansion, or architectural consultation. We respond within 24 hours.',
    infoTitle: 'CONTACT DETAILS',
    emailLabel: 'Email',
    email: 'hello@synko-home.example',
    phoneLabel: 'Phone',
    phone: '+90 (212) 555 01 48',
    locationsLabel: 'Studios',
    locations: 'Istanbul · Hong Kong',
    hoursLabel: 'Hours',
    hours: 'Monday – Saturday, 09:00 – 19:00',
    noteTitle: 'DEMO NOTICE',
    noteText:
      'This contact form is built for academic evaluation with full client-side validation and simulated submission feedback.',
    form: {
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Alex Morgan',
      emailLabel: 'Email address',
      emailPlaceholder: 'e.g. alex@example.com',
      topicLabel: 'Topic',
      topics: [
        { value: 'security', label: 'Home Security Bundle' },
        { value: 'ecosystem', label: 'Full Ecosystem Setup' },
        { value: 'support', label: 'Technical Support' },
        { value: 'general', label: 'General Inquiry' },
      ],
      roomsLabel: 'Home Size (Optional)',
      roomsPlaceholder: 'e.g. 3-bedroom apartment',
      messageLabel: 'Your message',
      messagePlaceholder: 'Tell us briefly about your project or question...',
      consentLabel: 'I consent to having my details used to respond to this inquiry.',
      submit: 'Send a message',
      sending: 'Sending...',
      disabledPreview: 'Disabled Button State Preview',
      errors: {
        name: 'Please enter your full name (at least 2 characters).',
        email: 'Please enter a valid email address.',
        message: 'Please write a message of at least 10 characters.',
        consent: 'Please confirm the consent checkbox to proceed.',
      },
      successTitle: 'Your message has been received.',
      successBody:
        'Thank you. Your inquiry has been received; our consultation team will review it and reply via email shortly.',
      reset: 'Send Another Message',
    },
  },
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know about smarter living.',
    exploreBtn: 'Explore The System',
    items: [
      {
        num: '01',
        question: 'WHAT IS SYNKO?',
        answer:
          'SYNKO is a smart home system that brings lighting, climate, security, and automation together into one connected ecosystem. Everything works in sync on a local-first hub to make everyday living calmer and more intuitive.',
        hasCta: true,
      },
      {
        num: '02',
        question: 'CAN I CONTROL MY SMART HOME REMOTELY?',
        answer:
          'Yes. Using an end-to-end encrypted connection, you can check room status, adjust lights or climate, and receive instant security alerts from anywhere.',
        hasCta: false,
      },
      {
        num: '03',
        question: 'CAN I CREATE MY OWN AUTOMATION SCENARIOS?',
        answer:
          'Through the SYNKO dashboard you can define custom rules triggered by schedules, occupancy sensors, or lighting levels and activate them in a single tap.',
        hasCta: false,
      },
      {
        num: '04',
        question: 'IS SYNKO EASY TO USE?',
        answer:
          'Yes. Tactile brushed-aluminum rotary dials paired with a minimalist interface make everyday controls intuitive for everyone in the household.',
        hasCta: false,
      },
      {
        num: '05',
        question: 'CAN I EXPAND MY SMART HOME SYSTEM OVER TIME?',
        answer:
          'Modular hardware and open Matter, Thread, and Zigbee 3.0 standards let you start with one room and add locks, cameras, or sensors whenever you need.',
        hasCta: false,
      },
      {
        num: '06',
        question: 'HOW DO I GET STARTED WITH SYNKO?',
        answer:
          'Browse our ready-made scenario bundles or use the contact form to request a custom consultation and room-by-room hardware quote.',
        hasCta: false,
      },
    ],
  },
  legal: {
    updatedLabel: 'Last updated: December 2026',
    privacyHeading: 'Privacy Policy',
    privacyIntro:
      'SYNKO treats user privacy as a foundational architectural principle through local-first smart home processing.',
    privacySections: [
      {
        title: '1. Data Collection & Academic Demo Scope',
        text: 'This website was created for academic evaluation. Information entered into the contact form is never transmitted to a server or shared with third parties; it is used solely for client-side validation simulation.',
      },
      {
        title: '2. Local-First Hardware Privacy',
        text: 'In the SYNKO hardware ecosystem, camera recordings, motion events, and automation routines remain encrypted (AES-256) on the local hub inside the home rather than in external cloud storage.',
      },
      {
        title: '3. Cookies & Tracking',
        text: 'No advertising cookies, user profiling, or third-party tracking scripts are used on this site. Language preference is handled cleanly via URL routes (/ and /en/).',
      },
    ],
    termsHeading: 'Terms of Use',
    termsIntro:
      'The following general terms and design attribution govern the use of the SYNKO Smart Home website.',
    termsSections: [
      {
        title: '1. Project Scope',
        text: 'This application is a static web interface developed for the Fundamentals of Web Design final exam. Device prices (€) and availability notices are illustrative demonstration data.',
      },
      {
        title: '2. Reference Design & Attribution',
        text: 'The visual language and layout direction are adapted for academic study from Yana Meshko’s publicly viewable Behance case study, “SYNKO — Smart Home Website & Dashboard”.',
      },
      {
        title: '3. Limitations & Contact',
        text: 'The interactive room dashboard and budget estimator operate as client-side simulations. For inquiries, please use the demo contact form or the GitHub repository link.',
      },
    ],
  },
  footer: {
    pillars: [
      'Smart Home Ecosystem',
      'Lighting & Climate',
      'Security & Automation',
      'Intelligent Control',
    ],
    getInTouch: 'GET IN TOUCH',
    location: 'Istanbul · Hong Kong',
    tagline: 'Smart living starts here. Everything, in sync.',
    exploreTitle: 'EXPLORE',
    infoTitle: 'INFORMATION',
    links: {
      home: 'Home',
      ecosystem: 'Ecosystem',
      shop: 'Shop',
      security: 'Home Security',
      faq: 'FAQ',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
    },
    credit: 'Reference Design: Yana Meshko (Behance — SYNKO)',
    copyright: '© 2026 SYNKO Smart Home',
  },
};
