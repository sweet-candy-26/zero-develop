export interface FAQItem {
  id: string;
  category: string;
  categoryBn: string;
  question: string;
  questionBn: string;
  answer: string;
  answerBn: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'legal-authorization',
    category: 'Authorization & Rules of Engagement',
    categoryBn: 'অনুমোদন ও রুলস অব এনগেজমেন্ট',
    question: 'How do you guarantee legal immunity and authorized Rules of Engagement (RoE)?',
    questionBn: 'আপনারা কীভাবে আইনি সুরক্ষা ও অনুমোদিত রুলস অব এনগেজমেন্ট (RoE) নিশ্চিত করেন?',
    answer: 'Before any packet is transmitted against your perimeter, we execute an ironclad, bilateral Rules of Engagement (RoE) contract and Mutual Non-Disclosure Agreement (NDA). All operations are legally sanctioned by explicit written authorization from verified asset owners. We strictly adhere to computer crime legislation guidelines (CFAA, Computer Misuse Act, and international standards) ensuring zero liability exposure.',
    answerBn: 'আপনার সার্ভার বা নেটওয়ার্কে কোনো ট্রাফিক পাঠানোর আগে, আমরা দ্বিপাক্ষিক রুলস অব এনগেজমেন্ট (RoE) চুক্তি এবং নন-ডিসক্লোজার চুক্তি (NDA) স্বাক্ষর করি। সকল অপারেশন বৈধ মালিকের স্পষ্ট লিখিত অনুমোদনের অধীনে আন্তর্জাতিক সাইবার আইন ও কমপ্লায়েন্স মেনে পরিচালিত হয়, ফলে ক্লায়েন্টের কোনো আইনি ঝুঁকির সম্ভাবনা থাকে না।',
  },
  {
    id: 'confidentiality-zeroknowledge',
    category: 'Confidentiality & OpSec',
    categoryBn: 'গোপনীয়তা ও অপসেক',
    question: 'How is client data and vulnerability findings quarantined and secured?',
    questionBn: 'ক্লায়েন্টের সংবেদনশীল তথ্য ও ত্রুটির রিপোর্ট কীভাবে সুরক্ষিত ও ধ্বংস করা হয়?',
    answer: 'We practice strict compartmentalization and zero-knowledge storage protocols. Findings and client telemetry are encrypted at rest using military-grade AES-256 and PGP 4096-bit keys. Vulnerability reports are delivered through temporary, encrypted, self-destructing channels or direct encrypted hardware drives upon request. After engagement close and patch verification, sensitive operational logs are cryptographically shredded (DoD 5220.22-M compliant).',
    answerBn: 'আমরা কঠোর জিরো-নলেজ ও কম্পার্টমেন্টালাইজেশন প্রোটোকল অনুসরণ করি। সকল ফলাফল AES-256 এবং পিজিপি ৪০৯৬-বিট কি দ্বারা এনক্রিপ্ট থাকে। রিপোর্ট হস্তান্তর করা হয় ক্ষণস্থায়ী সেলফ-ডেস্ট্রাক্টিং সিকিউর চ্যানেলের মাধ্যমে। অডিট শেষ ও প্যাচ নিশ্চিতের পর সমস্ত অস্থায়ী লগ ক্রিপ্টোগ্রাফিকভাবে স্থায়ীভাবে নষ্ট (DoD compliant shred) করে দেওয়া হয়।',
  },
  {
    id: 'production-uptime',
    category: 'Operational Safety',
    categoryBn: 'অপারেশনাল নিরাপত্তা',
    question: 'Will penetration testing or red team operations cause production downtime?',
    questionBn: 'পেনিট্রেশন টেস্ট চলাকালীন আমাদের লাইভ সার্ভার ডাউন বা ব্যাহত হওয়ার ঝুঁকি আছে কি?',
    answer: 'No. Our senior operators utilize non-destructive, calibrated exploit payloads. While we validate critical exploitability down to proof-of-concept level, we never execute high-risk denial-of-service (DoS) or destructive database corruptions without explicit sandbox staging and real-time coordinator sign-off.',
    answerBn: 'না। আমাদের সিনিয়র বিশেষজ্ঞরা নন-ডেস্ট্রাক্টিভ এবং সুনির্দিষ্টভাবে নিয়ন্ত্রিত পেলোড ব্যবহার করেন। আমরা প্রুফ-অব-কনসেপ্ট দিয়ে ঝুঁকি প্রমাণ করি কিন্তু কখনো ডিনায়েল-অব-সার্ভিস (DoS) বা ডেটা নষ্ট করার মতো কাজ করি না। লাইভ প্রোডাকশনের ১০০% আপটাইম অক্ষুণ্ণ রাখা হয়।',
  },
  {
    id: 'urgent-response',
    category: 'Emergency Protocol',
    categoryBn: 'জরুরি প্রোটোকল',
    question: 'What is your response time for active security breaches or ransomware attacks?',
    questionBn: 'সক্রিয় সাইবার আক্রমণ বা র‍্যানসমওয়্যারের ক্ষেত্রে আপনাদের রেসপন্স টাইম কত?',
    answer: 'For clients engaging our Incident Response or Black-Ops VIP protocols, initial containment mobilization begins within 60 minutes of authorized contact. We immediately establish an encrypted tactical war room, initiate forensic memory triage, and isolate adversary C2 callbacks.',
    answerBn: 'আমাদের ইনসিডেন্ট রেসপন্স বা ব্ল্যাক-অপস ভিআইপি প্রোটোকলের অধীনে অনুমোদিত নোটিফিকেশন পাওয়ার ৬০ মিনিটের মধ্যে দল সক্রিয় হয়। অবিলম্বে এনক্রিপ্টেড ওয়ার-রুম চালু করে হ্যাকারদের ব্যাকডোর সংযোগ বিচ্ছিন্ন এবং ফরেনসিক ডেটা রিকভারি শুরু করা হয়।',
  },
  {
    id: 'encrypted-comms',
    category: 'Comms & Clearance',
    categoryBn: 'যোগাযোগ ও ক্লিয়ারেন্স',
    question: 'Which secure communication platforms do you support for tactical briefing?',
    questionBn: 'জরুরি আলোচনার জন্য আপনারা কোন কোন সুরক্ষিত প্ল্যাটফর্ম সমর্থন করেন?',
    answer: 'We communicate natively via Signal, Session, Matrix/Element, and PGP-encrypted email. For VIP clients, we can provision dedicated private ephemeral chat rooms with ephemeral self-destruct timers and Tor routing.',
    answerBn: 'আমরা সিগন্যাল (Signal), সেশন (Session), ম্যাট্রিক্স/এলিমেন্ট (Matrix) এবং পিজিপি এনক্রিপ্ট ইমেইলে যোগাযোগ করি। ভিআইপি ক্লায়েন্টদের জন্য সেলফ-ডেস্ট্রাক্টিং টাইমারসহ টর (Tor) রাউটেড ব্যক্তিগত সুরক্ষিত রুমও বরাদ্দ করা হয়।',
  },
];
