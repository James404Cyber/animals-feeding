const languages = {
  en: {
    brand: "FEEDING ROUTINE", brandSub: "KUWAIT ZOO ANIMALS", eyebrow: "ANIMAL CARE · WEEKLY PLANNER",
    pageTitle: "Feeding routine", subtitle: "Keep each day's food and portions organized in one place.",
    weeklySummary: "Weekly summary", animalEntries: "Weekly animal entries", foodItems: "Food items", weeklyRoutine: "Weekly routine", daysUnit: "days", language: "Language",
    plannerTitle: "Weekly feeding plan", plannerHint: "Choose a feeding time and day to see animals and food portions", morning: "Morning", afternoon: "Afternoon", feedingTime: "Feeding time", addAnimal: "Add animal",
    daysOfWeek: "Days of the week", animals: "animals", animal: "animal", dailyLimit: "Daily limit", dailyLimitSummary: "Each animal has its own daily limit.", grams: "g",
    storageLabel: "Shared database:", syncLoading: "Connecting to shared feeding plan…", syncReady: "Live shared plan. Changes sync across devices.",
    syncDemo: "Firebase is not configured. Add your project settings to enable shared data and admin access.",
    syncError: "Could not connect to the shared database. Check the Firebase setup and try again.",
    vetNote: "Consult the responsible veterinarian before changing animal portions.",
    animalNameLabel: "Animal name", animalPlaceholder: "e.g. Lemur", dailyLimitLabel: "Daily food limit (grams)",
    limitPlaceholder: "e.g. 700", limitHint: "The total daily limit set for this animal.", addItem: "Add item",
    cancel: "Cancel", save: "Save", close: "Close", adminLogin: "Admin login",
    loginHint: "Sign in with the admin account configured for this app.", email: "Email", password: "Password",
    rememberLogin: "Keep me signed in on this device",
    showPassword: "Show password", hidePassword: "Hide password",
    signIn: "Sign in", signOut: "Sign out", edit: "Edit", delete: "Delete", noRoutine: "No routine has been added for this day yet.",
    addFood: "Add food item", foodName: "Food name", quantity: "Quantity", unit: "Unit", removeItem: "Remove item",
    pieces: "pcs", routineFor: "feeding routine", morningRoutine: "morning feeding routine", afternoonRoutine: "afternoon feeding routine", limitLabel: "Limit", emptyFood: "No food items have been added yet.",
    addTitle: "Add animal", editTitle: "Edit routine", createFor: "Create a feeding plan for", editFor: "Feeding plan for",
    deleteConfirm: "Delete the feeding routine for", saveError: "Could not save changes to the shared database.",
    invalidAnimal: "Enter an animal name and a valid daily limit.", invalidFood: "Enter a valid name and quantity for each food item.",
    saved: "Routine updated.", added: "Animal added.", deleted: "Routine deleted.", loginError: "Admin sign-in failed. Check the email and password.",
    notifications: "Notifications", noNotifications: "No recent changes.", notificationAdded: "Added", notificationUpdated: "Updated", notificationDeleted: "Deleted",
    unauthorized: "This account does not have admin access.", firebaseError: "Firebase could not be initialized. Check the app configuration.",
    translationError: "Some names could not be translated. The free translation service may be unavailable or rate-limited.",
    dayNames: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    dayShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    animalNames: {
      "red panda": "Red Panda", capuchin: "Capuchin", meerkat: "Meerkat", macaw: "Macaw",
      tortoise: "Tortoise", lemur: "Lemur", chimpanzee: "Chimpanzee", squirrel: "Squirrel",
      baboon: "Baboon", "baboon(small)": "Baboon (small)", "baboon (small)": "Baboon (small)", vervet: "Vervet"
    },
    foodNames: { "আপেল": "Apple", "নাশপাতি": "Pear", "বাঁশপাতা": "Bamboo leaves", "কলা": "Banana", "সেদ্ধ ডিম": "Boiled egg", "মিষ্টি আলু": "Sweet potato", "গাজর": "Carrot", "কুমড়ার বিচি": "Pumpkin seeds", "পেঁপে": "Papaya", "কাঠবাদাম": "Almonds", "শাকপাতা": "Leafy greens", "লেটুস পাতা": "Lettuce", "ক্যাকটাস": "Cactus", "ডিম": "Egg", "বিটরুট": "Beetroot", "পাতা": "Leaves", "আলু": "Potato", "শসা": "Cucumber", "আম": "Mango", mango: "Mango", mangoes: "Mangoes" }
  },
  bn: {
    brand: "FEEDING ROUTINE", brandSub: "KUWAIT ZOO ANIMALS", eyebrow: "প্রাণীর যত্ন · সাপ্তাহিক পরিকল্পনা",
    pageTitle: "খাবারের রুটিন", subtitle: "প্রতিদিনের খাবার ও পরিমাণ এক জায়গায় গুছিয়ে রাখুন।",
    weeklySummary: "সাপ্তাহিক সারাংশ", animalEntries: "সাপ্তাহিক প্রাণী এন্ট্রি", foodItems: "খাবারের আইটেম", weeklyRoutine: "সাপ্তাহিক রুটিন", daysUnit: "দিন", language: "ভাষা",
    plannerTitle: "সাপ্তাহিক খাবারের তালিকা", plannerHint: "খাবারের সময় ও দিন নির্বাচন করে প্রাণী ও খাবারের পরিমাণ দেখুন", morning: "সকাল", afternoon: "বিকাল", feedingTime: "খাবারের সময়", addAnimal: "প্রাণী যোগ করুন",
    daysOfWeek: "সপ্তাহের দিন", animals: "টি প্রাণী", animal: "টি প্রাণী", dailyLimit: "দৈনিক সীমা", dailyLimitSummary: "প্রতিটি প্রাণীর জন্য আলাদা দৈনিক সীমা নির্ধারিত।", grams: "গ্রাম",
    storageLabel: "শেয়ার করা ডেটাবেস:", syncLoading: "শেয়ার করা খাবারের তালিকার সাথে সংযোগ হচ্ছে…", syncReady: "লাইভ শেয়ার করা তালিকা। পরিবর্তন সব ডিভাইসে সিঙ্ক হবে।",
    syncDemo: "Firebase সেটআপ করা নেই। শেয়ার করা ডেটা ও অ্যাডমিন অ্যাক্সেস চালু করতে প্রজেক্ট সেটিংস যোগ করুন।",
    syncError: "শেয়ার করা ডেটাবেসে সংযোগ করা যায়নি। Firebase সেটআপ পরীক্ষা করে আবার চেষ্টা করুন।",
    vetNote: "প্রাণীর খাবারের পরিমাণ পরিবর্তনের আগে দায়িত্বপ্রাপ্ত ভেটেরিনারিয়ানের পরামর্শ নিন।",
    animalNameLabel: "প্রাণীর নাম", animalPlaceholder: "যেমন: Lemur", dailyLimitLabel: "দৈনিক খাবারের সীমা (গ্রাম)",
    limitPlaceholder: "যেমন: 700", limitHint: "এটি প্রাণীটির জন্য নির্ধারিত দৈনিক মোট সীমা।", addItem: "আইটেম যোগ করুন",
    cancel: "বাতিল", save: "সেভ করুন", close: "বন্ধ করুন", adminLogin: "অ্যাডমিন লগইন",
    loginHint: "এই অ্যাপের জন্য নির্ধারিত অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।", email: "ইমেইল", password: "পাসওয়ার্ড",
    rememberLogin: "এই ডিভাইসে লগইন রাখা",
    showPassword: "পাসওয়ার্ড দেখান", hidePassword: "পাসওয়ার্ড লুকান",
    signIn: "লগইন", signOut: "লগআউট", edit: "সম্পাদনা", delete: "মুছুন", noRoutine: "এই দিনের জন্য এখনো কোনো রুটিন নেই।",
    addFood: "খাবারের আইটেম যোগ করুন", foodName: "খাবারের নাম", quantity: "পরিমাণ", unit: "একক", removeItem: "আইটেম মুছুন",
    pieces: "টি", routineFor: "দিনের খাবারের রুটিন", morningRoutine: "সকালের খাবারের রুটিন", afternoonRoutine: "বিকালের খাবারের রুটিন", limitLabel: "সীমা", emptyFood: "এখনো কোনো খাবারের আইটেম যোগ করা হয়নি।",
    addTitle: "প্রাণী যোগ করুন", editTitle: "রুটিন সম্পাদনা", createFor: "এই দিনের খাবারের রুটিন তৈরি করুন:", editFor: "এই দিনের খাবারের তালিকা:",
    deleteConfirm: "এর খাবারের রুটিন মুছে ফেলবেন:", saveError: "শেয়ার করা ডেটাবেসে পরিবর্তন সেভ করা যায়নি।",
    invalidAnimal: "প্রাণীর নাম ও সঠিক দৈনিক সীমা দিন।", invalidFood: "প্রতিটি খাবারের সঠিক নাম ও পরিমাণ দিন.",
    saved: "রুটিন আপডেট করা হয়েছে।", added: "নতুন প্রাণী যোগ করা হয়েছে।", deleted: "রুটিন মুছে ফেলা হয়েছে।",
    notifications: "নোটিফিকেশন", noNotifications: "সাম্প্রতিক কোনো পরিবর্তন নেই।", notificationAdded: "যোগ করা হয়েছে", notificationUpdated: "আপডেট করা হয়েছে", notificationDeleted: "মুছে ফেলা হয়েছে",
    loginError: "অ্যাডমিন লগইন হয়নি। ইমেইল ও পাসওয়ার্ড পরীক্ষা করুন।", unauthorized: "এই অ্যাকাউন্টের অ্যাডমিন অ্যাক্সেস নেই।",
    firebaseError: "Firebase চালু করা যায়নি। অ্যাপের কনফিগারেশন পরীক্ষা করুন।",
    translationError: "কিছু নাম অনুবাদ করা যায়নি। বিনামূল্যের অনুবাদ সেবা বন্ধ থাকতে পারে বা সীমা পূর্ণ হতে পারে।",
    dayNames: ["সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার", "রবিবার"],
    dayShort: ["সোম", "মঙ্গল", "বুধ", "বৃহস্পতি", "শুক্র", "শনি", "রবি"],
    animalNames: {
      "red panda": "লাল পান্ডা", capuchin: "কাপুচিন বানর", meerkat: "মিরক্যাট", macaw: "ম্যাকাও",
      tortoise: "কচ্ছপ", lemur: "লেমুর", chimpanzee: "শিম্পাঞ্জি", squirrel: "কাঠবিড়ালি", mona: "মোনা",
      baboon: "বেবুন", "baboon(small)": "ছোট বেবুন", "baboon (small)": "ছোট বেবুন", vervet: "ভার্ভেট বানর"
    },
    foodNames: {
      "আপেল": "আপেল", "নাশপাতি": "নাশপাতি", "বাঁশপাতা": "বাঁশপাতা", "কলা": "কলা", "সেদ্ধ ডিম": "সেদ্ধ ডিম", "মিষ্টি আলু": "মিষ্টি আলু", "গাজর": "গাজর", "কুমড়ার বিচি": "কুমড়ার বিচি", "পেঁপে": "পেঁপে", "কাঠবাদাম": "কাঠবাদাম", "শাকপাতা": "শাকপাতা", "লেটুস পাতা": "লেটুস পাতা", "ক্যাকটাস": "ক্যাকটাস", "ডিম": "ডিম", "বিটরুট": "বিটরুট", "পাতা": "পাতা", "আলু": "আলু", "শসা": "শসা",
      apple: "আপেল", pear: "নাশপাতি", "bamboo leaves": "বাঁশপাতা", banana: "কলা", "boiled egg": "সেদ্ধ ডিম",
      "sweet potato": "মিষ্টি আলু", carrot: "গাজর", carrots: "গাজর", "pumpkin seeds": "কুমড়ার বিচি",
      papaya: "পেঁপে", almonds: "কাঠবাদাম", "leafy greens": "শাকপাতা", lettuce: "লেটুস পাতা",
      cactus: "ক্যাকটাস", egg: "ডিম", eggs: "ডিম", beetroot: "বিটরুট", beetroots: "বিটরুট",
      leaf: "পাতা", leaves: "পাতা", potato: "আলু", cucumber: "শসা", kosa: "কোসা",
      "আম": "আম", mango: "আম", mangoes: "আম"
    }
  },
  ar: {
    brand: "FEEDING ROUTINE", brandSub: "KUWAIT ZOO ANIMALS", eyebrow: "رعاية الحيوانات · مخطط أسبوعي",
    pageTitle: "روتين الإطعام", subtitle: "نظّم طعام كل يوم وكمياته في مكان واحد.",
    weeklySummary: "ملخص الأسبوع", animalEntries: "سجلات الحيوانات الأسبوعية", foodItems: "أصناف الطعام", weeklyRoutine: "الروتين الأسبوعي", daysUnit: "أيام", language: "اللغة",
    plannerTitle: "خطة الإطعام الأسبوعية", plannerHint: "اختر وقت الإطعام واليوم لعرض الحيوانات وكميات الطعام", morning: "الصباح", afternoon: "بعد الظهر", feedingTime: "وقت الإطعام", addAnimal: "إضافة حيوان",
    daysOfWeek: "أيام الأسبوع", animals: "حيوانات", animal: "حيوان", dailyLimit: "الحد اليومي", dailyLimitSummary: "لكل حيوان حد يومي خاص به.", grams: "غ",
    storageLabel: "قاعدة البيانات المشتركة:", syncLoading: "جارٍ الاتصال بخطة الإطعام المشتركة…", syncReady: "الخطة المشتركة مباشرة. تتم مزامنة التغييرات بين الأجهزة.",
    syncDemo: "لم يتم إعداد Firebase. أضف إعدادات المشروع لتفعيل البيانات المشتركة ووصول المسؤول.",
    syncError: "تعذر الاتصال بقاعدة البيانات المشتركة. تحقق من إعداد Firebase وحاول مرة أخرى.",
    vetNote: "استشر الطبيب البيطري المسؤول قبل تغيير حصص الطعام للحيوانات.",
    animalNameLabel: "اسم الحيوان", animalPlaceholder: "مثال: ليمور", dailyLimitLabel: "الحد اليومي للطعام (غرام)",
    limitPlaceholder: "مثال: 700", limitHint: "إجمالي الحد اليومي المحدد لهذا الحيوان.", addItem: "إضافة صنف",
    cancel: "إلغاء", save: "حفظ", close: "إغلاق", adminLogin: "دخول المسؤول",
    loginHint: "سجّل الدخول بحساب المسؤول المُعدّ لهذا التطبيق.", email: "البريد الإلكتروني", password: "كلمة المرور",
    rememberLogin: "إبقائي مسجّل الدخول على هذا الجهاز",
    showPassword: "إظهار كلمة المرور", hidePassword: "إخفاء كلمة المرور",
    signIn: "تسجيل الدخول", signOut: "تسجيل الخروج", edit: "تعديل", delete: "حذف", noRoutine: "لم تتم إضافة خطة لهذا اليوم بعد.",
    addFood: "إضافة صنف طعام", foodName: "اسم الطعام", quantity: "الكمية", unit: "الوحدة", removeItem: "حذف الصنف",
    pieces: "قطعة", routineFor: "خطة إطعام", morningRoutine: "روتين الإطعام الصباحي", afternoonRoutine: "روتين الإطعام بعد الظهر", limitLabel: "الحد", emptyFood: "لم تتم إضافة أصناف طعام بعد.",
    addTitle: "إضافة حيوان", editTitle: "تعديل الخطة", createFor: "إنشاء خطة إطعام لهذا اليوم:", editFor: "خطة الإطعام لهذا اليوم:",
    deleteConfirm: "هل تريد حذف خطة الإطعام لـ", saveError: "تعذر حفظ التغييرات في قاعدة البيانات المشتركة.",
    invalidAnimal: "أدخل اسم الحيوان والحد اليومي الصحيح.", invalidFood: "أدخل اسماً وكمية صحيحين لكل صنف طعام.",
    saved: "تم تحديث الخطة.", added: "تمت إضافة الحيوان.", deleted: "تم حذف الخطة.", loginError: "فشل دخول المسؤول. تحقق من البريد وكلمة المرور.",
    notifications: "الإشعارات", noNotifications: "لا توجد تغييرات حديثة.", notificationAdded: "تمت الإضافة", notificationUpdated: "تم التحديث", notificationDeleted: "تم الحذف",
    unauthorized: "هذا الحساب غير مخوّل كمسؤول.", firebaseError: "تعذّر تشغيل Firebase. تحقق من إعدادات التطبيق.",
    translationError: "تعذّرت ترجمة بعض الأسماء. قد تكون خدمة الترجمة المجانية غير متاحة أو تجاوزت حد الاستخدام.",
    dayNames: ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"],
    dayShort: ["اثن", "ثلا", "أرب", "خمي", "جمع", "سبت", "أحد"],
    animalNames: {
      "red panda": "الباندا الحمراء", capuchin: "قرد الكبوشي", meerkat: "ميركات", macaw: "ببغاء المكاو",
      tortoise: "سلحفاة", lemur: "ليمور", chimpanzee: "شمبانزي", squirrel: "سنجاب",
      baboon: "رباح", "baboon(small)": "رباح صغير", "baboon (small)": "رباح صغير", vervet: "قرد الفرفت"
    },
    foodNames: {
      "আপেল": "تفاح", "নাশপাতি": "كمثرى", "বাঁশপাতা": "أوراق الخيزران", "কলা": "موز", "সেদ্ধ ডিম": "بيض مسلوق", "মিষ্টি আলু": "بطاطا حلوة", "গাজর": "جزر", "কুমড়ার বিচি": "بذور اليقطين", "পেঁপে": "بابايا", "কাঠবাদাম": "لوز", "শাকপাতা": "خضروات ورقية", "লেটুস পাতা": "خس", "ক্যাকটাস": "صبار", "ডিম": "بيض", "বিটরুট": "شمندر", "পাতা": "أوراق", "আলু": "بطاطس", "শসা": "خيار",
      apple: "تفاح", pear: "كمثرى", "bamboo leaves": "أوراق الخيزران", banana: "موز", "boiled egg": "بيض مسلوق",
      "sweet potato": "بطاطا حلوة", carrot: "جزر", carrots: "جزر", "pumpkin seeds": "بذور اليقطين",
      papaya: "بابايا", almonds: "لوز", "leafy greens": "خضروات ورقية", lettuce: "خس", cactus: "صبار",
      egg: "بيض", eggs: "بيض", beetroot: "شمندر", beetroots: "شمندر", leaf: "ورقة", leaves: "أوراق",
      potato: "بطاطس", cucumber: "خيار", kosa: "كوسا", "আম": "مانجو", mango: "مانجو", mangoes: "مانجو"
    }
  },
  hi: {
    brand: "FEEDING ROUTINE", brandSub: "KUWAIT ZOO ANIMALS", eyebrow: "पशु देखभाल · साप्ताहिक योजनाकार",
    pageTitle: "भोजन दिनचर्या", subtitle: "हर दिन का भोजन और मात्रा एक ही जगह व्यवस्थित रखें।",
    weeklySummary: "साप्ताहिक सारांश", animalEntries: "साप्ताहिक पशु प्रविष्टियाँ", foodItems: "खाद्य सामग्री", weeklyRoutine: "साप्ताहिक दिनचर्या", daysUnit: "दिन", language: "भाषा",
    plannerTitle: "साप्ताहिक भोजन योजना", plannerHint: "पशु और भोजन की मात्रा देखने के लिए भोजन का समय और दिन चुनें", morning: "सुबह", afternoon: "दोपहर", feedingTime: "भोजन का समय", addAnimal: "पशु जोड़ें",
    daysOfWeek: "सप्ताह के दिन", animals: "पशु", animal: "पशु", dailyLimit: "दैनिक सीमा", dailyLimitSummary: "हर पशु की अपनी दैनिक सीमा है।", grams: "ग्रा",
    storageLabel: "साझा डेटाबेस:", syncLoading: "साझा भोजन योजना से जुड़ रहे हैं…", syncReady: "लाइव साझा योजना। बदलाव सभी डिवाइस पर सिंक होंगे।",
    syncDemo: "Firebase कॉन्फ़िगर नहीं है। साझा डेटा और एडमिन पहुँच के लिए प्रोजेक्ट सेटिंग जोड़ें।",
    syncError: "साझा डेटाबेस से कनेक्ट नहीं हो सका। Firebase सेटअप जाँचें और फिर प्रयास करें।",
    vetNote: "पशुओं की मात्रा बदलने से पहले जिम्मेदार पशु चिकित्सक से सलाह लें।",
    animalNameLabel: "पशु का नाम", animalPlaceholder: "उदा. लेमूर", dailyLimitLabel: "दैनिक भोजन सीमा (ग्राम)",
    limitPlaceholder: "उदा. 700", limitHint: "इस पशु के लिए निर्धारित कुल दैनिक सीमा।", addItem: "सामग्री जोड़ें",
    cancel: "रद्द करें", save: "सहेजें", close: "बंद करें", adminLogin: "एडमिन लॉगिन",
    loginHint: "इस ऐप के लिए कॉन्फ़िगर किए गए एडमिन खाते से साइन इन करें।", email: "ईमेल", password: "पासवर्ड",
    rememberLogin: "इस डिवाइस पर मुझे साइन इन रखें",
    showPassword: "पासवर्ड दिखाएँ", hidePassword: "पासवर्ड छिपाएँ",
    signIn: "साइन इन", signOut: "साइन आउट", edit: "बदलें", delete: "हटाएँ", noRoutine: "इस दिन के लिए अभी कोई दिनचर्या नहीं है।",
    addFood: "खाद्य सामग्री जोड़ें", foodName: "खाने का नाम", quantity: "मात्रा", unit: "इकाई", removeItem: "सामग्री हटाएँ",
    pieces: "पीस", routineFor: "का भोजन", morningRoutine: "सुबह की भोजन दिनचर्या", afternoonRoutine: "दोपहर की भोजन दिनचर्या", limitLabel: "सीमा", emptyFood: "अभी कोई खाद्य सामग्री नहीं जोड़ी गई है।",
    addTitle: "पशु जोड़ें", editTitle: "दिनचर्या बदलें", createFor: "इस दिन की भोजन योजना बनाएँ:", editFor: "इस दिन की भोजन योजना:",
    deleteConfirm: "की भोजन दिनचर्या हटाएँ:", saveError: "साझा डेटाबेस में बदलाव सहेजे नहीं जा सके।",
    invalidAnimal: "पशु का नाम और सही दैनिक सीमा दर्ज करें।", invalidFood: "हर खाद्य सामग्री का सही नाम और मात्रा दर्ज करें।",
    saved: "दिनचर्या अपडेट हुई।", added: "पशु जोड़ा गया।", deleted: "दिनचर्या हटाई गई।", loginError: "एडमिन लॉगिन विफल। ईमेल और पासवर्ड जाँचें।",
    notifications: "सूचनाएँ", noNotifications: "हाल में कोई बदलाव नहीं।", notificationAdded: "जोड़ा गया", notificationUpdated: "अपडेट किया गया", notificationDeleted: "हटाया गया",
    unauthorized: "इस खाते को एडमिन की अनुमति नहीं है।", firebaseError: "Firebase शुरू नहीं हो सका। ऐप कॉन्फ़िगरेशन जाँचें।",
    translationError: "कुछ नामों का अनुवाद नहीं हो सका। मुफ़्त अनुवाद सेवा अनुपलब्ध हो सकती है या उसकी सीमा पूरी हो सकती है।",
    dayNames: ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार", "रविवार"],
    dayShort: ["सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि", "रवि"],
    animalNames: {
      "red panda": "लाल पांडा", capuchin: "कैपुचिन बंदर", meerkat: "मीरकैट", macaw: "मकाव",
      tortoise: "कछुआ", lemur: "लीमर", chimpanzee: "चिंपैंज़ी", squirrel: "गिलहरी",
      baboon: "बबून", "baboon(small)": "छोटा बबून", "baboon (small)": "छोटा बबून", vervet: "वर्वेट बंदर"
    },
    foodNames: {
      "আপেল": "सेब", "নাশপাতি": "नाशपाती", "বাঁশপাতা": "बाँस के पत्ते", "কলা": "केला", "সেদ্ধ ডিম": "उबला अंडा", "মিষ্টি আলু": "शकरकंद", "গাজর": "गाजर", "কুমড়ার বিচি": "कद्दू के बीज", "পেঁপে": "पपीता", "কাঠবাদাম": "बादाम", "শাকপাতা": "हरी पत्तेदार सब्ज़ियाँ", "লেটুস পাতা": "सलाद पत्ता", "ক্যাকটাস": "कैक्टस", "ডিম": "अंडा", "বিটরুট": "चुकंदर", "পাতা": "पत्ते", "আলু": "आलू", "শসা": "खीरा",
      apple: "सेब", pear: "नाशपाती", "bamboo leaves": "बाँस के पत्ते", banana: "केला", "boiled egg": "उबला अंडा",
      "sweet potato": "शकरकंद", carrot: "गाजर", carrots: "गाजर", "pumpkin seeds": "कद्दू के बीज",
      papaya: "पपीता", almonds: "बादाम", "leafy greens": "हरी पत्तेदार सब्ज़ियाँ", lettuce: "सलाद पत्ता",
      cactus: "कैक्टस", egg: "अंडा", eggs: "अंडे", beetroot: "चुकंदर", beetroots: "चुकंदर",
      leaf: "पत्ता", leaves: "पत्ते", potato: "आलू", cucumber: "खीरा", kosa: "कोसा",
      "আম": "आम", mango: "आम", mangoes: "आम"
    }
  }
};

