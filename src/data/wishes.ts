import { PROFESSIONS } from './professions'

export const LANGUAGES = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी (Hindi)' },
  { id: 'hing', label: 'Hinglish' },
] as const
export type Language = (typeof LANGUAGES)[number]['id']

export const AGES = ['Under 18', '18 to 25', '26 to 40', '41 to 60', 'Over 60'] as const

export const STYLES = ['Emotional', 'Motivational', 'Professional', 'Funny', 'Inspirational', 'Family-oriented', 'Futuristic'] as const
export type WishStyle = (typeof STYLES)[number]

export interface WishInput {
  name: string
  place: string
  profession: string
  age: '' | (typeof AGES)[number]
  goal: string
  language: Language
  style: WishStyle
}

interface Ctx { job: string; place: string; goal: string; hope: string }
type Line = string | ((c: Ctx) => string)
type Three = [Line, Line, Line]
interface Style { open: Three; body: Three; close: Three; goal?: Three }
interface Pack {
  greet: (name: string) => string
  goal: Three
  place: Three
  age: Record<(typeof AGES)[number], string>
  styles: Record<WishStyle, Style>
}

const an = (word: string) => `${/^([aeiou]|hr\b)/i.test(word) ? 'an' : 'a'} ${word}`

const en: Pack = {
  greet: (n) => `Dear ${n},`,
  goal: [
    (c) => `May “${c.goal}” move from a hope to a plan, and from a plan to a memory.`,
    (c) => `And your goal, “${c.goal}”? May this be the year it begins to happen.`,
    (c) => `May every month bring you a little closer to “${c.goal}”.`,
  ],
  place: [
    (c) => `From ${c.place} to anywhere in the world, your dreams travel with you.`,
    (c) => `May ${c.place} be proud of you, and may you always be glad to call it home.`,
    (c) => `Every light in ${c.place} tonight has a story. Yours matters.`,
  ],
  age: {
    'Under 18': 'You have so much time to explore, so stay curious.',
    '18 to 25': 'Nobody your age has it all worked out, whatever they post online.',
    '26 to 40': 'You carry a lot in these years. Leave some room for yourself.',
    '41 to 60': 'Your experience is a strength, and there is still plenty of time for something new.',
    'Over 60': 'Your stories and your blessings light the way for the rest of us.',
  },
  styles: {
    Emotional: {
      open: ['Before the new year begins, take a breath. You made it through this one.', 'Not everyone saw how hard you tried this year. It still counted.', (c) => `Behind the words “${c.job}” there is a person who kept showing up. This wish is for that person.`],
      body: [(c) => `May 2027 bring you ${c.hope}.`, 'May the worries you never spoke about grow lighter, and may good news find you on an ordinary day.', 'May you be surrounded by people who ask how you are, and wait for the answer.'],
      close: ['You were always more than your work. Happy New Year.', 'No matter where your journey begins, keep believing in yourself.', 'Rest when you need to. The future will wait for you. Happy New Year.'],
      goal: [(c) => `You are carrying a dream: “${c.goal}”. May 2027 be gentle with it, and with you.`, (c) => `When “${c.goal}” feels far away, remember how far away today once looked.`, (c) => `I hope “${c.goal}” finds its way to you.`],
    },
    Motivational: {
      open: ['2027 is not waiting for a perfect version of you. Start with this one.', 'This is your year to begin.', 'Every person you admire was once stuck exactly where you are.'],
      body: ['May 2027 bring new opportunities, new achievements, stronger relationships and the courage to turn your dreams into reality.', (c) => `May your effort bring you ${c.hope}.`, 'May you keep going on the ordinary days, because that is where the year is won.'],
      close: ['Keep building. Keep learning. Keep moving. Happy New Year!', 'Small steps, every day, all year. Go and get it.', 'Next December, you will be glad you started now. Happy 2027!'],
      goal: [(c) => `Write it down: “${c.goal}”. Then do the smallest possible piece of it tomorrow.`, (c) => `“${c.goal}” will not happen in one leap. It will happen on the days when you show up anyway.`, (c) => `You named it: “${c.goal}”. Now give it an hour of your day.`],
    },
    Professional: {
      open: ['Warm wishes for a successful 2027.', (c) => `Thank you for the work you do as ${an(c.job)}.`, 'I hope the new year finds you well.'],
      body: [(c) => `May the year ahead bring you ${c.hope}.`, 'May your efforts be recognised, your skills grow and your responsibilities feel worthwhile.', 'May 2027 offer you fair opportunities and good people to share them with.'],
      close: ['Wishing you a year of meaningful work and good colleagues.', 'Here is to doing careful work and being recognised for it.', 'I look forward to seeing what you do next.'],
      goal: [(c) => `I wish you steady progress towards your goal: “${c.goal}”.`, (c) => `You set out a clear goal, “${c.goal}”. May you have the time and support to reach it.`, (c) => `As you work towards “${c.goal}”, may the right doors open.`],
    },
    Funny: {
      open: ['Version 2027 has been released. The notes just say “various improvements”.', '2026 has expired. Please collect your new year from the counter.', 'Congratulations, you have survived another full lap around the sun. No refunds.'],
      body: [(c) => `As ${an(c.job)}, you deserve ${c.hope}. You will also get relatives asking about your plans.`, 'May your phone battery, your patience and your bank balance all last until the end of the month.', 'May your resolutions survive at least until the second week of January.'],
      close: ['May your tea be hot and your to-do list be short.', 'Known issue: January. Solution: snacks.', 'Happy 2027! It starts on a Friday, so the first plan is already a weekend.'],
      goal: [(c) => `Your request “${c.goal}” has been moved to In Progress. No, you may not cancel it.`, (c) => `May “${c.goal}” work on the first try, which would frankly make all of us suspicious.`, (c) => `As for “${c.goal}”: the universe has read your message. Two blue ticks.`],
    },
    Inspirational: {
      open: ['A new year is a blank page, and the pen is already in your hand.', 'The longest road still begins outside your own door.', 'Look at how far you have come, and then look up.'],
      body: ['May you find courage for the big steps and patience for the small ones.', (c) => `May your days as ${an(c.job)} remind you that honest work lights up more lives than you can count.`, 'May you become, for somebody else, the encouragement you once needed.'],
      close: ['No matter where your journey begins, keep believing in yourself.', 'Your story is still being written. Make this a good chapter.', 'Different backgrounds, different dreams, one future. Happy 2027.'],
    },
    'Family-oriented': {
      open: ['Happy New Year to you and to everyone who shares your table.', 'From our family to yours, a very happy 2027.', 'May your home be the warmest place you know this year.'],
      body: ['May your family enjoy good health, happiness, peace and togetherness.', 'May the elders stay healthy, the children stay curious, and everyone be home in time for dinner.', 'May there be more shared meals, more old stories and more reasons to laugh together.'],
      close: ['Hold them close, and call the ones who are far away.', 'The best thing in 2027 will be the people beside you.', 'With love and good wishes to your whole family.'],
    },
    Futuristic: {
      open: ['Incoming transmission. Origin: 31 December 2027.', 'This is you, one year from now. The signal is weak, so I will be brief.', (c) => `2027 initialised. Identity confirmed: ${c.job}.`],
      body: ['Our records show that your best year began with one unremarkable evening in January. Protect that evening.', (c) => `Projected resources for the year: ${c.hope}.`, 'The machines got faster, as expected. Nobody predicted you.'],
      close: ['The future runs on people like you. End of transmission.', 'All systems ready. Launch whenever you are. Happy New Year.', 'Technology evolves. You build what comes next. Happy 2027.'],
      goal: [(c) => `Mission parameter locked: “${c.goal}”.`, (c) => `“${c.goal}” is now part of the timeline.`, (c) => `Navigation is set for “${c.goal}”. Small course corrections are normal.`],
    },
  },
}

