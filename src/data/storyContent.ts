// ============================================================
// STORIES, SPECIAL MESSAGES, COMPLIMENTS, BUCKET LIST & LETTERS
// ============================================================

export const roseStory = {
  title: 'Ek Mulaqat, Ek Gulaab, Aur Ek Khoobsurat Yaad.',
  subtitle: 'Hamari pehli mulaqat · Park ka woh din',
  paragraphs: [
    'Naina, yaad hai jab hum pehli baar mile the?',
    'Hum park mein mile the aur tum mere liye ek rose lekar aayi thi.',
    'Pata nahi tumhe yaad hai ya nahi, lekin woh din mere liye bohot special tha.',
    'Tum us din bohot khoobsurat lag rahi thi.',
    'Aur pata hai, tumne jo rose mujhe diya tha, maine use aaj tak sambhal kar rakha hua hai.',
    'Woh aaj bhi meri almari mein rakha hai.',
    'Kyunki kuch cheezein sirf gifts nahi hoti, woh yaadein ban jaati hain.',
    'Aur tumhara diya hua woh pehla rose mere liye hamesha special rahega.',
  ],
  caption: 'Woh pehla gulaab, jo aaj bhi meri almari mein sambhala rakha hai.',
};

export const companyStory = {
  title: 'Thank You, KK Software Associates ❤️',
  subtitle: 'Jahan se hamari kahani shuru hui',
  paragraphs: [
    'Pata nahi KK Software Associates kaisi company thi, achhi thi ya buri...',
    'Lekin ek baat ke liye main hamesha uska thankful rahunga.',
    'Kyunki agar woh company nahi hoti, toh shayad meri mulaqat tumse nahi hoti, Naina.',
    'Aaj hum dono ne woh company chhod di hai, lekin us company se mili hui sabse khoobsurat cheez mere paas aaj bhi hai...',
  ],
  highlight: 'TUM. ❤️',
  timeline: [
    {
      step: '01',
      label: 'Ek Aam Si Shuruwat',
      text: 'KK Software Associates mein dono ka ek hi jagah hona — tab shayad pata bhi nahi tha ki yeh itni pyaari kahani ban jayegi.',
    },
    {
      step: '02',
      label: 'Park Wali Pehli Mulaqat',
      text: 'Tumhara haath mein ek rose lekar aana aur woh khoobsurat si muskaan — sab kuch dil mein chhap gaya.',
    },
    {
      step: '03',
      label: 'Aaj Aur Hamesha',
      text: 'Company toh chhoot gayi, lekin tumhara saath aur hamari yaadein meri life ki sabse best cheez ban gayi.',
    },
  ],
};

export interface SpecialStarMessage {
  id: string;
  key: 'A' | 'B' | 'C' | 'D';
  category: string;
  title: string;
  message: string;
  signature: string;
}

export const fourSpecialMessages: SpecialStarMessage[] = [
  {
    id: 'adore',
    key: 'A',
    category: 'One thing I adore about you',
    title: 'Tumhara Chhoti Chhoti Baaton Mein Khush Ho Jana',
    message:
      'Sach bataun Naina, mujhe tumhari yeh aadat sabse zyada pyaari lagti hai ki tum bina kisi bade reason ke bhi itni cute si khushi dhoondh leti ho. Tumhara woh bachpana aur dil ki saaf-goi mujhe har roz tumhare aur kareeb le aati hai.',
    signature: '— Tumhara Ritik',
  },
  {
    id: 'forget',
    key: 'B',
    category: 'One thing I never want to forget',
    title: 'Hamari Pehli Mulaqat Aur Woh Pehla Rose',
    message:
      'Park mein tumhara intezaar karna, tumhe pehli baar dekhna, aur tumhare haath se woh rose lena — yeh ek aisi yaad hai jo main kabhi nahi bhoolna chahta. Chahe kitne bhi saal beet jaayein, woh pal hamesha fresh rahega.',
    signature: '— Hamesha yaad rahega',
  },
  {
    id: 'wish',
    key: 'C',
    category: 'One wish for your future',
    title: 'Tumhari Har Khwaish Poori Ho, Meri Naina',
    message:
      'Meri bas yahi dua hai ki tum life mein jo bhi chaho, woh sab tumhe mile. Tum hamesha muskurati raho, healthy raho, aur tumhari aankhon mein kabhi udaasi na aaye. Tumhar har sapna sach hota dekhna chahta hoon main.',
    signature: '— Dil se dua',
  },
  {
    id: 'promise',
    key: 'D',
    category: 'One promise from Ritik',
    title: 'Har Mood Aur Har Waqt Tumhare Saath Rahunga',
    message:
      'Main perfect nahi hoon Babuu, shayad kabhi kabhi galti bhi kar deta hoon, lekin ek promise pakka hai — jab bhi tumhe kisi ki zaroorat hogi, chahe khushi ho ya thoda sa rona, main hamesha tumhara haath pakad kar khada milunga.',
    signature: '— Ritik ka vaada',
  },
];

