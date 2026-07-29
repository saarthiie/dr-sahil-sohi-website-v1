export const GMB_BOOK_LINK = "https://share.google/pSxwHjWIRsXvLk4Na";
export const WHATSAPP_NUMBER = "+919876543210";

// Official WhatsApp click-to-chat API endpoint. Uses api.whatsapp.com instead of
// the wa.me short link because wa.me is frequently blocked by ad-blockers,
// corporate firewalls and some browser popup-blockers. This endpoint also lets
// us pre-fill a greeting message.
const WHATSAPP_MESSAGE = "Hello Dr. Sahil Sohi's team, I would like to consult regarding an orthopaedic / joint / spine concern.";
export const WHATSAPP_LINK = `https://api.whatsapp.com/send?phone=919876543210&text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
// Fallback short link kept for environments that prefer it.
export const WHATSAPP_LINK_FALLBACK = "https://wa.me/919876543210";

export const EMERGENCY_PHONE = "tel:+919876543210";

// Social media profiles
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/share/19EmYU6qex/?mibextid=wwXIfr",
  youtube: "https://www.youtube.com/@OROHealths",
  instagram: "https://www.instagram.com/orohealths?utm_source=qr",
  linkedin: "https://www.linkedin.com/in/dr-sahil-sohi-12a50718b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
} as const;

export const initialOpdSchedules = [
  {
    hospitalName: "Fortis Escorts — Okhla Road",
    address: "Escorts Heart Institute & Research Centre, Okhla Road, New Delhi, Delhi 110025",
    days: "Mon, Wed, Fri",
    timings: "10:00 AM - 02:00 PM",
    phone: WHATSAPP_NUMBER,
    googleMapsUrl: "https://maps.google.com/?q=Fortis+Escorts+Okhla+New+Delhi",
    isActive: true,
  },
];

export const initialTestimonials = [
  {
    patientName: "Col. Rajeshwar Singh (Retd.)",
    age: 68,
    location: "Defence Colony, New Delhi",
    procedure: "Robotic Total Knee Arthroplasty (Bilateral)",
    rating: 5,
    title: "Walking without pain on Day 1! Robotic precision makes all the difference.",
    review: "I was suffering from severe Stage 4 osteoarthritis for 5 years and was terrified of open knee surgery. Dr. Sahil Sohi's US-fellowship expertise and AI-guided robotic knee replacement gave me a new life. Within 24 hours of surgery at Fortis, I was walking with support, and in 3 weeks I was climbing stairs pain-free. Absolutely remarkable surgeon!",
    recoveryTime: "Walking on Day 1, Stair climbing in 3 weeks",
    beforeAfterSummary: "Before: Unable to walk 100 meters without severe pain. After: Daily 3km morning walks in Lodhi Gardens without walking aid.",
    isVerified: true,
    featured: true,
  },
  {
    patientName: "Ananya Sharma",
    age: 26,
    location: "Gurgaon, Haryana",
    procedure: "Arthroscopic ACL & Meniscus Repair",
    rating: 5,
    title: "Back on the basketball court 5 months after complete ACL tear!",
    review: "I tore my ACL during a state-level basketball match. Dr. Sahil Sohi performed keyhole arthroscopic surgery with fiber-tape internal brace. His sports rehabilitation protocol was so precise. I am now back to competitive training with zero instability.",
    recoveryTime: "Full range of motion in 4 weeks, Sports return in 5 months",
    beforeAfterSummary: "Before: Complete knee buckling and inability to run. After: 100% joint stability and competitive sports clearance.",
    isVerified: true,
    featured: true,
  },
  {
    patientName: "Suresh Chand Verma",
    age: 54,
    location: "Vasant Vihar, New Delhi",
    procedure: "Total Hip Replacement (Ceramic on Titanium)",
    rating: 5,
    title: "Cured my Avascular Necrosis (AVN) pain completely.",
    review: "After post-COVID Avascular Necrosis of the femoral head, I couldn't sleep or sit due to excruciating hip pain. Dr. Sahil Sohi explained the biomechanics using his 3D models and performed a minimally invasive total hip replacement. The incision was tiny and recovery was super smooth.",
    recoveryTime: "Discharged on Day 3, Driving in 4 weeks",
    beforeAfterSummary: "Before: Bedridden with Stage 3 AVN of Right Hip. After: Pain-free hip rotation and full return to corporate desk & travel.",
    isVerified: true,
    featured: true,
  },
  {
    patientName: "Meenakshi Sundaram",
    age: 61,
    location: "Greater Kailash II, New Delhi",
    procedure: "Minimally Invasive Lumbar Spine Decompression",
    rating: 5,
    title: "No more sciatica pain down my leg. Truly grateful!",
    review: "I had severe L4-L5 slip disc compressing my sciatic nerve. Two other doctors suggested open spine fusion. Dr. Sahil Sohi offered a minimally invasive micro-tubular decompression. I walked the same evening of surgery and the radiating nerve pain vanished instantly!",
    recoveryTime: "Same-day walking, Back to normal chores in 10 days",
    beforeAfterSummary: "Before: Severe leg numbness and inability to stand for 5 mins. After: Complete nerve pain relief and erect posture.",
    isVerified: true,
    featured: true,
  },
  {
    patientName: "Vikramaditya Rao",
    age: 34,
    location: "Noida, UP",
    procedure: "Shoulder Rotator Cuff & Bankart Repair",
    rating: 5,
    title: "Fixed my recurrent shoulder dislocation permanently.",
    review: "My right shoulder dislocated 6 times in two years while swimming. Dr. Sohi did an arthroscopic Bankart repair at Fortis. His calm explanation, US-level clinical protocols, and genuine empathy are rare to find.",
    recoveryTime: "Sling removed in 3 weeks, Swimming in 4 months",
    beforeAfterSummary: "Before: Chronic shoulder instability and fear of movement. After: Strong, stable shoulder joint with full overhead reach.",
    isVerified: true,
    featured: false,
  },
];

export const initialFaqs = [
  {
    category: "Robotic Surgery",
    question: "What is Robotic Knee Replacement (TKA) and how is it better than traditional surgery?",
    answer: "Robotic Knee Replacement utilizes an advanced AI-assisted robotic arm guided by Dr. Sahil Sohi. Using a 3D CT scan or real-time anatomical mapping, the robot helps execute cuts with sub-millimeter (0.5mm) precision. This ensures optimal ligament balancing, minimal soft tissue damage, less post-operative pain, 50% faster recovery, and an implant lifespan that can exceed 25-30 years compared to traditional manual alignment.",
    helpfulCount: 48,
    sortOrder: 1,
  },
  {
    category: "Robotic Surgery",
    question: "Am I a candidate for Partial Knee Replacement (UKA)?",
    answer: "Partial (Unicompartmental) Knee Replacement is ideal if arthritis is confined to only one compartment (usually the medial or inner side) of your knee while ligaments (ACL/PCL) and the rest of the cartilage are healthy. Dr. Sohi evaluates your X-rays and MRI to see if you qualify. Partial replacement preserves your natural bone and ligaments, feeling much like a 'normal' knee with a rapid 2-week recovery.",
    helpfulCount: 31,
    sortOrder: 2,
  },
  {
    category: "Hip & Spine",
    question: "What is Avascular Necrosis (AVN) of the hip and can hip replacement be avoided?",
    answer: "AVN occurs when blood supply to the ball of the hip joint (femoral head) is disrupted, causing bone death and collapse. In early stages (Stage 1 or 2), Dr. Sohi performs joint-preservation procedures like Core Decompression with Bone Marrow Aspirate Concentrate (BMAC) stem cell therapy. In advanced Stage 3 or 4, a Minimally Invasive Total Hip Replacement using ceramic-on-titanium implants provides permanent, pain-free mobility.",
    helpfulCount: 39,
    sortOrder: 3,
  },
  {
    category: "Arthroscopy",
    question: "What is Keyhole Arthroscopic Surgery for sports injuries?",
    answer: "Arthroscopy is a minimally invasive procedure where Dr. Sohi inserts a tiny high-definition camera (arthroscope) and specialized micro-instruments through incisions smaller than a buttonhole (4mm). It is the gold standard for repairing ACL/PCL tears, meniscus tears, and shoulder rotator cuff injuries without cutting large muscles or opening the joint.",
    helpfulCount: 27,
    sortOrder: 4,
  },
  {
    category: "Recovery & Insurance",
    question: "Are Dr. Sahil Sohi's surgeries covered under Cashless Health Insurance & CGHS/ECHS?",
    answer: "Yes! All major health insurance policies, corporate TPA desks, CGHS, ECHS, and private mediclaim providers are accepted for cashless treatment at Fortis Healthcare (Okhla Road). Our dedicated insurance coordinator assists with instant pre-authorization and documentation.",
    helpfulCount: 64,
    sortOrder: 5,
  },
  {
    category: "Recovery & Insurance",
    question: "How soon can I walk and travel after joint replacement surgery?",
    answer: "With Dr. Sohi's US-fellowship rapid recovery protocols and regional nerve blocks, 95% of robotic knee and hip replacement patients stand and walk with a walker within 6 to 24 hours post-op. Most patients are discharged by Day 3, climb stairs by Week 2, and can safely undertake domestic flights or drive a car by Week 4.",
    helpfulCount: 52,
    sortOrder: 6,
  },
];
