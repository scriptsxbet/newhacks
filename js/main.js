const pageLoader = document.getElementById("pageLoader");
const langLoader = document.getElementById("langLoader");
const langLoaderText = document.getElementById("langLoaderText");
const langSelect = document.getElementById("langSelect");

const translations = {
    ar: {
        badge: "SECURE SCRIPTS HUB",
        title: `اسكربتات مجانية <span class="blue-word">بالكامل</span>`,
        subtitle: "في 1xHacks ستجد جميع أدواتنا المجانية بالكامل التي تتنصت على خوادم منصات المراهنات بشكل احترافي ودقيق مما تساعدك على تحقيق الربح المستمر من هذه المنصات",
        live: "نشط الآن",
        desc1: "اسكربت مجاني بالكامل تم تطويره للتنصت على WebSocket لعبة Crash وسحب توقيت الانفجار قبل بداية الجولة وعرضه في الاسكربت  فوراً",
        desc2: "ماسح بيانات ذكي لعرض حالة المنصات والقراءات.",
        details: "تحميل الاسكربت",
        script_feature: "مميزات الاسكربت",
        soon: "قريبًا",
        footer: "© 2026 1xHacks. جميع الحقوق محفوظة.",
        loading: "جاري تغيير اللغة",

        // Demo
        watchFull: "مشاهدة الشرح كامل وتحميل الاسكربت",
        CrashFXDesc: "اسكربت مجاني بالكامل تم تطويره للتنصت على WebSocket لعبة Crash وسحب توقيت الانفجار قبل بداية الجولة وعرضه في الاسكربت  فوراً",
        soundBtn: "اضغط لتفعيل الصوت",
        freeBadge: "مجانا بالكامل",
        faqBadge: "FAQ",
        faqTitle: "الأسئلة الشائعة",
        faqSubtitle: "ستجد هنا إجابات واضحة لأكثر الأسئلة شيوعاً لمساعدتك على استخدام اسكربت CrashFX بكل سهولة.",
        faqQ1: "ما الفرق بين الباقات؟",
        faqDesc1: "في هذا الفيديو ستتعرف على الفرق بين الباقات الحالية المتاحة داخل اسكربت CrashFX لمعرفة كيف تحدد الباقة التي تناسب احتياجاتك.",
        faqQ2: "ما هو الحد الأدنى لتفعيل الاسكربت؟",
        faqDesc2: "في هذا الفيديو ستتعرف على جميع اسباب عدم تشغيل الاسكربت وكيفية حلها لتتمكن من استخدام اسكربت CrashFX.",
        faqQ3: "ماهو الحد الادنى لتشغيل الاسكربت؟",
        faqDesc3: "الحد الأدنى لتفعيل الاسكربت 30$ او ما يعادله بأي عملة اخرى، بعد شحن حسابك بالمبلغ المطلوب ستتمكن من استخدام الاسكربت وتفعيل المميزات بشكل كامل",
        faqAlert3: "تنبيه هام : اسكربت CrashFX مجاني بالكامل ولا يتطلب أي رسوم أو دفعات لصالحنا أو لصالح أي طرف آخر. أي مبلغ يتم إضافته يكون داخل حسابك الشخصي في اللعبة فقط، ولا يتم تحويله إلى أي شخص. ويظل هذا الرصيد تحت سيطرتك الكاملة، ويمكنك استخدامه في اللعب أو سحبه وفقاً لشروط ونظام اللعبة المعمول به لدى المنصة التي تستخدمها.",
        faqQ4: "كيفية تحميل الاسكربت؟",
        faqDesc4: "يمكنك تحميل الاسكربت بكل سهولة على هاتفك الأندرويد بشكل مجاني تماماً.",
        faqDownloadLink: "اضغط هنا للتحميل",

        // CrashFX
        versionLabel: "الإصدار",
        fileTypeLabel: "نوع الملف",
        videoBadge: "شرح كامل",
        videoTitle: "مشاهدة فيديو الشرح كامل",
        videoSubtitle: "شاهد طريقة تشغيل الاسكربت خطوة بخطوة قبل تحميلها.",
        downloadBadge: "تحميل مباشر",
        downloadTitle: "تحميل اسكربت CrashFX APK",
        downloadDesc: "اضغط على زر التحميل بالأسفل لتحميل ملف الاسكربت مباشرة على جهازك.",
        downloadBtn: "تحميل الاسكربت الآن",
        supportTitle: "هل تواجه مشكلة في التفعيل؟",
        supportDesc: "في حال وجود أي مشكلة في التفعيل، تواصل مع فريق الدعم مباشرة على تليجرام.",
        supportBtn: "تواصل مع الدعم",
        sideTelegram: "الإنضمام لقناة التليجرام",
        sideYoutube: "الاشتراك في قناة اليوتيوب",

        exploreTools: "استكشاف الأدوات",
        claimBonus: "احصل على المكافأة",
        statFree: "مجاني",
        statOnline: "متاح دائمًا",
        statAndroid: "أندرويد",
        compatibleTitle: "متوافق مع كبرى المنصات",
        compatiblePercent: "متوافق 100%",

        bonusLabel: "عرض خاص للمستخدمين الجدد",
        bonusTitle: "احصل على مكافأة 200%",
        bonusDesc: "استخدم البروموكود التالي عند التسجيل في منصات 1xBet أو MelBet أو LineBet للحصول على مكافأة 200% على الإيداع الأول.",
        bonusPromoLabel: "البروموكود",
        copyPromo: "نسخ",
        copiedPromo: "تم النسخ",
        bonusNote: "انسخ الكود واستخدمه أثناء إنشاء حساب جديد للحصول على العرض.",
        featuresMiniLabel: "مميزات CrashFX",
        featuresTitle: "كل ما تحتاجه في اسكربت واحد",
        featuresSubtitle: "اسكربت احترافي مجاني بالكامل وسريع ودقيق للعمل مع منصات 1xBet و MelBet و LineBet.",
        featureOneTitle: "مجانا بالكامل",
        featureTwoTitle: "سريع ودقيق",
        featureThreeTitle: "توقعات 100%",
        usageTitle: "طريقة التفعيل",
        usageStepOneTitle: "إنشاء حساب جديد",
        usageStepOneDesc: "انشاء حساب جديد على منصة 1xBet أو MelBet أو LineBet باستخدام الرمز الترويجي NXR66 لربط الاسكربت بشكل صحيح بحسابك.",
        usageStepTwoTitle: "إكمال البيانات الشخصية",
        usageStepTwoDesc: "إكمال البيانات الشخصية في حسابك الجديد واضافة رقم الهاتف والبريد الإلكتروني.",
        usageStepThreeTitle: "إيداع الرصيد",
        usageStepThreeDesc: "إيداع ما لا يقل عن 40 دولار في حسابك او مايعادل 2000 جنيه مصري.",
        usageAlert: "هذا الرصيد تقوم بشحنه داخل حسابك وهو ليس رسوم للتفعيل ولكنه في حسابك ويمكنك التصرف فيه كما تشاء ويمكنك سحبه حسب قوانين كل منصة.",
        statFreeDesc: "جميع الأدوات مجانية بالكامل",
        statOnlineDesc: "الخوادم تعمل على مدار الساعة",
        scriptStatus: "اسكربت نشط الآن",
        scriptSpeed: "سرعة فائقة",
        scriptSecurity: "أمان عالي",
        scriptAccuracy: "دقة متناهية",
        scriptCompatibleWith: "متوافق مع",
        scriptBenefitsTitle: "مميزات اسكربت CrashFX",
        scriptBenefitOne: "السكربت مجاني بالكامل ولا يتطلب أي رسوم أو اشتراكات.",
        scriptBenefitTwo: "سهل الاستخدام ويمكن تفعيله على حسابك بخطوات بسيطة وسريعة.",
        scriptBenefitThree: "يتميز بواجهة سهلة وسريعة تناسب جميع المستخدمين.",
        scriptBenefitFour: "يعرض رقم انفجار لعبة Crash المسمي لعبة الطيارة قبل بداية الجولة.",
        scriptBenefitFive: "يعمل بسرعة واستقرار لتوفير أفضل تجربة استخدام.",
        scriptBenefitSix: "لا يسبب تعليقًا أو إيقافًا للحساب عند استخدامه بالطريقة الصحيحة.",
        scriptBenefitSeven: "عمليات السحب من الحساب تتم بشكل طبيعي وتصل إليك بشكل فوري.",
        scriptBenefitEight: "يتم تحديث السكربت باستمرار لتحسين الأداء وإضافة مزايا جديدة.",
        scriptBenefitNine: "فريق الدعم متوفر للمساعدة في حالة مواجهة أي استفسار أو مشكلة.",
        scriptBenefitNote: "نسعى دائمًا لتقديم تجربة استخدام سهلة، مستقرة، وعالية الجودة لجميع المستخدمين، مع التركيز على الأداء والسرعة وسهولة التفعيل.",
        latestToolsTitle: "أحدث أدوات 1xHacks",
        // Apple Master

        applemasterDes: "اسكربت مجاني بالكامل تم تطويره لفتح جلسة تنصت على معرف الجولة الحالي في لعبة Apple Of Fortune وإظهار صفوف التفاحة باحترافية ودقة عالية",
        applemasterFaqQ1: "ما هي مدة استخدام الاسكربت يومياً؟",
        applemasterFaqQ3: "ما سبب عدم تفعيل اسكربت التفاحة؟",
        applemasterFaqDesc1: "لا يوجد حد أدنى لتفعيل الاسكربت بمجرد تسجيل حساب جديد على اي منصة من المنصات المدعومة باستخدام كود الربط NXR66 سيعمل معك بشكل تلقائي.",
        applemasterFaqDesc2: "مدة الاستخدام اليومية تكون حسب نظام الأداة، وبعد انتهاء المدة يتم إيقاف الاستخدام مؤقتاً حتى يتم تجديد العداد تلقائياً في اليوم التالي، وذلك للحفاظ على استقرار الخدمة وتجربة الاستخدام لجميع المستخدمين وعادةً تكون مدة استخدام الاداة يوميا 60 دقيقة فقط لكل مستخدم",
        applemasterFaqDesc3: "في حالة عدم تفعيل اسكربت التفاحة Apple Master، تأكد أولاً أن الحساب تم إنشاؤه باستخدام البروموكود الصحيح NXR66، وأن البيانات الشخصية مكتملة، وأن رقم الهاتف والبريد الإلكتروني تم إضافتهما",
        // Apple Master DIALOG
        applemasterFeaturesMiniLabel: "مميزات Apple Master",
        applemasterFeaturesTitle: "كل ما تحتاجه في اسكربت واحد",
        applemasterFeaturesSubtitle: "اسكربت Apple Master احترافي مجاني بالكامل وسريع ودقيق للعمل مع منصات 1xBet و MelBet و LineBet.",
        applemasterBenefitsTitle: "مميزات اسكربت Apple Master",
        applemasterBenefitOne: "سهل الاستخدام ويمكن تفعيله على حسابك بخطوات بسيطة وسريعة.",
        applemasterBenefitTwo: "يعرض صفوف لعبة Apple Of Fortune بطريقة احترافية قبل بداية الجولة.",
        applemasterBenefitThree: "يعمل بسرعة واستقرار لتوفير أفضل تجربة استخدام.",
        applemasterBenefitFour: "لا يسبب تعليقًا أو إيقافًا للحساب عند استخدامه بالطريقة الصحيحة.",
        applemasterBenefitFive: "يتم تحديث السكربت باستمرار لتحسين الأداء وإضافة مزايا جديدة.",
        applemasterBenefitNote: "نسعى دائمًا لتقديم تجربة استخدام سهلة، مستقرة، وعالية الجودة لجميع المستخدمين، مع التركيز على الأداء والسرعة وسهولة التفعيل.",
        applemasterFeatureOneTitle: "مجانا بالكامل",
        applemasterFeatureTwoTitle: "سريع ودقيق",
        applemasterFeatureThreeTitle: "اختيارات صحيحة 100%",
        applemasterDownloadTitle: "تحميل Apple Master APK",
        // Promo
        promoHeroTitleOne: "هدية خاصة من",
        promoHeroDesc: "استخدم رمز البروموكود عند إنشاء حسابك واستمتع بمزايا حصرية مصممة خصيصاً لأعضاء مجتمع 1xHacks.",
        promoCodeLabel: "رمز البروموكود",
        promoCopyBtn: "انسخ الرمز",
        promoCopiedBtn: "تم النسخ",
        promoBonusLabel: "مكافأة ترحيبية حتى",
        promoBonusDesc: "على أول إيداع لك!",
        promoBenefitsTitleOne: "مزايا حصرية عند استخدام",
        promoBenefitOneTitle: "مكافأة ترحيبية 200%",
        promoBenefitOneDesc: "استمتع بمكافأة ترحيبية تصل إلى 200% على أول إيداع لك لزيادة رصيدك وبدء تجربتك بأفضل شكل.",
        promoBenefitTwoTitle: "حماية واستقرار أكبر للحساب",
        promoBenefitTwoDesc: "نستخدم أحدث التقنيات لضمان تجربة آمنة وسلسة مع تقليل أي مشكلات قد تواجهك أثناء اللعب.",
        promoBenefitThreeTitle: "نسبة حظ إضافية تصل إلى 95%",
        promoBenefitThreeDesc: "احصل على نسبة حظ إضافية تصل إلى 95% عند استخدامك للبروموكود NXR66، مما يعزز فرصك لتحقيق نتائج أفضل.",
        promoBenefitFourTitle: "سحب أسبوعي على 1000 مستخدم",
        promoBenefitFourDesc: "يتم اختيار 1000 مستخدم عشوائياً كل أسبوع، ويحصل كل فائز على هدية نقدية بقيمة 10$ تضاف إلى حسابه.",
        promoPlatformsTitle: "التسجيل متاح عبر",
        promoPlatformsNoteOne: "استخدم البروموكود",
        promoPlatformsNoteTwo: "عند التسجيل عبر المنصات أعلاه واستمتع بجميع المزايا والعروض الحصرية.",
        promoCtaTitleOne: "فعّل البروموكود",
        promoCtaTitleTwo: "الآن",
        promoCtaDesc: "استمتع بالمكافآت الحصرية وادخل السحب الأسبوعي على 1000 فائز كل أسبوع!",
        promoActivateBtn: "تفعيل البروموكود NXR66",
        promoToast: "تم نسخ البروموكود بنجاح",
        // Crash Elite
        // Crash Elite
        crasheliteDes: "اسكربت مجاني بالكامل، تم تطويره لتحليل جولات لعبة Crash وتقديم مؤشرات تحليلية قبل بداية الجولة، لمساعدتك على اختيار التوقيت الأنسب لسحب أرباحك.",

        crasheliteFeaturesMiniLabel: "مميزات Crash Elite",

        crasheliteFeaturesTitle: "كل ما تحتاجه في أداة واحدة",

        crasheliteFeaturesSubtitle: "أداة Crash Elite احترافية ومجانية بالكامل، تم تطويرها لتوفير تحليلات سريعة ودقيقة للعمل مع منصات 1xBet وMelBet وLineBet.",

        crasheliteFeatureOneTitle: "مجانًا بالكامل",

        crasheliteFeatureTwoTitle: "سريع ودقيق",

        crasheliteFeatureThreeTitle: "تحليلات متقدمة",

        crasheliteBenefitsTitle: "مميزات أداة Crash Elite",

        crasheliteBenefitOne: "سهلة الاستخدام ويمكن تفعيلها على حسابك بخطوات بسيطة وسريعة.",

        crasheliteBenefitTwo: "تقدم تحليلات لجولات لعبة Crash قبل بداية الجولة لمساعدتك على تحديد توقيت السحب المناسب.",

        crasheliteBenefitThree: "تعمل بسرعة واستقرار لتوفير تجربة استخدام سلسة واحترافية.",

        crasheliteBenefitFour: "لا تسبب تعليقًا أو إيقافًا للحساب عند استخدامها بالطريقة الصحيحة.",

        crasheliteBenefitFive: "يتم تحديث الأداة باستمرار لتحسين الأداء وإضافة مزايا جديدة.",
        crasheliteDownloadTitle: "تحميل Crash Elite APK",
        crasheliteBenefitNote: "نسعى دائمًا إلى تقديم تجربة استخدام سهلة ومستقرة وعالية الجودة، مع التركيز على الأداء والسرعة وسهولة التفعيل.",
    },
    en: {
        badge: "SECURE SCRIPTS HUB",
        title: `100% Free <span class="blue-word">SCRIPTS</span>`,
        subtitle: "At 1xHacks, you'll find a complete collection of free Scripts designed to professionally and accurately monitor betting platform servers, helping you maximize your opportunities for consistent profits.", live: "Active Now",
        desc1: "A completely free Script developed to monitor the Crash game's WebSocket data stream, capture the crash timing before each round begins, and instantly display it within the Script.",
        desc2: "A smart data scanner for platform status and readings.",
        details: "More Details",
        script_feature: "Script Features",
        soon: "Coming Soon",
        footer: "© 2026 1xHacks. All rights reserved.",
        loading: "Changing language",
        // Demo
        watchFull: "Watch Full Tutorial & Download Script",
        CrashFXDesc: "A completely free Script developed to monitor the Crash game's WebSocket data stream, capture the crash timing before each round begins, and instantly display it within the Script.",
        soundBtn: "Click to Enable Sound",
        freeBadge: "100% Free",
        faqBadge: "FAQ",
        faqTitle: "Frequently Asked Questions",
        faqSubtitle: "Here you'll find clear answers to the most frequently asked questions to help you use CrashFX with ease.",
        faqQ1: "What is the difference between the plans?",
        faqDesc1: "In this video, you will learn the difference between the current plans available inside the CrashFX script, so you can choose the plan that fits your needs.",
        faqQ2: "What is the minimum amount required to activate the script?",
        faqDesc2: "In this video, you will learn all the reasons why the script may not start and how to fix them so you can use CrashFX.",
        faqQ3: "What are the minimum requirements to run the script?",
        faqDesc3: "The minimum amount required to activate the script is $30 or its equivalent in any other currency. Once you have deposited the required amount into your account, you will be able to use the script and unlock all features with full access.",
        faqAlert3: "Important Notice: CrashFX is completely free and does not require any fees or payments to us or to any third party. Any amount deposited remains solely within your personal game account and is never transferred to anyone else. The balance stays entirely under your control, and you may use it for gameplay or withdraw it in accordance with the terms and policies of the platform you are using.",
        faqQ4: "How to download the script?",
        faqDesc4: "You can easily download the script on your Android phone completely for free.",
        faqDownloadLink: "Click here to download",


        // CrashFX
        versionLabel: "Version",
        fileTypeLabel: "File Type",
        videoBadge: "Full Tutorial",
        videoTitle: "Watch the Full Tutorial Video",
        videoSubtitle: "Watch how to use the Script step by step before downloading it.",
        downloadBadge: "Direct Download",
        downloadTitle: "Download CrashFX APK",
        downloadDesc: "Click the button below to download the Script APK directly to your device.",
        downloadBtn: "Download Script Now",
        supportTitle: "Having activation issues?",
        supportDesc: "If you face any activation problem, contact the support team directly on Telegram.",
        supportBtn: "Contact Support",
        sideTelegram: "Join Telegram Channel",
        sideYoutube: "Subscribe to YouTube Channel",

        exploreTools: "Explore Tools",
        claimBonus: "Claim Bonus",
        statFree: "Free",
        statOnline: "Always Online",
        statAndroid: "Android",

        compatibleTitle: "Compatible With Major Platforms",
        compatiblePercent: "100% Compatible",

        bonusLabel: "Special Offer For New Users",
        bonusTitle: "Get 200% Bonus",
        bonusDesc: "Use the following promo code when signing up on 1xBet, MelBet, or LineBet to get a 200% bonus on your first deposit.",
        bonusPromoLabel: "Promo Code",
        copyPromo: "Copy",
        copiedPromo: "Copied",
        bonusNote: "Copy the code and use it while creating a new account to claim the offer.",

        featuresMiniLabel: "CrashFX Features",
        featuresTitle: "Everything You Need In One Script",
        featuresSubtitle: "A fully free, fast, and accurate script made to work with 1xBet, MelBet, and LineBet.",
        featureOneTitle: "100% Free",
        featureTwoTitle: "Fast & Accurate",
        featureThreeTitle: "100% Predictions",
        usageTitle: "How To Activate",
        usageStepOneTitle: "Create A New Account",
        usageStepOneDesc: "Create a new account on 1xBet, MelBet, or LineBet using promo code NXR66 to link the script correctly to your account.",
        usageStepTwoTitle: "Complete Personal Data",
        usageStepTwoDesc: "Complete your personal data inside the new account and add your phone number and email address.",
        usageStepThreeTitle: "Deposit Balance",
        usageStepThreeDesc: "Deposit at least 40 USD in your account or the equivalent of 2000 EGP.",
        usageAlert: "This balance is deposited inside your own account. It is not an activation fee. It remains in your account, and you can use it or withdraw it according to each platform rules.",
        statFreeDesc: "All tools are completely free",
        statOnlineDesc: "Servers run around the clock",
        scriptStatus: "Script Online Now",
        scriptSpeed: "Ultra Fast",
        scriptSecurity: "High Security",
        scriptAccuracy: "Precise Accuracy",
        scriptCompatibleWith: "Compatible With",
        scriptBenefitsTitle: "CrashFX Script Features",
        scriptBenefitOne: "The script is completely free and does not require any fees or subscriptions.",
        scriptBenefitTwo: "Easy to use and can be activated on your account with simple and quick steps.",
        scriptBenefitThree: "It has a simple and fast interface suitable for all users.",
        scriptBenefitFour: "It displays the Crash game result before the round starts.",
        scriptBenefitFive: "It runs quickly and steadily to provide the best usage experience.",
        scriptBenefitSix: "It does not cause account suspension when used correctly.",
        scriptBenefitSeven: "Withdrawals from your account work normally and arrive instantly.",
        scriptBenefitEight: "The script is continuously updated to improve performance and add new features.",
        scriptBenefitNine: "The support team is available to help with any question or issue.",
        scriptBenefitNote: "We always aim to provide an easy, stable, and high-quality experience for all users, focusing on performance, speed, and simple activation.",
        latestToolsTitle: "Latest 1xHacks Tools",
        // Apple Master
        applemasterDes: "A completely free script designed to monitor the current round ID in the Apple Of Fortune game and display the apple rows with professional accuracy and high performance",
        applemasterFaqQ1: "What is the daily usage limit for the script?",
        applemasterFaqQ3: "Why is the Apple Script not activating?",
        applemasterFaqDesc1: "There is no minimum deposit required to activate the script. Simply register a new account on any supported platform using our referral code NXR66, and the script will start working automatically.",
        applemasterFaqDesc2: "The daily usage duration depends on the tool's usage policy. Once the allocated time expires, access will be temporarily suspended until the usage counter automatically resets the following day. This system helps maintain service stability and ensures a smooth experience for all users. The standard daily usage limit is 60 minutes per user.",
        applemasterFaqDesc3: "If the Apple Master Script is not activating, first make sure that your account was created using the correct promo code NXR66, that all personal information is complete, and that both your phone number and email address have been added.",
        // Apple Master DIALOG
        applemasterFeaturesMiniLabel: "Apple Master Features",
        applemasterFeaturesTitle: "Everything You Need In One Script",
        applemasterFeaturesSubtitle: "Apple Master is a fully free, fast, and accurate script made to work with 1xBet, MelBet, and LineBet.",
        applemasterBenefitsTitle: "Apple Master Script Features",
        applemasterBenefitOne: "Easy to use and can be activated on your account with simple and quick steps.",
        applemasterBenefitTwo: "It displays Apple Of Fortune rows professionally before the round starts.",
        applemasterBenefitThree: "It runs quickly and steadily to provide the best usage experience.",
        applemasterBenefitFour: "It does not cause account suspension when used correctly.",
        applemasterBenefitFive: "The script is continuously updated to improve performance and add new features.",
        applemasterBenefitNote: "We always aim to provide an easy, stable, and high-quality experience for all users, focusing on performance, speed, and simple activation.",
        applemasterFeatureOneTitle: "100% Free",
        applemasterFeatureTwoTitle: "Fast & Accurate",
        applemasterFeatureThreeTitle: "100% Correct Choices",
        applemasterDownloadTitle: "Download Apple Master APK",
        // Promo
        promoHeroTitleOne: "Special Gift From",
        promoHeroDesc: "Use the promo code when creating your account and enjoy exclusive benefits designed especially for the 1xHacks community.",
        promoCodeLabel: "Promo Code",
        promoCopyBtn: "Copy Code",
        promoCopiedBtn: "Copied",
        promoBonusLabel: "Welcome Bonus Up To",
        promoBonusDesc: "On your first deposit!",
        promoBenefitsTitleOne: "Exclusive Benefits When Using",
        promoBenefitOneTitle: "200% Welcome Bonus",
        promoBenefitOneDesc: "Enjoy a welcome bonus up to 200% on your first deposit to boost your balance and start your experience in the best way.",
        promoBenefitTwoTitle: "Better Account Protection And Stability",
        promoBenefitTwoDesc: "We use the latest technologies to ensure a safe and smooth experience while reducing any issues you may face during gameplay.",
        promoBenefitThreeTitle: "Extra Luck Rate Up To 95%",
        promoBenefitThreeDesc: "Get an extra luck rate up to 95% when using promo code NXR66, helping increase your chances of better results.",
        promoBenefitFourTitle: "Weekly Draw For 1000 Users",
        promoBenefitFourDesc: "1000 users are randomly selected every week, and each winner receives a $10 cash gift added to their account.",
        promoPlatformsTitle: "Registration Available Through",
        promoPlatformsNoteOne: "Use promo code",
        promoPlatformsNoteTwo: "when signing up through the platforms above and enjoy all exclusive benefits and offers.",
        promoCtaTitleOne: "Activate Promo Code",
        promoCtaTitleTwo: "Now",
        promoCtaDesc: "Enjoy exclusive rewards and enter the weekly draw for 1000 winners every week!",
        promoActivateBtn: "Activate Promo Code NXR66",
        promoToast: "Promo code copied successfully",
        // Crash Elite
        // Crash Elite
        crasheliteDes: "A completely free script developed to analyze Crash game rounds and provide analytical insights before each round begins, helping you identify the right time to cash out and make more informed decisions.",
        crasheliteDownloadTitle: "Download Crash Elite APK",
        crasheliteFeaturesMiniLabel: "Crash Elite Features",

        crasheliteFeaturesTitle: "Everything You Need in One Tool",

        crasheliteFeaturesSubtitle: "Crash Elite is a completely free professional tool developed to provide fast and accurate analysis for 1xBet, MelBet, and LineBet.",

        crasheliteFeatureOneTitle: "100% Free",

        crasheliteFeatureTwoTitle: "Fast & Accurate",

        crasheliteFeatureThreeTitle: "Advanced Analysis",

        crasheliteBenefitsTitle: "Crash Elite Tool Features",

        crasheliteBenefitOne: "Easy to use and can be activated on your account through simple and quick steps.",

        crasheliteBenefitTwo: "It provides Crash game round analysis before the round begins, helping you identify a suitable cash-out time.",

        crasheliteBenefitThree: "It runs quickly and steadily to provide a smooth and professional user experience.",

        crasheliteBenefitFour: "It does not cause account suspension when used correctly.",

        crasheliteBenefitFive: "The tool is continuously updated to improve performance and add new features.",

        crasheliteBenefitNote: "We always aim to provide an easy, stable, and high-quality user experience, with a focus on performance, speed, and simple activation.",
    }

};

