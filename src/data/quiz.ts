// ============================================================
// HOW WELL DO YOU KNOW US? QUIZ
// ============================================================

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'single' | 'multi';
  options: string[];
  correctAnswers: string[];
  correctReaction: string;
  wrongReaction: string;
  helperNote?: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Q1. Pehli baar hum kahan mile the?',
    type: 'single',
    options: ['Shopping Mall', 'Park', 'Coffee Shop', 'Metro Station'],
    correctAnswers: ['Park'],
    correctReaction: 'Bilkul sahi, Kuchupuchu! Woh park wali pehli mulaqat kaise bhool sakte hain. 💙',
    wrongReaction: 'Areyyy Babu! Park bhool gayi? Chalo koi na, ab yaad aa gaya hoga!',
  },
  {
    id: 'q2',
    question: 'Q2. Pehli meeting mein tum mere liye kya lekar aayi thi?',
    type: 'single',
    options: ['Chocolate', 'Greeting Card', 'Rose', 'Coffee'],
    correctAnswers: ['Rose'],
    correctReaction: 'Yes! Wohi pyaara sa Rose jo aaj bhi meri almari mein rakha hai. 🌹',
    wrongReaction: 'Oho! Tum mere liye ek pyaara sa Rose lekar aayi thi, Naina!',
  },
  {
    id: 'q3',
    question: 'Q3. Main tumhe pyaar se kin naamon se bulata hoon?',
    type: 'multi',
    helperNote: 'Jo saare sahi nicknames hain, un sab ko select karo aur Check dabao!',
    options: [
      'Kuchupuchu',
      'Naina',
      'Betu',
      'Betaa',
      'Bacha',
      'Meri Lal Tamatar',
      'Darling',
      'Chintu',
      'Babu',
      'Madam Ji',
    ],
    correctAnswers: [
      'Kuchupuchu',
      'Naina',
      'Betu',
      'Betaa',
      'Bacha',
      'Meri Lal Tamatar',
      'Darling',
      'Chintu',
      'Babu',
    ],
    correctReaction: 'Haha! Saare ke saare nicknames yaad hain tumhe, Meri Lal Tamatar! 🥰',
    wrongReaction: 'Almost! "Madam Ji" chhod kar baaki saare 9 nicknames tumhare hi toh hain, Bacha!',
  },
  {
    id: 'q4',
    question: 'Q4. Tumhara favourite colour kya hai?',
    type: 'single',
    options: ['Pink', 'Blue', 'Black', 'Yellow'],
    correctAnswers: ['Blue'],
    correctReaction: 'Blue! Isi liye toh yeh poori website bhi Blue hai, meri jaan! 💙',
    wrongReaction: 'Arre poori website Blue theme mein hai aur tumne galat click kar diya? 😂',
  },
  {
    id: 'q5',
    question: 'Q5. Hamari meeting kis company ke through hui thi?',
    type: 'single',
    options: [
      'Infosys',
      'KK Software Associates',
      'TCS Digital',
      'Tech Mahindra',
    ],
    correctAnswers: ['KK Software Associates'],
    correctReaction: '100% correct! Thank you KK Software Associates! ❤️',
    wrongReaction: 'KK Software Associates! Jiske hum dono hamesha thankful rahenge. ❤️',
  },
];

export const quizFinalMessage = {
  highScoreTitle: 'Areyyy Naina! Tumhe toh hamari saari kahani yaad hai! 🥹❤️',
  mediumScoreTitle: 'Waah Bacha! Lagbhag sab yaad hai tumhe! 💙',
  lowScoreTitle: 'Koi baat nahi Kuchupuchu, ab is website se sab pakka yaad ho jaayega! 😂❤️',
};