const hi: Pack = {
  greet: (n) => `प्रिय ${n},`,
  goal: [
    (c) => `आपका लक्ष्य “${c.goal}” इस साल सपने से हकीकत की ओर बढ़े।`,
    (c) => `“${c.goal}” की ओर उठाया गया हर छोटा कदम आपको मंज़िल के करीब ले जाए।`,
    (c) => `“${c.goal}” के लिए आपको सही समय, सही साथ और पूरा हौसला मिले।`,
  ],
  place: [
    (c) => `${c.place} से लेकर पूरी दुनिया तक, आपके सपनों की उड़ान कभी न रुके।`,
    (c) => `${c.place} को आप पर गर्व हो, और आपको अपनी मिट्टी पर।`,
    (c) => `आज रात ${c.place} की हर रोशनी के पीछे एक कहानी है। आपकी कहानी भी अनमोल है।`,
  ],
  age: {
    'Under 18': 'अभी सीखने और खोजने का समय है, अपनी जिज्ञासा को हमेशा ज़िंदा रखिए।',
    '18 to 25': 'इस उम्र में सब कुछ पता होना ज़रूरी नहीं, बस सीखते रहना ज़रूरी है।',
    '26 to 40': 'इन वर्षों में ज़िम्मेदारियाँ बहुत हैं, थोड़ा समय अपने लिए भी रखिए।',
    '41 to 60': 'आपका अनुभव आपकी ताकत है, और नई शुरुआत के लिए अब भी भरपूर समय है।',
    'Over 60': 'आपका आशीर्वाद और आपकी कहानियाँ हम सबको रास्ता दिखाती हैं।',
  },
  styles: {
    Emotional: {
      open: ['नया साल शुरू होने से पहले एक गहरी साँस लीजिए। आपने एक और साल हिम्मत से पार किया है।', 'हर किसी ने आपकी मेहनत नहीं देखी, पर वह बेकार नहीं गई।', (c) => `“${c.job}” की पहचान के पीछे एक इंसान है, जिसने कभी हार नहीं मानी। यह शुभकामना उसी इंसान के लिए है।`],
      body: ['जो चिंताएँ आपने किसी से नहीं कहीं, 2027 उन्हें हल्का कर दे।', 'आपके आसपास ऐसे लोग हों जो आपका हाल पूछें और जवाब भी सुनें।', 'साल 2027 आपके मन को सुकून और आपके घर को खुशियाँ दे।'],
      close: ['आप अपने काम से कहीं बढ़कर हैं। नया साल मुबारक हो।', 'सफर कहीं से भी शुरू हो, खुद पर भरोसा बनाए रखिए।', 'थकान हो तो रुकिए, पर उम्मीद मत छोड़िए। नववर्ष की हार्दिक शुभकामनाएँ।'],
    },
    Motivational: {
      open: ['2027 को आपके परफेक्ट होने का इंतज़ार नहीं है। आप जैसे हैं, वहीं से शुरुआत कीजिए।', 'यह साल शुरुआत करने का साल है।', 'आज जो लोग शिखर पर हैं, वे भी कभी पहली सीढ़ी पर थे।'],
      body: ['2027 आपके लिए नए अवसर, नई उपलब्धियाँ, मज़बूत रिश्ते और सपनों को सच करने का साहस लेकर आए।', (c) => `${c.job} के रूप में आपकी मेहनत रंग लाए और उसे पूरा सम्मान मिले।`, 'साधारण दिनों में भी आपका हौसला बना रहे, क्योंकि जीत वहीं बनती है।'],
      close: ['सीखते रहिए, बढ़ते रहिए। नया साल मुबारक हो!', 'हर दिन एक छोटा कदम, और साल के अंत में एक लंबा सफर।', 'अगले दिसंबर में आपको आज की शुरुआत पर गर्व होगा। शुभ 2027!'],
    },
    Professional: {
      open: ['नववर्ष 2027 की हार्दिक शुभकामनाएँ।', (c) => `${c.job} के रूप में आपके योगदान के लिए हृदय से धन्यवाद।`, 'आशा है नया साल आपके लिए सुखद शुरुआत लेकर आएगा।'],
      body: ['आने वाला वर्ष आपको सफलता, सम्मान और नए अवसर प्रदान करे।', 'आपके प्रयासों को पहचान मिले और आपका कौशल निरंतर बढ़ता रहे।', 'आपको अच्छे सहयोगी और सार्थक कार्य मिलें।'],
      close: ['आपके उज्ज्वल भविष्य की कामना के साथ।', 'आपका हर प्रयास सफल हो, इसी कामना के साथ।', 'आपकी अगली उपलब्धि की प्रतीक्षा रहेगी।'],
    },
    Funny: {
      open: ['2026 की वैधता समाप्त हो चुकी है। कृपया 2027 का नया रिचार्ज स्वीकार करें।', 'बधाई हो, आपने सूरज का एक और चक्कर पूरा कर लिया है। पैसे वापस नहीं होंगे।', '2027 का नया वर्ज़न आ गया है। पुरानी गलतियाँ ठीक कर दी गई हैं, नई जल्द आएँगी।'],
      body: ['आपके फ़ोन की बैटरी, आपका धैर्य और आपकी सैलरी, तीनों महीने के अंत तक चलें।', 'आपके संकल्प कम से कम जनवरी के दूसरे हफ़्ते तक ज़रूर टिकें।', (c) => `${c.job} होने के नाते आप आराम के हकदार हैं, पर रिश्तेदारों के सवाल फिर भी आएँगे।`],
      close: ['चाय गरम रहे और काम कम रहे। हैप्पी न्यू ईयर!', 'जनवरी की ठंड का एक ही इलाज है: रज़ाई और पकौड़े।', 'साल शुक्रवार से शुरू हो रहा है, यानी पहला प्लान ही वीकेंड है!'],
    },
    Inspirational: {
      open: ['नया साल एक कोरा पन्ना है, और कलम आपके हाथ में है।', 'सबसे लंबा रास्ता भी अपने ही दरवाज़े से शुरू होता है।', 'पीछे मुड़कर देखिए कि आप कितनी दूर आ चुके हैं, फिर आगे देखिए।'],
      body: ['बड़े कदमों के लिए साहस और छोटे कदमों के लिए धैर्य आपके साथ रहे।', (c) => `${c.job} के रूप में आपकी ईमानदार मेहनत कई ज़िंदगियों में रोशनी लाती रहे।`, 'जिस हौसले की कभी आपको ज़रूरत थी, आप वही हौसला किसी और के लिए बनें।'],
      close: ['सफर कहीं से भी शुरू हो, खुद पर भरोसा बनाए रखिए।', 'आपकी कहानी अभी जारी है। यह अध्याय सुंदर बनाइए।', 'अलग पृष्ठभूमि, अलग सपने, एक भविष्य। नववर्ष मंगलमय हो।'],
    },
    'Family-oriented': {
      open: ['आपको और आपके पूरे परिवार को नववर्ष 2027 की ढेर सारी शुभकामनाएँ।', 'हमारे परिवार की ओर से आपके परिवार को नया साल मुबारक हो।', 'इस साल आपका घर हँसी और अपनेपन से भरा रहे।'],
      body: ['आपके परिवार में अच्छा स्वास्थ्य, सुख, शांति और साथ हमेशा बना रहे।', 'बड़ों का आशीर्वाद, बच्चों की हँसी और अपनों का साथ हर दिन मिले।', 'साथ बैठकर खाना हो, पुरानी बातें हों और मुस्कुराने के नए बहाने हों।'],
      close: ['जो पास हैं उन्हें गले लगाइए, जो दूर हैं उन्हें फ़ोन कीजिए।', '2027 की सबसे बड़ी दौलत आपके अपने हैं।', 'पूरे परिवार को प्यार और शुभकामनाएँ।'],
    },
    Futuristic: {
      open: ['संदेश प्राप्त हुआ। स्रोत: 31 दिसंबर 2027।', 'यह संदेश आपको एक साल आगे के भविष्य से मिल रहा है। सिग्नल कमज़ोर है, इसलिए बात छोटी है।', (c) => `2027 सक्रिय हो चुका है। पहचान की पुष्टि: ${c.job}।`],
      body: ['रिकॉर्ड बताते हैं कि आपका सबसे अच्छा साल जनवरी की एक साधारण शाम से शुरू हुआ था।', 'मशीनें तेज़ हो गईं, पर आपके हौसले का अनुमान कोई नहीं लगा पाया।', 'इस साल के लिए ऊर्जा, अवसर और उम्मीद, तीनों पूरी मात्रा में उपलब्ध हैं।'],
      close: ['भविष्य आप जैसे लोगों से ही चलता है। संदेश समाप्त।', 'सभी सिस्टम तैयार हैं। उड़ान आपके हाथ में है। शुभ 2027!', 'तकनीक बदलती है, भविष्य इंसान बनाते हैं। नया साल मुबारक हो।'],
    },
  },
}