let pageFullyLoaded = false;
let videoCanLoad = false;



function applyLanguage(lang, showLoader = false) {
    if (showLoader) {
        langLoaderText.textContent = translations[lang].loading;
        langLoader.classList.add("show");
    }

    setTimeout(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        document.querySelectorAll("[data-key]").forEach(el => {
            const key = el.dataset.key;

            if (!translations[lang][key]) return;

            const icons = [...el.querySelectorAll("i")];

            if (icons.length > 0) {
                el.innerHTML = "";
                icons.forEach(icon => el.appendChild(icon));
                el.append(" " + translations[lang][key]);
            } else if (key === "title") {
                el.innerHTML = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        });

        if (videoCanLoad) {
            updateVideoByLanguage(lang);
        }

        langSelect.value = lang;

        const telegramLink = document.getElementById("telegramLink");
        const youtubeLink = document.getElementById("youtubeLink");

        if (telegramLink && youtubeLink) {
            if (lang === "ar") {
                telegramLink.href = "https://t.me/tools1xHacks";
                youtubeLink.href = "https://www.youtube.com/channel/UCTipDZkt5inMe40hLL4Nh_g/";
            } else {
                telegramLink.href = "https://t.me/tools1xHacks";
                youtubeLink.href = "https://www.youtube.com/channel/UCTipDZkt5inMe40hLL4Nh_g/";
            }
        }

        if (showLoader) {
            langLoader.classList.remove("show");
        }
    }, showLoader ? 700 : 0);
}

