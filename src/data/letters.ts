// ============================================================
// OPEN WHEN... SECRET LOVE LETTERS
// Natural Indian Hinglish letters written by Ritik for Naina
// ============================================================

export interface OpenWhenLetter {
  id: string;
  number: string;
  label: string;
  shortPrompt: string;
  salutation: string;
  body: string[];
  closing: string;
  ps: string;
}

export const openWhenLetters: OpenWhenLetter[] = [
  {
    id: 'miss-me',
    number: '01',
    label: 'Open when you miss me',
    shortPrompt: 'Jab meri bohot yaad aaye...',
    salutation: 'Meri pyaari Naina,',
    body: [
      'Agar tumne yeh envelope khola hai, toh iska matlab hai ki tumhe meri thodi si yaad aa rahi hai — aur sach bataun, mujhe yeh jaan kar dil se bohot achha laga.',
      'Pata hai Kuchupuchu, kabhi kabhi door rehna ya busy hona mushkil lagta hai, lekin hum dono ke beech ki yeh distance sirf jagah ki hai, dil ki bilkul nahi. Jab bhi meri yaad aaye, bas ek baar apni aankhein band karna aur yaad karna ki main yahin hoon — har waqt tumhare saath.',
      'Abhi ek pyaara sa text ya voice note bhej do mujhe, kyunki pakka main bhi wahin kahin tumhe miss kar raha hunga.',
    ],
    closing: 'Tumhara hi, Ritik ❤️',
    ps: 'P.S. Ek virtual hug tumhare liye abhi se bhej diya hai, Bacha.',
  },
  {
    id: 'angry-with-me',
    number: '02',
    label: "Open when you're angry with me",
    shortPrompt: 'Jab meri Lal Tamatar gussa ho jaaye...',
    salutation: 'Meri cute si Lal Tamatar,',
    body: [
      'Okay, sabse pehle toh sorry! Mujhe pata hai pakka maine hi koi gadbad ki hogi ya kuch aisa bol diya hoga jisse tumhara mood kharab ho gaya. Aur jab tum gussa hoti ho na, toh sach mein bilkul Lal Tamatar lagti ho — cute bhi, aur thoda sa darr bhi lagta hai.',
      'Lekin Babuu, chahe jitni bhi behas ho jaaye, meri ek baat hamesha yaad rakhna: mera intention kabhi tumhe hurt karne ka nahi hota. Tum meri sabse favourite person ho, aur tumhare bina mujhe kisi bhi cheez mein mazaa nahi aata.',
      'Ab apna gussa thoda sa side mein rakho, ek gehri saans lo, aur mujhe ek chance do tumhe manane ka. Ice cream ya momos? Jo bologe woh pakka!',
    ],
    closing: 'Kaano pakad kar sorry, Ritik 💙',
    ps: 'P.S. Gussa hone ke baad bhi tum bohot pyaari lagti ho, Betu.',
  },
  {
    id: 'sad',
    number: '03',
    label: "Open when you're sad",
    shortPrompt: 'Jab dil thoda sa bhaari lage...',
    salutation: 'Meri Bacha,',
    body: [
      'Aaj shayad din thoda heavy lag raha hoga, ya koi baat dil ko chubh gayi hogi. Sabse pehle toh khud par bilkul pressure mat daalna — har waqt strong rehna zaroori nahi hota, aur kabhi kabhi low feel karna bilkul normal hai.',
      'Bas itna yaad rakhna ki tumhe apni har pareshani akele nahi uthani hai. Chahe baat chhoti ho ya badi, tum bina soche mujhse sab share kar sakti ho. Main bina judge kiye, bina lecture diye, bas tumhari baat sunne ke liye hamesha ready hoon.',
      'Yeh bura waqt ya bura mood bhi nikal jaayega, Naina. Tab tak apna haath mere haath mein samajhna. Sab theek ho jaayega, promise.',
    ],
    closing: 'Hamesha tumhare paas, Ritik 🫂',
    ps: 'P.S. Thoda sa paani pi lo aur mujhe call kar lo, Kuchupuchu.',
  },
  {
    id: 'need-smile',
    number: '04',
    label: 'Open when you need a smile',
    shortPrompt: 'Jab thodi si hasi chahiye ho...',
    salutation: 'Haanji Tinguu ji,',
    body: [
      'Agar aaj chehre par smile thodi gayab hai, toh chalo use wapas laate hain. Pata hai mujhe sabse zyada hasi kab aati hai? Jab tum serious hone ki acting karti ho aur 5 second mein khud hi hans deti ho!',
      'Sach bataun Babu, tumhari smile ekdum magic jaisi hai — uska asar sirf tum par nahi, mujh par bhi hota hai. Jab tum hasti ho na, toh lagta hai saari duniya bilkul sahi chal rahi hai.',
      'Toh ab jaldi se ek chhoti si smile do — bilkul waise hi jaise jab tum apna favourite khana dekhti ho. Dekho, ab aa gayi na halka sa smile? Bas aise hi rehna!',
    ],
    closing: 'Tumhara personal comedian, Ritik 😂💙',
    ps: 'P.S. Tumhari smile dekhne ke liye main kuch bhi funny kar sakta hoon, Chintu.',
  },
  {
    id: 'cant-sleep',
    number: '05',
    label: "Open when you can't sleep",
    shortPrompt: 'Jab raat ko neend na aaye...',
    salutation: 'Meri Betuu,',
    body: [
      'Raat bohot ho gayi hai aur abhi bhi aankhon mein neend nahi hai na? Dimag mein zaroor duniya bhar ki baatein ya overthinking chal rahi hongi.',
      'Chalo ek kaam karte hain — abhi ke liye saari kal ki chinta phone ke saath side mein rakh do. Aankhein band karo, blanket theek se odh lo, aur yeh socho ki koi hai jo tumhare liye hamesha achha hi chahta hai aur tumhe bohot pyaar karta hai.',
      'Main yahin se tumhare liye ek shant si, peaceful neend wish kar raha hoon. Kal subah ek nayi energy ke saath uthna hai, okay? Goodnight meri jaan.',
    ],
    closing: 'Sukoon bhari neend bhej raha hoon, Ritik 🌙',
    ps: 'P.S. Agar phir bhi neend na aaye toh message kar dena, main jaag raha hunga.',
  },
  {
    id: 'feel-special',
    number: '06',
    label: 'Open when you want to feel special',
    shortPrompt: 'Jab yaad dilana ho tum kitni khaas ho...',
    salutation: 'Meri sabse khaas Naina,',
    body: [
      'Kabhi kabhi hum bhool jaate hain ki hum kisi ki life mein kitni badi jagah rakhte hain. Toh aaj main tumhe bilkul clear words mein yaad dilana chahta hoon: tum mere liye sirf special nahi ho, tum meri poori duniya ka sabse khoobsurat hissa ho.',
      'Duniya mein kitne saare log hain, lekin tumhare jaisi innocence, tumhari aankhon ki chamak, aur tumhara pyaar karne ka tareeka kisi aur mein ho hi nahi sakta. Tumhara meri life mein hona kisi blessing se kam nahi hai.',
      'Kabhi khud ko kam mat samajhna, Babuu. Mere liye tum hamesha sabse upar, sabse pyaari, aur sabse precious rahogi.',
    ],
    closing: 'Sirf aur sirf tumhara, Ritik ✨💙',
    ps: 'P.S. Tumhe toh pata hi hai, yeh poori website bhi tumhare liye hi toh banayi hai!',
  },
];
