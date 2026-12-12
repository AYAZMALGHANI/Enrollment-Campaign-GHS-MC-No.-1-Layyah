import { b } from "./i18n.js";

export const SCHOOL = {
  name: b("Government High School", "گورنمنٹ ہائی اسکول"),
  number: b("MC No. 1", "بلدیہ کمیشن نمبر 1"),
  area: b("Bumbay Bazar", "بمبے بازار"),
  city: b("Layyah", "لایہ"),
  tagline: b(
    "A neighbourhood school, rooted in Bumbay Bazar and preparing students for what comes next.",
    "بمبے بازار کی برادری کا اسکول — بچوں کو آگلے مرحلے کے لیے تیار کرنا۔"
  ),
  address: b("Bumbay Bazar, Layyah, Punjab, Pakistan", "بمبے بازار، لایہ، پنجاب، پاکستان"),
  officeNote: b(
    "Admission enquiries: visit the school office during working hours.",
    "داخلہ کے بارے میں رابطہ: کام کے اوقات میں اسکول کے دفتر میں ملیں۔"
  ),
  contact: {
    phone: "",
    email: ""
  }
};

export const HERO = {
  eyebrow: b("Admission campaign · 2026–27", "داخلہ کا مہم · 2026–27"),
  title: b("A strong start begins close to home.", "بچے کا مضبوط آغاز گھر کے قریب سے شروع ہوتا ہے۔"),
  lead: b(
    "GHS MC No. 1 is a government school in Bumbay Bazar where classrooms, laboratories, and a supportive school community work together to prepare students for the next stage of their education.",
    "GHS کمیشن نمبر 1، بمبے بازار میں واقع ایک گورنمنٹ اسکول ہے جہاں کلاس رووم، لیبارٹریاں اور تعاون کرنے والی اسکول برادری مل کر بچوں کو تعلیم کے اگلے مرحلے کے لیے تیار کرتی ہے۔"
  ),
  primaryCta: b("Start the application", "درخواست شروع کریں"),
  secondaryCta: b("Explore the school", "اسکول کا جائزہ لیں"),
  facts: [
    b("Bumbay Bazar, Layyah", "بمبے بازار، لایہ"),
    b("Admissions open for 2026–27", "2026–27 کے لیے داخلہ کھلا ہے"),
    b("Early years to Class X", "مقدماتی سے کلاس X تک"),
    b("Science & computer labs", "سائنس اور کمپیوٹر لیب")
  ],
  badgeTitle: b("Admissions open", "داخلہ کھلا ہے"),
  badgeSub: b("Applications for 2026–27", "2026–27 کی درخواستیں"),
  badgeNote: b("Government High School · MC No. 1", "گورنمنٹ ہائی اسکول · کمیشن نمبر 1")
};

export const PROGRAMMES = {
  eyebrow: b("Explore the school", "اسکول کا جائزہ"),
  title: b("The spaces and habits that shape a school day", "اسکول کے دن کی تشکیل دینے والے ماحول اور عادتیات"),
  lead: b(
    "Every section below is part of one school community. Take a look through the classrooms, laboratories, learning spaces, and activities that students experience throughout the year.",
    "درج ذیل ہر حصہ ایک ہی اسکول برادری کا حصہ ہے۔ سال کے دوران طالبہ تجربہ کرنے والی کلاس رووم، لیبارٹریوں، تعلیمی ماحول اور سرگرمیوں کا جائزہ لیں۔"
  )
};

export const CLASS_OPTIONS = [
  { value: "nursery", label: b("Nursery / ECCE", "نیرسری / مقدماتی تعلیم") },
  { value: "kg", label: b("Kindergarten", "کنجی کورس") },
  { value: "c1", label: b("Class 1", "کلاس 1") },
  { value: "c2", label: b("Class 2", "کلاس 2") },
  { value: "c3", label: b("Class 3", "کلاس 3") },
  { value: "c4", label: b("Class 4", "کلاس 4") },
  { value: "c5", label: b("Class 5", "کلاس 5") },
  { value: "c6", label: b("Class 6", "کلاس 6") },
  { value: "c7", label: b("Class 7", "کلاس 7") },
  { value: "c8", label: b("Class 8", "کلاس 8") },
  { value: "c9", label: b("Class 9", "کلاس 9") },
  { value: "c10", label: b("Class 10", "کلاس 10") }
];

export const RELATIONSHIP_OPTIONS = [
  { value: "father", label: b("Father", "باپ") },
  { value: "mother", label: b("Mother", "ماں") },
  { value: "guardian", label: b("Guardian", "سرپرست") },
  { value: "other", label: b("Other", "اور") }
];