const hing: Pack = {
  greet: (n) => `Dear ${n},`,
  goal: [
    (c) => `Aapka goal “${c.goal}” is saal sapne se haqeeqat ki taraf badhe.`,
    (c) => `“${c.goal}” ki taraf har chhota step aapko manzil ke kareeb le jaaye.`,
    (c) => `“${c.goal}” ke liye aapko sahi time, sahi log aur poora hausla mile.`,
  ],
  place: [
    (c) => `${c.place} se lekar poori duniya tak, aapke sapnon ki udaan kabhi na ruke.`,
    (c) => `${c.place} ko aap par garv ho, aur aapko apni mitti par.`,
    (c) => `Aaj raat ${c.place} ki har roshni ke peeche ek kahani hai. Aapki kahani bhi special hai.`,
  ],
  age: {
    'Under 18': 'Abhi seekhne aur explore karne ka time hai, apni curiosity zinda rakhiye.',
    '18 to 25': 'Is age mein sab kuch pata hona zaroori nahi, bas seekhte rehna zaroori hai.',
    '26 to 40': 'Zimmedariyan bahut hain, par thoda time apne liye bhi rakhiye.',
    '41 to 60': 'Aapka experience aapki strength hai, aur nayi shuruaat ke liye abhi bhi bahut time hai.',
    'Over 60': 'Aapka aashirwad aur aapki kahaniyan hum sabko raasta dikhati hain.',
  },
  styles: {
    Emotional: {
      open: ['Naya saal shuru hone se pehle ek gehri saans lijiye. Aapne ek aur saal himmat se paar kiya hai.', 'Har kisi ne aapki mehnat nahi dekhi, par woh bekaar nahi gayi.', (c) => `“${c.job}” ki pehchaan ke peeche ek insaan hai jisne kabhi haar nahi maani. Yeh wish usi insaan ke liye hai.`],
      body: ['Jo tension aapne kisi se share nahi ki, 2027 use halka kar de.', 'Aapke aas-paas aise log hon jo aapka haal poochhein, aur jawab bhi sunein.', '2027 aapke mann ko sukoon aur aapke ghar ko khushiyan de.'],
      close: ['Aap apne kaam se kahin zyada hain. Happy New Year.', 'Journey kahin se bhi shuru ho, khud par bharosa rakhiye.', 'Thak jaayein toh rukiye, par umeed mat chhodiye. Naya saal mubarak ho.'],
    },
    Motivational: {
      open: ['2027 aapke perfect hone ka wait nahi kar raha. Aap jaise hain, wahin se start kijiye.', 'Yeh saal shuruaat karne ka saal hai.', 'Jo log aaj top par hain, woh bhi kabhi pehli seedhi par the.'],
      body: ['2027 aapke liye nayi opportunities, nayi achievements, strong rishte aur sapnon ko sach karne ki himmat lekar aaye.', (c) => `As ${an(c.job)}, aapki mehnat rang laaye aur use poori respect mile.`, 'Ordinary dinon mein bhi aapka hausla bana rahe, kyunki jeet wahin banti hai.'],
      close: ['Seekhte rahiye, badhte rahiye. Happy New Year!', 'Roz ek chhota step, aur saal ke end mein ek lamba safar.', 'Agle December mein aapko aaj ki shuruaat par garv hoga. Happy 2027!'],
    },
    Professional: {
      open: ['Naye saal 2027 ki hardik shubhkamnayein.', (c) => `As ${an(c.job)}, aapke contribution ke liye dil se thank you.`, 'Umeed hai naya saal aapke liye ek achhi shuruaat lekar aayega.'],
      body: ['Aane wala saal aapko success, respect aur naye mauke de.', 'Aapke efforts ko recognition mile aur aapki skills lagataar badhti rahein.', 'Aapko achhe colleagues aur meaningful kaam mile.'],
      close: ['Aapke bright future ki kaamna ke saath.', 'Aapki har koshish safal ho, isi wish ke saath.', 'Aapki agli achievement ka intezaar rahega.'],
    },
    Funny: {
      open: ['2026 ki validity khatam ho chuki hai. Please 2027 ka naya recharge accept karein.', 'Congratulations, aapne suraj ka ek aur chakkar poora kar liya. Refund nahi milega.', '2027 ka naya version aa gaya hai. Purane bugs fix ho gaye, naye jaldi aayenge.'],
      body: ['Aapke phone ki battery, aapka patience aur aapki salary, teenon month end tak chalein.', 'Aapke resolutions kam se kam January ke second week tak zaroor tikein.', (c) => `As ${an(c.job)}, aap aaram deserve karte hain, par rishtedaaron ke sawaal phir bhi aayenge.`],
      close: ['Chai garam rahe aur kaam kam rahe. Happy New Year!', 'January ki thand ka ek hi solution hai: razai aur pakode.', 'Saal Friday se start ho raha hai, yaani pehla plan hi weekend hai!'],
    },
    Inspirational: {
      open: ['Naya saal ek blank page hai, aur pen aapke haath mein hai.', 'Sabse lamba raasta bhi apne hi darwaze se shuru hota hai.', 'Peeche mudkar dekhiye aap kitni door aa chuke hain, phir aage dekhiye.'],
      body: ['Bade steps ke liye himmat aur chhote steps ke liye patience aapke saath rahe.', (c) => `As ${an(c.job)}, aapki honest mehnat kai zindagiyon mein roshni laati rahe.`, 'Jis hausle ki kabhi aapko zaroorat thi, aap wahi hausla kisi aur ke liye banein.'],
      close: ['Journey kahin se bhi shuru ho, khud par bharosa rakhiye.', 'Aapki kahani abhi baaki hai. Yeh chapter khoobsurat banaiye.', 'Alag background, alag sapne, ek future. Happy 2027.'],
    },
    'Family-oriented': {
      open: ['Aapko aur aapki poori family ko 2027 ki dher saari shubhkamnayein.', 'Humari family ki taraf se aapki family ko naya saal mubarak ho.', 'Is saal aapka ghar hansi aur apnepan se bhara rahe.'],
      body: ['Aapki family mein achhi health, khushi, shanti aur saath hamesha bana rahe.', 'Badon ka aashirwad, bachchon ki hansi aur apnon ka saath har din mile.', 'Saath baithkar khana ho, purani baatein hon aur muskurane ke naye bahane hon.'],
      close: ['Jo paas hain unhe gale lagaiye, jo door hain unhe phone kijiye.', '2027 ki sabse badi daulat aapke apne hain.', 'Poori family ko dher saara pyaar.'],
    },
    Futuristic: {
      open: ['Message received. Source: 31 December 2027.', 'Yeh message aapko ek saal aage ke future se mil raha hai. Signal weak hai, isliye baat chhoti hai.', (c) => `2027 activate ho chuka hai. Identity confirmed: ${c.job}.`],
      body: ['Records batate hain ki aapka best saal January ki ek simple shaam se shuru hua tha.', 'Machines fast ho gayin, par aapke hausle ka andaza koi nahi laga paya.', 'Is saal ke liye energy, opportunity aur umeed, teenon full stock mein hain.'],
      close: ['Future aap jaise logon se hi chalta hai. End of message.', 'All systems ready. Launch aapke haath mein hai. Happy 2027!', 'Technology badalti hai, future insaan banate hain. Naya saal mubarak ho.'],
    },
  },
}

