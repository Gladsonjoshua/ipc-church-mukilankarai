/**
 * Sanity-ready bilingual Bible Proverbs dataset for IPC Church Mukilankarai Centre.
 *
 * Verified Translation Sources:
 * - English: Berean Standard Bible (BSB) — Public Domain (https://berean.bible/)
 * - Tamil: Indian Revised Version (IRV) - தமிழ் — CC BY-SA 4.0 (https://ebible.org/Scriptures/details.php?id=tam2017)
 *
 * Both translations are matched verse-for-verse to the exact same Book, Chapter, and Verse reference.
 * Structure mirrors Sanity CMS document fields (_id, _type, displayMonth, displayDate) for seamless future CMS migration.
 */

export interface BibleTranslationSource {
  id: string;
  name: string;
  language: "en" | "ta";
  license: string;
  url: string;
}

export interface BilingualProverb {
  _id: string;
  _type: "monthlyProverb" | "dailyProverb";
  book: string;
  chapter: number;
  verse: string;
  reference: string;
  referenceTamil: string;
  theme: string;
  englishText: string;
  tamilText: string;
  englishTranslation: string;
  tamilTranslation: string;
  /** Optional Sanity CMS explicit schedule override: "YYYY-MM" for monthly */
  displayMonth?: string;
  /** Optional Sanity CMS explicit schedule override: "YYYY-MM-DD" for daily */
  displayDate?: string;
  /** Recurring calendar slot when no explicit override is set */
  monthNumber?: number;
  dayNumber?: number;
}

export const BIBLE_TRANSLATION_SOURCES: {
  english: BibleTranslationSource;
  tamil: BibleTranslationSource;
} = {
  english: {
    id: "BSB",
    name: "Berean Standard Bible (BSB)",
    language: "en",
    license: "Public Domain",
    url: "https://berean.bible/",
  },
  tamil: {
    id: "tam_irv",
    name: "Indian Revised Version (IRV) - தமிழ்",
    language: "ta",
    license: "CC BY-SA 4.0",
    url: "https://ebible.org/Scriptures/details.php?id=tam2017",
  },
};

export const FALLBACK_PROVERB: BilingualProverb = {
  _id: "fallback-proverb",
  _type: "monthlyProverb",
  book: "Proverbs",
  chapter: 3,
  verse: "5-6",
  reference: "Proverbs 3:5–6",
  referenceTamil: "நீதிமொழிகள் 3:5–6",
  theme: "Trust in the LORD",
  englishText:
    "Trust in the LORD with all your heart, and lean not on your own understanding; in all your ways acknowledge Him, and He will make your paths straight.",
  tamilText:
    "உன்னுடைய சுயபுத்தியின்மேல் சாயாமல், உன்னுடைய முழு இருதயத்தோடும் கர்த்தரில் நம்பிக்கையாக இருந்து, உன்னுடைய வழிகளிலெல்லாம் அவரை நினைத்துக்கொள்; அப்பொழுது அவர் உன்னுடைய பாதைகளைச் செவ்வைப்படுத்துவார்.",
  englishTranslation: "Berean Standard Bible (BSB)",
  tamilTranslation: "Indian Revised Version (IRV) - தமிழ்",
};

const EN_NAME = BIBLE_TRANSLATION_SOURCES.english.name;
const TA_NAME = BIBLE_TRANSLATION_SOURCES.tamil.name;