function updateVideoByLanguage(lang) {
    updateTutorialVideoByLanguage(lang);
}

function updateTutorialVideoByLanguage(lang) {
    const video = document.getElementById("tutorialVideo");
    const progressBar = document.getElementById("tutorialProgressBar");
    const currentTimeEl = document.getElementById("tutorialCurrentTime");
    const durationEl = document.getElementById("tutorialDuration");
    const bigPlay = document.getElementById("tutorialBigPlay");
    const playPause = document.getElementById("tutorialPlayPause");

    if (!video) return;

    const newSrc = lang === "ar" ? video.dataset.videoAr : video.dataset.videoEn;
    const newPoster = lang === "ar" ? video.dataset.posterAr : video.dataset.posterEn;

    if (newPoster) {
        video.poster = newPoster;
    }

    if (!newSrc || video.src === newSrc) return;

    video.pause();
    video.src = newSrc;
    video.load();

    if (progressBar) progressBar.style.width = "0%";
    if (currentTimeEl) currentTimeEl.textContent = "0:00";
    if (durationEl) durationEl.textContent = "0:00";
    if (bigPlay) bigPlay.classList.remove("hide");
    if (playPause) playPause.innerHTML = "<i class='bx bx-play'></i>";
}

window.addEventListener("load", () => {
    setTimeout(() => {
        pageLoader.classList.add("hide");

        document.querySelectorAll(".reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("show"), i * 140);
        });

        document.querySelectorAll(".reveal-card").forEach((el, i) => {
            setTimeout(() => el.classList.add("show"), 420 + i * 170);
        });
    }, 550);
});