const DAYS = [
  { index: 0 }, { index: 1 }, { index: 2 }, { index: 3 }, { index: 4 }, { index: 5 }, { index: 6 }
];
const normalizeTerm = value => String(value).trim().toLowerCase().replace(/\s+/g, " ");
const sourceLanguage = value => {
  if (/[\u0980-\u09ff]/u.test(value)) return "bn";
  if (/[\u0600-\u06ff]/u.test(value)) return "ar";
  if (/[\u0900-\u097f]/u.test(value)) return "hi";
  return "en";
};
const localizedTerms = Object.fromEntries(Object.entries(languages).map(([code, messages]) => [
  code,
  Object.fromEntries(["animalNames", "foodNames"].map(group => [
    group,
    new Map(Object.entries(messages[group]).map(([source, translated]) => [normalizeTerm(source), translated]))
  ]))
]));
const translatedNames = new Map();
const nameTranslationCache = new Map();
const translationAttempts = new Set();
const translationKey = (target, value) => `${target}\u0000${normalizeTerm(value)}`;
const translationCacheKey = (group, value) => [...new TextEncoder().encode(`${group}\u0000${normalizeTerm(value)}`)]
  .map(byte => byte.toString(16).padStart(2, "0")).join("");
const ANIMAL_EMOJI = {
  "red panda": "🐼", "capuchin": "🐒", "meerkat": "🦦",
  "macaw": "🦜", "tortoise": "🐢", "lemur": "🐵", "chimpanzee": "🐵"
};
const firebaseConfig = {
  apiKey: "AIzaSyDeeyt836jeJYlhh_PI0zFCncduSISwt5M",
  authDomain: "animal-feeding-cc359.firebaseapp.com",
  databaseURL: "https://animal-feeding-cc359-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "animal-feeding-cc359",
  appId: "1:463633206960:web:67afcce18f2dae266b7575",
  adminEmail: "jamesmr283@gmail.com"
};
const demoSchedule = [
  { animals: [{ name: "Red Panda", limit: 800, items: [{ name: "আপেল", qty: 200, unit: "g" }, { name: "নাশপাতি", qty: 150, unit: "g" }, { name: "বাঁশপাতা", qty: 100, unit: "g" }] }] },
  { animals: [{ name: "Capuchin", limit: 650, items: [{ name: "কলা", qty: 2, unit: "pcs" }, { name: "সেদ্ধ ডিম", qty: 1, unit: "pcs" }, { name: "মিষ্টি আলু", qty: 150, unit: "g" }] }] },
  { animals: [{ name: "Meerkat", limit: 500, items: [{ name: "সেদ্ধ ডিম", qty: 2, unit: "pcs" }, { name: "গাজর", qty: 100, unit: "g" }, { name: "কুমড়ার বিচি", qty: 20, unit: "g" }] }] },
  { animals: [{ name: "Macaw", limit: 400, items: [{ name: "পেঁপে", qty: 120, unit: "g" }, { name: "কাঠবাদাম", qty: 5, unit: "pcs" }, { name: "শাকপাতা", qty: 80, unit: "g" }] }] },
  { animals: [{ name: "Tortoise", limit: 700, items: [{ name: "লেটুস পাতা", qty: 200, unit: "g" }, { name: "ক্যাকটাস", qty: 150, unit: "g" }, { name: "গাজর", qty: 100, unit: "g" }] }] },
  { animals: [{ name: "Lemur", limit: 700, items: [{ name: "ডিম", qty: 5, unit: "pcs" }, { name: "বিটরুট", qty: 100, unit: "g" }, { name: "পাতা", qty: 100, unit: "g" }, { name: "আলু", qty: 100, unit: "g" }] }] },
  { animals: [{ name: "Chimpanzee", limit: 1200, items: [{ name: "কলা", qty: 2, unit: "pcs" }, { name: "পেঁপে", qty: 200, unit: "g" }, { name: "পাতা", qty: 150, unit: "g" }, { name: "শসা", qty: 100, unit: "g" }] }] }
];
const clone = value => JSON.parse(JSON.stringify(value));
const newId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const makeSchedule = () => demoSchedule.map((day, dayIndex) => ({
  id: `demo-day-${dayIndex}`,
  animals: day.animals.map((animal, animalIndex) => ({
    id: `demo-animal-${dayIndex}-${animalIndex}`,
    name: animal.name,
    limit: animal.limit,
    items: animal.items.map((item, itemIndex) => ({ ...item, id: `demo-food-${dayIndex}-${animalIndex}-${itemIndex}` }))
  }))
}));
const makeSchedules = () => {
  const morning = makeSchedule();
  return { morning, afternoon: clone(morning) };
};
const isValidSchedule = value => Array.isArray(value) && value.length === 7 &&
  value.every(day => day && Array.isArray(day.animals) &&
    day.animals.every(animal => animal && typeof animal.name === "string" && Array.isArray(animal.items)));
