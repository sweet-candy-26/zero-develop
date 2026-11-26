export interface Tier {
  id: string;
  name: string;
  nameBn: string;
  code: string;
  tagline: string;
  taglineBn: string;
  price: string;
  billingPeriod: string;
  billingPeriodBn: string;
  badge?: string;
  badgeBn?: string;
  isPopular?: boolean;
  highlightColor: 'cyan' | 'crimson' | 'emerald';
  features: string[];
  featuresBn: string[];
  specs: {
    responseTime: string;
    responseTimeBn: string;
    clearance: string;
    clearanceBn: string;
    scope: string;
    scopeBn: string;
    leadSpecialist: string;
    leadSpecialistBn: string;
  };
}

export const TIERS: Tier[] = [
  {
    id: 'recon-tier',
    name: 'RECON TIER',
    nameBn: 'রিকন টিয়ার',
    code: 'TIER-01 // TACTICAL AUDIT',
    tagline: 'Precision target reconnaissance and initial attack vector analysis.',
    taglineBn: 'সুনির্দিষ্ট টার্গেট রিকনেসান্স এবং প্রাথমিক আক্রমণ ভেক্টর বিশ্লেষণ।',
    price: '$7,500',
    billingPeriod: 'per engagement',
    billingPeriodBn: 'প্রতি এনগেজমেন্ট',
    highlightColor: 'cyan',
    features: [
      'Comprehensive Web / API Penetration Test',
      'OWASP Top 10 + Business Logic Flaw Hunting',
      'Proof-of-Concept Exploit Verification',
      'Prioritized Vulnerability Risk Matrix',
      '1x Remediation Re-test Within 30 Days',
      'Encrypted PGP PDF Executive Summary',
    ],
    featuresBn: [
      'সম্পূর্ণ ওয়েব ও এপিআই পেনিট্রেশন টেস্টিং',
      'ওভাস্প টপ ১০ ও বিজনেস লজিক দুর্বলতা যাচাই',
      'প্রুফ-অব-কনসেপ্ট এক্সপ্লয়েট ভ্যালিডেশন',
      'অগ্রাধিকারভিত্তিক ঝুঁকি মেট্রিক্স',
      '৩০ দিনের মধ্যে ১ বার ফ্রি রি-টেস্ট',
      'এনক্রিপ্টেড পিজিপি পিডিএফ এক্সিকিউটিভ রিপোর্ট',
    ],
    specs: {
      responseTime: '48 Hours Initial Triage',
      responseTimeBn: '৪৮ ঘণ্টার মধ্যে ট্রায়াজ',
      clearance: 'Level-1 Technical Clearance',
      clearanceBn: 'লেভেল-১ টেকনিক্যাল ক্লিয়ারেন্স',
      scope: 'Single Defined Web/API Target',
      scopeBn: 'একক ওয়েব/এপিআই টার্গেট',
      leadSpecialist: 'Senior Offensive Engineer',
      leadSpecialistBn: 'সিনিয়র অফেন্সিভ ইঞ্জিনিয়ার',
    },
  },
  {
    id: 'tactical-tier',
    name: 'TACTICAL TIER',
    nameBn: 'ট্যাকটিক্যাল টিয়ার',
    code: 'TIER-02 // ADVERSARY SIMULATION',
    tagline: 'Multi-layered attack simulation, infrastructure testing & mitigation validation.',
    taglineBn: 'বহুস্তরীয় আক্রমণ সিমুলেশন, নেটওয়ার্ক অনুপ্রবেশ ও সমাধান যাচাই।',
    price: '$18,500',
    billingPeriod: 'per engagement',
    billingPeriodBn: 'প্রতি এনগেজমেন্ট',
    highlightColor: 'emerald',
    isPopular: true,
    badge: 'MOST REQUESTED',
    badgeBn: 'সর্বাধিক জনপ্রিয়',
    features: [
      'Everything in Recon Tier + Full Cloud Infra Scope',
      'Adversarial Network & Active Directory Penetration',
      'Social Engineering & Spear-Phishing Campaign (50 Targets)',
      'Custom Exploit PoC Scripts for DevOps Review',
      'Live War-Room Debrief with Executive Leadership',
      '3x Re-test Verification Cycles (60-day window)',
      'Dedicated Matrix/Signal Secure Comms Room',
    ],
    featuresBn: [
      'রিকন টিয়ারের সব সুবিধা + ফুল ক্লাউড ইনফ্রা',
      'অ্যাডভার্সারিয়াল নেটওয়ার্ক ও অ্যাক্টিভ ডিরেক্টরি আক্রমণ',
      'সোশ্যাল ইঞ্জিনিয়ারিং ও ফিশিং ক্যাম্পেইন (৫০ টার্গেট)',
      'কাস্টম এক্সপ্লয়েট স্ক্রিপ্ট ডেভেলপারদের জন্য',
      'শীর্ষ নেতৃত্বের সাথে লাইভ ওয়ার-রুম ডিব্রিফিং',
      '৬০ দিনে ৩ বার রি-টেস্ট ভ্যালিডেশন চক্র',
      'ডেডিকেটেড সিগন্যাল/ম্যাট্রিক্স সুরক্ষিত কমস রুম',
    ],
    specs: {
      responseTime: '12 Hours Rapid Response',
      responseTimeBn: '১২ ঘণ্টা দ্রুত সাড়া',
      clearance: 'Level-2 Sovereign Clearance',
      clearanceBn: 'লেভেল-২ সার্বভৌম ক্লিয়ারেন্স',
      scope: 'Multi-Cloud, Network & Social Vectors',
      scopeBn: 'মাল্টি-ক্লাউড ও নেটওয়ার্ক স্কোপ',
      leadSpecialist: 'Principal Red Team Director',
      leadSpecialistBn: 'প্রিন্সিপাল রেড টিম ডিরেক্টর',
    },
  },
  {
    id: 'black-ops-tier',
    name: 'BLACK-OPS VIP',
    nameBn: 'ব্ল্যাক-অপস ভিআইপি',
    code: 'TIER-03 // CLANDESTINE DEFENSE & ATTACK',
    tagline: 'Uncompromising 24/7 dedicated offensive retainer and sovereign threat protection.',
    taglineBn: 'আপসহীন ২৪/৭ সার্বক্ষণিক অফেন্সিভ নিরাপত্তা ও সার্বভৌম ব্যক্তিগত সুরক্ষা।',
    price: '$45,000',
    billingPeriod: 'monthly retainer',
    billingPeriodBn: 'মাসিক রিটেইনার',
    highlightColor: 'crimson',
    badge: 'VIP SOVEREIGN ONLY',
    badgeBn: 'ভিআইপি সার্বভৌম প্যাকেজ',
    features: [
      'Continuous Red Team Assault Simulation & Zero-Day Hunting',
      'Immediate 1-Hour Critical Breach Containment Deployment',
      'Private Hardware & Mobile Device Forensic Hardening',
      'Darknet Threat Intelligence & Credential Leak Interception',
      'Physical & Wireless Air-Gap Espionage Defense',
      'Dedicated Clandestine Lead Security Principal Assigned',
      'Unlimited Re-tests, Patch Validations & Code Audits',
      'Direct Encrypted Satellite/Signal Emergency Hotline',
    ],
    featuresBn: [
      'ধারাবাহিক রেড টিম অ্যাটাক ও জিরো-ডে অনুসন্ধান',
      '১ ঘণ্টার মধ্যে জরুরি সাইবার আক্রমণ প্রতিরোধ দল মোতায়েন',
      'ব্যক্তিগত হার্ডওয়্যার ও মোবাইল ডিভাইস ফরেনসিক সুরক্ষা',
      'ডার্কনেট নজরদারি ও ডেটা লিক ট্র্যাকিং',
      'ওয়্যারলেস ও এয়ার-গ্যাপড গোয়েন্দা নজরদারি প্রতিরোধ',
      'ডেডিকেটেড শীর্ষ সিকিউরিটি প্রিন্সিপাল সরাসরি দায়িত্বে',
      'আনলিমিটেড রি-টেস্ট, প্যাচ ভ্যালিডেশন ও কোড অডিট',
      'সরাসরি স্যাটেলাইট/সিগন্যাল জরুরি হটলাইন সুবিধা',
    ],
    specs: {
      responseTime: '< 60 Minutes Guaranteed',
      responseTimeBn: '< ৬০ মিনিট নিশ্চিত রেসপন্স',
      clearance: 'Black-Ops Sovereign Clearance',
      clearanceBn: 'ব্ল্যাক-অপস সার্বভৌম ক্লিয়ারেন্স',
      scope: 'Unrestricted Global Attack Surface',
      scopeBn: 'সীমাহীন বৈশ্বিক অ্যাটাক সারফেস',
      leadSpecialist: 'Direct Executive Operator Access',
      leadSpecialistBn: 'সরাসরি এক্সিকিউটিভ অপারেটর সংযোগ',
    },
  },
];