window.addEventListener("load", () => {
    pageFullyLoaded = true;

    setTimeout(() => {
        videoCanLoad = true;
        updateVideoByLanguage(localStorage.getItem("siteLang") || "ar");
    }, 1200);
});

function changeLanguage(lang) {
    localStorage.setItem("siteLang", lang);
    applyLanguage(lang, true);
}

const savedLang = localStorage.getItem("siteLang") || "ar";
applyLanguage(savedLang, false);

langSelect.addEventListener("change", e => {
    changeLanguage(e.target.value);
});

// Demo
const customPlayer = document.getElementById("customPlayer");
const demoVideo = document.getElementById("demoVideo");
const bigPlay = document.getElementById("bigPlay");
const playPause = document.getElementById("playPause");
const muteBtn = document.getElementById("muteBtn");
const fullScreenBtn = document.getElementById("fullScreenBtn");
const progressBox = document.getElementById("progressBox");
const progressBar = document.getElementById("progressBar");
const progressThumb = document.getElementById("progressThumb");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

function formatTime(time) {
    if (isNaN(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");

    return `${minutes}:${seconds}`;
}

if (demoVideo) {
    demoVideo.muted = true;
    demoVideo.controls = false;

    demoVideo.addEventListener("contextmenu", e => e.preventDefault());

    window.addEventListener("load", () => {
        demoVideo.play().then(() => {
            bigPlay.classList.add("hide");
        }).catch(() => {
            bigPlay.classList.remove("hide");
        });
    });

    demoVideo.addEventListener("loadedmetadata", () => {
        durationEl.textContent = formatTime(demoVideo.duration);
    });

    demoVideo.addEventListener("timeupdate", () => {
        const percent = (demoVideo.currentTime / demoVideo.duration) * 100;
        progressBar.style.width = `${percent}%`;
        currentTimeEl.textContent = formatTime(demoVideo.currentTime);
    });

    function togglePlay() {
        if (demoVideo.paused) {
            demoVideo.play();
        } else {
            demoVideo.pause();
        }
    }

    bigPlay.addEventListener("click", togglePlay);
    playPause.addEventListener("click", togglePlay);
    demoVideo.addEventListener("click", togglePlay);

    demoVideo.addEventListener("play", () => {
        bigPlay.classList.add("hide");
        playPause.innerHTML = "<i class='bx bx-pause'></i>";
    });

    demoVideo.addEventListener("pause", () => {
        bigPlay.classList.remove("hide");
        playPause.innerHTML = "<i class='bx bx-play'></i>";
    });

    muteBtn.addEventListener("click", () => {
        demoVideo.muted = !demoVideo.muted;
        muteBtn.innerHTML = demoVideo.muted
            ? "<i class='bx bx-volume-mute'></i>"
            : "<i class='bx bx-volume-full'></i>";
    });

    progressBox.addEventListener("click", e => {
        const rect = progressBox.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percent = clickX / rect.width;
        demoVideo.currentTime = percent * demoVideo.duration;
    });

    fullScreenBtn.addEventListener("click", () => {
        if (
            document.fullscreenElement ||
            document.webkitFullscreenElement ||
            document.msFullscreenElement
        ) {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
        } else {
            if (customPlayer.requestFullscreen) {
                customPlayer.requestFullscreen();
            } else if (customPlayer.webkitRequestFullscreen) {
                customPlayer.webkitRequestFullscreen();
            } else if (customPlayer.msRequestFullscreen) {
                customPlayer.msRequestFullscreen();
            } else if (demoVideo.webkitEnterFullscreen) {
                demoVideo.webkitEnterFullscreen();
            }
        }
    });

    let controlsTimer;

    customPlayer.addEventListener("mousemove", () => {
        customPlayer.classList.add("show-controls");
        clearTimeout(controlsTimer);

        controlsTimer = setTimeout(() => {
            if (!demoVideo.paused) {
                customPlayer.classList.remove("show-controls");
            }
        }, 2200);
    });

    customPlayer.addEventListener("touchstart", () => {
        customPlayer.classList.toggle("show-controls");
    });
}

const soundBtn = document.getElementById("soundBtn");

if (demoVideo && soundBtn) {
    soundBtn.addEventListener("click", () => {
        demoVideo.muted = false;
        demoVideo.volume = 1;
        demoVideo.play();
        soundBtn.classList.add("hide");

        if (muteBtn) {
            muteBtn.innerHTML = "<i class='bx bx-volume-full'></i>";
        }
    });
}


// Tutorial Video - CrashFX Page
const tutorialPlayer = document.getElementById("tutorialPlayer");
const tutorialVideo = document.getElementById("tutorialVideo");
const tutorialBigPlay = document.getElementById("tutorialBigPlay");
const tutorialPlayPause = document.getElementById("tutorialPlayPause");
const tutorialMuteBtn = document.getElementById("tutorialMuteBtn");
const tutorialFullScreenBtn = document.getElementById("tutorialFullScreenBtn");
const tutorialProgressBox = document.getElementById("tutorialProgressBox");
const tutorialProgressBar = document.getElementById("tutorialProgressBar");
const tutorialProgressThumb = document.getElementById("tutorialProgressThumb");
const tutorialCurrentTimeEl = document.getElementById("tutorialCurrentTime");
const tutorialDurationEl = document.getElementById("tutorialDuration");

if (tutorialVideo) {
    tutorialVideo.muted = false;
    tutorialVideo.volume = 1;
    tutorialVideo.controls = false;

    tutorialVideo.addEventListener("contextmenu", e => e.preventDefault());

    tutorialVideo.addEventListener("loadedmetadata", () => {
        tutorialDurationEl.textContent = formatTime(tutorialVideo.duration);
    });

    tutorialVideo.addEventListener("timeupdate", () => {
        const percent = (tutorialVideo.currentTime / tutorialVideo.duration) * 100;
        tutorialProgressBar.style.width = `${percent}%`;

        if (tutorialProgressThumb) {
            tutorialProgressThumb.style.left = `${percent}%`;
        }
        tutorialCurrentTimeEl.textContent = formatTime(tutorialVideo.currentTime);
    });

    function toggleTutorialPlay() {
        tutorialVideo.paused ? tutorialVideo.play() : tutorialVideo.pause();
    }

    tutorialBigPlay.addEventListener("click", toggleTutorialPlay);
    tutorialPlayPause.addEventListener("click", toggleTutorialPlay);
    tutorialVideo.addEventListener("click", toggleTutorialPlay);

    tutorialVideo.addEventListener("play", () => {
        tutorialBigPlay.classList.add("hide");
        tutorialPlayPause.innerHTML = "<i class='bx bx-pause'></i>";
    });

    tutorialVideo.addEventListener("pause", () => {
        tutorialBigPlay.classList.remove("hide");
        tutorialPlayPause.innerHTML = "<i class='bx bx-play'></i>";
    });

    tutorialMuteBtn.addEventListener("click", () => {
        tutorialVideo.muted = !tutorialVideo.muted;
        tutorialMuteBtn.innerHTML = tutorialVideo.muted
            ? "<i class='bx bx-volume-mute'></i>"
            : "<i class='bx bx-volume-full'></i>";
    });

    tutorialProgressBox.addEventListener("click", e => {
        const rect = tutorialProgressBox.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percent = clickX / rect.width;
        tutorialVideo.currentTime = percent * tutorialVideo.duration;
    });

    tutorialFullScreenBtn.addEventListener("click", () => {
        if (document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement) {
            if (document.exitFullscreen) document.exitFullscreen();
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
            else if (document.msExitFullscreen) document.msExitFullscreen();
        } else {
            if (tutorialPlayer.requestFullscreen) tutorialPlayer.requestFullscreen();
            else if (tutorialPlayer.webkitRequestFullscreen) tutorialPlayer.webkitRequestFullscreen();
            else if (tutorialPlayer.msRequestFullscreen) tutorialPlayer.msRequestFullscreen();
            else if (tutorialVideo.webkitEnterFullscreen) tutorialVideo.webkitEnterFullscreen();
        }
    });

    let tutorialControlsTimer;

    tutorialPlayer.addEventListener("mousemove", () => {
        tutorialPlayer.classList.add("show-controls");
        clearTimeout(tutorialControlsTimer);

        tutorialControlsTimer = setTimeout(() => {
            if (!tutorialVideo.paused) {
                tutorialPlayer.classList.remove("show-controls");
            }
        }, 2200);
    });

    tutorialPlayer.addEventListener("touchstart", () => {
        tutorialPlayer.classList.toggle("show-controls");
    });

    let isDraggingProgress = false;
    let tutorialProgressRect = null;

    function cacheTutorialProgressRect() {
        if (tutorialProgressBox) {
            tutorialProgressRect = tutorialProgressBox.getBoundingClientRect();
        }
    }

    function updateTutorialSeek(clientX) {
        const rect = tutorialProgressRect || (tutorialProgressRect = tutorialProgressBox.getBoundingClientRect());
        if (!rect.width || !tutorialVideo.duration) return;

        let percent = (clientX - rect.left) / rect.width;
        percent = Math.max(0, Math.min(1, percent));

        tutorialVideo.currentTime = percent * tutorialVideo.duration;
        tutorialProgressBar.style.width = `${percent * 100}%`;

        if (tutorialProgressThumb) {
            tutorialProgressThumb.style.left = `${percent * 100}%`;
        }
    }

    tutorialProgressThumb.addEventListener("mousedown", e => {
        isDraggingProgress = true;
        cacheTutorialProgressRect();
        e.preventDefault();
    });

    document.addEventListener("mousemove", e => {
        if (!isDraggingProgress) return;
        updateTutorialSeek(e.clientX);
    });

    document.addEventListener("mouseup", () => {
        isDraggingProgress = false;
        tutorialProgressRect = null;
    });

    tutorialProgressThumb.addEventListener("touchstart", () => {
        isDraggingProgress = true;
        cacheTutorialProgressRect();
    }, { passive: true });

    document.addEventListener("touchmove", e => {
        if (!isDraggingProgress) return;
        updateTutorialSeek(e.touches[0].clientX);
    }, { passive: true });

    document.addEventListener("touchend", () => {
        isDraggingProgress = false;
        tutorialProgressRect = null;
    });

    window.addEventListener("resize", () => {
        tutorialProgressRect = null;
    }, { passive: true });


}

// ScrollUp
const scrollTopBtn = document.getElementById("scrollTopBtn");

function toggleScrollTopBtn() {
    if (!scrollTopBtn) return;

    if (window.scrollY > 80) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }
}

if (scrollTopBtn) {
    let scrollTopUpdatePending = false;

    window.addEventListener("scroll", () => {
        if (scrollTopUpdatePending) return;

        scrollTopUpdatePending = true;
        requestAnimationFrame(() => {
            toggleScrollTopBtn();
            scrollTopUpdatePending = false;
        });
    }, { passive: true });

    window.addEventListener("load", toggleScrollTopBtn);

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// FAQ Videos - CrashFX Page
(function setupCrashFXFaqVideos() {
    const faqItems = document.querySelectorAll(".faq-item");
    if (!faqItems.length) return;

    const mainTutorialVideo = document.getElementById("tutorialVideo");

    function closeFaqItem(item) {
        const answer = item.querySelector(".faq-answer");
        const video = item.querySelector(".faq-video");
        const bigPlay = item.querySelector(".faq-big-play");
        const playToggle = item.querySelector(".faq-play-toggle");

        item.classList.remove("active");

        if (answer) answer.style.maxHeight = "0px";
        if (video) video.pause();
        if (bigPlay) bigPlay.classList.remove("hide");
        if (playToggle) playToggle.innerHTML = "<i class='bx bx-play'></i>";
    }

    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        const video = item.querySelector(".faq-video");
        const bigPlay = item.querySelector(".faq-big-play");
        const playToggle = item.querySelector(".faq-play-toggle");
        const progressBox = item.querySelector(".faq-progress-box");
        const progressBar = item.querySelector(".faq-progress-bar");
        const progressThumb = item.querySelector(".faq-progress-thumb");
        const currentTime = item.querySelector(".faq-current");
        const duration = item.querySelector(".faq-duration");

        if (!question || !answer) return;

        question.addEventListener("click", () => {
            const isActive = item.classList.contains("active");

            faqItems.forEach(otherItem => {
                if (otherItem !== item) closeFaqItem(otherItem);
            });

            if (isActive) {
                closeFaqItem(item);
                return;
            }

            // Read the content height before changing classes/styles to avoid a forced synchronous layout.
            const targetAnswerHeight = answer.scrollHeight + 80;
            item.classList.add("active");
            answer.style.maxHeight = targetAnswerHeight + "px";

            setTimeout(() => {
                answer.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 200);
        });

        if (!video) return;

        video.controls = false;
        video.addEventListener("contextmenu", e => e.preventDefault());

        video.addEventListener("loadedmetadata", () => {
            if (duration) duration.textContent = formatTime(video.duration);

            if (item.classList.contains("active")) {
                answer.style.maxHeight = (answer.scrollHeight + 80) + "px";
            }
        });

        video.addEventListener("timeupdate", () => {
            if (!video.duration) return;

            const percent = (video.currentTime / video.duration) * 100;

            if (progressBar) progressBar.style.width = `${percent}%`;
            if (progressThumb) progressThumb.style.left = `${percent}%`;
            if (currentTime) currentTime.textContent = formatTime(video.currentTime);
        });

        function toggleFaqVideo(e) {
            if (e) e.stopPropagation();
            video.paused ? video.play() : video.pause();
        }

        if (bigPlay) bigPlay.addEventListener("click", toggleFaqVideo);
        if (playToggle) playToggle.addEventListener("click", toggleFaqVideo);
        video.addEventListener("click", toggleFaqVideo);

        video.addEventListener("play", () => {
            if (mainTutorialVideo && !mainTutorialVideo.paused) {
                mainTutorialVideo.pause();
            }

            faqItems.forEach(otherItem => {
                const otherVideo = otherItem.querySelector(".faq-video");

                if (otherVideo && otherVideo !== video && !otherVideo.paused) {
                    otherVideo.pause();
                }
            });

            if (bigPlay) bigPlay.classList.add("hide");
            if (playToggle) playToggle.innerHTML = "<i class='bx bx-pause'></i>";
        });

        video.addEventListener("pause", () => {
            if (bigPlay) bigPlay.classList.remove("hide");
            if (playToggle) playToggle.innerHTML = "<i class='bx bx-play'></i>";
        });

        if (progressBox) {
            progressBox.addEventListener("click", e => {
                e.stopPropagation();
                if (!video.duration) return;

                const rect = progressBox.getBoundingClientRect();
                const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));

                video.currentTime = percent * video.duration;
            });
        }

        let isDraggingFaqProgress = false;
        let faqProgressRect = null;

        function seek(clientX) {
            if (!video.duration || !progressBox) return;

            const rect = faqProgressRect || (faqProgressRect = progressBox.getBoundingClientRect());
            if (!rect.width) return;

            const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            video.currentTime = percent * video.duration;

            if (progressBar) progressBar.style.width = `${percent * 100}%`;
            if (progressThumb) progressThumb.style.left = `${percent * 100}%`;
        }

        if (progressThumb) {
            progressThumb.addEventListener("mousedown", e => {
                isDraggingFaqProgress = true;
                faqProgressRect = progressBox ? progressBox.getBoundingClientRect() : null;
                e.preventDefault();
                e.stopPropagation();
            });

            progressThumb.addEventListener("touchstart", e => {
                isDraggingFaqProgress = true;
                faqProgressRect = progressBox ? progressBox.getBoundingClientRect() : null;
                e.stopPropagation();
            }, { passive: true });
        }

        document.addEventListener("mousemove", e => {
            if (!isDraggingFaqProgress) return;
            seek(e.clientX);
        });

        document.addEventListener("mouseup", () => {
            isDraggingFaqProgress = false;
            faqProgressRect = null;
        });

        document.addEventListener("touchmove", e => {
            if (!isDraggingFaqProgress) return;
            seek(e.touches[0].clientX);
        }, { passive: true });

        document.addEventListener("touchend", () => {
            isDraggingFaqProgress = false;
            faqProgressRect = null;
        });

        window.addEventListener("resize", () => {
            faqProgressRect = null;
        }, { passive: true });
    });
})();