export const complimentsList: string[] = [
  'Tum bohot pyaari ho, Naina.',
  'Tumhari smile meri sabse favourite cheez hai.',
  'Tumhari aankhein sach mein kamaal hain.',
  'Tum mere liye is poori duniya mein sabse special ho.',
  'Jab tum blue pehenti ho na, toh nazar hi nahi hatti.',
  'Tumhara cute sa gussa bhi mujhe bohot pyaara lagta hai, meri Lal Tamatar.',
  'Tumse baat karke mera poora din accha ho jaata hai.',
  'Tumhari awaaz sun kar ajeeb sa sukoon milta hai.',
  'Tum duniya ki sabse cute Kuchupuchu ho.',
  'Sach bataun? Tum mere liye ek khoobsurat si blessing ho.',
  'Tumhare bina har chhoti cheez adhoori si lagti hai.',
  'Betuu, tum jaise ho bilkul waise hi sabse best ho.',
];

export interface BucketListItem {
  id: string;
  text: string;
  completed: boolean;
  isDefault?: boolean;
}

export const defaultBucketList: BucketListItem[] = [
  { id: 'b1', text: 'Saath mein ek pyaara sa sunset dekhna.', completed: false, isDefault: true },
  { id: 'b2', text: 'Bina kisi manzil ke long drive par jaana.', completed: false, isDefault: true },
  { id: 'b3', text: 'Ek memorable trip plan karna jahan sirf humari baatein hon.', completed: false, isDefault: true },
  { id: 'b4', text: 'Saath mein tumhara favourite food try karna.', completed: false, isDefault: true },
  { id: 'b5', text: 'Ek beautiful photoshoot jismein tum blue outfit pehno.', completed: false, isDefault: true },
  { id: 'b6', text: 'Ek poora din bina kisi tension aur phone ki fikar ke spend karna.', completed: false, isDefault: true },
];

export const futureRitikLetter = {
  title: 'A Letter From Future Ritik...',
  subtitle: 'Aane wale kal se, aaj ki Naina ke liye',
  salutation: 'Meri pyaari Naina,',
  paragraphs: [
    'Aaj jab main thoda aage ke waqt se tumhe yeh khat likh raha hoon, toh bas itna kehna chahta hoon ki mujhe tum par bohot garv hai.',
    'Tumne apni life mein jitni mehnat ki hai, jitne chhote-bade sapne dekhe hain, un sab ko poora hote dekhna meri sabse badi khushi hai. Yaad hai hum pehle kaise future ki baatein karte the? Aaj bhi meri har dua mein sabse pehle tumhari khushi aur tumhari muskaan hi aati hai.',
    'Humari woh puraani yaadein — woh park wali pehli mulaqat, woh almari mein rakha pehla gulaab, hamari be-sir-pair ki lambi baatein — woh sab aaj bhi mere dil ke sabse kareeb hain. Waqt kitna bhi aage badh jaaye, mere liye tum wahi cute si Kuchupuchu rahogi jiski ek smile se mera din ban jaata hai.',
    'Apna khayal rakhna Bacha, apne dreams ko kabhi chhota mat samajhna, aur yaad rakhna ki tumhari life mein hamesha ek insaan hai jo tumhare liye sabse zyada cheer karta hai.',
  ],
  closing: 'Hamesha tumhari taraf se,',
  signature: 'Future Ritik 💙',
};

export const finalSurpriseContent = {
  buttonText: 'Naina, ek last baat sunogi?',
  paragraphs: [
    'Naina...',
    'Maine ye poori chhoti si duniya sirf tumhare liye banayi hai.',
    'Ismein shayad duniya ki sabse expensive cheezein nahi hain, lekin meri bohot saari feelings hain.',
    'Tumhari aankhon se lekar tumhari smile tak, hamari pehli mulaqat se lekar woh pehla rose tak...',
    'Mujhe tumhari har chhoti-badi baat special lagti hai.',
    'Thank you meri life mein aane ke liye.',
    'Happy Birthday, meri Naina.',
  ],
  closing: 'Hamesha tumhara,',
  signature: 'Ritik. ❤️',
};

export const birthdayCakeContent = {
  heading: 'HAPPY BIRTHDAY MERI NAINA! 💙',
  paragraphs: [
    '25 December sirf ek date nahi hai mere liye.',
    'Ye woh din hai jab meri favourite person is duniya mein aayi thi.',
    'I hope tumhari life hamesha happiness, success aur endless smiles se bhari rahe.',
  ],
};