const isValidSchedules = value => isValidSchedule(value) ||
  Boolean(value && isValidSchedule(value.morning) && isValidSchedule(value.afternoon));
const normalizeSchedules = value => isValidSchedule(value)
  ? { morning: value, afternoon: clone(value) }
  : { morning: value.morning, afternoon: value.afternoon };
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

let language = "en";
try {
  language = localStorage.getItem("animal-feeding-language") || "en";
} catch (error) {
  console.error("Could not read the saved language preference:", error);
}
if (!languages[language]) language = "en";
let schedules = makeSchedules();
let selectedMeal = "morning";
let schedule = schedules[selectedMeal];
let lastSyncedSchedule = clone(schedules);
let selectedDay = (new Date().getDay() + 6) % 7;
let editingAnimalId = null;
let toastTimeout;
let isAdmin = false;
let isSaving = false;
let databaseReady = false;
let scheduleRef = null;
let databaseRootRef = null;
let translationCacheRef = null;
let scheduleEventsRef = null;
let cloudUpdate = null;
let cloudPush = null;
let translationCacheReady = Promise.resolve();
let notificationEvents = [];
let knownNotificationIds = new Set();
let hasLoadedNotifications = false;
let lastNotificationTimestamp = 0;
let lastNotificationsReadAt = 0;
let auth = null;
let signIn = null;
let signOut = null;
let setAuthPersistence = null;
let localAuthPersistence = null;
let sessionAuthPersistence = null;