// Home Sidebar Menu
const menuToggle = document.getElementById("menuToggle");
const sideMenu = document.getElementById("sideMenu");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const sideClose = document.getElementById("sideClose");

function openSidebar() {
    if (!sideMenu || !sidebarOverlay) return;

    sideMenu.classList.add("show");
    sidebarOverlay.classList.add("show");
    document.body.classList.add("sidebar-open");
}

function closeSidebar() {
    if (!sideMenu || !sidebarOverlay) return;

    sideMenu.classList.remove("show");
    sidebarOverlay.classList.remove("show");
    document.body.classList.remove("sidebar-open");
}

if (menuToggle) {
    menuToggle.addEventListener("click", openSidebar);
}

if (sideClose) {
    sideClose.addEventListener("click", closeSidebar);
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", closeSidebar);
}

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        closeSidebar();
    }
});


// Bonus Dialog
const bonusOpenBtn = document.getElementById("bonusOpenBtn");
const bonusModal = document.getElementById("bonusModal");
const copyPromoBtn = document.getElementById("copyPromoBtn");
const copyPromoText = document.getElementById("copyPromoText");
const promoCodeValue = document.getElementById("promoCodeValue");

function openBonusModal() {
    if (!bonusModal) return;

    bonusModal.classList.add("show");
    bonusModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("sidebar-open");
}

