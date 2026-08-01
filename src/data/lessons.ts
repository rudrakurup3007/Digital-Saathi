import { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: 'smartphone',
    title: 'Smartphone Basics',
    description: 'Learn how to make calls, save contacts, download apps, and connect to Wi-Fi.',
    difficulty: 'Easy',
    status: 'available',
    category: 'Essential',
    icon: 'Smartphone',
    colorBg: 'bg-orange-50',
    colorAccent: 'text-orange-600',
    illustrationType: 'smartphone',
    topics: [
      {
        id: 'save-contact',
        title: 'Save a New Contact',
        description: 'Learn how to save a person\'s phone number to your contacts.',
        icon: 'UserPlus',
        status: 'available',
        estimatedMinutes: 3
      },
      {
        id: 'download-app',
        title: 'Download an App',
        description: 'Learn how to safely install applications from your phone\'s official app store.',
        icon: 'Download',
        status: 'available',
        estimatedMinutes: 4
      },
      {
        id: 'connect-wifi',
        title: 'Connect to Wi-Fi',
        description: 'Learn how to connect your phone to a Wi-Fi network for faster internet access.',
        icon: 'Wifi',
        status: 'available',
        estimatedMinutes: 3
      },
      {
        id: 'find-files',
        title: 'Find Files & Photos',
        description: 'Learn where your photos, videos, and downloaded files are stored and how to access them.',
        icon: 'FolderOpen',
        status: 'available',
        estimatedMinutes: 4
      }
    ]
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp Basics',
    description: 'Send photos to family and make video calls to your grandkids.',
    difficulty: 'Easy',
    status: 'available',
    category: 'Communication',
    icon: 'MessageCircle',
    colorBg: 'bg-green-50',
    colorAccent: 'text-green-600',
    illustrationType: 'whatsapp',
    topics: [
      {
        id: 'whatsapp-video',
        title: 'Video Calling',
        description: 'Learn how to make face-to-face video calls with your family and friends.',
        icon: 'Video',
        status: 'available',
        estimatedMinutes: 3,
        steps: [
          {
            step: 1,
            title: 'Step 1',
            description: 'Open WhatsApp on your phone.',
            detail: 'Find the green WhatsApp icon on your phone screen and tap it once gently.',
            illustrationKey: 'step1'
          },
          {
            step: 2,
            title: 'Step 2',
            description: 'Tap the contact you want to call.',
            detail: 'Scroll down your chat list to find your family member or friend and tap their name.',
            illustrationKey: 'step2'
          },
          {
            step: 3,
            title: 'Step 3',
            description: 'Tap the Video Camera icon at the top right.',
            detail: 'At the top right corner of the chat screen, look for the small video camera icon and tap it.',
            illustrationKey: 'step3'
          },
          {
            step: 4,
            title: 'Step 4',
            description: 'Wait for the other person to answer.',
            detail: 'Your phone will ring until your family member accepts the video call.',
            illustrationKey: 'step4'
          },
          {
            step: 5,
            title: 'Step 5',
            description: 'Tap the red End Call button when you are finished.',
            detail: 'When you are ready to hang up, tap the screen once and press the red round phone button.',
            illustrationKey: 'step5'
          }
        ],
        tips: [
          'Make sure your internet connection (Wi-Fi or Mobile Data) is turned on.',
          'Allow WhatsApp permission to use your microphone and camera.',
          'Hold your phone steadily at eye level during the call.',
          'Use Wi-Fi whenever possible to save your mobile internet data.'
        ],
        safetyWarning: 'Only answer video calls from people you know and trust. If something feels suspicious or unfamiliar, end the call immediately.'
      },
      {
        id: 'send-photos',
        title: 'Send Photos & Files',
        description: 'Learn how to share photos, documents and other files using WhatsApp.',
        icon: 'Camera',
        status: 'available',
        estimatedMinutes: 3
      }
    ]
  },
  {
    id: 'upi',
    title: 'UPI & Digital Payments',
    description: 'Learn how to make safe and secure digital payments using UPI and banking applications.',
    difficulty: 'Easy',
    status: 'available',
    category: 'Finance',
    icon: 'IndianRupee',
    colorBg: 'bg-blue-50',
    colorAccent: 'text-blue-600',
    illustrationType: 'upi',
    topics: [
      {
        id: 'scan-and-pay',
        title: 'Scan & Pay using QR Code',
        description: 'Learn how to scan a QR code, enter the payment amount, verify the merchant, enter your UPI PIN, and confirm that your payment was successful.',
        icon: 'QrCode',
        status: 'available',
        estimatedMinutes: 4
      },
      {
        id: 'banking-apps',
        title: 'Banking Apps & Cashless Payments',
        description: 'Learn how to use your bank\'s mobile application, make cashless payments safely, and manage your debit or credit card settings.',
        icon: 'Building2',
        status: 'available',
        estimatedMinutes: 5
      }
    ]
  },
  {
    id: 'govt',
    title: 'Government Services',
    description: 'Learn how to use important online government services safely and easily from your smartphone or computer.',
    difficulty: 'Easy',
    status: 'available',
    category: 'Government',
    icon: 'Landmark',
    colorBg: 'bg-purple-50',
    colorAccent: 'text-purple-600',
    illustrationType: 'govt',
    topics: [
      {
        id: 'download-aadhaar',
        title: 'Download Aadhaar Card',
        description: 'Learn how to download a digital copy of your Aadhaar Card from the official UIDAI website.',
        icon: 'FileText',
        status: 'available',
        estimatedMinutes: 4
      },
      {
        id: 'update-aadhaar-address',
        title: 'Update Aadhaar Address',
        description: 'Learn how to update your residential address online using the official UIDAI portal.',
        icon: 'Home',
        status: 'available',
        estimatedMinutes: 5
      },
      {
        id: 'link-aadhaar-pan',
        title: 'Link Aadhaar with PAN',
        description: 'Learn how to link your Aadhaar and PAN Card using the Income Tax Department\'s official website.',
        icon: 'Link',
        status: 'available',
        estimatedMinutes: 4
      },
      {
        id: 'senior-citizen-card',
        title: 'Senior Citizen Card',
        description: 'Learn what a Senior Citizen Card is, its benefits, eligibility, and how to apply.',
        icon: 'UserCheck',
        status: 'available',
        estimatedMinutes: 5
      },
      {
        id: 'avyay-scheme',
        title: 'Atal Vayo Abhyudaya Yojana (AVYAY)',
        description: 'Learn about the Government of India\'s welfare scheme for senior citizens and the services available under it.',
        icon: 'Heart',
        status: 'available',
        estimatedMinutes: 3
      }
    ]
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description: 'Learn how to book doctor appointments online, access government health schemes, and get emergency help.',
    difficulty: 'Easy',
    status: 'available',
    category: 'Health',
    icon: 'HeartPulse',
    colorBg: 'bg-teal-50',
    colorAccent: 'text-teal-600',
    illustrationType: 'healthcare',
    topics: [
      {
        id: 'book-doctor-appointment',
        title: 'Book Doctor Appointment',
        description: 'Learn how to book appointments at leading hospitals, choose a doctor, and prepare for your hospital visit.',
        icon: 'Calendar',
        status: 'available',
        estimatedMinutes: 5
      },
      {
        id: 'ayushman-bharat-card',
        title: 'Ayushman Bharat Health Card (PM-JAY)',
        description: 'Learn about the Ayushman Bharat Health Card, its benefits, eligibility, and how to apply online through the official government portal.',
        icon: 'Heart',
        status: 'available',
        estimatedMinutes: 6
      }
    ]
  },
  {
    id: 'cyber',
    title: 'Cyber Safety',
    description: 'Protect yourself from online scams, fake calls and stay safe on the internet.',
    difficulty: 'Medium',
    status: 'available',
    category: 'Security',
    icon: 'ShieldCheck',
    colorBg: 'bg-red-50',
    colorAccent: 'text-red-600',
    illustrationType: 'cyber'
  }
];

export interface TeamMember {
  name: string;
  phone: string;
  tel: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Mr. Rudra Kurup',
    phone: '+91 9136088669',
    tel: 'tel:+919136088669'
  },
  {
    name: 'Mr. Yash Tare',
    phone: '+91 8424854687',
    tel: 'tel:+918424854687'
  },
  {
    name: 'Mr. Ayaan Bukrejev',
    phone: '+91 9920415699',
    tel: 'tel:+919920415699'
  },
  {
    name: 'Mr. Devesh Prabhu',
    phone: '+91 8097171490',
    tel: 'tel:+918097171490'
  }
];

export const SUPPORTED_LANGUAGES = [
  "English",
  "Hindi (हिंदी)",
  "Tamil (தமிழ்)",
  "Telugu (తెలుగు)",
  "Marathi (मराठी)",
  "Bengali (বাংলা)",
  "Gujarati (ગુજરાતી)",
  "Kannada (ಕನ್ನಡ)",
  "Malayalam (മലയാളം)",
  "Punjabi (ਪੰਜਾਬੀ)"
];