const $ = id => document.getElementById(id);
const weekStrip = $("weekStrip");
const mealSwitch = $("mealSwitch");
const animalList = $("animalList");
const dialog = $("animalDialog");
const loginDialog = $("loginDialog");
const foodRows = $("foodRows");
const animalForm = $("animalForm");
const passwordInput = $("adminPassword");
const passwordToggle = $("togglePassword");
const languageSelect = $("languageSelect");
const notificationButton = $("notificationButton");
const notificationPanel = $("notificationPanel");
const notificationList = $("notificationList");
const t = key => languages[language][key];
const locale = () => ({ en: "en-US", ar: "ar-u-nu-arab", bn: "bn-BD", hi: "hi-IN-u-nu-deva" })[language];
const formatNumber = number => new Intl.NumberFormat(locale()).format(number);
const currentDay = () => (new Date().getDay() + 6) % 7;
const dayName = index => languages[language].dayNames[index];
const animalCountLabel = count => count === 1 ? languages[language].animal : languages[language].animals;
try {
  lastNotificationsReadAt = Number(localStorage.getItem("animal-feeding-notifications-read-at")) || 0;
} catch (error) {
  console.error("Could not read the notification read state:", error);
}
const localizedTerm = (group, value, translations = {}) =>
  localizedTerms[language][group].get(normalizeTerm(value)) || translations?.[language] ||
  nameTranslationCache.get(translationCacheKey(group, value))?.translations?.[language] ||
  translatedNames.get(translationKey(language, value)) || value;

