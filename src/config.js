
// EDIT THIS FILE to personalise everything. It ships to the browser, so put no secrets here.
export default {
  herName: 'Beautiful',
  myName: 'Yours Truly',
  herBirthday: 'Your special day',

  birthdayMessage: 'Today the world got lucky, because it is the day you arrived in it. May this year give you as much joy as you give me just by being yourself.',

  audio: '/audio/birthday.wav',
  trackTitle: 'A Little Melody for You',

  shayari: [
    'उजाले अपनी यादों के हमारे साथ रहने दो,\nन जाने किस गली में ज़िंदगी की शाम हो जाए।',

    'हम ने उस को इतना देखा जितना देखा जा सकता था,\nलेकिन फिर भी दो आँखों से कितना देखा जा सकता था।',

    `चुपके चुपके रात दिन आँसू बहाना याद है/
हम को अब तक आशिक़ी का वो ज़माना याद है

बा-हज़ाराँ इज़्तिराब ओ सद-हज़ाराँ इश्तियाक़
तुझ से वो पहले-पहल दिल का लगाना याद है

बार बार उठना उसी जानिब निगाह-ए-शौक़ का
और तिरा ग़ुर्फ़े से वो आँखें लड़ाना याद है

तुझ से कुछ मिलते ही वो बेबाक हो जाना मिरा
और तिरा दाँतों में वो उँगली दबाना याद है

खींच लेना वो मिरा पर्दे का कोना दफ़अ'तन
और दुपट्टे से तिरा वो मुँह छुपाना याद है

जान कर सोता तुझे वो क़स्द-ए-पा-बोसी मिरा
और तिरा ठुकरा के सर वो मुस्कुराना याद है

तुझ को जब तन्हा कभी पाना तो अज़-राह-ए-लिहाज़
हाल-ए-दिल बातों ही बातों में जताना याद है

जब सिवा मेरे तुम्हारा कोई दीवाना न था
सच कहो कुछ तुम को भी वो कार-ख़ाना याद है

ग़ैर की नज़रों से बच कर सब की मर्ज़ी के ख़िलाफ़
वो तिरा चोरी-छुपे रातों को आना याद है

आ गया गर वस्ल की शब भी कहीं ज़िक्र-ए-फ़िराक़
वो तिरा रो रो के मुझ को भी रुलाना याद है

दोपहर की धूप में मेरे बुलाने के लिए
वो तिरा कोठे पे नंगे पाँव आना याद है

आज तक नज़रों में है वो सोहबत-ए-राज़-ओ-नियाज़
अपना जाना याद है तेरा बुलाना याद है

मीठी मीठी छेड़ कर बातें निराली प्यार की
ज़िक्र दुश्मन का वो बातों में उड़ाना याद है

देखना मुझ को जो बरगश्ता तो सौ सौ नाज़ से
जब मना लेना तो फिर ख़ुद रूठ जाना याद है

चोरी चोरी हम से तुम आ कर मिले थे जिस जगह
मुद्दतें गुज़रीं पर अब तक वो ठिकाना याद है

शौक़ में मेहंदी के वो बे-दस्त-ओ-पा होना तिरा
और मिरा वो छेड़ना वो गुदगुदाना याद है

बावजूद-ए-इद्दिया-ए-इत्तिक़ा 'हसरत' मुझे
आज तक अहद-ए-हवस का वो फ़साना याद है`,

    'Na taare chahiye, na koi shahar sajaya hua,\nBas ek shaam ho, aur tumhara haath thama hua.',

    'Tumhari baatein jaise baarish pehli pehli,\nMann ki sookhi zameen ho jaaye nayi naveli.',

    'Saal badlenge, mausam bhi rang badalte jaayenge,\nHum har janamdin pe tumhe yun hi chaahte jaayenge.',
  ],

  letter: `My love,

Happy birthday. I wanted to give you something that lasts longer than a message, so I built you a small universe.

You are special in quiet ways: how you care, how you notice little things, how you make ordinary days feel worth remembering. Your smile has a way of making my whole day lighter.

Thank you for the happiness you bring and the patience you show me. I don't say it enough, but I appreciate you deeply.

I hope this year is kind to you. I hope your dreams get closer, your worries get smaller, and you always know how much you are loved.`,

  // Put files in public/images and set src, e.g. '/images/us.jpg'
  photos: [
    { src: '/images/sk.png', caption: 'The day we met', art: '🌸' },
    { src: '/images/mkll.png', caption: 'Our favourite laugh', art: '🌙' },
    { src: '', caption: 'That long walk', art: '🌹' },
    { src: '', caption: 'Many more to come', art: '✨' },
  ],

  memories: [
    { when: 'The beginning', text: 'A simple hello that turned into my favourite habit.' },
    { when: 'Somewhere in between', text: 'Long talks where time forgot to move.' },
    { when: 'Today', text: 'Celebrating you, and grateful for every page so far.' },
  ],

  quiz: [
    ['Who is more dramatic?', 'Drama award goes to... noted 🎭'],
    ['Who says sorry first?', 'A soft heart wins every fight 🥺'],
    ['Who is more talkative?', 'And I love listening 🎧'],
    ['Who is more romantic?', 'Debatable, but adorable 🌹'],
    ['Who misses the other person more?', 'Careful, I might argue on this one 💞'],
  ],

  // [database field, question, input type, options]. Add required: true as a 5th item to force an answer.
  questions: [
    ['boyfriendName', "What is your boyfriend's full name?"],
    ['boyfriendNickname', 'What is his nickname?'],
    ['boyfriendBirthday', 'When is his birthday?', 'date'],
    ['biggestDream', 'What is his biggest dream?'],
    ['favoriteFood', 'What is his favorite food?'],
    ['favoriteColor', 'What is his favorite color?', 'choice', ['Black', 'Blue', 'White', 'Red', 'Green']],
    ['whatSheLoves', 'What do you love most about him?', 'long'],
    ['specialReminder', 'What is one thing that always reminds you of him?'],
    ['favoriteMemory', 'What is your favorite memory with him?', 'long'],
    ['threeWords', 'Describe him in three words.'],
    ['message', 'What message would you like to give him?', 'long'],
  ],
};