export const TABS = [
  {
    id: "classrooms",
    index: "01",
    icon: "classroom",
    label: b("Classrooms", "کلاس رووم"),
    kicker: b("Learning spaces", "تعلیم کے ماحول"),
    title: b("Rooms built for focus, comfort, and questions", "توجہ، آسائش اور سوالات کے لیے مناسب کلاس رووم"),
    lead: b(
      "Classrooms are where most of the school day happens. The aim is to keep them clean, well-lit, and organised so that students can concentrate and teachers can give attention where it is needed.",
      "کلاس رووم وہ جگہ ہیں جہاں سے سکول کا دن شروع ہوتا ہے۔ اس کا مقصد رکھا جانا ہے کہ وہ صاف، روشن اور منظم رہیں تاکہ طالبہ توجہ مرکوز کر سکیں اور معلمین وہاں توجہ دیں جہاں ضرورت ہو۔"
    ),
    tags: [
      b("Natural light", "روزانہ کی روشنی"),
      b("Student displays", "طالبہ کے کام"),
      b("Small-group support", "چھوٹے گروپوں میں رہنمائی")
    ],
    media: {
      src: "images/classrooms.jpg",
      alt: b("Students seated at desks in a classroom with a teacher", "کلاس رووم میں دفتریں پر بیٹھے طالبہ اور ایک معلم"),
      caption: b("A classroom in use — students learning together.", "ایک کلاس رووم میں تعلیم: طالبہ مل کر سیکھ رہے ہیں۔")
    },
    points: [
      {
        title: b("Space to learn", "سیکھنے کے لیے جگہ"),
        body: b(
          "Rooms are arranged to give students clear sightlines and enough space to work, whether they are listening, writing, or taking part in a group activity.",
          "کلاس رووم کو اس طرح مرتب کیا جاتا ہے کہ طالبے کے لیے واضح نظر اور کام کرنے کے لیے کافی جگہ ہو؛ چاہے وہ سنتے ہوں، لکھ رہے ہوں یا گروپ سرگرمی میں شامل ہوں۔"
        )
      },
      {
        title: b("A wall that teaches", "ایک دیوار جو سکھاتی ہے"),
        body: b(
          "Student work, maps, charts, and seasonal displays keep the room lively and help connect lessons to the world outside the textbook.",
          "طالبہ کے کام، نقشے، چارٹ اور موسمی نمایاں دیواروں کو روشن کرتے ہیں اور سوچنے کے سلسلے کو کتاب کے باہر دنیا سے جوڑتے ہیں۔"
        )
      },
      {
        title: b("Clear routines", "واضح روایات"),
        body: b(
          "Teachers set simple routines for entering the room, listening, asking questions, and tidying up. Predictable routines leave more time for learning.",
          "معلمین کلاس میں داخل ہونے، سنتے ہوئے سوالات پوچھنے اور صفائی کرنے کے بارے میں سادہ روایات بتاتے ہیں۔ مستقل روایات تعلیم کے لیے زیادہ وقت دیتی ہیں۔"
        )
      },
      {
        title: b("Attention where it matters", "ضرورت کے مطابق توجہ"),
        body: b(
          "Teachers move around the room during independent work, checking understanding and quietly helping students who need a concept explained again.",
          "آزاد کام کے دوران معلم کلاس کے ارد گرد چلتے ہیں، سمجھ پہنچنے کے لیے چیک کرتے ہیں اور ان طالبہ کو خاموشی سے مدد دیتے ہیں جو ایک تصور کی مزید وضاحت چاہتے ہیں۔"
        )
      }
    ],
    callout: {
      title: b("A note for families", "خلاندان کے لیے ایک نوٹ"),
      body: b(
        "A quiet place at home, a short conversation about the school day, and a few minutes of regular reading can make a real difference to a child's confidence.",
        "گھر میں خوش آرام جگہ، اسکول کے دن کے بارے میں ایک مختصر گفتگو اور روزانہ چند منٹ کی پڑھائی بچے کی اعتماد پر اثر ڈال سکتی ہے۔"
      )
    }
  },
  {
    id: "science-lab",
    index: "02",
    icon: "flask",
    label: b("Science Lab", "سائنس لیب"),
    kicker: b("Hands-on science", "سائنس کی عملی تعلیم"),
    title: b("Where questions become experiments", "جہاں سوالات تجربات میں بدلتے ہیں"),
    lead: b(
      "The science laboratory gives students the chance to observe, measure, and test ideas instead of only reading about them. Practical work helps abstract concepts feel concrete and memorable.",
      "سائنس لیب طالبے کو محض پڑھنے کے بجائے مشاہدہ، پیمائش اور تجربات کی مواقع فراہم کرتا ہے۔ عملی کام خیالی تصورات کو واضح اور یادگار بناتا ہے۔"
    ),
    tags: [
      b("Physics, chemistry & biology", "فيزکس، کیمسٹری اور بائیولاجی"),
      b("Safety first", "حفاظت پہلے"),
      b("Teacher demonstrations", "استادوں کی نمائش")
    ],
    media: {
      src: "images/science-lab.jpg",
      alt: b("Students observing a science experiment at a laboratory bench", "لیبارٹری کے میز پر تجربے کا مشاہدہ کرنے والے طالبہ"),
      caption: b("Practical science under teacher supervision.", "استادوں کی نظر میں عملی سائنس۔")
    },
    points: [
      {
        title: b("Learning by doing", "عملی طریقے سے سیکھنا"),
        body: b(
          "Students take part in demonstrations and simple experiments that support the topics being taught in class, from properties of matter to basic biology.",
          "طالبے کلاس میں پڑھائے جانے والے موضوعات کی حمایت کے لیے نمائشوں اور سادہ تجربات میں حصہ لیتے ہیں — مادے کی خصوصیات سے لے کر بنیادی بائیولوجی تک۔"
        )
      },
      {
        title: b("A working laboratory", "ایک فعال لیبارٹری"),
        body: b(
          "The lab is set up with basic apparatus for observation and measurement, including glassware, a microscope, and standard tools used under supervision.",
          "لیبارٹری میں مشاہدہ اور پیمائش کے لیے بنیادی آلات رکھے جاتے ہیں؛ شیشے کے پیمز، مائیکروسکوپ اور نگرانی کے تحت استعمال ہونے والے معیاری اوزار شامل ہیں۔"
        )
      },
      {
        title: b("Safety and supervision", "حفاظت اور نگرانی"),
        body: b(
          "Students learn to handle apparatus carefully and follow clear safety instructions. The teacher supervises practical work and ensures that routines are followed.",
          "طالبے آلات کو احتیاط سے سنبھالنے کے قواعد سیکھتے ہیں اور واضح حفاظتی ہدایات کا عمل کرتے ہیں۔ معلم عملی کام پر نظر رکھتے ہیں اور روایات کی پابندی یقینی بناتے ہیں۔"
        )
      },
      {
        title: b("Room for curiosity", "سوچ کے لیے جگہ"),
        body: b(
          "The laboratory also supports science projects, quizzes, and exhibitions, where students can present what they have investigated.",
          "لیبارٹری سائنس پروجیکٹس، کوئز اور نمائشوں کی بھی حمایت کرتی ہے، جہاں طالبے اپنی تحقیق کا نتیجہ پیش کر سکتے ہیں۔"
        )
      }
    ],
    callout: {
      title: b("Why practical work matters", "عملی کام کی اہمیت"),
      body: b(
        "Seeing a reaction, measuring a change, or looking through a microscope can turn a difficult definition into an idea a student can explain in their own words.",
        "ایک ریاکشن دیکھنا، ایک تبدیلی پیمائشنا یا مائیکروسکوپ کے ذریعے نگاہ کرنا مشکل تعریف کو ایسی خیال میں بدل سکتا ہے جو طالب خود اپنے الفاظ میں بیان کر سکے۔"
      )
    }
  },
  {
    id: "computer-lab",
    index: "03",
    icon: "monitor",
    label: b("Computer Lab", "کمپیوٹر لیب"),
    kicker: b("Digital learning", "رقمی تعلیم"),
    title: b("Building confidence with computers", "کمپیوٹر کے ساتھ اعتماد سازی"),
    lead: b(
      "The computer laboratory introduces students to essential digital skills in a supervised and supportive environment. The focus is on practical confidence — using technology safely, responsibly, and creatively.",
      "کمپیوٹر لیب طالبے کو نگرانی اور مدد والے ماحول میں بنیادی دیجٹل مہارتوں سے متعارف کراتی ہے۔ توجہ عملی اعتماد پر مرکوز ہے — ٹیکنالوجی کو محتاطانہ، ذمہ داری سے اور تخلیقی طور پر استعمال کرنا۔"
    ),
    tags: [
      b("Computer literacy", "کمپیوٹر کی سواد"),
      b("Internet safety", "انٹرنیٹ کی حفاظت"),
      b("Practical assignments", "عملی ٹاسکس")
    ],
    media: {
      src: "images/computer-lab.jpg",
      alt: b("Students working at desktop computers in a computer lab", "کمپیوٹر لیب میں ڈیسک ٹاپ پر کام کرنے والے طالبہ"),
      caption: b("A supervised space for hands-on digital learning.", "عملی رقمی تعلیم کے لیے نگرانی والا ماحول۔")
    },
    points: [
      {
        title: b("Everyday computer skills", "روزمرہ کمپیوٹر مہارتیں"),
        body: b(
          "Students learn how to use a desktop computer, manage files, create and format documents, and work with basic spreadsheets — skills that support both schoolwork and future study.",
          "طالبے سیکھتے ہیں کہ کمپیوٹر استعمال کیسے کیا جائے، فائلوں کا انتظام کیسے کیا جائے، دستاویزات کیسے تیار اور سیدھے کیے جائیں، اور بنیادی اسپریڈشیٹ کے ساتھ کیسے کام کیا جائے — یہ مہارتیں اسکول کے کام اور مستقبل کی تعلیم دونوں کی حمایت کرتی ہیں۔"
        )
      },
      {
        title: b("Responsible use", "ذمہ دار استعمال"),
        body: b(
          "Lessons include protecting personal information, recognising reliable sources, and using the internet respectfully. Students learn that online choices have real consequences.",
          "سیکھنے کے واقعات میں ذاتی معلومات کی حفاظت، قابل اعتماد ذرائع کی شناخت اور انٹرنیٹ کا احترام سے استعمال شامل ہیں۔ طالبے سیکھتے ہیں کہ آن لائن انتخابوں کے اصل اثرات ہوتے ہیں۔"
        )
      },
      {
        title: b("Support for classwork", "کلاس کے کام میں مدد"),
        body: b(
          "When scheduled, the lab is available for supervised research, project preparation, and practice with software that supports classroom learning.",
          "جب وقت مقرر ہو، لیب نگرانی کے تحت تحقیق، منصوبہ تیاری اور کلاس روم کی تعلیم کی حمایت کرنے والے سافٹ ویئر کے ساتھ مشق کے لیے دستیاب رکھا جاتا ہے۔"
        )
      },
      {
        title: b("A step-by-step approach", "مرحلہ وار طریقہ"),
        body: b(
          "Students who are new to computers begin with the basics — mouse control, keyboard layout, and navigating the desktop — before moving on to documents and internet use.",
          "جو طالبے کمپیوٹر سے نئے ہیں، وہ پہلے بنیادوں سے شروع کرتے ہیں — ماؤس کا انتظام، کی بورڈ کا ترتیب اور ڈیسک ٹاپ پر حرکت — اس کے بعد دستاویزات اور انٹرنیٹ کے استعمال کی طرف بڑھتے ہیں۔"
        )
      }
    ],
    callout: {
      title: b("Digital skills, built patiently", "صبر کے ساتھ بنائے جانے والے دیجٹل مہارت"),
      body: b(
        "The lab is not a race. Students are encouraged to ask questions, practise, and learn at their own pace so that technology becomes a tool rather than a source of anxiety.",
        "یہ لیب کسی دوڑ کا میدان نہیں۔ طالبے کی حوصلہ افزائی کی جاتی ہے کہ وہ سوالات پوچھیں، مشق کریں اور اپنی رفتار سے سیکھیں تاکہ ٹیکنالوجی ایک وسیلہ بنے، نہ کہ تلخی کا باعث۔"
      )
    }
  },
  {
    id: "ecce",
    index: "04",
    icon: "blocks",
    label: b("ECCE Room", "مقدماتی تعلیم کا کمرہ"),
    kicker: b("Early childhood", "مقدماتی بچپن"),
    title: b("A warm, playful first step into school", "اسکول میں پہلا گرم اور پلے پسند قدم"),
    lead: b(
      "The ECCE room is designed for the youngest learners: a safe, colourful space where curiosity, language, and early number sense grow through guided play and structured routines.",
      "ایسیسی کمرہ سب سے چھوٹے طالبہ کے لیے ڈیزائن کیا گیا ہے: ایک محفوظ اور رنگین ماحول جہاں تجسس، زبان اور پہلے اعداد کی سمجھ وقفہ ہدایت شدہ کھیل اور مستقل روایات کے ذریعے بڑھتی ہے۔"
    ),
    tags: [
      b("Play-based learning", "کھیل کی بنیاد پر سیکھنا"),
      b("Small groups", "چھوٹے گروپ"),
      b("Social development", "سماجی نشوونما")
    ],
    media: {
      src: "images/ecce-room.jpg",
      alt: b("Young children engaged in play and learning activities in an ECCE classroom", "مقدماتی کلاس رووم میں کھیل اور سیکھنے کی سرگرمیوں میں مشغول چھوٹے بچے"),
      caption: b("A colourful space where young children learn through play.", "ایک رنگین مکان جہاں چھوٹے بچے کھیل کے ذریعے سیکھتے ہیں۔")
    },
    points: [
      {
        title: b("Learning through play", "کھیل کے ذریعے سیکھنا"),
        body: b(
          "Stories, songs, blocks, puzzles, drawing, and role-play introduce new vocabulary and help children build attention and confidence.",
          "کہانیاں، گیت، بلاکس، پازل، رنگین، اور کردار کھیل نئے الفاظ متعارف کراتے ہیں اور بچوں کو توجہ اور اعتماد کی صنعت میں مدد دیتے ہیں۔"
        )
      },
      {
        title: b("Early literacy and numeracy", "پہلے پڑھنے اور گنتی کی صلاحیت"),
        body: b(
          "Children listen to stories, begin recognising letters and sounds, and explore counting, sorting, patterns, and shapes with hands-on materials.",
          "بچے کہانیوں کا گوش دیںے کے ساتھ حروف اور آوازوں کی پہچان شروع کرتے ہیں، اور خود برتن سے اعداد گنتی، ترتیب، نمونے اور اشکال کو دریافت کرتے ہیں۔"
        )
      },
      {
        title: b("Social and emotional growth", "سماجی اور جذباتی نشوونما"),
        body: b(
          "Group activities give children practise in sharing, taking turns, listening to others, and expressing feelings in words.",
          "گروہی سرگرمیوں سے بچوں کو تقسیم، ترتیب سے سننا، دوسروں کی بات کا احترام اور جذبات کو الفاظ میں بیان کرنے کی مشق ملتی ہے۔"
        )
      },
      {
        title: b("A safe and settled space", "ایک محفوظ اور پرسکون مکان"),
        body: b(
          "Low tables, soft play areas, clearly labelled storage, and familiar daily routines help young children feel secure and ready to learn.",
          "نچلی میزیں، نرم کھیل کے علاقے، واضح اشتہار والی رکھنے والی جگہیں اور پہچانے جانے والے روزانہ کے روایات چھوٹے بچوں کو محفوظ اور تیار محسوس کرنے میں مدد دیتی ہیں۔"
        )
      }
    ],
    callout: {
      title: b("A gentle beginning", "نرم شروعات"),
      body: b(
        "The first few weeks are about settling in. Families can speak with the school about the daily routine, what to bring, and how to help a child feel comfortable.",
        "پہلے چند ہفتے بنیادی طور پر پرسکون ہوئے سے متعلق ہوتے ہیں۔ خاندان اسکول سے روزانہ کے نظام، کیا لانا ہے اور بچے کو آرام محسوس کرنے میں کیسے مدد دینے ہے، اس بارے میں بات کر سکتے ہیں۔"
      )
    }
  },
  {
    id: "quality",
    index: "05",
    icon: "book",
    label: b("Quality of Education", "تعلیم کا معیار"),
    kicker: b("Learning standards", "تعلیم کے معیار"),
    title: b("A structured path to confident learning", "متجاوز اور مضبوط تعلیم کا راستہ"),
    lead: b(
      "Quality comes from a clear curriculum, regular assessment, and teachers who know their students well enough to notice when a concept has not yet clicked.",
      "معیار ایک واضح نصاب، باقاعدہ تشخیص، اور ایسے معلمین سے پیدا ہوتا ہے جو اپنے طالبے کو اچھی طرح جانتے ہیں اور اس بات کا احساس ہوتے ہیں کہ کوئی تصور پھر بھی واضح نہیں ہوئی۔"
    ),
    tags: [
      b("Board-aligned curriculum", "بورڈ سے ہم آہنگ نصاب"),
      b("Continuous assessment", "مستقل تشخیص"),
      b("Parent feedback", "خلاندان کی رائے")
    ],
    media: {
      src: "images/quality-education.jpg",
      alt: b("A teacher helping students with their work in a classroom", "کلاس رووم میں طالبہ کی مدد کرنے والا معلم"),
      caption: b("Small moments of guidance add up to stronger understanding.", "مختصر رہنمائی کے لحظے ضخیم سمجھ بناتے ہیں۔")
    },
    points: [
      {
        title: b("A clear curriculum", "واضح نصاب"),
        body: b(
          "Teaching follows the prescribed syllabus and is sequenced so that new ideas build on what students already know. Lessons connect subjects to examples students can recognise.",
          "تعلیم مقررہ نصاب کے مطابق ہوتی ہے اور اس کی ترتیب اس طرح کی جاتی ہے کہ نئے خیالات پہلے سے جانے گئے علم پر چڑھیں۔ سبق طالبے کی پہچان کے قابل مثالوں سے منطبق کروے جاتے ہیں۔"
        )
      },
      {
        title: b("Regular assessment", "باقاعدہ تشخیص"),
        body: b(
          "Class tests, assignments, and informal checks help teachers identify gaps early. Assessment is used to adjust teaching, not only to produce a mark.",
          "کلاس ٹیسٹس، تفویضات اور غیر رسمی چیکز معلمین کو جلدی کمی کی شناخت میں مدد دیتی ہیں۔ تشخیص کا مقصد صرف نمبر بنانا نہیں، بلکہ تدریس کو مناسب بنانا ہے۔"
        )
      },
      {
        title: b("Extra support", "اضافی مدد"),
        body: b(
          "When a student needs a concept explained again, teachers can provide additional attention during class or through guided practice. Early help is usually more effective than waiting.",
          "جب طالبے کو کسی تصور کی دوبارہ وضاحت کی ضرورت پڑے، معلم کلاس کے دوران یا ہدایت والی مشق کے ذریعے مزید توجہ دے سکتے ہیں۔ جلد مدد اکثر انتظار کرنے سے بہتر ہوتی ہے۔"
        )
      },
      {
        title: b("Communication with families", "خلاندان سے رابطہ"),
        body: b(
          "Progress is shared through parent–teacher meetings, reports, and conversations. Families are encouraged to raise questions early rather than wait for problems to grow.",
          "ترقی والدین اور معلمین کی ملاقاتوں، رپورٹوں اور گفتگووں کے ذریعے سے سوچ میں رکھی جاتی ہے۔ خاندان کی حوصلہ افزائی کی جاتی ہے کہ سوالات جلد پوچھیں اور مسئلے کے بڑھنے کا انتظار نہ کریں۔"
        )
      }
    ],
    callout: {
      title: b("Aiming beyond marks", "نمبروں سے آگے کی کوشش"),
      body: b(
        "The school's aim is not only examination success, but also habits of regular study, confidence in reading and speaking, and the curiosity to keep learning.",
        "اسکول کا مقصد صرف امتحان میں کامیابی نہیں، بلکہ باقاعدہ پڑھائی کی عادت، پڑھنے اور بولنے کے بارے میں اعتماد، اور سیکھنے کے جذبے کو برقرار رکھنا بھی ہے۔"
      )
    }
  },
  {
    id: "av-aids",
    index: "06",
    icon: "screen",
    label: b("Modern AV Aids", "جدید سماعتی اور بصری آلات"),
    kicker: b("Visual learning", "بصری تعلیم"),
    title: b("Making difficult ideas easier to see", "مشکل تصورات کو دیکھنا آسان بنانا"),
    lead: b(
      "Projectors, screens, and multimedia resources give teachers another way to explain concepts — especially where diagrams, maps, timelines, or demonstrations make a lesson clearer.",
      "پروجیکٹر، اسکرین اور میڈیا وسائل معلمین کو تصورات کی وضاحت کا ایک اور طریقہ فراہم کرتے ہیں — خاص طور پر جہاں چکر، نقشے، وقت کی خطیں یا نمائش سبق کو واضح بناتی ہیں۔"
    ),
    tags: [
      b("Projector & screen", "پروجیکٹر اور اسکرین"),
      b("Multimedia lessons", "میڈیا سے مستفید سبق"),
      b("Classroom presentations", "کلاس میں پیشکش")
    ],
    media: {
      src: "images/av-aids.jpg",
      alt: b("A classroom with a projector screen displaying a lesson", "سکھانے کا نمونہ دکھا رہے اسکرین کے ساتھ ایک کلاس رووم"),
      caption: b("Visual aids support the teacher's explanation — they do not replace it.", "بصری ذرائع معلم کی وضاحت کی حمایت کرتے ہیں؛ ان کی جگہ نہیں لیتے۔")
    },
    points: [
      {
        title: b("Seeing the idea", "تصور کو دیکھنا"),
        body: b(
          "Diagrams, maps, charts, and short educational clips can make a difficult process easier to follow. Teachers choose materials that match the lesson and the level of the class.",
          "چکر، نقشے، چارٹ اور مختصر تعلیمی ویدیو مشکل عمل کو آسانی سے سمجھنے کے لیے مدد دے سکتے ہیں۔ معلموں کا انتخاب سبق اور کلاس کی سطح کے مطابق ہوتا ہے۔"
        )
      },
      {
        title: b("A more active classroom", "زیادہ فعال کلاس"),
        body: b(
          "Where appropriate, students can take part in board work or group presentations, turning passive listening into active participation.",
          "جہاں مناسب ہو، طالبے بورڈ پر کام یا گروہی پیشکش میں حصہ لے سکتے ہیں، اور سادہ سنتے ہوئے کے بجائے فعال مشارکت کو بہتر بنایا جا سکتا ہے۔"
        )
      },
      {
        title: b("Language and listening", "زبان اور سنتے ہونے کی مہارت"),
        body: b(
          "Audio-visual materials can support pronunciation, listening comprehension, and vocabulary practice, particularly for younger students or new learners.",
          "سماعتی اور بصری مواد تلفظ، سننے کی سمجھ اور الفاظ کی مشق کو حمایت دے سکتے ہیں، خاص طور پر چھوٹے طالبے یا نئے سیکھنے والے طالبے کے لیے۔"
        )
      },
      {
        title: b("A supplement, not a substitute", "حمایت، نہ کہ ابدال"),
        body: b(
          "AV aids are tools within a lesson. Discussion, textbooks, writing practice, and direct teaching remain at the centre of learning.",
          "اے وی امداد کے لیے ایک سبق کے اندر استعمال ہونے والے اوزار ہیں۔ گفتگو، درسی کتابیں، لکھنے کی مشق اور براہ راست تدریس تعلیم کے مرکز میں باقی رہتے ہیں۔"
        )
      }
    ],
    callout: {
      title: b("Used with purpose", "مقصد کے ساتھ استعمال"),
      body: b(
        "The school uses audio-visual aids where they add clarity. A screen is never a substitute for a teacher's explanation, a question from the class, or a student's own written work.",
        "اسکول وہیں سماعتی اور بصری امداد استعمال کرتا ہے جہاں وہ وضاحت کو بہتر بناتی ہیں۔ اسکرین کا استعمال کسی معلم کی وضاحت، کلاس کے سوال یا طالبے کے اپنے لکھے ہوئے کام کا بدل نہیں بنتا۔"
      )
    }
  },
  {
    id: "character",
    index: "07",
    icon: "heart",
    label: b("Students' Character Building", "طالبہ کی شخصیت کی تشکیل"),
    kicker: b("Character & responsibility", "شخصیت اور ذمہ داری"),
    title: b("Education that shapes how students treat others", "ایسی تعلیم جو طالبہ کے دوسروں کے ساتھ رویے کی بنیاد بناتی ہے"),
    lead: b(
      "Alongside academics, the school places importance on discipline, respect, honesty, and the everyday habits that make a good neighbour and a responsible citizen.",
      "علمی تعلیم کے ساتھ ساتھ اسکول نظم و ضبط، احترام، ایمانداری، اور ایسے روزمرہ عادتیات پر زور دیتا ہے جو ایک اچھے پڑوسی اور ذمہ دار شہری کی علامت ہیں۔"
    ),
    tags: [
      b("Morning assembly", "صبح کی اجتماعیہ"),
      b("Leadership roles", "رہنمائی کے فرائض"),
      b("Respect & responsibility", "احترام اور ذمہ داری")
    ],
    media: {
      src: "images/character-building.jpg",
      alt: b("Students standing in orderly rows during a morning assembly", "صبح کی اجتماعیہ کے دوران منظم قطاروں میں کھڑے طالبہ"),
      caption: b("Shared routines help build a calm, respectful school culture.", "مشترکہ روایات آرام اور احترام کے اسکول ماحول کی بنیاد بنتی ہیں۔")
    },
    points: [
      {
        title: b("Daily habits", "روزانہ عادتیات"),
        body: b(
          "Morning assembly and classroom routines create a shared sense of purpose. Punctuality, listening, and care for shared spaces are practised every day.",
          "صبح کی اجتماعیہ اور کلاس کی روایات ایک مشترکہ مقصد کا احساس پیدا کرتی ہیں۔ وقت پر پہنچنے، سنتے ہوئے، اور مشترک جگہوں کی دیکھ بھال روزانہ مشق کی جاتی ہے۔"
        )
      },
      {
        title: b("Respect for others", "دوسروں کا احترام"),
        body: b(
          "Students are encouraged to treat teachers, classmates, and visitors with courtesy, and to handle disagreements calmly and honestly.",
          "طالبے کو معلمین، ساتھی طالبہ اور ملاقاتوں پر مہربانی کے ساتھ رویہ کرنے اور اختلافات پر آرام اور صادقانہ طریقے سے ردوبدل کرنے کی تربیت دی جاتی ہے۔"
        )
      },
      {
        title: b("Opportunities to lead", "رہنمائی کے مواقع"),
        body: b(
          "Class duties, group projects, and school events give students practical chances to organise, take responsibility, and support their peers.",
          "کلاس کے فرائض، گروہی منصوبے اور اسکول کی تقریبات طالبے کو منظم کرنے، ذمہ داری سنبھالنے اور ساتھی طالبہ کی حمایت کرنے کے عملی موقعیں فراہم کرتے ہیں۔"
        )
      },
      {
        title: b("Learning beyond the classroom", "کلاس رووم سے آگے سیکھنا"),
        body: b(
          "Sports, clean-up activities, and community events help students understand that learning connects to the world around them and that their actions affect others.",
          "کھیل، صفائی سرگرمیوں اور برادری کی تقریبات سے طالبے کو پہچانتے ہیں کہ تعلیم ارد گرد کی دنیا سے جڑی ہے اور ان کے اعمال دوسروں پر اثر ڈالتے ہیں۔"
        )
      }
    ],
    callout: {
      title: b("Part of the school day", "اسکول کے دن کا حصہ"),
      body: b(
        "Character building is not a separate lesson or a one-time speech. It is reflected in how the school day is run, how students are treated, and how they are expected to treat one another.",
        "شخصیت کی تشکیل ایک الگ سبق یا ایک بار کی تقریب نہیں ہے۔ یہ اسکول کے دن کے انتظام، طالبے کے ساتھ ٹھہراو اور ان کے دوسروں کے ساتھ رویے کے طور پر ظاہر ہوتی ہے۔"
      )
    }
  },
  {
    id: "community",
    index: "08",
    icon: "community",
    label: b("Community Involvement", "برادری کا تعاون"),
    kicker: b("School & neighbourhood", "اسکول اور محلہ"),
    title: b("A school that belongs to Bumbay Bazar", "ایک اسکول جو بمبے بازار کا اپنا ہے"),
    lead: b(
      "The school is part of the neighbourhood it serves. Families, former students, and local residents all have a stake in its success, and their involvement helps the school stay connected to the community.",
      "یہ اسکول وہی محلہ ہے جو اس کی خدمات کر رہا ہے۔ خاندان، پچھلے طالبہ اور مقامی باشندے سب اس کی کامیابی میں حصہ دار ہیں، اور ان کا تعاون اسکول کو برادری سے جڑا رہنے میں مدد دیتا ہے۔"
    ),
    tags: [
      b("Parent–teacher meetings", "والدین اور معلمین کی ملاقاتیں"),
      b("Local events", "مقامی تقریبات"),
      b("Open communication", "کھلی رابطہ")
    ],
    media: {
      src: "images/community-involvement.jpg",
      alt: b("Parents talking with a teacher at the school", "اسکول میں والدین معلم سے بات چیت کر رہے ہیں"),
      caption: b("Families and teachers working as partners.", "خاندان اور معلمین شراکت دار کے طور پر کام کر رہے ہیں۔")
    },
    points: [
      {
        title: b("Parents as partners", "خلاندان شریک"),
        body: b(
          "Parent–teacher meetings and informal conversations give families a chance to hear about progress, share observations, and raise concerns while they are still small.",
          "والدین اور معلمین کی ملاقاتوں اور غیر رسمی گفتگو کے موقعے خاندان کو ترقی کے بارے میں سننے، مشاہدے شیئر کرنے اور مسئلہ بڑھنے سے پہلے رابطہ کرنے کا موقع فراہم کرتے ہیں۔"
        )
      },
      {
        title: b("Events that bring people together", "لوگوں کو ملاقات پر لانے والی تقریبات"),
        body: b(
          "School functions, sports days, and awareness activities give families and neighbours a reason to visit the campus and see the school at work.",
          "اسکول کی تقریبات، کھیل دنوں اور آگاہی سرگرمیوں سے خاندان اور پڑوسی کے لیے کیمپس پر آنے اور اسکول کے کام کا جائزہ لینا ایک وجہ پیدا ہوتی ہے۔"
        )
      },
      {
        title: b("Constructive involvement", "تعمیری تعاون"),
        body: b(
          "The school welcomes constructive suggestions from community members and works with local partners where arrangements can be made for students' benefit.",
          "اسکول برادری کے افراد سے تعمیری تجاویز کا استقبال کرتا ہے اور طالبہ کے فائدے کے لیے ممکن ہونے پر مقامی شراکت داروں کے ساتھ تعاون کرتا ہے۔"
        )
      },
      {
        title: b("A welcoming campus", "خوش آمدید کا کیمپس"),
        body: b(
          "Students, staff, and families share responsibility for keeping the school environment tidy, safe, and welcoming for everyone who walks through the gate.",
          "طالبہ، عملے اور خاندان کے ساتھ اسکول کے ماحول کو منظم، محفوظ اور آرام رکھنے کی ذمہ داری مشترک ہے۔"
        )
      }
    ],
    callout: {
      title: b("A simple way to help", "مدد کا ایک سادہ طریقہ"),
      body: b(
        "If you have a suggestion, concern, or skill you would like to share, the school office is the best place to start. Small contributions often make the biggest difference.",
        "اگر آپ کے پاس کوئی تجویز، فکر یا ایک مہارت ہے جسے آپ شیئر کرنا چاہتے ہیں، تو اسکول کا دفتر شروعات کا بہترین جگہ ہے۔ چھوٹے تعاون اکثر بڑا اثر ڈالتے ہیں۔"
      )
    }
  },
  {
    id: "achievements",
    index: "09",
    icon: "medal",
    label: b("Achievements", "کامیابیاں"),
    kicker: b("Progress & participation", "ترقی اور مشارکت"),
    title: b("Success is measured in more than marks", "کامیابی کا معیار صرف نمبروں تک محدود نہیں"),
    lead: b(
      "The school celebrates students who work steadily, improve over time, and represent the school with pride — in academics, sports, and co-curricular activities.",
      "اسکول ان طالبہ کی کامیابی منائتا ہے جو باقاعدہ کوشش کرتے ہیں، وقت کے ساتھ بہتری دکھاتے ہیں، اور تعلیم، کھیل اور دیگر سرگرمیوں میں اسکول کی نمائندگی گرتش سے کرتے ہیں۔"
    ),
    tags: [
      b("Academic progress", "علمی ترقی"),
      b("Sports & games", "کھیل اور ورزش"),
      b("Co-curricular life", "تعلیمی سرگرمیوں کا حصہ")
    ],
    media: {
      src: "images/achievements.jpg",
      alt: b("Students presenting a project at a school exhibition", "اسکول کی نمائش میں منصوبہ پیش کرنے والے طالبہ"),
      caption: b("Effort, improvement, and participation are worth celebrating.", "کوشش، بہتری اور مشارکت کو منانا تھیں۔")
    },
    points: [
      {
        title: b("Academic effort", "علمی کوشش"),
        body: b(
          "Students are encouraged to build strong foundations in literacy and numeracy and to prepare carefully for board examinations. Progress over the year matters as much as any single result.",
          "طالبے کو پڑھنے اور گنتی کی مضبوط بنیادیں قائم کرنے اور بورڈ امتحانات کے لیے محتاطانہ تیاری کی حوصلہ افزائی کی جاتی ہے۔ ہر نتیجہ اتنا اہم ہے جتنا کہ سال بھر میں ترکی۔"
        )
      },
      {
        title: b("Sports and physical education", "کھیل اور جسمانی تربیت"),
        body: b(
          "Regular physical activity and participation in school sports help students develop fitness, teamwork, discipline, and sportsmanship — qualities that carry over into academic life.",
          "باقاعدہ جسمانی سرگرمی اور اسکول کے کھیلوں میں حصہ لینے سے طالبے کی جسمانی قوت، ٹیم ورک، نظم و ضبط اور کھیل کے ادب میں اضافہ ہوتا ہے — یہ گویں تعلیم کے ماحول میں بھی اپنی جگہ بناتے ہیں۔"
        )
      },
      {
        title: b("Co-curricular activities", "تعلیمی سرگرمیوں کے علاوہ"),
        body: b(
          "Debates, quizzes, science exhibitions, art, and cultural events give students opportunities to explore interests, build confidence, and work with others.",
          "نکالت، کوئز، سائنس نمائشیں، فن اور ثقافتی تقریبات طالبے کو اپنی دلچسپیوں کو دریافت کرنے، اعتماد بنانے اور دوسروں کے ساتھ کام کرنے کے مواقع فراہم کرتے ہیں۔"
        )
      },
      {
        title: b("Recognition and records", "تعریف اور ریکارڈ"),
        body: b(
          "Progress and effort are acknowledged in class and school assemblies. Detailed annual records and results are available from the school office for families who would like to see them.",
          "ترقی اور کوشش کلاس اور اسکول کی اجتماعیہ میں تعریف کے ساتھ سنائی جاتی ہے۔ تفصیلی سالانہ ریکارڈ اور نتائج اسکول دفتر سے وہ خاندانوں کے لیے دستیاب ہیں جو ان کا جائزہ لینا چاہتے ہیں۔"
        )
      }
    ],
    callout: {
      title: b("Every step counts", "ہر قدم کی قدر دانی کی جائے"),
      body: b(
        "Not every achievement comes with a medal. Improved confidence, regular attendance, completed projects, and kindness to classmates are all part of the school's story.",
        "ہر کامیابی کے ساتھ ٹروفی ضروری نہیں ہوتی۔ بہتر اعتماد، باقاعدہ حاضری، مکمل منصوبے اور ساتھی طالبہ کے ساتھ شفقت بھی اسکول کی کہانی کا حصہ ہیں۔"
      )
    }
  },
  {
    id: "advertisements",
    kind: "advertisements",
    index: "10",
    icon: "megaphone",
    label: b("Advertisements", "اشتہارات"),
    kicker: b("Campaign toolkit", "مہم کے لیے میڈیا"),
    title: b("Ready-to-share creatives for admissions", "داخلہ کے لیے تیار شدہ اشتہارات"),
    lead: b(
      "A set of adaptable formats for social media, messaging apps, and printed notices. Each creative can be customised with the school's current details before it is shared with the community.",
      "سوشل میڈیا، میسنجر ایپس اور چھپے ہوئے اعلانوں کے لیے ایک قابلِ ترمیم سیٹ۔ ہر شکل کو برادری کے ساتھ شیئر کرنے سے پہلے اسکول کی موجودہ معلومات کے مطابق ترمیم کیا جا سکتا ہے۔"
    ),
    tags: [
      b("Social post", "سوشل میڈیا پوسٹ"),
      b("Story cover", "اسٹوری کا کور"),
      b("Print flyer", "پرنٹ شدہ پہنچتا")
    ],
    media: {
      src: "images/ad-banner.jpg",
      alt: b("A school admission campaign banner", "اسکول کے داخلہ کے مہم کا بینر"),
      caption: b("Use one consistent visual theme across every channel.", "ہر ذریعے پر ایک ہی بصری تھیم رکھیں۔")
    },
    points: [],
    callout: {
      title: b("Before you publish", "شیئر کرنے سے پہلے"),
      body: b(
        "Check that the school's name, location, and current admissions details are accurate. Replace any placeholder imagery with your own photographs, and keep the tone welcoming rather than pushy.",
        "پہلے یہ یقینی کر لیں کہ اسکول کا نام، مقام اور موجودہ داخلہ کی معلومات درست ہیں۔ کوئی بھی پلیس ہولڈر تصویر کو اپنی فوٹوگرافی سے بدل دیں، اور پیغام کو پریشان کرنے کے بجائے خوش آمدید دہ ہوئے رکھیں۔"
      )
    }
  },
  {
    id: "survey",
    kind: "survey",
    index: "11",
    icon: "clipboard",
    label: b("Survey 2026–27", "سروے 2026–27"),
    kicker: b("Admissions", "داخلہ"),
    title: b("Start your 2026–27 application", "2026–27 کی درخواست شروع کریں"),
    lead: b(
      "Share a few details about the student and guardian. The form is split into three short steps so you can review everything before it is recorded.",
      "طالبہ اور سرپرست کے بارے میں چند معلومات درج کریں۔ فارم تین چھوٹے مراحل میں تقسیم ہے تاکہ درج کی گئی معلومات کا جائزہ پیش کرنے کے بعد آگے بڑھایا جا سکے۔"
    ),
    tags: [
      b("3 short steps", "تین آسان مراحل"),
      b("About 5 minutes", "تقریباً پانچ منٹ"),
      b("Review before submitting", "جمع کرنے سے پہلے جائزہ")
    ],
    media: {
      src: "images/parents-admission.jpg",
      alt: b("A parent and child at the school office", "اسکول کے دفتر پر ایک والدین اور بچہ"),
      caption: b("The school office is the place for questions about the application.", "درخواست سے متعلق سوالات کے لیے اسکول کا دفتر بہترین جگہ ہے۔")
    },
    points: [],
    callout: {
      title: b("A note on privacy", "رازداری کے بارے میں نوٹ"),
      body: b(
        "The form records the details you enter on this device. Print or download the summary for your records, and visit the school office if you would prefer to submit a paper form.",
        "اس فارم میں جو معلومات آپ درج کرتے ہیں وہ اسی ڈیوائس پر محفوظ رکھی جاتی ہے۔ اپنی ریکارڈ کے لیے خلاصہ چھاپیں یا ڈاؤن لوڈ کریں، اور اگر آپ کاغذی فارم درج کرنا پسند کرتے ہیں تو اسکول دفتر پر ملیں۔"
      )
    }
  }
];