function loadNameTranslationCache(value) {
  nameTranslationCache.clear();
  if (!value || typeof value !== "object") return;
  for (const [key, entry] of Object.entries(value)) {
    if (!entry || !["animalNames", "foodNames"].includes(entry.group) ||
        typeof entry.source !== "string" || !entry.translations || typeof entry.translations !== "object") continue;
    const translations = Object.fromEntries(Object.entries(entry.translations).filter(([target, translation]) =>
      languages[target] && typeof translation === "string" && translation.trim()));
    nameTranslationCache.set(key, { ...entry, translations });
    for (const [target, translation] of Object.entries(translations)) {
      translatedNames.set(translationKey(target, entry.source), translation);
    }
  }
}

function renderNotifications() {
  const unreadCount = notificationEvents.filter(event => event.createdAt > lastNotificationsReadAt).length;
  const badge = $("notificationBadge");
  badge.hidden = unreadCount === 0;
  badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
  notificationButton.setAttribute("aria-expanded", String(!notificationPanel.hidden));
  const recentEvents = [...notificationEvents].sort((left, right) => right.createdAt - left.createdAt).slice(0, 50);
  if (!recentEvents.length) {
    notificationList.innerHTML = `<p class="notification-empty">${t("noNotifications")}</p>`;
    return;
  }
  notificationList.innerHTML = `<div class="notification-list">${recentEvents.map(event => {
    const action = t(`notification${event.type[0].toUpperCase()}${event.type.slice(1)}`);
    const animalName = localizedTerm("animalNames", event.name);
    const message = `${action}: ${animalName} · ${dayName(event.day)} · ${t(event.meal)}`;
    const timestamp = new Intl.DateTimeFormat(locale(), { dateStyle: "short", timeStyle: "short" }).format(event.createdAt);
    return `<article class="notification-item${event.createdAt > lastNotificationsReadAt ? " unread" : ""}">
      <p class="notification-message">${escapeHtml(message)}</p>
      <time class="notification-time" datetime="${new Date(event.createdAt).toISOString()}">${escapeHtml(timestamp)}</time>
    </article>`;
  }).join("")}</div>`;
}

function markNotificationsRead() {
  lastNotificationsReadAt = Math.max(lastNotificationsReadAt, ...notificationEvents.map(event => event.createdAt), 0);
  try {
    localStorage.setItem("animal-feeding-notifications-read-at", String(lastNotificationsReadAt));
  } catch (error) {
    console.error("Could not save the notification read state:", error);
  }
  renderNotifications();
}

function updateEditorName(input, group) {
  const sourceName = input.dataset.sourceName || "";
  const previousDisplay = input.dataset.displayName ?? sourceName;
  if (input.value !== previousDisplay) return;
  const displayName = localizedTerm(group, sourceName, JSON.parse(input.dataset.translations || "{}"));
  input.value = displayName;
  input.dataset.displayName = displayName;
}

function refreshEditorNames() {
  if (!dialog.open) return;
  updateEditorName($("animalName"), "animalNames");
  foodRows.querySelectorAll(".food-name").forEach(input => updateEditorName(input, "foodNames"));
}

function editorNameValue(input) {
  return input.value === input.dataset.displayName ? input.dataset.sourceName : input.value.trim();
}

function editorNameTranslations(input) {
  return input.value === input.dataset.displayName ? JSON.parse(input.dataset.translations || "{}") : {};
}

function setPasswordVisibility(isVisible) {
  passwordInput.type = isVisible ? "text" : "password";
  passwordToggle.setAttribute("aria-label", t(isVisible ? "hidePassword" : "showPassword"));
  passwordToggle.querySelector(".eye-open").hidden = isVisible;
  passwordToggle.querySelector(".eye-closed").hidden = !isVisible;
}

async function offerBrowserPasswordSave() {
  if (!("PasswordCredential" in window) || !navigator.credentials?.store) return;
  try {
    await navigator.credentials.store(new window.PasswordCredential($("loginForm")));
  } catch (error) {
    console.warn("The browser could not offer to save this sign-in:", error);
  }
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2800);
}

function setSyncMessage(key, isError = false) {
  const note = $("syncNote");
  note.classList.toggle("sync-status", true);
  note.classList.toggle("error", isError);
  note.classList.toggle("connected", key === "syncReady");
  $("syncMessage").textContent = t(key);
}

function updatePermissions() {
  $("addAnimalButton").hidden = !isAdmin;
  $("addAnimalMobile").hidden = !isAdmin;
  $("authButton").textContent = isAdmin ? t("signOut") : t("adminLogin");
  $("authButton").disabled = !databaseReady;
  render();
}

function setLanguage(nextLanguage) {
  if (!languages[nextLanguage]) return;
  language = nextLanguage;
  try {
    localStorage.setItem("animal-feeding-language", language);
  } catch (error) {
    console.error("Could not save the language preference:", error);
  }
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  languageSelect.value = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  $("weekStat").textContent = `${formatNumber(7)} ${t("daysUnit")}`;
  $("dateLabel").textContent = new Intl.DateTimeFormat(locale(), { day: "numeric", month: "long", year: "numeric" }).format(new Date());
  document.title = `${t("brand")} - ${t("brandSub")}`;
  $("languageSelect").setAttribute("aria-label", t("language"));
  if (dialog.open) {
    const animal = editingAnimalId && schedule[selectedDay].animals.find(item => item.id === editingAnimalId);
    $("dialogTitle").textContent = animal ? t("editTitle") : t("addTitle");
    $("dialogSubtitle").textContent = `${animal ? t("editFor") : t("createFor")} ${dayName(selectedDay)}`;
    refreshEditorNames();
    foodRows.querySelectorAll(".food-row").forEach(row => {
      const name = row.querySelector(".food-name");
      const quantity = row.querySelector(".food-qty-input");
      name.placeholder = t("foodName");
      name.setAttribute("aria-label", t("foodName"));
      quantity.placeholder = t("quantity");
      quantity.setAttribute("aria-label", t("quantity"));
      row.querySelector(".food-unit").setAttribute("aria-label", t("unit"));
      row.querySelector(".food-unit").options[0].textContent = t("grams");
      row.querySelector(".food-unit").options[1].textContent = t("pieces");
      row.querySelector(".food-remove").setAttribute("aria-label", t("removeItem"));
    });
  }
  $("closeDialogButton").setAttribute("aria-label", t("close"));
  $("closeLoginButton").setAttribute("aria-label", t("close"));
  passwordToggle.setAttribute("aria-label", t(passwordInput.type === "password" ? "showPassword" : "hidePassword"));
  updatePermissions();
  setSyncMessage(databaseReady ? "syncReady" : "syncDemo", !databaseReady);
  renderNotifications();
}