function closeBonusModal() {
    if (!bonusModal) return;

    bonusModal.classList.remove("show");
    bonusModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("sidebar-open");
}

if (bonusOpenBtn) {
    bonusOpenBtn.addEventListener("click", openBonusModal);
}

document.querySelectorAll("[data-bonus-close]").forEach(btn => {
    btn.addEventListener("click", closeBonusModal);
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape" && bonusModal && bonusModal.classList.contains("show")) {
        closeBonusModal();
    }
});

function fallbackCopyText(text) {
    const input = document.createElement("textarea");
    input.value = text;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
}

if (copyPromoBtn && promoCodeValue) {
    copyPromoBtn.addEventListener("click", async () => {
        const code = promoCodeValue.textContent.trim();
        const lang = document.documentElement.lang || "ar";

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(code);
            } else {
                fallbackCopyText(code);
            }

            if (copyPromoText) {
                copyPromoText.textContent = translations[lang]?.copiedPromo || "Copied";
            }

            copyPromoBtn.classList.add("copied");

            setTimeout(() => {
                if (copyPromoText) {
                    copyPromoText.textContent = translations[lang]?.copyPromo || "Copy";
                }

                copyPromoBtn.classList.remove("copied");
            }, 1400);
        } catch (e) {
            fallbackCopyText(code);
        }
    });
}


