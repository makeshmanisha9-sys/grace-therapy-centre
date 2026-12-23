export interface FaqItem {
  question: string;
  answer: string;
  category: "General" | "Services" | "Appointments" | "Teletherapy" | "Location";
}

export const FAQ_DATA: FaqItem[] = [
  {
    category: "Location",
    question: "Where can I find speech therapy in Sholinganallur?",
    answer:
      "You can find speech and language therapy at Grace Multi-Therapy & Hearing Care Centre, located at Door #174, Sai Garden, Villa A, Village High Road, Sholinganallur, Chennai – 600119 (accessible from OMR and ECR). Call +91 82200 07614 to schedule an evaluation.",
  },
  {
    category: "Services",
    question: "What is speech therapy?",
    answer:
      "Speech and language therapy is a clinical service that helps children and adults improve speech sound clarity, articulation, receptive and expressive language, fluency (stammering), voice, social communication, and post-stroke or neurological communication recovery.",
  },
  {
    category: "Services",
    question: "When should a child receive speech therapy?",
    answer:
      "A child may benefit from a speech-language evaluation if they show delayed first words, limited vocabulary for their age, unclear speech pronunciation, difficulty following instructions, stammering, or challenges interacting with peers. Early evaluation helps identify the right support.",
  },
  {
    category: "Services",
    question: "What does occupational therapy help with?",
    answer:
      "Occupational therapy helps children and adults build everyday independence by supporting fine motor skills, hand strength, pencil grip and handwriting, sensory processing and regulation, visual-motor coordination, motor planning, and daily self-care activities.",
  },
  {
    category: "Services",
    question: "What is sensory integration therapy?",
    answer:
      "Sensory integration therapy is an occupational therapy approach that helps individuals who are over-sensitive or under-responsive to touch, sound, or movement process sensory input more comfortably, supporting calmer regulation, focus, and motor coordination.",
  },
  {
    category: "Services",
    question: "What is early intervention?",
    answer:
      "Early intervention provides timely developmental support for infants and young children who have developmental delays or risk factors. It builds foundational skills in early speech stimulation, joint attention, play, social interaction, and self-help while coaching parents on home strategies.",
  },
  {
    category: "Services",
    question: "Where can I get a hearing test in Chennai?",
    answer:
      "Grace Multi-Therapy & Hearing Care Centre in Sholinganallur, Chennai offers audiometric evaluations, Pure Tone Audiometry (PTA) where offered, hearing screening, and hearing aid consultation, selection, fitting, and support for children and adults.",
  },
  {
    category: "Services",
    question: "What is behavioural therapy?",
    answer:
      "Behavioural therapy supports the development of positive behaviours, emotional regulation, attention and task engagement, functional communication, and social play skills through individualized strategies and parent-caregiver guidance.",
  },
  {
    category: "Appointments",
    question: "How can I book an appointment at Grace Centre?",
    answer:
      "You can request an appointment online via our Appointments page, call +91 82200 07614, or message us on WhatsApp. Our clinical coordinator reviews schedule availability and contacts you directly to confirm your date and time.",
  },
  {
    category: "General",
    question: "What services does Grace Multi-Therapy & Hearing Care Centre provide?",
    answer:
      "Grace Multi-Therapy & Hearing Care Centre provides Hearing Care, Speech and Language Therapy, Occupational Therapy, Behavioural Therapy, Special Education, Physiotherapy, Early Intervention, Group Therapy, Adult Rehabilitation, Parent Workshops and Training, Psychological Counselling, Cognitive Rehabilitation, and Teletherapy.",
  },
  {
    category: "Appointments",
    question: "What should we bring or prepare for the first evaluation visit?",
    answer:
      "For initial developmental evaluations or hearing tests, please bring any previous assessment reports, paediatrician referral notes, school feedback, or hearing test records if available. We recommend arriving 10–15 minutes early to complete initial registration.",
  },
  {
    category: "Teletherapy",
    question: "How does Teletherapy work, and who is it suitable for?",
    answer:
      "Teletherapy delivers live, therapist-guided video sessions into your home for families outside Chennai or parents seeking home coaching. Our clinicians conduct a pre-consultation suitability check to confirm whether remote sessions fit the individual's goals.",
  },
];