export const MONTHLY_PROVERBS: BilingualProverb[] = [
  {
    _id: "monthly-proverb-01",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 16,
    verse: "3",
    reference: "Proverbs 16:3",
    referenceTamil: "நீதிமொழிகள் 16:3",
    theme: "Commit Your Plans to the LORD",
    englishText: "Commit your works to the LORD and your plans will be achieved.",
    tamilText:
      "உன்னுடைய செயல்களைக் யெகோவாவுக்கு ஒப்புவி; அப்பொழுது உன்னுடைய யோசனைகள் உறுதிப்படும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 1,
  },
  {
    _id: "monthly-proverb-02",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 4,
    verse: "23",
    reference: "Proverbs 4:23",
    referenceTamil: "நீதிமொழிகள் 4:23",
    theme: "Guard Your Heart",
    englishText: "Guard your heart with all diligence, for from it flow springs of life.",
    tamilText:
      "எல்லாக் காவலோடும் உன்னுடைய இருதயத்தைக் காத்துக்கொள், அதிலிருந்து ஜீவஊற்று புறப்படும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 2,
  },
  {
    _id: "monthly-proverb-03",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 18,
    verse: "10",
    reference: "Proverbs 18:10",
    referenceTamil: "நீதிமொழிகள் 18:10",
    theme: "The Name of the LORD Is a Strong Tower",
    englishText: "The name of the LORD is a strong tower; the righteous run to it and are safe.",
    tamilText:
      "யெகோவாவின் நாமம் மிகவும் பலத்த கோட்டை; நீதிமான் அதற்குள் ஓடி சுகமாக இருப்பான்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 3,
  },
  {
    _id: "monthly-proverb-04",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 4,
    verse: "18",
    reference: "Proverbs 4:18",
    referenceTamil: "நீதிமொழிகள் 4:18",
    theme: "Path of the Righteous",
    englishText:
      "The path of the righteous is like the first gleam of dawn, shining brighter and brighter until midday.",
    tamilText:
      "நீதிமான்களுடைய பாதை நடுப்பகல்வரைக்கும் அதிகமதிகமாகப் பிரகாசிக்கிற சூரியப்பிரகாசம்போல இருக்கும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 4,
  },
  {
    _id: "monthly-proverb-05",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 22,
    verse: "6",
    reference: "Proverbs 22:6",
    referenceTamil: "நீதிமொழிகள் 22:6",
    theme: "Wisdom for Families & Children",
    englishText:
      "Train up a child in the way he should go, and when he is old he will not depart from it.",
    tamilText:
      "பிள்ளையை நடக்கவேண்டிய வழியிலே அவனை நடத்து; அவனுடைய முதிர்வயதிலும் அதை விடாமல் இருப்பான்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 5,
  },
  {
    _id: "monthly-proverb-06",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 3,
    verse: "9-10",
    reference: "Proverbs 3:9–10",
    referenceTamil: "நீதிமொழிகள் 3:9–10",
    theme: "Honoring God with Firstfruits",
    englishText:
      "Honor the LORD with your wealth and with the firstfruits of all your crops; then your barns will be filled with plenty, and your vats will overflow with new wine.",
    tamilText:
      "உன்னுடைய பொருளாலும், உன்னுடைய எல்லா விளைச்சலின் முதற்பலனாலும் யெகோவாவுக்கு மரியாதை செலுத்து. அப்பொழுது உன்னுடைய களஞ்சியங்கள் பூரணமாக நிரம்பும்; உன்னுடைய ஆலைகளில் திராட்சைரசம் புரண்டோடும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 6,
  },
  {
    _id: "monthly-proverb-07",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 16,
    verse: "9",
    reference: "Proverbs 16:9",
    referenceTamil: "நீதிமொழிகள் 16:9",
    theme: "God Directs Our Steps",
    englishText: "A man’s heart plans his course, but the LORD determines his steps.",
    tamilText:
      "மனிதனுடைய இருதயம் அவனுடைய வழியை யோசிக்கும்; அவனுடைய நடைகளை உறுதிப்படுத்துகிறவரோ யெகோவா.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 7,
  },
  {
    _id: "monthly-proverb-08",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 19,
    verse: "21",
    reference: "Proverbs 19:21",
    referenceTamil: "நீதிமொழிகள் 19:21",
    theme: "The Purpose of the LORD Prevails",
    englishText: "Many plans are in a man’s heart, but the purpose of the LORD will prevail.",
    tamilText:
      "மனிதனுடைய இருதயத்தின் எண்ணங்கள் அநேகம்; ஆனாலும் யெகோவாவுடைய யோசனையே நிலைநிற்கும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 8,
  },
  {
    _id: "monthly-proverb-09",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 9,
    verse: "10",
    reference: "Proverbs 9:10",
    referenceTamil: "நீதிமொழிகள் 9:10",
    theme: "The Beginning of Wisdom",
    englishText:
      "The fear of the LORD is the beginning of wisdom, and knowledge of the Holy One is understanding.",
    tamilText:
      "யெகோவாவுக்குப் பயப்படுதலே ஞானத்தின் ஆரம்பம்; பரிசுத்த தேவனின் அறிவே அறிவு.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 9,
  },
  {
    _id: "monthly-proverb-10",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 10,
    verse: "22",
    reference: "Proverbs 10:22",
    referenceTamil: "நீதிமொழிகள் 10:22",
    theme: "The Blessing of the LORD",
    englishText: "The blessing of the LORD enriches, and He adds no sorrow to it.",
    tamilText:
      "யெகோவாவின் ஆசீர்வாதமே செல்வத்தைத் தரும்; அதனோடு அவர் வேதனையைக் கூட்டமாட்டார்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 10,
  },
  {
    _id: "monthly-proverb-11",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 30,
    verse: "5",
    reference: "Proverbs 30:5",
    referenceTamil: "நீதிமொழிகள் 30:5",
    theme: "God's Flawless Word & Shield",
    englishText:
      "Every word of God is flawless; He is a shield to those who take refuge in Him.",
    tamilText:
      "தேவனுடைய வசனமெல்லாம் புடமிடப்பட்டவைகள்; தம்மை அண்டிக்கொள்கிறவர்களுக்கு அவர் கேடகமானவர்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 11,
  },
  {
    _id: "monthly-proverb-12",
    _type: "monthlyProverb",
    book: "Proverbs",
    chapter: 3,
    verse: "5-6",
    reference: "Proverbs 3:5–6",
    referenceTamil: "நீதிமொழிகள் 3:5–6",
    theme: "Trust in the LORD with All Your Heart",
    englishText:
      "Trust in the LORD with all your heart, and lean not on your own understanding; in all your ways acknowledge Him, and He will make your paths straight.",
    tamilText:
      "உன்னுடைய சுயபுத்தியின்மேல் சாயாமல், உன்னுடைய முழு இருதயத்தோடும் கர்த்தரில் நம்பிக்கையாக இருந்து, உன்னுடைய வழிகளிலெல்லாம் அவரை நினைத்துக்கொள்; அப்பொழுது அவர் உன்னுடைய பாதைகளைச் செவ்வைப்படுத்துவார்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    monthNumber: 12,
  },
];