// Features Dialog
const featuresOpenBtn = document.getElementById("featuresOpenBtn");
const featuresModal = document.getElementById("featuresModal");

function openFeaturesModal() {
    if (!featuresModal) return;

    featuresModal.classList.add("show");
    featuresModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("sidebar-open");
}

function closeFeaturesModal() {
    if (!featuresModal) return;

    featuresModal.classList.remove("show");
    featuresModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("sidebar-open");
}

if (featuresOpenBtn) {
    featuresOpenBtn.addEventListener("click", openFeaturesModal);
}

document.querySelectorAll("[data-features-close]").forEach(btn => {
    btn.addEventListener("click", closeFeaturesModal);
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape" && featuresModal && featuresModal.classList.contains("show")) {
        closeFeaturesModal();
    }
});

// Crash Elite Features Dialog
const crasheliteFeaturesOpenBtn = document.getElementById(
    "crasheliteFeaturesOpenBtn"
);

const crasheliteFeaturesModal = document.getElementById(
    "crasheliteFeaturesModal"
);

function opencrasheliteFeaturesModal() {
    if (!crasheliteFeaturesModal) return;

    crasheliteFeaturesModal.classList.add("show");

    crasheliteFeaturesModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add("sidebar-open");
}

function closecrasheliteFeaturesModal() {
    if (!crasheliteFeaturesModal) return;

    crasheliteFeaturesModal.classList.remove("show");

    crasheliteFeaturesModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove("sidebar-open");
}

