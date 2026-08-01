export interface TutorialStep {
  step: number;
  title: string;
  description: string;
  detail?: string;
  illustrationKey: string;
}

export interface TutorialTopic {
  id: string;
  title: string;
  description: string;
  icon: string;
  status: 'available' | 'coming-soon';
  estimatedMinutes?: number;
  steps?: TutorialStep[];
  tips?: string[];
  safetyWarning?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  status: 'available' | 'coming-soon';
  category: 'Communication' | 'Finance' | 'Essential' | 'Government' | 'Health' | 'Security';
  icon: string;
  colorBg: string;
  colorAccent: string;
  illustrationType: 'smartphone' | 'whatsapp' | 'upi' | 'govt' | 'healthcare' | 'cyber';
  topics?: TutorialTopic[];
}

export interface CallbackFormData {
  name: string;
  phone: string;
  language: string;
  preferredTime: string;
  topicOfInterest: string;
}