export const DAILY_PROVERBS: BilingualProverb[] = [
  {
    _id: "daily-proverb-01",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 1,
    verse: "7",
    reference: "Proverbs 1:7",
    referenceTamil: "நீதிமொழிகள் 1:7",
    theme: "Beginning of Knowledge",
    englishText:
      "The fear of the LORD is the beginning of knowledge, but fools despise wisdom and discipline.",
    tamilText:
      "யெகோவாவுக்குப் பயப்படுதலே ஞானத்தின் ஆரம்பம்; மூடர் ஞானத்தையும் அறிவுரைகளையும் அசட்டை செய்கிறார்கள்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 1,
  },
  {
    _id: "daily-proverb-02",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 2,
    verse: "6",
    reference: "Proverbs 2:6",
    referenceTamil: "நீதிமொழிகள் 2:6",
    theme: "The LORD Gives Wisdom",
    englishText: "For the LORD gives wisdom; from His mouth come knowledge and understanding.",
    tamilText: "யெகோவா ஞானத்தைத் தருகிறார்; அவருடைய வாயிலிருந்து அறிவும் புத்தியும் வரும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 2,
  },
  {
    _id: "daily-proverb-03",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 4,
    verse: "7",
    reference: "Proverbs 4:7",
    referenceTamil: "நீதிமொழிகள் 4:7",
    theme: "Seek Wisdom & Understanding",
    englishText:
      "Wisdom is supreme; so acquire wisdom. And whatever you may acquire, gain understanding.",
    tamilText:
      "ஞானமே முக்கியம், ஞானத்தைச் சம்பாதி; என்னத்தைச் சம்பாதித்தாலும் புத்தியைச் சம்பாதித்துக்கொள்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 3,
  },
  {
    _id: "daily-proverb-04",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 8,
    verse: "11",
    reference: "Proverbs 8:11",
    referenceTamil: "நீதிமொழிகள் 8:11",
    theme: "More Precious Than Rubies",
    englishText:
      "For wisdom is more precious than rubies, and nothing you desire compares with her.",
    tamilText: "முத்துக்களைவிட ஞானமே நல்லது; ஆசைப்படத்தக்கவைகள் எல்லாம் அதற்கு நிகரல்ல.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 4,
  },
  {
    _id: "daily-proverb-05",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 8,
    verse: "17",
    reference: "Proverbs 8:17",
    referenceTamil: "நீதிமொழிகள் 8:17",
    theme: "Seek Him Early",
    englishText: "I love those who love me, and those who seek me early shall find me.",
    tamilText:
      "என்னை நேசிக்கிறவர்களை நான் நேசிக்கிறேன்; அதிகாலையில் என்னைத் தேடுகிறவர்கள் என்னைக் கண்டடைவார்கள்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 5,
  },
  {
    _id: "daily-proverb-06",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 8,
    verse: "35",
    reference: "Proverbs 8:35",
    referenceTamil: "நீதிமொழிகள் 8:35",
    theme: "Find Life and Favor",
    englishText: "For whoever finds me finds life and obtains the favor of the LORD.",
    tamilText:
      "என்னைக் கண்டடைகிறவன் வாழ்வைக் கண்டடைகிறான்; யெகோவாவிடத்தில் தயவையும் பெறுவான்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 6,
  },
  {
    _id: "daily-proverb-07",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 10,
    verse: "12",
    reference: "Proverbs 10:12",
    referenceTamil: "நீதிமொழிகள் 10:12",
    theme: "Love Covers Transgressions",
    englishText: "Hatred stirs up dissension, but love covers all transgressions.",
    tamilText: "பகை விரோதங்களை எழுப்பும்; அன்போ எல்லாப் பாவங்களையும் மூடும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 7,
  },
  {
    _id: "daily-proverb-08",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 11,
    verse: "2",
    reference: "Proverbs 11:2",
    referenceTamil: "நீதிமொழிகள் 11:2",
    theme: "Humility Brings Wisdom",
    englishText: "When pride comes, disgrace follows, but with humility comes wisdom.",
    tamilText:
      "அகந்தை வந்தால் அவமானமும் வரும்; தாழ்ந்த சிந்தை உள்ளவர்களிடத்தில் ஞானம் உண்டு.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 8,
  },
  {
    _id: "daily-proverb-09",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 11,
    verse: "25",
    reference: "Proverbs 11:25",
    referenceTamil: "நீதிமொழிகள் 11:25",
    theme: "A Generous Soul Prospers",
    englishText:
      "A generous soul will prosper, and he who refreshes others will himself be refreshed.",
    tamilText:
      "உதாரகுணமுள்ள ஆத்துமா செழிக்கும்; எவன் தண்ணீர் பாய்ச்சுகிறானோ அவனுக்குத் தண்ணீர் பாய்ச்சப்படும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 9,
  },
  {
    _id: "daily-proverb-10",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 12,
    verse: "25",
    reference: "Proverbs 12:25",
    referenceTamil: "நீதிமொழிகள் 12:25",
    theme: "A Good Word Cheers the Heart",
    englishText: "Anxiety weighs down the heart of a man, but a good word cheers it up.",
    tamilText:
      "மனிதனுடைய இருதயத்திலுள்ள கவலை அதை ஒடுக்கும்; நல்வார்த்தையோ அதை மகிழ்ச்சியாக்கும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 10,
  },
  {
    _id: "daily-proverb-11",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 13,
    verse: "20",
    reference: "Proverbs 13:20",
    referenceTamil: "நீதிமொழிகள் 13:20",
    theme: "Walk with the Wise",
    englishText:
      "He who walks with the wise will become wise, but the companion of fools will be destroyed.",
    tamilText:
      "ஞானிகளோடு வாழ்கிறவன் ஞானமடைவான்; மூடர்களுக்குத் தோழனோ நாசமடைவான்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 11,
  },
  {
    _id: "daily-proverb-12",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 14,
    verse: "26",
    reference: "Proverbs 14:26",
    referenceTamil: "நீதிமொழிகள் 14:26",
    theme: "Confidence in the LORD",
    englishText:
      "He who fears the LORD is secure in confidence, and his children shall have a place of refuge.",
    tamilText:
      "யெகோவாவுக்குப் பயப்படுகிறவனுக்குத் திடநம்பிக்கை உண்டு; அவனுடைய பிள்ளைகளுக்கும் அடைக்கலம் கிடைக்கும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 12,
  },
  {
    _id: "daily-proverb-13",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 14,
    verse: "34",
    reference: "Proverbs 14:34",
    referenceTamil: "நீதிமொழிகள் 14:34",
    theme: "Righteousness Exalts",
    englishText: "Righteousness exalts a nation, but sin is a disgrace to any people.",
    tamilText: "நீதி மக்களை உயர்த்தும்; பாவமோ எந்த மக்களுக்கும் இகழ்ச்சி.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 13,
  },
  {
    _id: "daily-proverb-14",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 15,
    verse: "1",
    reference: "Proverbs 15:1",
    referenceTamil: "நீதிமொழிகள் 15:1",
    theme: "A Gentle Answer",
    englishText: "A gentle answer turns away wrath, but a harsh word stirs up anger.",
    tamilText:
      "சாந்தமான பதில் கடுங்கோபத்தை அடக்கும்; கடுஞ்சொற்களோ கோபத்தை எழுப்பும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 14,
  },
  {
    _id: "daily-proverb-15",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 15,
    verse: "13",
    reference: "Proverbs 15:13",
    referenceTamil: "நீதிமொழிகள் 15:13",
    theme: "A Joyful Heart",
    englishText:
      "A joyful heart makes a cheerful countenance, but sorrow of the heart crushes the spirit.",
    tamilText:
      "மனமகிழ்ச்சி முகமலர்ச்சியைத் தரும்; மனதுக்கத்தினாலே ஆவி முறிந்துபோகும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 15,
  },
  {
    _id: "daily-proverb-16",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 15,
    verse: "29",
    reference: "Proverbs 15:29",
    referenceTamil: "நீதிமொழிகள் 15:29",
    theme: "He Hears the Righteous",
    englishText: "The LORD is far from the wicked, but He hears the prayer of the righteous.",
    tamilText:
      "துன்மார்க்கர்களுக்குக் யெகோவா தூரமாக இருக்கிறார்; நீதிமான்களின் ஜெபத்தையோ கேட்கிறார்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 16,
  },
  {
    _id: "daily-proverb-17",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 16,
    verse: "18",
    reference: "Proverbs 16:18",
    referenceTamil: "நீதிமொழிகள் 16:18",
    theme: "Walk in Humility",
    englishText: "Pride goes before destruction, and a haughty spirit before a fall.",
    tamilText: "அழிவுக்கு முன்னானது அகந்தை; விழுதலுக்கு முன்னானது மனமேட்டிமை.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 17,
  },
  {
    _id: "daily-proverb-18",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 16,
    verse: "20",
    reference: "Proverbs 16:20",
    referenceTamil: "நீதிமொழிகள் 16:20",
    theme: "Blessed Who Trusts the LORD",
    englishText:
      "Whoever heeds instruction will find success, and blessed is he who trusts in the LORD.",
    tamilText:
      "விவேகத்துடன் காரியத்தை நடப்பிக்கிறவன் நன்மை பெறுவான்; யெகோவாவை நம்புகிறவன் பாக்கியவான்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 18,
  },
  {
    _id: "daily-proverb-19",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 16,
    verse: "24",
    reference: "Proverbs 16:24",
    referenceTamil: "நீதிமொழிகள் 16:24",
    theme: "Pleasant Words Heal",
    englishText:
      "Pleasant words are a honeycomb, sweet to the soul and healing to the bones.",
    tamilText:
      "இனிய சொற்கள் தேன்கூடுபோல் ஆத்துமாவுக்கு இன்பமும், எலும்புகளுக்கு மருந்தாகும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 19,
  },
  {
    _id: "daily-proverb-20",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 16,
    verse: "32",
    reference: "Proverbs 16:32",
    referenceTamil: "நீதிமொழிகள் 16:32",
    theme: "Slow to Anger",
    englishText:
      "He who is slow to anger is better than a warrior, and he who controls his temper is greater than one who captures a city.",
    tamilText:
      "பலவானைவிட நீடிய சாந்தமுள்ளவன் உத்தமன்; பட்டணத்தைப் பிடிக்கிறவனைவிட தன்னுடைய மனதை அடக்குகிறவன் உத்தமன்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 20,
  },
  {
    _id: "daily-proverb-21",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 17,
    verse: "17",
    reference: "Proverbs 17:17",
    referenceTamil: "நீதிமொழிகள் 17:17",
    theme: "A Friend Loves at All Times",
    englishText: "A friend loves at all times, and a brother is born for adversity.",
    tamilText:
      "நண்பன் எல்லாக் காலத்திலும் நேசிப்பான்; இடுக்கணில் உதவவே சகோதரன் பிறந்திருக்கிறான்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 21,
  },
  {
    _id: "daily-proverb-22",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 17,
    verse: "22",
    reference: "Proverbs 17:22",
    referenceTamil: "நீதிமொழிகள் 17:22",
    theme: "Joy Is Good Medicine",
    englishText: "A joyful heart is good medicine, but a broken spirit dries up the bones.",
    tamilText: "மனமகிழ்ச்சி நல்ல மருந்து; முறிந்த ஆவியோ எலும்புகளை உலரச்செய்யும்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 22,
  },
  {
    _id: "daily-proverb-23",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 18,
    verse: "21",
    reference: "Proverbs 18:21",
    referenceTamil: "நீதிமொழிகள் 18:21",
    theme: "Power of the Tongue",
    englishText:
      "Life and death are in the power of the tongue, and those who love it will eat its fruit.",
    tamilText:
      "மரணமும், ஜீவனும் நாவின் அதிகாரத்தில் இருக்கும்; அதில் பிரியப்படுகிறவர்கள் அதின் கனியைச் சாப்பிடுவார்கள்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 23,
  },
  {
    _id: "daily-proverb-24",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 19,
    verse: "17",
    reference: "Proverbs 19:17",
    referenceTamil: "நீதிமொழிகள் 19:17",
    theme: "Kindness to the Poor",
    englishText: "Kindness to the poor is a loan to the LORD, and He will repay the lender.",
    tamilText:
      "ஏழைக்கு இரங்குகிறவன் யெகோவாவுக்குக் கடன்கொடுக்கிறான்; அவன் கொடுத்ததை அவர் திரும்பக் கொடுப்பார்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 24,
  },
  {
    _id: "daily-proverb-25",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 20,
    verse: "7",
    reference: "Proverbs 20:7",
    referenceTamil: "நீதிமொழிகள் 20:7",
    theme: "Walking in Integrity",
    englishText: "The righteous man walks with integrity; blessed are his children after him.",
    tamilText:
      "நீதிமான் தன்னுடைய உத்தமத்திலே நடக்கிறான்; அவனுக்குப்பிறகு அவனுடைய பிள்ளைகளும் பாக்கியவான்களாக இருப்பார்கள்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 25,
  },
  {
    _id: "daily-proverb-26",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 21,
    verse: "3",
    reference: "Proverbs 21:3",
    referenceTamil: "நீதிமொழிகள் 21:3",
    theme: "Righteousness and Justice",
    englishText: "To do righteousness and justice is more desirable to the LORD than sacrifice.",
    tamilText: "பலியிடுவதைவிட, நீதியும் நியாயமும் செய்வதே யெகோவாவுக்குப் பிரியம்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 26,
  },
  {
    _id: "daily-proverb-27",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 21,
    verse: "21",
    reference: "Proverbs 21:21",
    referenceTamil: "நீதிமொழிகள் 21:21",
    theme: "Pursue Righteousness and Love",
    englishText:
      "He who pursues righteousness and loving devotion finds life, righteousness, and honor.",
    tamilText:
      "நீதியையும் தயவையும் பின்பற்றுகிறவன் நல்வாழ்வையும் நீதியையும் மகிமையையும் கண்டடைவான்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 27,
  },
  {
    _id: "daily-proverb-28",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 22,
    verse: "1",
    reference: "Proverbs 22:1",
    referenceTamil: "நீதிமொழிகள் 22:1",
    theme: "A Good Name",
    englishText:
      "A good name is more desirable than great riches; favor is better than silver and gold.",
    tamilText:
      "திரளான செல்வத்தைவிட நற்புகழே தெரிந்துகொள்ளப்படக்கூடியது; பொன் வெள்ளியைவிட தயையே நலம்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 28,
  },
  {
    _id: "daily-proverb-29",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 23,
    verse: "18",
    reference: "Proverbs 23:18",
    referenceTamil: "நீதிமொழிகள் 23:18",
    theme: "Hope Will Not Be Cut Off",
    englishText: "For surely there is a future, and your hope will not be cut off.",
    tamilText: "நிச்சயமாகவே முடிவு உண்டு; உன்னுடைய நம்பிக்கை வீண்போகாது.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 29,
  },
  {
    _id: "daily-proverb-30",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 24,
    verse: "16",
    reference: "Proverbs 24:16",
    referenceTamil: "நீதிமொழிகள் 24:16",
    theme: "Rising Again in Faith",
    englishText:
      "For though a righteous man may fall seven times, he still gets up; but the wicked stumble in bad times.",
    tamilText:
      "நீதிமான் ஏழுமுறை விழுந்தாலும் திரும்பவும் எழுந்திருப்பான்; துன்மார்க்கர்களோ தீங்கிலே இடறுண்டு கிடப்பார்கள்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 30,
  },
  {
    _id: "daily-proverb-31",
    _type: "dailyProverb",
    book: "Proverbs",
    chapter: 29,
    verse: "25",
    reference: "Proverbs 29:25",
    referenceTamil: "நீதிமொழிகள் 29:25",
    theme: "Trust Brings Security",
    englishText:
      "The fear of man is a snare, but whoever trusts in the LORD is set securely on high.",
    tamilText:
      "மனிதனுக்குப் பயப்படும் பயம் கண்ணியை வருவிக்கும்; யெகோவாவை நம்புகிறவனோ உயர்ந்த அடைக்கலத்திலே வைக்கப்படுவான்.",
    englishTranslation: EN_NAME,
    tamilTranslation: TA_NAME,
    dayNumber: 31,
  },
];