if (crasheliteFeaturesOpenBtn) {
    crasheliteFeaturesOpenBtn.addEventListener(
        "click",
        opencrasheliteFeaturesModal
    );
}

document
    .querySelectorAll("[data-crashelite-features-close]")
    .forEach(button => {
        button.addEventListener(
            "click",
            closecrasheliteFeaturesModal
        );
    });

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        crasheliteFeaturesModal &&
        crasheliteFeaturesModal.classList.contains("show")
    ) {
        closecrasheliteFeaturesModal();
    }
});

// Apple Master Features Dialog
const applemasterFeaturesOpenBtn = document.getElementById("applemasterFeaturesOpenBtn");
const applemasterFeaturesModal = document.getElementById("applemasterFeaturesModal");

function openapplemasterFeaturesModal() {
    if (!applemasterFeaturesModal) return;

    applemasterFeaturesModal.classList.add("show");
    applemasterFeaturesModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("sidebar-open");
}

function closeapplemasterFeaturesModal() {
    if (!applemasterFeaturesModal) return;

    applemasterFeaturesModal.classList.remove("show");
    applemasterFeaturesModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("sidebar-open");
}

if (applemasterFeaturesOpenBtn) {
    applemasterFeaturesOpenBtn.addEventListener("click", openapplemasterFeaturesModal);
}

document.querySelectorAll("[data-applemaster-features-close]").forEach(btn => {
    btn.addEventListener("click", closeapplemasterFeaturesModal);
});

document.addEventListener("keydown", e => {
    if (
        e.key === "Escape" &&
        applemasterFeaturesModal &&
        applemasterFeaturesModal.classList.contains("show")
    ) {
        closeapplemasterFeaturesModal();
    }
});