const PACKS: Record<Language, Pack> = { en, hi, hing }
export const WISH_VARIANTS = 27

/** Local templates only. Returns the wish as paragraphs, greeting first. */
export function buildWish(input: WishInput, variant: number): string[] {
  const typed = input.profession.trim()
  const known = PROFESSIONS.find((p) => p.role.toLowerCase() === typed.toLowerCase())
  const ctx: Ctx = {
    job: known ? (input.language === 'hi' ? known.hi : known.role) : typed,
    place: input.place.trim(),
    goal: input.goal.trim().replace(/[.!।\s]+$/, ''),
    hope: known?.hope ?? 'good people, honest feedback and work that matters',
  }
  const pack = PACKS[input.language]
  const style = pack.styles[input.style]
  const v = variant % WISH_VARIANTS
  // Neighbouring variants differ in every line, and all 27 are distinct.
  const i = v % 3
  const j = (v + Math.floor(v / 3)) % 3
  const k = (v + Math.floor(v / 9)) % 3
  const say = (line: Line) => (typeof line === 'function' ? line(ctx) : line)

  return [
    pack.greet(input.name.trim()),
    `${say(style.open[i])} ${say(style.body[j])}`,
    [ctx.goal && say((style.goal ?? pack.goal)[k]), ctx.place && say(pack.place[i]), input.age && pack.age[input.age]].filter(Boolean).join(' '),
    say(style.close[k]),
  ].filter(Boolean)
}
