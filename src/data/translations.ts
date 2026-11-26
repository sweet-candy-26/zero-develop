export type Language = 'en' | 'bn';

export interface Translations {
  nav: {
    capabilities: string;
    terminal: string;
    tiers: string;
    booking: string;
    comms: string;
    faq: string;
    systemEncrypted: string;
    bookOperation: string;
    defensePosture: string;
  };
  hero: {
    statusBadge: string;
    headlinePart1: string;
    headlineHighlight: string;
    subheadline: string;
    missionTarget: string;
    initBooking: string;
    exploreCapabilities: string;
    metrics: {
      audited: string;
      exploitsPatched: string;
      responseTime: string;
      confidentiality: string;
    };
  };
  capabilities: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    filterAll: string;
    filterOffensive: string;
    filterDefense: string;
    filterForensics: string;
    filterRetainer: string;
    targetVectors: string;
    deliverables: string;
    selectAndBook: string;
    sovereignBadge: string;
    maxAttackBadge: string;
    criticalBadge: string;
    hardenedBadge: string;
  };
  terminal: {
    title: string;
    quickChips: string;
    clearTooltip: string;
    maximizeTooltip: string;
    placeholder: string;
    initialLog1: string;
    initialLog2: string;
  };
  tiers: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    perEngagement: string;
    monthlyRetainer: string;
    responseTime: string;
    clearance: string;
    targetScope: string;
    leadSpecialist: string;
    includedEngagements: string;
    initTier: string;
  };
  booking: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    priorityLabel: string;
    priorityStandard: string;
    priorityStandardDesc: string;
    priorityHigh: string;
    priorityHighDesc: string;
    priorityEmergency: string;
    priorityEmergencyDesc: string;
    targetClassLabel: string;
    scopeBriefLabel: string;
    scopeBriefPlaceholder: string;
    step3Title: string;
    step3Desc: string;
    dateLabel: string;
    dateHint: string;
    todayBtn: string;
    tomorrowBtn: string;
    in2DaysBtn: string;
    timeSlotsLabel: string;
    timezoneLabel: string;
    localTimeBadge: string;
    customTimeLabel: string;
    customTimePlaceholder: string;
    durationLabel: string;
    duration30: string;
    duration45: string;
    duration90: string;
    asapSlot: string;
    asapBadge: string;
    morningTab: string;
    afternoonTab: string;
    nightTab: string;
    customTab: string;
    step4Title: string;
    step4Desc: string;
    aliasLabel: string;
    aliasPlaceholder: string;
    channelLabel: string;
    handleLabel: string;
    handlePlaceholder: string;
    zeroKnowledgeBadge: string;
    overviewTitle: string;
    overviewServices: string;
    overviewPriority: string;
    overviewBriefing: string;
    backBtn: string;
    nextBtn: string;
    submitBtn: string;
    validationHandle: string;
  };
  ticketModal: {
    dossierTitle: string;
    identifierLabel: string;
    verifiedBadge: string;
    copyBtn: string;
    copiedBtn: string;
    priorityLabel: string;
    classificationLabel: string;
    briefingLabel: string;
    commsLabel: string;
    cryptoProof: string;
    queueNotice: string;
    instructions: string;
    statusNotice: string;
    returnBtn: string;
  };
  faq: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
  };
  footer: {
    tagline: string;
    description: string;
    statusReady: string;
    channelsTitle: string;
    enclaveTitle: string;
    enclaveDesc: string;
    viewPgpBtn: string;
    terminalTitle: string;
    terminalDesc: string;
    launchShellBtn: string;
    rights: string;
    authorizedOnly: string;
    nonDestructive: string;
    compliant: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      capabilities: 'Capabilities',
      terminal: 'Live Terminal',
      tiers: 'VIP Tiers',
      booking: 'Booking',
      comms: 'Comms',
      faq: 'FAQ',
      systemEncrypted: 'SYSTEM: ENCRYPTED',
      bookOperation: 'Book Operation',
      defensePosture: 'DEFENSE POSTURE HIGH',
    },
    hero: {
      statusBadge: 'TACTICAL OPERATIONS DISPATCH // PROTOCOL ACTIVE',
      headlinePart1: 'Sovereign Digital Defense.',
      headlineHighlight: 'Zero Vulnerabilities.',
      subheadline:
        'Elite adversary emulation, military-grade penetration testing, zero-trust infrastructure hardening, and rapid forensic incident containment for high-stakes organizations worldwide.',
      missionTarget: 'MISSION_TARGET',
      initBooking: 'Initialize Booking',
      exploreCapabilities: 'Explore Capabilities',
      metrics: {
        audited: 'Systems Audited',
        exploitsPatched: 'Critical Exploits Patched',
        responseTime: 'Emergency Response Time',
        confidentiality: 'Zero-Knowledge NDA',
      },
    },
    capabilities: {
      badge: 'OPERATIONAL SPECTRUM',
      title: 'Offensive & Defensive',
      titleHighlight: 'Capabilities',
      subtitle:
        'Every vector scrutinized. Every exploit verified. Select any operation to pre-populate mission briefing specs.',
      filterAll: 'All',
      filterOffensive: 'Offensive Security',
      filterDefense: 'Defense & Hardening',
      filterForensics: 'Forensics & Recovery',
      filterRetainer: 'VIP Retainer',
      targetVectors: 'Target Vectors & Tools:',
      deliverables: 'Key Deliverables:',
      selectAndBook: 'Select & Book Operation',
      sovereignBadge: 'SOVEREIGN VIP',
      maxAttackBadge: 'MAX ATTACK VECTOR',
      criticalBadge: 'CRITICAL IMPACT',
      hardenedBadge: 'HARDENED SCOPE',
    },
    terminal: {
      title: 'zero-exception@c2-enclave:~# (live)',
      quickChips: 'QUICK CHIPS:',
      clearTooltip: 'Clear Terminal Screen',
      maximizeTooltip: 'Toggle Full Screen',
      placeholder: 'Type command (try: help, services, status, lang bn, book)...',
      initialLog1: 'ZERO EXCEPTION // TACTICAL SEC-OPS KERNEL v4.19-SEC',
      initialLog2: 'AIR-GAP ENCLAVE READY. TYPE "help" OR CLICK QUICK COMMANDS BELOW.',
    },
    tiers: {
      badge: 'ENGAGEMENT PROTOCOLS & CLEARANCE',
      title: 'VIP Clearance &',
      titleHighlight: 'Tactical Tiers',
      subtitle:
        'Transparent, uncompromising security engagements. From surgical single-target audits to sovereign 24/7 dedicated clandestine defense.',
      perEngagement: 'per engagement',
      monthlyRetainer: 'monthly retainer',
      responseTime: 'Response Time:',
      clearance: 'Clearance:',
      targetScope: 'Target Scope:',
      leadSpecialist: 'Lead Specialist:',
      includedEngagements: 'Included Engagements:',
      initTier: 'Initialize',
    },
    booking: {
      badge: 'ENCRYPTED DISPATCH CONSOLE',
      title: 'Schedule an',
      titleHighlight: 'Operation Briefing',
      subtitle:
        'Submit your target scope under zero-knowledge encryption. Our offensive specialists will mobilize within your designated window.',
      step1Title: 'Step 1: Select Target Operations',
      step1Desc: 'Choose one or multiple security modules for this mission.',
      step2Title: 'Step 2: Priority & Target Scope',
      step2Desc: 'Define urgency level, target architecture, and specific objectives.',
      priorityLabel: 'Engagement Urgency / Priority:',
      priorityStandard: 'Standard Triage',
      priorityStandardDesc: 'Scheduled within 48-72h',
      priorityHigh: 'High Priority',
      priorityHighDesc: 'Mobilize in < 12h',
      priorityEmergency: 'Emergency 24/7',
      priorityEmergencyDesc: 'Immediate < 60m Deployment',
      targetClassLabel: 'Target Classification:',
      scopeBriefLabel: 'Scope Brief & Target Constraints (Optional / Sanitized):',
      scopeBriefPlaceholder:
        'e.g. In-scope domains: *.app.domain.com. AWS eu-west environment. Avoid 3rd party Stripe payment APIs.',
      step3Title: 'Step 3: Schedule Tactical Briefing',
      step3Desc: 'Select briefing date, client timezone, duration, and high-priority tactical window.',
      dateLabel: 'Preferred Briefing Date:',
      dateHint: '* Emergency containment and live war-room begins immediately upon bilateral RoE verification.',
      todayBtn: 'Today (Priority)',
      tomorrowBtn: 'Tomorrow',
      in2DaysBtn: 'In 2 Days',
      timeSlotsLabel: 'Tactical Windows & Time Slots:',
      timezoneLabel: 'Timezone Display:',
      localTimeBadge: 'Client Local Time',
      customTimeLabel: 'Set 12-Hour Specific Time (AM/PM):',
      customTimePlaceholder: 'e.g. 04:45 PM (or type 16:45)',
      durationLabel: 'Briefing Format & Duration:',
      duration30: '30 Min (Rapid Triage)',
      duration45: '45 Min (Executive Debrief)',
      duration90: '90 Min (Red-Team War Room)',
      asapSlot: '⚡ IMMEDIATE WAR-ROOM DISPATCH (< 60m)',
      asapBadge: 'EMERGENCY IMMEDIATE',
      morningTab: 'Morning (09:00 - 12:00)',
      afternoonTab: 'Afternoon (13:00 - 17:00)',
      nightTab: 'Night Ops (18:00 - 23:00)',
      customTab: 'Custom Hour',
      step4Title: 'Step 4: Encrypted Contact & Dispatch',
      step4Desc: 'Provide an alias and your preferred secure communication vector.',
      aliasLabel: 'Client Name or Handle / Alias:',
      aliasPlaceholder: 'e.g. Commander-0X or John D.',
      channelLabel: 'Preferred Encrypted Vector:',
      handleLabel: 'Handle / Phone / PGP Email / Username: *',
      handlePlaceholder: '@handle or +1... or sec-ops@domain.com',
      zeroKnowledgeBadge: 'Zero-Knowledge End-to-End',
      overviewTitle: 'MISSION BRIEFING OVERVIEW:',
      overviewServices: 'Selected Operations:',
      overviewPriority: 'Priority Posture:',
      overviewBriefing: 'Scheduled Briefing:',
      backBtn: 'Back',
      nextBtn: 'Proceed to Next Step',
      submitBtn: 'Transmit Encrypted Mission Ticket',
      validationHandle: 'Please specify your contact handle or address for encrypted dispatch.',
    },
    ticketModal: {
      dossierTitle: 'CONFIDENTIAL MISSION DOSSIER GENERATED',
      identifierLabel: 'OFFICIAL MISSION IDENTIFIER',
      verifiedBadge: 'VERIFIED ENCRYPTED',
      copyBtn: 'COPY TICKET',
      copiedBtn: 'TICKET COPIED',
      priorityLabel: 'ENGAGEMENT PRIORITY:',
      classificationLabel: 'TARGET CLASSIFICATION:',
      briefingLabel: 'TACTICAL BRIEFING:',
      commsLabel: 'SECURE COMMS VECTOR:',
      cryptoProof: 'CRYPTOGRAPHIC DISPATCH PROOF:',
      queueNotice: 'Air-gapped dispatch queue acknowledged. Operator mobilization in progress.',
      instructions:
        '* Please record your Ticket ID. Our security dispatch lead will initiate contact via your chosen vector to confirm the bilateral NDA and Rules of Engagement before test execution.',
      statusNotice: 'STATUS: ZERO-KNOWLEDGE ENCLAVE DISPATCHED',
      returnBtn: 'Acknowledge & Return',
    },
    faq: {
      badge: 'RULES OF ENGAGEMENT & COMPLIANCE',
      title: 'Security Guarantees &',
      titleHighlight: 'Protocol FAQ',
      subtitle:
        'Strict compliance, non-destructive methodologies, and absolute zero-knowledge confidentiality for every engagement.',
    },
    footer: {
      tagline: 'Elite Sec-Ops Group',
      description:
        'Tactical cyber defense, adversary simulation, and private VIP consulting. Operating under strict bilateral Rules of Engagement and zero-knowledge compartmentalization.',
      statusReady: 'GLOBAL STATUS: READY FOR ENGAGEMENT',
      channelsTitle: 'Encrypted Comms Channels',
      enclaveTitle: 'Cryptographic Enclave',
      enclaveDesc: 'Verify our digital identity and encrypt confidential target briefs before transmission.',
      viewPgpBtn: 'Inspect PGP Public Key',
      terminalTitle: 'Tactical Terminal',
      terminalDesc: 'Access the live terminal console directly to run commands and inspect live telemetry.',
      launchShellBtn: 'Launch Live Shell',
      rights: 'CYBER TACTICAL OPERATIONS GROUP. ALL RIGHTS RESERVED.',
      authorizedOnly: 'AUTHORIZED PENTESTING ONLY',
      nonDestructive: 'NON-DESTRUCTIVE RoE',
      compliant: 'SOC2 / ISO 27001 COMPLIANT',
    },
  },
  bn: {
    nav: {
      capabilities: 'ক্যাপাবিলিটিজ',
      terminal: 'লাইভ টার্মিনাল',
      tiers: 'ভিআইপি টিয়ার্স',
      booking: 'বুকিং ইঞ্জিন',
      comms: 'সিকিউর কমস',
      faq: 'প্রশ্নোত্তর',
      systemEncrypted: 'সিস্টেম: এনক্রিপ্টেড',
      bookOperation: 'অপারেশন বুক করুন',
      defensePosture: 'ডিফেন্স পোস্টার হাই',
    },
    hero: {
      statusBadge: 'ট্যাকটিক্যাল অপারেশনস ডিসপ্যাচ // প্রোটোকল সক্রিয়',
      headlinePart1: 'সার্বভৌম ডিজিটাল নিরাপত্তা।',
      headlineHighlight: 'জিরো দুর্বলতা।',
      subheadline:
        'বিশ্বব্যাপী স্পর্শকাতর প্রতিষ্ঠান ও ভিআইপিদের জন্য মিলিটারি-গ্রেড পেনিট্রেশন টেস্টিং, অ্যাডভার্সারি সিমুলেশন, জিরো-ট্রাস্ট আর্কিটেকচার এবং জরুরি ফরেনসিক রিকভারি।',
      missionTarget: 'মিশন_টার্গেট',
      initBooking: 'বুকিং শুরু করুন',
      exploreCapabilities: 'ক্যাপাবিলিটিজ দেখুন',
      metrics: {
        audited: 'নিরীক্ষিত সিস্টেম',
        exploitsPatched: 'প্যাচকৃত ক্রিটিক্যাল এক্সপ্লয়েট',
        responseTime: 'জরুরি রেসপন্স টাইম',
        confidentiality: 'জিরো-নলেজ এনডিএ',
      },
    },
    capabilities: {
      badge: 'অপারেশনাল স্পেকট্রাম',
      title: 'আক্রমণাত্মক ও প্রতিরক্ষামূলক',
      titleHighlight: 'দক্ষতাসমূহ',
      subtitle:
        'প্রতিটি সম্ভাব্য অ্যাটাক ভেক্টর পুঙ্খানুপুঙ্খভাবে নিরীক্ষিত। বুকিং ফর্মে সরাসরি লোড করতে যেকোনো অপারেশনে ক্লিক করুন।',
      filterAll: 'সকল',
      filterOffensive: 'অফেন্সিভ সিকিউরিটি',
      filterDefense: 'ডিফেন্স ও হার্ডেনিং',
      filterForensics: 'ফরেনসিক্স ও রিকভারি',
      filterRetainer: 'ভিআইপি রিটেইনার',
      targetVectors: 'টার্গেট ভেক্টর ও প্রযুক্তি:',
      deliverables: 'মূল ডেলিভারেবলস:',
      selectAndBook: 'নির্বাচন ও বুক করুন',
      sovereignBadge: 'সার্বভৌম ভিআইপি',
      maxAttackBadge: 'সর্বোচ্চ অ্যাটাক ভেক্টর',
      criticalBadge: 'ক্রিটিক্যাল ইমপ্যাক্ট',
      hardenedBadge: 'হার্ডেনড ডিফেন্স',
    },
    terminal: {
      title: 'zero-exception@c2-enclave:~# (লাইভ)',
      quickChips: 'কুইক চিপস:',
      clearTooltip: 'টার্মিনাল স্ক্রিন মুছুন',
      maximizeTooltip: 'ফুল স্ক্রিন টগল',
      placeholder: 'কমান্ড লিখুন (যেমন: help, services, status, lang en, book)...',
      initialLog1: 'জিরো এক্সেপশন // ট্যাকটিক্যাল সেক-অপস কার্নেল v4.19-SEC',
      initialLog2: 'এয়ার-গ্যাপড এনক্লেভ প্রস্তুত। কমান্ডের জন্য "help" লিখুন অথবা নিচের চিপসে চাপ দিন।',
    },
    tiers: {
      badge: 'এনগেজমেন্ট প্রোটোকল ও ক্লিয়ারেন্স',
      title: 'ভিআইপি ক্লিয়ারেন্স ও',
      titleHighlight: 'ট্যাকটিক্যাল টিয়ার্স',
      subtitle:
        'স্বচ্ছ ও আপসহীন নিরাপত্তা সেবা। সুনির্দিষ্ট একক অডিট থেকে সার্বক্ষণিক ২৪/৭ ডেডিকেটেড ক্লায়েন্ট সুরক্ষার প্যাকেজ।',
      perEngagement: 'প্রতি এনগেজমেন্ট',
      monthlyRetainer: 'মাসিক রিটেইনার',
      responseTime: 'রেসপন্স টাইম:',
      clearance: 'ক্লিয়ারেন্স স্তর:',
      targetScope: 'টার্গেট স্কোপ:',
      leadSpecialist: 'লিড স্পেশালিস্ট:',
      includedEngagements: 'অন্তর্ভুক্ত সেবাসমূহ:',
      initTier: 'শুরু করুন',
    },
    booking: {
      badge: 'এনক্রিপ্টেড ডিসপ্যাচ কনসোল',
      title: 'অপারেশন ব্রিফিং',
      titleHighlight: 'সিডিউল করুন',
      subtitle:
        'সম্পূর্ণ জিরো-নলেজ এনক্রিপশনের অধীনে আপনার টার্গেট স্কোপ জমা দিন। আমাদের অফেন্সিভ স্পেশালিস্ট দল দ্রুত যোগাযোগ করবে।',
      step1Title: 'ধাপ ১: অপারেশন মডিউল নির্বাচন',
      step1Desc: 'এই মিশনের জন্য এক বা একাধিক নিরাপত্তা মডিউল নির্বাচন করুন।',
      step2Title: 'ধাপ ২: অগ্রাধিকার ও টার্গেট স্কোপ',
      step2Desc: 'জরুরি মাত্রা, অবকাঠামো এবং সুনির্দিষ্ট শর্ত নির্ধারণ করুন।',
      priorityLabel: 'জরুরি অগ্রাধিকার স্তর:',
      priorityStandard: 'স্ট্যান্ডার্ড ট্রায়াজ',
      priorityStandardDesc: '৪৮-৭২ ঘণ্টার মধ্যে নির্ধারিত',
      priorityHigh: 'উচ্চ অগ্রাধিকার',
      priorityHighDesc: '< ১২ ঘণ্টার মধ্যে মোবিলাইজেশন',
      priorityEmergency: 'জরুরি ২৪/৭ ইমার্জেন্সি',
      priorityEmergencyDesc: '< ৬০ মিনিটে তাত্ক্ষণিক ব্যবস্থা',
      targetClassLabel: 'টার্গেট ধরন:',
      scopeBriefLabel: 'স্কোপ ও কনস্ট্রেইন্টস বিবরণ (ঐচ্ছিক / সেনিটাইজড):',
      scopeBriefPlaceholder:
        'যেমন: ইন-স্কোপ ডোমেইন: *.app.domain.com, AWS ক্লাউড। থার্ড-পার্টি পেমেন্ট এপিআই বাদ থাকবে।',
      step3Title: 'ধাপ ৩: ব্রিফিং মিটিং সময়সূচী',
      step3Desc: 'এনক্রিপ্টেড ডিব্রিফিং কলের জন্য আপনার সুবিধাজনক সময়, টাইমজোন এবং মিটিং ফরম্যাট বেছে নিন।',
      dateLabel: 'পছন্দের মিটিং তারিখ:',
      dateHint: '* জরুরি নিরাপত্তা নিয়ন্ত্রণ ও ওয়ার-রুম অনুমোদন পাওয়ামাত্রই সাথে সাথে সক্রিয় হয়।',
      todayBtn: 'আজকে (জরুরি)',
      tomorrowBtn: 'আগামীকাল',
      in2DaysBtn: '২ দিন পর',
      timeSlotsLabel: 'ট্যাকটিক্যাল উইন্ডো ও সময়সূচী:',
      timezoneLabel: 'টাইমজোন মোড:',
      localTimeBadge: 'স্থানীয় সময়',
      customTimeLabel: '১২ ঘণ্টার নির্দিষ্ট সময় (AM / PM):',
      customTimePlaceholder: 'যেমন: 04:45 PM বা ১৬:৪৫ লিখলে অটো রূপান্তর হবে',
      durationLabel: 'মিটিং ফরম্যাট ও সময়সীমা:',
      duration30: '৩০ মিনিট (র‌্যাপিড ট্রায়াজ)',
      duration45: '৪৫ মিনিট (এক্সিকিউটিভ ডিব্রিফ)',
      duration90: '৯০ মিনিট (রেড-টিম ওয়ার রুম)',
      asapSlot: '⚡ তাত্ক্ষণিক জরুরি মোতায়েন (< ৬০ মিনিট)',
      asapBadge: 'জরুরি ইমিডিয়েট',
      morningTab: 'সকাল (০৯:০০ - ১২:০০)',
      afternoonTab: 'দুপুর/বিকাল (১৩:০০ - ১৭:০০)',
      nightTab: 'রাতের অপারেশন (১৮:০০ - ২৩:০০)',
      customTab: 'কাস্টম সময়',
      step4Title: 'ধাপ ৪: এনক্রিপ্টেড যোগাযোগ ও নিশ্চিতকরণ',
      step4Desc: 'একটি ছদ্মনাম (Alias) ও আপনার পছন্দের সুরক্ষিত মেসেজিং মাধ্যম দিন।',
      aliasLabel: 'ক্লায়েন্ট নাম বা ছদ্মনাম (Alias):',
      aliasPlaceholder: 'যেমন: Commander-0X অথবা শাকিল এইচ.',
      channelLabel: 'পছন্দের সুরক্ষিত মাধ্যম:',
      handleLabel: 'হ্যান্ডেল / ফোন / পিজিপি ইমেইল: *',
      handlePlaceholder: '@handle অথবা +8801... অথবা sec-ops@domain.com',
      zeroKnowledgeBadge: 'এন্ড-টু-এন্ড জিরো নলেজ',
      overviewTitle: 'মিশন ব্রিফিং সারসংক্ষেপ:',
      overviewServices: 'নির্বাচিত অপারেশন:',
      overviewPriority: 'অগ্রাধিকার মাত্রা:',
      overviewBriefing: 'নির্ধারিত ব্রিফিং:',
      backBtn: 'পেছনে',
      nextBtn: 'পরবর্তী ধাপে যান',
      submitBtn: 'এনক্রিপ্টেড মিশন টিকিট পাঠান',
      validationHandle: 'অনুগ্রহ করে এনক্রিপ্টেড যোগাযোগের জন্য আপনার হ্যান্ডেল বা ঠিকানা দিন।',
    },
    ticketModal: {
      dossierTitle: 'গোপনীয় মিশন ডসিয়ার তৈরি সম্পন্ন',
      identifierLabel: 'অফিসিয়াল মিশন আইডি',
      verifiedBadge: 'যাচাইকৃত এনক্রিপ্টেড',
      copyBtn: 'টিকিট কপি করুন',
      copiedBtn: 'কপি সম্পন্ন হয়েছে',
      priorityLabel: 'এনগেজমেন্ট অগ্রাধিকার:',
      classificationLabel: 'টার্গেট শ্রেণিবিন্যাস:',
      briefingLabel: 'ট্যাকটিক্যাল ব্রিফিং:',
      commsLabel: 'সুরক্ষিত কমস মাধ্যম:',
      cryptoProof: 'ক্রিপ্টোগ্রাফিক ডিসপ্যাচ প্রমাণ:',
      queueNotice: 'এয়ার-গ্যাপড ডিসপ্যাচ কিউতে যুক্ত হয়েছে। বিশেষজ্ঞ টিম প্রস্তুতি নিচ্ছে।',
      instructions:
        '* অনুগ্রহ করে আপনার টিকিট আইডি সংরক্ষণ করুন। অপারেশনের পূর্বে দ্বিপাক্ষিক এনডিএ ও রুলস অব এনগেজমেন্ট চূড়ান্ত করতে আমাদের সিকিউরিটি লিড আপনার মাধ্যমে যোগাযোগ করবেন।',
      statusNotice: 'স্ট্যাটাস: জিরো-নলেজ এনক্লেভ ডিসপ্যাচড',
      returnBtn: 'স্বীকৃতি ও সমাপ্তি',
    },
    faq: {
      badge: 'রুলস অব এনগেজমেন্ট ও কমপ্লায়েন্স',
      title: 'নিরাপত্তা নিশ্চয়তা ও',
      titleHighlight: 'প্রোটোকল প্রশ্নোত্তর',
      subtitle:
        'প্রতিটি অপারেশনে কঠোর আইনগত কমপ্লায়েন্স, ক্ষতিহীন পেনিট্রেশন মেথডোলজি এবং শতভাগ তথ্য গোপনীয়তার নিশ্চয়তা।',
    },
    footer: {
      tagline: 'এলিট সেক-অপস গ্রুপ',
      description:
        'ট্যাকটিক্যাল সাইবার ডিফেন্স, অ্যাডভার্সারি সিমুলেশন ও প্রাইভেট ভিআইপি কনসাল্টিং। আন্তর্জাতিক রুলস অব এনগেজমেন্ট এবং জিরো-নলেজ প্রোটোকলে পরিচালিত।',
      statusReady: 'গ্লোবাল স্ট্যাটাস: অপারেশনের জন্য সম্পূর্ণ প্রস্তুত',
      channelsTitle: 'এনক্রিপ্টেড চ্যানেলসমূহ',
      enclaveTitle: 'ক্রিপ্টোগ্রাফিক এনক্লেভ',
      enclaveDesc: 'আমাদের ডিজিটাল পরিচয় যাচাই করুন এবং প্রেরণের পূর্বে ফাইলসমূহ এনক্রিপ্ট করুন।',
      viewPgpBtn: 'পিজিপি পাবলিক কি দেখুন',
      terminalTitle: 'ট্যাকটিক্যাল টার্মিনাল',
      terminalDesc: 'লাইভ কমান্ড চালাতে ও রিয়েলটাইম টেলিমেট্রি দেখতে টার্মিনাল চালু করুন।',
      launchShellBtn: 'লাইভ শেল খুলুন',
      rights: 'সাইবার ট্যাকটিক্যাল অপারেশনস গ্রুপ। সর্বস্বত্ব সংরক্ষিত।',
      authorizedOnly: 'অনুমোদিত পেনিট্রেশন টেস্টিং মাত্র',
      nonDestructive: 'নন-ডেস্ট্রাক্টিভ RoE',
      compliant: 'SOC2 / ISO 27001 কমপ্লায়েন্ট',
    },
  },
};