function render() {
  const messages = languages[language];
  void requestNameTranslations();
  mealSwitch.querySelectorAll("[data-meal]").forEach(button => {
    const active = button.dataset.meal === selectedMeal;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  weekStrip.innerHTML = DAYS.map((day, index) => {
    const isToday = index === currentDay();
    return `<button class="day-button${index === selectedDay ? " active" : ""}${isToday ? " today" : ""}" type="button" role="tab" aria-selected="${index === selectedDay}" data-day="${index}">
      <span class="day-short">${messages.dayShort[index]}</span><span class="day-count">${formatNumber(schedule[index].animals.length)} ${animalCountLabel(schedule[index].animals.length)}</span>
    </button>`;
  }).join("");

  const allAnimals = schedule.flatMap(day => day.animals);
  const allFoods = new Set(allAnimals.flatMap(animal => animal.items.map(item => item.name.trim().toLocaleLowerCase()).filter(Boolean)));
  $("animalStat").textContent = formatNumber(allAnimals.length);
  $("foodStat").textContent = formatNumber(allFoods.size);

  const animals = schedule[selectedDay].animals;
  $("selectedDayTitle").textContent = `${dayName(selectedDay)} · ${formatNumber(animals.length)} ${animalCountLabel(animals.length)}`;
  $("dayTotal").textContent = animals.length ? messages.dailyLimitSummary : "";
  if (!animals.length) {
    animalList.innerHTML = `<div class="empty-state"><span aria-hidden="true">🪹</span><p>${t("noRoutine")}</p>${isAdmin ? `<button class="button primary" type="button" data-action="add">＋ ${t("addAnimal")}</button>` : ""}</div>`;
    return;
  }
  animalList.innerHTML = animals.map(animal => {
    const emoji = ANIMAL_EMOJI[animal.name.toLocaleLowerCase()] || "🐾";
    const foods = animal.items.length
      ? `<div class="food-list">${animal.items.map(item => {
          const foodName = localizedTerm("foodNames", item.name, item.translations);
          return `<span class="food-chip"><span class="food-name">${escapeHtml(foodName)}</span><span class="food-qty">${formatNumber(item.qty)} ${item.unit === "g" ? messages.grams : messages.pieces}</span></span>`;
        }).join("")}</div>`
      : `<div class="empty-food">${t("emptyFood")}</div>`;
    return `<article class="animal-card">
      <div class="animal-top">
        <div class="animal-name-wrap"><div class="animal-avatar" aria-hidden="true">${emoji}</div>
          <div><h4 class="animal-name">${escapeHtml(localizedTerm("animalNames", animal.name, animal.translations))}</h4><div class="animal-meta">${dayName(selectedDay)} ${t(`${selectedMeal}Routine`)}</div></div>
        </div>
        <div class="animal-name-wrap"><span class="animal-limit">${t("limitLabel")} ${formatNumber(animal.limit)} ${messages.grams}</span>
          ${isAdmin ? `<div class="card-actions">
            <button class="icon-button" type="button" data-action="edit" data-id="${escapeHtml(animal.id)}" aria-label="${escapeHtml(animal.name)} — ${t("edit")}">✎</button>
            <button class="icon-button delete" type="button" data-action="delete" data-id="${escapeHtml(animal.id)}" aria-label="${escapeHtml(animal.name)} — ${t("delete")}">×</button>
          </div>` : ""}
        </div>
      </div>${foods}</article>`;
  }).join("");
}

async function requestNameTranslations() {
  const target = language;
  if (databaseReady) await translationCacheReady;
  const missingByKey = new Map();
  const groups = localizedTerms[target];
  const addMissing = (group, name, translations) => {
    const cleanName = name.trim();
    if (!cleanName || translations?.[target] || sourceLanguage(cleanName) === target ||
        groups[group].has(normalizeTerm(cleanName)) ||
        nameTranslationCache.get(translationCacheKey(group, cleanName))?.translations?.[target]) return;
    const attemptKey = `${target}\u0000${translationCacheKey(group, cleanName)}`;
    if (translatedNames.has(translationKey(target, cleanName)) || translationAttempts.has(attemptKey)) return;
    translationAttempts.add(attemptKey);
    missingByKey.set(translationCacheKey(group, cleanName), { group, name: cleanName });
  };
  for (const day of schedule) {
    for (const animal of day.animals) {
      addMissing("animalNames", animal.name || "", animal.translations);
      for (const item of animal.items) {
        addMissing("foodNames", item.name || "", item.translations);
      }
    }
  }
  if (!missingByKey.size) return;

  try {
    const missing = [...missingByKey.values()];
    const names = [...new Set(missing.map(entry => entry.name))];
    const translatedByName = new Map();
    for (let offset = 0; offset < names.length; offset += 5) {
      const texts = names.slice(offset, offset + 5);
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, texts })
      });
      if (!response.ok) throw new Error(`Translation API returned ${response.status}`);
      const result = await response.json();
      if (!Array.isArray(result.translations) || result.translations.length !== texts.length ||
          result.translations.some(text => typeof text !== "string" || !text.trim())) {
        throw new Error("Translation API returned an invalid response");
      }
      texts.forEach((text, index) => {
        translatedNames.set(translationKey(target, text), result.translations[index]);
        translatedByName.set(text, result.translations[index]);
      });
    }
    const cacheUpdates = {};
    for (const [key, entry] of missingByKey) {
      const previous = nameTranslationCache.get(key);
      const translations = { ...previous?.translations, [target]: translatedByName.get(entry.name) };
      nameTranslationCache.set(key, { source: entry.name, group: entry.group, translations });
      cacheUpdates[key] = { source: entry.name, group: entry.group, translations };
    }
    if (isAdmin && translationCacheRef && cloudUpdate) {
      await cloudUpdate(translationCacheRef, cacheUpdates);
    }
    refreshEditorNames();
    if (language === target) render();
  } catch (error) {
    for (const entry of missingByKey.values()) {
      translationAttempts.delete(`${target}\u0000${translationCacheKey(entry.group, entry.name)}`);
    }
    console.error("Could not translate animal and food names:", error);
    showToast(languages[target].translationError);
  }
}

async function translateNamesForStorage(entries) {
  if (databaseReady) await translationCacheReady;
  const targets = Object.keys(languages);
  const results = entries.map(entry => ({ translations: { ...entry.translations } }));
  const pending = [];
  const missingTargets = new Set();

  entries.forEach((entry, index) => {
    const name = entry.name.trim();
    const cached = nameTranslationCache.get(translationCacheKey(entry.group, name))?.translations || {};
    for (const target of targets) {
      const known = localizedTerms[target][entry.group].get(normalizeTerm(name));
      if (known) {
        results[index].translations[target] = known;
        continue;
      }
      if (typeof results[index].translations[target] === "string" && results[index].translations[target].trim()) continue;
      if (sourceLanguage(name) === target) {
        results[index].translations[target] = name;
        continue;
      }
      const cachedTranslation = cached[target] || translatedNames.get(translationKey(target, name));
      if (cachedTranslation) {
        results[index].translations[target] = cachedTranslation;
        continue;
      }
      pending.push({ index, target, name });
      missingTargets.add(target);
    }
  });

  if (pending.length) {
    const names = [...new Set(pending.map(entry => entry.name))];
    const translationsByName = new Map(names.map(name => [name, {}]));
    for (let offset = 0; offset < names.length; offset += 5) {
      const texts = names.slice(offset, offset + 5);
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targets: [...missingTargets], texts })
      });
      if (!response.ok) throw new Error(`Translation API returned ${response.status}`);
      const result = await response.json();
      for (const target of missingTargets) {
        const translations = result.translationsByTarget?.[target];
        if (!Array.isArray(translations) || translations.length !== texts.length ||
            translations.some(text => typeof text !== "string" || !text.trim())) {
          throw new Error(`Translation API returned invalid ${target} translations`);
        }
        texts.forEach((name, index) => {
          translationsByName.get(name)[target] = translations[index];
        });
      }
    }

    for (const entry of pending) {
      results[entry.index].translations[entry.target] = translationsByName.get(entry.name)[entry.target];
    }
  }

  const cacheUpdates = {};
  entries.forEach((entry, index) => {
    const name = entry.name.trim();
    const key = translationCacheKey(entry.group, name);
    const translations = results[index].translations;
    nameTranslationCache.set(key, { source: name, group: entry.group, translations });
    cacheUpdates[key] = { source: name, group: entry.group, translations };
    for (const [target, translation] of Object.entries(translations)) {
      translatedNames.set(translationKey(target, name), translation);
    }
  });
  if (databaseReady && translationCacheRef && cloudUpdate) {
    await cloudUpdate(translationCacheRef, cacheUpdates);
  }
  return results.map(result => result.translations);
}

function addFoodRow(item = {}) {
  const row = document.createElement("div");
  row.className = "food-row";
  row.innerHTML = `<input class="input food-name" maxlength="60" placeholder="${t("foodName")}" aria-label="${t("foodName")}" value="${escapeHtml(item.name || "")}">
    <input class="input food-qty-input" type="number" min="0.01" max="100000" step="any" placeholder="${t("quantity")}" aria-label="${t("quantity")}" value="${item.qty ?? ""}">
    <select class="input food-unit" aria-label="${t("unit")}"><option value="g">${t("grams")}</option><option value="pcs">${t("pieces")}</option></select>
    <button class="food-remove" type="button" aria-label="${t("removeItem")}">×</button>`;
  const foodName = row.querySelector(".food-name");
  foodName.dataset.sourceName = item.name || "";
  foodName.dataset.displayName = item.name || "";
  foodName.dataset.translations = JSON.stringify(item.translations || {});
  updateEditorName(foodName, "foodNames");
  row.querySelector(".food-unit").value = item.unit === "pcs" ? "pcs" : "g";
  foodRows.append(row);
}

function openEditor(animal = null) {
  if (!isAdmin) return;
  editingAnimalId = animal?.id || null;
  $("dialogTitle").textContent = animal ? t("editTitle") : t("addTitle");
  $("dialogSubtitle").textContent = `${animal ? t("editFor") : t("createFor")} ${dayName(selectedDay)}`;
  const animalName = $("animalName");
  animalName.dataset.sourceName = animal?.name || "";
  animalName.dataset.displayName = animal?.name || "";
  animalName.dataset.translations = JSON.stringify(animal?.translations || {});
  animalName.value = animal?.name || "";
  updateEditorName(animalName, "animalNames");
  $("dailyLimit").value = animal?.limit ?? "";
  foodRows.replaceChildren();
  (animal?.items?.length ? animal.items : [{}]).forEach(addFoodRow);
  dialog.showModal();
  $("animalName").focus();
}

async function saveSchedule(message, change) {
  if (!isAdmin || !scheduleRef || !databaseRootRef || !scheduleEventsRef || !cloudUpdate || !cloudPush) return;
  try {
    schedules[selectedMeal] = schedule;
    const eventRef = cloudPush(scheduleEventsRef);
    const event = {
      type: change.type,
      name: change.name,
      day: change.day,
      meal: change.meal,
      createdAt: Date.now()
    };
    const updates = { feedingSchedule: schedules, [`scheduleEvents/${eventRef.key}`]: event };
    const nextEvents = [...notificationEvents, { id: eventRef.key, ...event }]
      .sort((left, right) => left.createdAt - right.createdAt);
    nextEvents.slice(0, -50).forEach(oldEvent => {
      updates[`scheduleEvents/${oldEvent.id}`] = null;
    });
    await cloudUpdate(databaseRootRef, updates);
    lastSyncedSchedule = clone(schedules);
    render();
    showToast(message);
  } catch (error) {
    console.error("Could not save the shared feeding plan:", error);
    schedules = clone(lastSyncedSchedule);
    schedule = schedules[selectedMeal];
    render();
    showToast(t("saveError"));
  }
}

mealSwitch.addEventListener("click", event => {
  const button = event.target.closest("[data-meal]");
  if (!button || !schedules[button.dataset.meal]) return;
  selectedMeal = button.dataset.meal;
  schedule = schedules[selectedMeal];
  render();
});
weekStrip.addEventListener("click", event => {
  const button = event.target.closest("[data-day]");
  if (!button) return;
  selectedDay = Number(button.dataset.day);
  render();
});
languageSelect.addEventListener("change", event => setLanguage(event.target.value));
notificationButton.addEventListener("click", () => {
  notificationPanel.hidden = !notificationPanel.hidden;
  if (!notificationPanel.hidden) markNotificationsRead();
  else renderNotifications();
});
document.addEventListener("click", event => {
  if (!event.target.closest(".notifications-wrap") && !notificationPanel.hidden) {
    notificationPanel.hidden = true;
    renderNotifications();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !notificationPanel.hidden) {
    notificationPanel.hidden = true;
    renderNotifications();
  }
});
$("addAnimalButton").addEventListener("click", () => openEditor());
$("addAnimalMobile").addEventListener("click", () => openEditor());
animalList.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  if (button.dataset.action === "add") return openEditor();
  if (!isAdmin) return;
  const animal = schedule[selectedDay].animals.find(item => item.id === button.dataset.id);
  if (button.dataset.action === "edit" && animal) return openEditor(animal);
  if (button.dataset.action === "delete" && animal && window.confirm(`${t("deleteConfirm")} “${animal.name}” — ${dayName(selectedDay)}?`)) {
    schedule[selectedDay].animals = schedule[selectedDay].animals.filter(item => item.id !== animal.id);
    void saveSchedule(t("deleted"), {
      type: "deleted", name: animal.name, day: selectedDay, meal: selectedMeal
    });
  }
});
$("addFoodButton").addEventListener("click", () => addFoodRow());
foodRows.addEventListener("click", event => {
  if (event.target.matches(".food-remove")) {
    event.target.closest(".food-row").remove();
    if (!foodRows.children.length) addFoodRow();
  }
});
$("closeDialogButton").addEventListener("click", () => dialog.close());
$("cancelDialogButton").addEventListener("click", () => dialog.close());
$("closeLoginButton").addEventListener("click", () => {
  setPasswordVisibility(false);
  loginDialog.close();
});
$("cancelLoginButton").addEventListener("click", () => {
  setPasswordVisibility(false);
  loginDialog.close();
});
passwordToggle.addEventListener("click", () => setPasswordVisibility(passwordInput.type === "password"));
animalForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!isAdmin || isSaving || !animalForm.reportValidity()) return;
  const animalNameInput = $("animalName");
  const name = editorNameValue(animalNameInput);
  const limit = Number($("dailyLimit").value);
  const rows = [...foodRows.querySelectorAll(".food-row")];
  const items = rows.map(row => {
    const nameInput = row.querySelector(".food-name");
    return {
      id: newId(),
      name: editorNameValue(nameInput),
      translations: editorNameTranslations(nameInput),
      qty: Number(row.querySelector(".food-qty-input").value),
      unit: row.querySelector(".food-unit").value
    };
  }).filter(item => item.name && Number.isFinite(item.qty) && item.qty > 0);
  if (!name || !Number.isInteger(limit) || limit < 1) {
    showToast(t("invalidAnimal"));
    return;
  }
  if (rows.some(row => {
    const foodName = row.querySelector(".food-name").value.trim();
    const quantity = row.querySelector(".food-qty-input").value;
    return (foodName && (!quantity || Number(quantity) <= 0)) || (!foodName && quantity);
  })) {
    showToast(t("invalidFood"));
    return;
  }
  isSaving = true;
  $("saveButton").disabled = true;
  try {
    const translations = await translateNamesForStorage([
      { name, group: "animalNames", translations: editorNameTranslations(animalNameInput) },
      ...items.map(item => ({ name: item.name, group: "foodNames", translations: item.translations }))
    ]);
    const animalTranslations = translations[0];
    items.forEach((item, index) => {
      item.translations = translations[index + 1];
    });
    const wasEditing = Boolean(editingAnimalId);
    const dayAnimals = schedule[selectedDay].animals;
    if (editingAnimalId) {
      const index = dayAnimals.findIndex(animal => animal.id === editingAnimalId);
      if (index !== -1) dayAnimals[index] = { ...dayAnimals[index], name, translations: animalTranslations, limit, items };
    } else {
      dayAnimals.push({ id: newId(), name, translations: animalTranslations, limit, items });
    }
    dialog.close();
    await saveSchedule(wasEditing ? t("saved") : t("added"), {
      type: wasEditing ? "updated" : "added", name, day: selectedDay, meal: selectedMeal
    });
  } catch (error) {
    console.error("Could not translate names before saving:", error);
    showToast(t("translationError"));
  } finally {
    isSaving = false;
    $("saveButton").disabled = false;
  }
});

$("authButton").addEventListener("click", async () => {
  if (isAdmin) {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Could not sign out the admin:", error);
      showToast(t("syncError"));
    }
    return;
  }
  if (databaseReady) {
    $("adminEmail").value = firebaseConfig.adminEmail;
    loginDialog.showModal();
  }
});
$("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!databaseReady) return;
  try {
    await setAuthPersistence(
      auth,
      $("rememberLogin").checked ? localAuthPersistence : sessionAuthPersistence
    );
    await signIn(auth, $("adminEmail").value.trim(), $("adminPassword").value);
    await offerBrowserPasswordSave();
    loginDialog.close();
    $("loginForm").reset();
    $("adminEmail").value = firebaseConfig.adminEmail;
    setPasswordVisibility(false);
  } catch (error) {
    console.error("Admin sign-in failed:", error);
    showToast(t("loginError"));
  }
});

async function connectFirebase() {
  const requiredConfig = ["apiKey", "authDomain", "databaseURL", "projectId", "appId", "adminEmail"];
  if (!requiredConfig.every(key => firebaseConfig[key])) {
    setSyncMessage("syncDemo", true);
    updatePermissions();
    return;
  }
  try {
    const [appSdk, databaseSdk, authSdk] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js"),
      import("https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js")
    ]);
    const app = appSdk.initializeApp({
      apiKey: firebaseConfig.apiKey,
      authDomain: firebaseConfig.authDomain,
      databaseURL: firebaseConfig.databaseURL,
      projectId: firebaseConfig.projectId,
      appId: firebaseConfig.appId
    });
    const database = databaseSdk.getDatabase(app);
    auth = authSdk.getAuth(app);
    signIn = authSdk.signInWithEmailAndPassword;
    signOut = authSdk.signOut;
    setAuthPersistence = authSdk.setPersistence;
    localAuthPersistence = authSdk.browserLocalPersistence;
    sessionAuthPersistence = authSdk.browserSessionPersistence;
    databaseRootRef = databaseSdk.ref(database);
    scheduleRef = databaseSdk.ref(database, "feedingSchedule");
    translationCacheRef = databaseSdk.ref(database, "nameTranslations");
    scheduleEventsRef = databaseSdk.ref(database, "scheduleEvents");
    cloudUpdate = databaseSdk.update;
    cloudPush = databaseSdk.push;
    let resolveTranslationCache;
    translationCacheReady = new Promise(resolve => {
      resolveTranslationCache = resolve;
    });
    databaseReady = true;
    setSyncMessage("syncLoading");
    updatePermissions();
    databaseSdk.onValue(translationCacheRef, snapshot => {
      loadNameTranslationCache(snapshot.val());
      resolveTranslationCache();
      render();
    }, error => {
      console.error("Could not read the saved name translations:", error);
      resolveTranslationCache();
    });
    databaseSdk.onValue(databaseSdk.query(scheduleEventsRef, databaseSdk.limitToLast(50)), snapshot => {
      const nextEvents = [];
      snapshot.forEach(child => {
        const value = child.val();
        if (!value || !["added", "updated", "deleted"].includes(value.type) ||
            typeof value.name !== "string" || value.name.length > 60 ||
            !Number.isInteger(value.day) || value.day < 0 || value.day > 6 ||
            !["morning", "afternoon"].includes(value.meal) ||
            !Number.isFinite(value.createdAt) || value.createdAt < 0 || value.createdAt >= 8640000000000000) return;
        nextEvents.push({ id: child.key, ...value });
      });
      const nextIds = new Set(nextEvents.map(event => event.id));
      if (!hasLoadedNotifications) {
        hasLoadedNotifications = true;
        lastNotificationTimestamp = Math.max(0, ...nextEvents.map(event => event.createdAt));
        if (!lastNotificationsReadAt) {
          lastNotificationsReadAt = lastNotificationTimestamp;
          try {
            localStorage.setItem("animal-feeding-notifications-read-at", String(lastNotificationsReadAt));
          } catch (error) {
            console.error("Could not save the notification read state:", error);
          }
        }
      } else {
        const incoming = nextEvents.filter(event =>
          !knownNotificationIds.has(event.id) && event.createdAt > lastNotificationTimestamp);
        if (incoming.length) {
          const newest = incoming[incoming.length - 1];
          const action = t(`notification${newest.type[0].toUpperCase()}${newest.type.slice(1)}`);
          showToast(`${action}: ${localizedTerm("animalNames", newest.name)}`);
        }
        lastNotificationTimestamp = Math.max(lastNotificationTimestamp, ...nextEvents.map(event => event.createdAt));
      }
      notificationEvents = nextEvents.sort((left, right) => right.createdAt - left.createdAt);
      knownNotificationIds = nextIds;
      renderNotifications();
    }, error => {
      console.error("Could not read schedule change notifications:", error);
    });
    authSdk.onAuthStateChanged(auth, user => {
      isAdmin = Boolean(user && user.email?.toLowerCase() === firebaseConfig.adminEmail.toLowerCase());
      if (user && !isAdmin) showToast(t("unauthorized"));
      updatePermissions();
    });
    databaseSdk.onValue(scheduleRef, snapshot => {
      const remoteSchedule = snapshot.val();
      if (remoteSchedule !== null) {
        if (!isValidSchedules(remoteSchedule)) {
          console.error("The shared feeding plan has an invalid format.");
          setSyncMessage("syncError", true);
          return;
        }
        schedules = normalizeSchedules(remoteSchedule);
      } else {
        schedules = makeSchedules();
      }
      schedule = schedules[selectedMeal];
      lastSyncedSchedule = clone(schedules);
      render();
      setSyncMessage("syncReady");
    }, error => {
      console.error("Could not read the shared feeding plan:", error);
      setSyncMessage("syncError", true);
    });
  } catch (error) {
    console.error("Could not initialize Firebase:", error);
    setSyncMessage("firebaseError", true);
    updatePermissions();
  }
}

setLanguage(language);
void connectFirebase();
