/* فلك — نصوص التفسير (عربي/إنجليزي). مكتوبة يدويًا، مش ترجمة آلية. */
window.FALAK_TEXT = {
ar: {
  dir: 'rtl',
  ui: {
    appName: 'فلك', tagline: 'خريطتك السماوية بين إيديك',
    navChart: 'خريطتي', navToday: 'النهاردة', navSyn: 'السينستري والتوافق', navLearn: 'المعاني', navAbout: 'عن التطبيق',
    install: 'ثبّتي التطبيق', installHint: 'ثبّتي «فلك» على شاشتك الرئيسية ويفتح من غير نت',
    lang: 'English',
    name: 'الاسم (اختياري)', birthDate: 'تاريخ الميلاد', birthTime: 'وقت الميلاد',
    unknownTime: 'الوقت مش معروف', unknownTimeHint: 'لو الوقت مش معروف بنحسب الخريطة على الساعة ١٢ الظهر، والطالع والبيوت بيبقوا تقديريين.',
    place: 'مكان الميلاد', searchCity: 'دوّري على مدينة…', lat: 'خط العرض', lon: 'خط الطول', tz: 'المنطقة الزمنية',
    dstAuto: 'التوقيت الصيفي بيتحسب تلقائي من بيانات المنطقة الزمنية', offsetOverride: 'تعديل فرق التوقيت يدويًا (ساعات)',
    houseSystem: 'نظام البيوت', placidus: 'بلاسيدوس', whole: 'البيوت الكاملة',
    calc: 'احسبي الخريطة', recalc: 'تعديل البيانات', saved: 'خريطتك محفوظة على جهازك',
    asc: 'الطالع', mc: 'وسط السماء', sun: 'الشمس', moon: 'القمر',
    planets: 'الكواكب', housesTitle: 'البيوت', aspects: 'الزوايا', aspectsHint: 'أقرب الزوايا أولًا',
    degree: 'الدرجة', sign: 'البرج', house: 'البيت', retro: 'رجوع',
    chartTitle: 'خريطة الميلاد', chartSub: 'العجلة السماوية لحظة ميلادك',
    todayTitle: 'النهاردة في السما', moonToday: 'القمر النهاردة', moonIn: 'القمر في برج', moonHouse: 'وبيعدّي بيتك',
    moonAspects: 'زوايا القمر النهاردة', transitsTitle: 'الكواكب العابرة على خريطتك', upcoming: 'أقرب الزوايا المهمة في الشهرين الجايين',
    noChart: 'لسه مفيش خريطة محفوظة. ابدأي ببيانات الميلاد.',
    synTitle: 'التوافق بين خريطتين', personA: 'الخريطة الأولى', personB: 'الخريطة الثانية',
    relationType: 'العلاقة بينكم', concern: 'إيه اللي يهمك تعرفيه؟',
    synCalc: 'احسبي التوافق', crossAspects: 'الزوايا بين الخريطتين', composite: 'الكومبوزيت (نقطة المنتصف)',
    compositeHint: 'الكومبوزيت بيتحسب بنص المسافة بين كل كوكب في الخريطتين، وبيرسم خريطة تالتة للعلاقة نفسها.',
    synScore: 'مؤشر الانسجام', report: 'قراءة العلاقة',
    learnTitle: 'المعاني', learnHint: 'اضغطي على أي كوكب أو برج أو زاوية تقرأي معناها.',
    aboutTitle: 'عن «فلك»', disclaimer: 'الفلك هنا للتعلم والتفسير الرمزي، مش تشخيص طبي أو نفسي، ومش تنبؤ بحوادث أو أمراض. القرارات في حياتك تفضلي صاحبتها.',
    credits: 'الحسابات الفلكية بمكتبة astronomy-engine المفتوحة المصدر (MIT)، ومقارنة ببيانات Swiss Ephemeris وJPL. مفيش سيرفر ولا حسابات ولا إعلانات.',
    unknownBadge: 'وقت غير معروف', approx: 'تقريبي', equalFromAsc: 'توزيع متساوي من الطالع',
    houseApproxPolar: 'خط العرض ده جوه الدايرة القطبية، وبيوت بلاسيدوس مش معرّفة رياضيًا هناك. البيوت المعروضة تقريبية (متساوية من الطالع)، خديها كإشارة عامة مش تفصيل دقيق.',
    houseApproxNum: 'الحل الرقمي لبيوت بلاسيدوس مش متماسك عند خط العرض ده، فالبيوت المعروضة تقريبية (متساوية من الطالع).',
    creditsDetail: 'المواضع محسوبة بمكتبة astronomy-engine المفتوحة (MIT) ومتقارنة بـSwiss Ephemeris. كيرون تقريبي: مداره محسوب من عناصر JPL SBDB (solution 171) وممكن يفرق ٠.١–٠.٥°، فمش متحقق زي باقي الكواكب. البيوت: بلاسيدوس بحل رقمي، ولو مش معرّفة (خطوط العرض العالية) بنستخدم توزيع متساوي من الطالع. التوقيت الصيفي من بيانات IANA عبر Intl.',
    strength: 'قوة الزاوية', orb: 'الأورب', applying: 'متزايدة', separating: 'منفصلة',
    houseCusp: 'بداية البيت', emptyList: 'مفيش زوايا قريبة كفاية.',
    planet: 'الكوكب', inSign: 'في برج', inHouse: 'في البيت'
  },
  signs: [
    { name: 'الحمل', glyph: '♈', element: 'نار', mode: 'أساسي', ruler: 'المريخ', key: 'البدايات والجرأة' },
    { name: 'الثور', glyph: '♉', element: 'تراب', mode: 'ثابت', ruler: 'الزهرة', key: 'الثبات واللذة الحسية' },
    { name: 'الجوزاء', glyph: '♊', element: 'هوا', mode: 'متغير', ruler: 'عطارد', key: 'الكلام والفضول' },
    { name: 'السرطان', glyph: '♋', element: 'ماء', mode: 'أساسي', ruler: 'القمر', key: 'البيت والمشاعر' },
    { name: 'الأسد', glyph: '♌', element: 'نار', mode: 'ثابت', ruler: 'الشمس', key: 'القلب والظهور' },
    { name: 'العذراء', glyph: '♍', element: 'تراب', mode: 'متغير', ruler: 'عطارد', key: 'التفاصيل والإتقان' },
    { name: 'الميزان', glyph: '♎', element: 'هوا', mode: 'أساسي', ruler: 'الزهرة', key: 'العلاقة والعدل' },
    { name: 'العقرب', glyph: '♏', element: 'ماء', mode: 'ثابت', ruler: 'بلوتو', key: 'العمق والتحول' },
    { name: 'القوس', glyph: '♐', element: 'نار', mode: 'متغير', ruler: 'المشتري', key: 'المعنى والسفر' },
    { name: 'الجدي', glyph: '♑', element: 'تراب', mode: 'أساسي', ruler: 'زحل', key: 'البناء والمسؤولية' },
    { name: 'الدلو', glyph: '♒', element: 'هوا', mode: 'ثابت', ruler: 'أورانوس', key: 'الحرية والفكرة' },
    { name: 'الحوت', glyph: '♓', element: 'ماء', mode: 'متغير', ruler: 'نبتون', key: 'الحلم والرحمة' }
  ],
  planets: {
    Sun: { name: 'الشمس', glyph: '☉', role: 'قلبك وهويّتك' },
    Moon: { name: 'القمر', glyph: '☽', role: 'مشاعرك وأمانك' },
    Mercury: { name: 'عطارد', glyph: '☿', role: 'عقلك وكلامك' },
    Venus: { name: 'الزهرة', glyph: '♀', role: 'حبّك وذوقك' },
    Mars: { name: 'المريخ', glyph: '♂', role: 'طاقتك وغضبك' },
    Jupiter: { name: 'المشتري', glyph: '♃', role: 'حظّك وتوسّعك' },
    Saturn: { name: 'زحل', glyph: '♄', role: 'حدودك ومسؤوليتك' },
    Uranus: { name: 'أورانوس', glyph: '♅', role: 'تمرّدك وحريتك' },
    Neptune: { name: 'نبتون', glyph: '♆', role: 'أحلامك وحدسك' },
    Pluto: { name: 'بلوتو', glyph: '♇', role: 'قوّتك وتحوّلك' },
    Chiron: { name: 'كيرون', glyph: '⚷', role: 'جرحك القديم وشفاءك' },
    NorthNode: { name: 'العقدة الشمالية', glyph: '☊', role: 'اتجاه نموّك' },
    Asc: { name: 'الطالع', glyph: 'AC', role: 'الواجهة اللي الناس تشوفها' },
    MC: { name: 'وسط السماء', glyph: 'MC', role: 'طريقك العام وطموحك' }
  },
  houses: [
    { name: 'البيت الأول', field: 'ذاتك وجسمك وطريقة بدايتك في أي حاجة' },
    { name: 'البيت الثاني', field: 'فلوسك وقيمتك وإحساسك بالأمان المادي' },
    { name: 'البيت الثالث', field: 'الكلام والتعلم اليومي والأخوات والمواصلات' },
    { name: 'البيت الرابع', field: 'البيت والعيلة والأصل والجذور' },
    { name: 'البيت الخامس', field: 'الحب والإبداع والفرح والأطفال' },
    { name: 'البيت السادس', field: 'الشغل اليومي والعادة والصحة والخدمة' },
    { name: 'البيت السابع', field: 'الشريك والزواج والعقود والناس اللي في وشك' },
    { name: 'البيت الثامن', field: 'العمق والحميمية والتحول والفلوس المشتركة' },
    { name: 'البيت التاسع', field: 'السفر البعيد والدراسة والإيمان والمعنى' },
    { name: 'البيت العاشر', field: 'الشهرة والشغل العام ومكانك في الدنيا' },
    { name: 'البيت الحداشر', field: 'الصحاب والأحلام الكبيرة والمجتمع' },
    { name: 'البيت الثاني عشر', field: 'الوحدة واللاوعي والروحانية والانسحاب' }
  ],
  planetInHouse: {
    Sun: 'هنا بتلمعي أكتر، وهنا بتدوري على تقدير الناس ليكي.',
    Moon: 'هنا قلبك بيرتاح، وهنا بتحتاجي إحساس بالأمان.',
    Mercury: 'هنا دماغك شغالة على طول، وهنا بتفكري وتتكلمي كتير.',
    Venus: 'هنا بتدّي حب وجمال، وهنا بتحبي الدلع والذوق.',
    Mars: 'هنا طاقتك بتولّع، وهنا بتتحركي وتنافسي بسرعة.',
    Jupiter: 'هنا بيتفتحلك باب كبير، وهنا بتحبي التوسّع والكرم.',
    Saturn: 'هنا الدرس صعب شوية، وهنا بتتعلّمي الصبر والجدية.',
    Uranus: 'هنا بتحبي تكسري القاعدة، وهنا محتاجة حرية.',
    Neptune: 'هنا الحلم بيغرقك، وهنا حدسك وفنّك بيبقوا أقوى.',
    Pluto: 'هنا بتحصلي تحولات عميقة، وهنا قوتك بتظهر.',
    Chiron: 'هنا الجرح القديم، وهنا كمان مصدر حكمتك.',
    NorthNode: 'هنا اتجاه نموّك، وهنا الحاجة اللي كل شوية تترمي في طريقك.'
  },
  aspects: {
    conjunction: { name: 'اقتران', glyph: '☌', flavor: 'الاقتران بيخلط الطاقتين في بعض، بيقوّيهم وبيلغوا المسافة بينهم.' },
    opposition: { name: 'مقابلة', glyph: '☍', flavor: 'المقابلة شد وحل، بتخليكي تشوفي الحاجة من وشين وتوازني بينهم.' },
    trine: { name: 'تسديس', glyph: '△', flavor: 'التسديس سهولة وطبيعية، الطاقة بتتحرك فيها من غير مقاومة.' },
    square: { name: 'تربيع', glyph: '□', flavor: 'التربيع احتكاك، بيوجع شوية بس هو اللي بيدفعك تنمو.' },
    sextile: { name: 'تسديد', glyph: '⚹', flavor: 'التسديد فرصة بتتفتح لو مدّيتي إيدك، مش هدية بتيجي لوحدها.' },
    quincunx: { name: 'اختلاف الخمسين', glyph: '⚻', flavor: 'زاوية غريبة، الطاقتين مش فاهمين بعض ومحتاجين تعديل مستمر.' },
    semisextile: { name: 'نصف تسديد', glyph: '⚺', flavor: 'لمسة خفيفة، بتنبّهي لنقطة صغيرة في الطريق.' },
    semisquare: { name: 'نصف تربيع', glyph: '∠', flavor: 'حتّة خناقة صغيرة، بتظهر في التفاصيل.' },
    sesquiquadrate: { name: 'تربيع ونص', glyph: '⚼', flavor: 'توتر مستتر، بيرجع يبان لما تضغطي على نفسك.' }
  },
  phases: [
    { name: 'محاق', line: 'بداية جديدة، الطاقة لسه جوّه، وقت التخطيط.' },
    { name: 'هلال متزايد', line: 'بذرة بتكبر، بداية الأمل والخطوة الأولى.' },
    { name: 'تربيع أول', line: 'أول احتكاك، محتاجة قرار وتحرك.' },
    { name: 'أحدب متزايد', line: 'الطريق واضح، والشغل محتاج صبر.' },
    { name: 'بدر', line: 'كل حاجة ظاهرة، وقت الحصاد والوضوح.' },
    { name: 'أحدب متناقص', line: 'وقت المشاركة، تفهمي اللي حصل وتنقّي.' },
    { name: 'تربيع أخير', line: 'وقت تسيبي اللي مش نافع وتعدّلي المسار.' },
    { name: 'هلال متناقص', line: 'هدوء ومراجعة، طاقة بتنضف المكان.' }
  ],
  relation: {
    types: ['حب', 'خطوبة', 'زواج', 'صداقة', 'علاقة معقّدة', 'شخص بشوفه كتير'],
    concerns: ['توافق عام', 'مشاعره ناحيتي', 'المستقبل', 'الخلافات', 'أنا وهو جوه العلاقة دي إيه']
  }
},
en: {}
};
window.FALAK_TEXT.ar.planetInSign = {
  Sun: [
    'روحك بدايات وجرأة، بتحبي تكوني أول واحدة تتحرك، والصبر أحيانًا بيعصّي عليكي.',
    'هويّتك ثبات وهدوء، بتحبي الحاجات الحقيقية اللي تتلمس، وبتثبتي على مهل.',
    'أنتِ فضول وكلام، دماغك بتلف بسرعة، وبتلاقي نفسك في الأسئلة والحكايات.',
    'قلبك بيتك وعيلتك، بتحمي اللي بتحبيه، ومشاعرك بتحكم يومك أكتر من أي حاجة.',
    'أنتِ حضور وقلب كبير، بتحبي تكوني مرئية، والكلام عنك بيفرق.',
    'دقتك هي هويتك، بتحبي تنظّمي وتظبّطي، وبتحسي بالأمان لما كل حاجة في مكانها.',
    'أنتِ علاقة وتوازن، بتشوفي نفسك في عين اللي قصادك، وبتحبي الجمال والعدل.',
    'عمقك هو قوتك، بتحبي بكل حاجة أو مش بتحبي، ومش بترضي بالسطح.',
    'روحك سفر ومعنى، بتحبي الحرية والأسئلة الكبيرة، والملل بيكسرك.',
    'أنتِ بناء ومسؤولية، بتفكري بعيد، وبتستحقي اللي بتوصليله بتعبك.',
    'أنتِ فكرة مختلفة، بتحبي تكوني على مسافة وتشوفي الدنيا بطريقتك.',
    'أنتِ حلم وإحساس، بتحسي بكل حاجة حواليك، وخيالك أوسع من الواقع.'
  ],
  Moon: [
    'مشاعرك سريعة ومباشرة، بتزعلي بسرعة وبتصالحتي بسرعة، ومش بتحبي تستني.',
    'أمانك في الثبات واللمسة الحلوة، والتغيير المفاجئ بيلخبطك.',
    'قلبك بيهدى لما تتكلمي وتفهمي، والكلام معاكي هو طريقة حبك.',
    'مشاعرك عميقة وبتلمسي كل حاجة، وبيتك وحضن أمك هو الأمان.',
    'محتاجة حد يشوفك ويقولك إنك مهمة، وقلبك كبير بس كرامتك أكبر.',
    'بتحسي بالأمان لما الحاجة تبقى مرتّبة، وبتعبّري عن حبك بالخدمة.',
    'مشاعرك محتاجة سلام وحد لطيف جنبك، والخناقة بتتعبك بسرعة.',
    'بتحبي بعمق وغيرة، ومش بتفتحي قلبك لحد بسهولة.',
    'محتاجة مساحة وضحك وحرية، والتقييد بيموّتك من جوّه.',
    'بتخبي مشاعرك وبتعبّري بالأفعال، وأمانك إنك مسيطرة على حياتك.',
    'مشاعرك بتفهميها بعقلك، ومحتاجة مساحة شخصية، والزحمة العاطفية بتتعبك.',
    'قلبك إسفنجة، بتحسي بمزاج الناس، ومحتاجة وقت لوحدك ترجعي لنفسك.'
  ],
  Mercury: [
    'بتفكري بسرعة وبتقولي اللي عندك على طول، والكلام المطوّل بيملّلك.',
    'بتفكري بهدوء وبتأكدي قبل ما تقرري، ورأيك صعب يتغير.',
    'دماغك زي الراديو، بتتنقلي بين أفكار كتير وبتتكلمي بسرعة وبلباقة.',
    'بتفكري بمشاعرك، وذاكرتك قوية على التفاصيل القديمة، وبتحبي الكلام الحميم.',
    'بتتكلمي بحضور وثقة، وبتحبي تحكي الحكاية بشكل درامي شوية.',
    'عقلك تحليلي ومنظّم، بتلاحظي الغلطة الصغيرة، وبتكتبي كويس.',
    'بتفكري في رأي الناس، وبتحبي الكلام اللطيف المتوازن، ومش بتحبي الجدال.',
    'بتفكري بعمق وبتحبي تعرفي المخفي، وكلامك قليل بس تقيل.',
    'بتفكري بالصورة الكبيرة، وبتحبي الفلسفة والنكتة، والتفاصيل بتملّلك.',
    'كلامك مدروس وعملي، وبتفكري على المدى الطويل، والكلام الفاضي مش ليكي.',
    'عقلك مبتكر وشايف الحاجة من برّه، وبتحبي الأفكار الغريبة.',
    'بتفكري بالصور والإحساس، وبتحكي الحكاية بشكل شاعري، والمنطق مش دايماً أولويتك.'
  ],
  Venus: [
    'بتحبي الحب السريع والجرأة، وبتنجذبي للي عنده مبادرة، والملل عدوّك.',
    'بتحبي الحب الحسي الهادئ، اللمسة والهدية، والاستقرار أهم من الإثارة.',
    'بتحبي الكلام والضحك والفضول، والحب عندك حكاية بتتحكي مش بس إحساس.',
    'بتحبي بعمق وحنية، ومحتاجة حد يحس بيكي ويرجعلك بيت.',
    'بتحبي التقدير والهدايا الكبيرة، وعايزة حد يفتخر بيكي قدام الناس.',
    'بتحبي الحب العملي، اللي يهتم بالتفاصيل ويعمل حاجات صغيرة تفيدك.',
    'بتحبي الجمال والرومانسية والتوازن، ومحتاجة حد يعاملك بلطف وعدل.',
    'بتحبي بشدّة وحصرية، ومش بترضي بحب نصّه.',
    'بتحبي المغامرة والضحك والسفر، والعلاقة اللي بتحبسك بتهرب منها.',
    'بتحبي الحب الجدي اللي بيبني، والالتزام عندك أهم من الكلام الحلو.',
    'بتحبي الصداقة والحرية، والعلاقة اللي فيها مساحة بتعيش أكتر.',
    'بتحبي بحنية وحلم، وبتدّي أكتر من ما تاخدي، ومحتاجة حد يراعي إحساسك.'
  ]
};
window.FALAK_TEXT.ar.planetInSign.Mars = [
  'طاقتك نار، بتتحركي أول واحدة، وغضبك بيولّع بسرعة وبيطفي بسرعة.',
  'بتتحركي ببطء وثبات، وغضبك بيتراكم، ولما تقرري حاجة مفيش رجوع.',
  'طاقتك في الكلام والحركة، بتحبي تناقشي وتجادلي، والصبر مش أقوى حاجة عندك.',
  'بتدافعي عن اللي بتحبيه، وغضبك بيدخل جوّه، وبتشتغلي بالإحساس.',
  'طاقتك مسرح، بتحبي تباني وتنجزي، وكرامتك خط أحمر.',
  'بتشتغلي بدقة وصبر، وطاقتك بتطلع في التفاصيل، وغضبك بيبان في النقد.',
  'بتتحركي لما الحاجة تبقى عادلة، والمواجهة بتتعبك، وبتدوري على حل وسط.',
  'طاقتك عميقة ومركّزة، وغضبك صامت وتقيل، ومش بتنسي بسهولة.',
  'طاقتك في السفر والحركة، وبتحبي الحماس، والروتين بيطفي نارك.',
  'طاقتك مدروسة، بتشتغلي طويل وبتحققي، وغضبك بيتحوّل لشغل.',
  'بتتحركي لأجل فكرة، ومش بتحبي الأوامر، وطاقتك بتبان في الجماعة.',
  'طاقتك بتبان وبتختفي، وبتشتغلي بالإلهام، وغضبك بيتحوّل دموع أو انسحاب.'
];
window.FALAK_TEXT.ar.planetInSign.Jupiter = [
  'حظّك في البدايات والجرأة، وبتكبري لما تاخدي المبادرة.',
  'حظّك في البناء والاستقرار، وبتوسّعي بالحاجات الحقيقية.',
  'حظّك في الكلام والتعلم، وكل حكاية بتفتحلك باب.',
  'حظّك في البيت والعيلة، وبتكبري لما تحتوي الناس.',
  'حظّك في الظهور والكرم، وبتكبري لما تفرحي قلبك.',
  'حظّك في الشغل المتقن، وبتوسّعي بالمهارة والخدمة.',
  'حظّك في العلاقات والشراكة، واللي بييجي من الناس بيكبرك.',
  'حظّك في العمق، وبتوسّعي بالتحولات والفلوس المشتركة.',
  'حظّك في السفر والمعنى، وبتوسّعي بالتعلم والإيمان.',
  'حظّك في البناء الطويل، وبتوسّعي بالصبر والالتزام.',
  'حظّك في الأفكار والمجتمع، وبتوسّعي بالشبكة والناس.',
  'حظّك في الإحساس والروحانية، وبتوسّعي بالرحمة والخيال.'
];
window.FALAK_TEXT.ar.planetInSign.Saturn = [
  'درسك إنك تتحركي من غير ما تستني إذن، وإن الصبر على نفسك مش ضعف.',
  'درسك في الأمان والفلوس، وبتتعلمي القيمة من التعب.',
  'درسك في الكلام والتركيز، وبتتعلمي إن كل حاجة محتاجة دراسة.',
  'درسك في المشاعر والبيت، وبتتعلمي تحمي قلبك من غير ما تقفليه.',
  'درسك في الظهور والثقة، وبتتعلمي إن قيمتك مش من تصفيق الناس.',
  'درسك في الكمال والخوف من الغلط، وبتتعلمي إن الناقص كمان مقبول.',
  'درسك في العلاقة والعدل، وبتتعلمي الحدود في الحب.',
  'درسك في السيطرة والخوف من الفقد، وبتتعلمي تسيبي اللي بيوجع.',
  'درسك في المعنى والإيمان، وبتتعلمي إن الحكمة بتتعب.',
  'درسك في المسؤولية والنجاح، وبتتعلمي إن البناء محتاج وقت.',
  'درسك في الانتماء والاختلاف، وبتتعلمي تكوني مختلفة ومش لوحدك.',
  'درسك في الحدود مع الناس، وبتتعلمي تقولي لأ من غير ذنب.'
];
window.FALAK_TEXT.ar.planetInSign.Uranus = [
  'تمرّدك على القيود، وبتغييري حياتك بسرعة لما تحسي بالضيق.',
  'تمرّدك على الروتين، وبتغييري طريقة كسبك وقيمك.',
  'تمرّدك في الأفكار والكلام، وعقلك بيكسر القوالب.',
  'تمرّدك في البيت والعيلة، وبتغييري شكل الحياة اللي اتربيتي عليها.',
  'تمرّدك في التعبير عن نفسك، وبتكسري شكل الظهور المتوقع.',
  'تمرّدك على الشغل التقليدي، وبتغييري طريقتك في الروتين.',
  'تمرّدك في العلاقات، وبتدوّري على شكل جديد للشراكة.',
  'تمرّدك في العمق، وبتغييري جذريًا لما تحسي بالخطر.',
  'تمرّدك في المعنى، وبتكسري القواعد اللي مش مقنعاكي.',
  'تمرّدك على السلطة، وبتدوّري على نجاح بطريقتك.',
  'تمرّدك في الفكر والمجتمع، وبتشوفي المستقبل قبل الناس.',
  'تمرّدك هادي، وبتغييري الحكاية من جوّه.'
];
window.FALAK_TEXT.ar.planetInSign.Neptune = [
  'حدسك بيدفعك للبداية، وبتتحمسي لحلم وبعدين تدوري على اللي تحته.',
  'أحلامك في الأمان والجمال، وبتتخيلي حياة هادية وحقيقية.',
  'خيالك في الكلام والصور، وبتصيغي الأحلام بكلمات.',
  'حدسك مربوط بالبيت والعيلة، وبتشمّي مزاج الناس قبل ما يتكلموا.',
  'بتحلمي بحب كبير وظهور، والفن عندك طريقة تفهمي بيها نفسك.',
  'بتتخيلي الكمال في التفاصيل، وبتدوّري على معنى في الخدمة.',
  'بتحلمي بالحب المثالي، وحدسك بيشتغل في العلاقات.',
  'حدسك عميق، وبتفهمي اللي مش بيتقال، وبتنجذبي للغامض.',
  'بتحلمي بمعنى كبير، وبتدوّري على إيمان وسفر يوسّع روحك.',
  'أحلامك عملية، وبتتخيلي نجاح كبير وبتشتغلي عليه.',
  'حدسك في الأفكار والمجتمع، وبتتخيلي عالم أحسن.',
  'أنتِ أقرب واحدة للحلم، وإحساسك بيسبق كلامك، وبتتأثري بكل حاجة.'
];
window.FALAK_TEXT.ar.planetInSign.Pluto = [
  'تحوّلك بيبدأ من نفسك، وبتغييري حياتك بقرار جرئ.',
  'تحوّلك في القيمة والأمان، وبتغيّري علاقتك بالفلوس والحاجات.',
  'تحوّلك في الأفكار والكلام، وبتغيّري طريقة تفكيرك جذريًا.',
  'تحوّلك في البيت والمشاعر، وبتغييري شكل الأمان عندك.',
  'تحوّلك في الظهور والقلب، وبتغييري شكل الحب والتقدير.',
  'تحوّلك في الشغل والروتين، وبتغيّري طريقة حياتك اليومية.',
  'تحوّلك في العلاقات، وبتغيّري شكل الشراكة عندك.',
  'تحوّلك عميق وجذري، وبتخرجي من كل تجربة شخص تاني.',
  'تحوّلك في المعنى والإيمان، وبتغييري نظرتك للدنيا.',
  'تحوّلك في المكانة والسلطة، وبتغييري تعريفك للنجاح.',
  'تحوّلك في الجماعة والأفكار، وبتغييري شكل انتمائك.',
  'تحوّلك روحاني، وبتغييري من جوّه بشكل هادي وعميق.'
];
window.FALAK_TEXT.ar.planetInSign.Chiron = [
  'جرحك في الثقة إنك تقدري تبدأي لوحدك، وشفاءك بييجي لما تتحركي رغم الخوف.',
  'جرحك في الإحساس إنك كفاية، وشفاءك بييجي من القيمة اللي جوّاكي.',
  'جرحك في إن حد يسمعك، وشفاءك بييجي من الكلام اللي بتكتبيه وتقوليه.',
  'جرحك في البيت والحنية، وشفاءك بييجي لما تدّي الحنية اللي نفسك فيها.',
  'جرحك في التقدير والظهور، وشفاءك بييجي لما تفرحي نفسك بنفسك.',
  'جرحك في الكمال والخوف من الغلط، وشفاءك بييجي لما تسامحي نفسك.',
  'جرحك في العلاقة والعدل، وشفاءك بييجي لما تختاري حد يحترمك.',
  'جرحك في الفقد والسيطرة، وشفاءك بييجي لما تثقّي تاني.',
  'جرحك في المعنى والإيمان، وشفاءك بييجي من رحلة تلاقي فيها نفسك.',
  'جرحك في الإحساس إنك مسؤولة عن كل حاجة، وشفاءك بييجي لما تسمحي لنفسك ترتاحي.',
  'جرحك في الانتماء، وشفاءك بييجي من جماعة تفهمك.',
  'جرحك في الحساسية الزيادة، وشفاءك بييجي من الحدود والرحمة بنفسك.'
];
window.FALAK_TEXT.ar.planetInSign.NorthNode = [
  'اتجاه نموّك إنك تعتمدي على نفسك وتاخدي قرارك بنفسك.',
  'اتجاه نموّك إنك تبني أمان حقيقي وتستقري.',
  'اتجاه نموّك في الكلام والتعلم والفضول، وإنك تسألي أكتر.',
  'اتجاه نموّك ناحية البيت والمشاعر والحنية.',
  'اتجاه نموّك إنك تظهري وتعبّري عن نفسك بجرأة.',
  'اتجاه نموّك في الخدمة والتفاصيل والروتين الصحي.',
  'اتجاه نموّك في العلاقات والتوازن والشراكة.',
  'اتجاه نموّك في العمق والثقة والتحول.',
  'اتجاه نموّك في المعنى والسفر والإيمان.',
  'اتجاه نموّك في المسؤولية والبناء والنجاح.',
  'اتجاه نموّك في المجتمع والأفكار والحرية.',
  'اتجاه نموّك في الرحمة والإحساس والروحانية.'
];
window.FALAK_TEXT.ar.pairs = {
  'Sun|Moon': 'قلبك ومشاعرك بيتكلموا مع بعض: اللي بتحبيه واللي بتحتاجيه في نفس الخط.',
  'Sun|Mercury': 'هويّتك وكلامك: بتحبي تشرحي نفسك، والكلام بيعرّف عنك.',
  'Sun|Venus': 'أنتِ والحب: حضورك لطيف، وبتحبي تكوني محبوبة ومرغوبة.',
  'Sun|Mars': 'أنتِ والحركة: طاقتك بتبان في اللي بتعمليه، وقرارك سريع.',
  'Sun|Jupiter': 'أنتِ والتوسّع: بتحبي تكبري، والتفاؤل جزء من شخصيتك.',
  'Sun|Saturn': 'أنتِ والمسؤولية: بتشدّي على نفسك، وبتستحقي اللي بتبنيه.',
  'Sun|Uranus': 'أنتِ والحرية: بتحبي تكوني مختلفة، ومش بتحبي القوالب.',
  'Sun|Neptune': 'أنتِ والحلم: حساسيتك عالية، وخيالك بيصبغ يومك.',
  'Sun|Pluto': 'أنتِ والقوة: بتحوّلي نفسك من جوّه، وقوتك بتبان في الأزمات.',
  'Sun|Chiron': 'أنتِ والجرح: حساسيتك نابعة من مكان قديم، وبتشفي غيرك بيه.',
  'Sun|NorthNode': 'أنتِ واتجاه نموّك: شخصيتك بتبني نفسها في الطريق ده.',
  'Moon|Mercury': 'مشاعرك وكلامك: بتحكي اللي حاسة بيه، والكلام بيريّحك.',
  'Moon|Venus': 'مشاعرك وحبك: بتحبي بحنية، ومحتاجة حب حنين.',
  'Moon|Mars': 'مشاعرك وغضبك: بتتحركي بالإحساس، وزعلك بيطلع حركة.',
  'Moon|Jupiter': 'مشاعرك وتفاؤلك: بتحبي الراحة والضحك، وقلبك كبير.',
  'Moon|Saturn': 'مشاعرك وحدودك: بتخبي اللي حاسة بيه، ومحتاجة أمان.',
  'Moon|Uranus': 'مشاعرك وحريتك: محتاجة مساحة، والتغيير بيلخبط إحساسك.',
  'Moon|Neptune': 'مشاعرك وحدسك: إحساسك بيسبق الكلام، وبتتأثري بسرعة.',
  'Moon|Pluto': 'مشاعرك وعمقك: بتحسي بكل حاجة بقوة، والتحول بيمر بمشاعر.',
  'Moon|Chiron': 'مشاعرك وجرحك: حساسيتك بتلمس الجرح القديم، وشفاءك بييجي بالحنية.',
  'Moon|NorthNode': 'مشاعرك وطريقك: قلبك بيدلّك على اتجاه نموّك.',
  'Mercury|Venus': 'كلامك وحبك: بتعبّري عن حبك بالكلام الحلو، وذوقك في اختيار الكلمات.',
  'Mercury|Mars': 'كلامك وغضبك: بتردّي بسرعة، والجدال بيولّع دماغك.',
  'Mercury|Jupiter': 'عقلك وتوسّعك: بتحبي تتعلمي كتير، وأفكارك كبيرة.',
  'Mercury|Saturn': 'عقلك وحدودك: تفكيرك جدي ومنظّم، وبتفكري قبل ما تتكلمي.',
  'Mercury|Uranus': 'عقلك وتمردك: أفكارك جريئة، وبتفاجئي الناس برأيك.',
  'Mercury|Neptune': 'عقلك وحدسك: بتفهمي بالإحساس، وخيالك بيسبق المنطق.',
  'Mercury|Pluto': 'عقلك وعمقك: بتفكري في اللي تحت السطح، وكلامك بيأثر.',
  'Mercury|Chiron': 'عقلك وجرحك: كلامك بيلمس نقطة قديمة، وبتعبّري عن وجعك بالكلمة.',
  'Mercury|NorthNode': 'عقلك وطريقك: التعلم والكلام هما طريق نموّك.',
  'Venus|Mars': 'حبك وطاقتك: انجذاب قوي، والحب عندك فيه حركة وشغف.',
  'Venus|Jupiter': 'حبك وتوسّعك: بتحبي الكرم والضحك، وقلبك واسع.',
  'Venus|Saturn': 'حبك وحدودك: بتحبي الالتزام، ومحتاجة أمان في العلاقة.',
  'Venus|Uranus': 'حبك وحريتك: بتحبي الجديد، والروتين بيطفي شغفك.',
  'Venus|Neptune': 'حبك وحلمك: بتحبي الحب المثالي، وبتتخيلي أكتر من الواقع.',
  'Venus|Pluto': 'حبك وعمقك: بتحبي بشدّة، والغيرة والتحول جزء من الحكاية.',
  'Venus|Chiron': 'حبك وجرحك: الحب بيفتح جرح قديم، وبيشفي ببطء.',
  'Venus|NorthNode': 'حبك وطريقك: العلاقة هي مدرستك في النمو.',
  'Mars|Jupiter': 'طاقتك وتوسّعك: حماسك كبير، وبتتحركي بسرعة نحو الفرص.',
  'Mars|Saturn': 'طاقتك وحدودك: بتشتغلي بجد، والصبر بيبني قوتك.',
  'Mars|Uranus': 'طاقتك وتمردك: بتحبي الحركة المفاجئة، والقرار السريع بيشدّك.',
  'Mars|Neptune': 'طاقتك وحلمك: بتتحركي بالإلهام، وأحيانًا الطاقة بتتشتت.',
  'Mars|Pluto': 'طاقتك وعمقك: إصرارك قوي، وبتقدري تتحملي ضغط كبير.',
  'Mars|Chiron': 'طاقتك وجرحك: بتدافعي عن نقطة حساسة، وبتتحركي لما توجعك.',
  'Mars|NorthNode': 'طاقتك وطريقك: الشجاعة هي اللي بتفتحلك الباب.',
  'Jupiter|Saturn': 'توسّعك وحدودك: بين الحماس والانضباط، وبتتعلمي توازني.',
  'Jupiter|Uranus': 'توسّعك وتمردك: بتدوّري على حرية كبيرة، والأفكار الجديدة بتجذبك.',
  'Jupiter|Neptune': 'توسّعك وحلمك: إيمانك كبير، وخيالك بيوسّع الدنيا.',
  'Jupiter|Pluto': 'توسّعك وعمقك: طموحك كبير، والقوة بتكبرك.',
  'Jupiter|Chiron': 'توسّعك وجرحك: بتشفي غيرك بالكلام والحكمة.',
  'Jupiter|NorthNode': 'توسّعك وطريقك: التعلم والسفر هما اتجاه نموّك.',
  'Saturn|Uranus': 'حدودك وحريتك: بين الالتزام والتمرد، وبتدوّري على شكل حياتك الخاص.',
  'Saturn|Neptune': 'حدودك وحلمك: بتدوّري على معنى واقعي للحلم، والوهم بيتكسر بالتجربة.',
  'Saturn|Pluto': 'حدودك وقوتك: بتبني قوة حقيقية بالصبر، والتحول صعب بس بيقوّيكي.',
  'Saturn|Chiron': 'حدودك وجرحك: الجرح بيعلّمك الصبر، وبتشفي بالوقت.',
  'Saturn|NorthNode': 'حدودك وطريقك: المسؤولية هي مفتاح نموّك.',
  'Uranus|Neptune': 'تمردك وحلمك: جيل بيدوّر على عالم جديد، وحدسك بيسبق وقتك.',
  'Uranus|Pluto': 'تمردك وقوتك: تغيير جذري، وبتكسري اللي مش نافع.',
  'Uranus|Chiron': 'تمردك وجرحك: الشفاء بييجي لما تخرجي عن القالب.',
  'Uranus|NorthNode': 'تمردك وطريقك: الاختلاف هو طريق نموّك.',
  'Neptune|Pluto': 'حلمك وعمقك: تحول هادي وعميق، وإحساسك بيسبق الأحداث.',
  'Neptune|Chiron': 'حلمك وجرحك: حساسيتك جرح وشفاء في نفس الوقت.',
  'Neptune|NorthNode': 'حلمك وطريقك: الروحانية والرحمة هما اتجاهك.',
  'Pluto|Chiron': 'عمقك وجرحك: تحولك بيبدأ من الجرح، وقوتك بتتولد منه.',
  'Pluto|NorthNode': 'عمقك وطريقك: القوة والتحول هما مدرستك.',
  'Chiron|NorthNode': 'جرحك وطريقك: الشفاء نفسه هو اتجاه نموّك.'
};
window.FALAK_TEXT.en = {
  dir: 'ltr',
  ui: {
    appName: 'Falak', tagline: 'Your sky, mapped',
    navChart: 'My chart', navToday: 'Today', navSyn: 'Synastry', navLearn: 'Meanings', navAbout: 'About',
    install: 'Install app', installHint: 'Add Falak to your home screen and open it offline',
    lang: 'عربي',
    name: 'Name (optional)', birthDate: 'Birth date', birthTime: 'Birth time',
    unknownTime: 'Time unknown', unknownTimeHint: 'With an unknown time we use 12:00 noon; the Ascendant and houses become estimates.',
    place: 'Birth place', searchCity: 'Search a city…', lat: 'Latitude', lon: 'Longitude', tz: 'Time zone',
    dstAuto: 'Daylight saving is read from the time-zone data automatically', offsetOverride: 'Manual UTC offset (hours)',
    houseSystem: 'House system', placidus: 'Placidus', whole: 'Whole sign',
    calc: 'Cast the chart', recalc: 'Edit details', saved: 'Your chart is saved on this device',
    asc: 'Ascendant', mc: 'Midheaven', sun: 'Sun', moon: 'Moon',
    planets: 'Planets', housesTitle: 'Houses', aspects: 'Aspects', aspectsHint: 'tightest first',
    degree: 'Degree', sign: 'Sign', house: 'House', retro: 'retrograde',
    chartTitle: 'Birth chart', chartSub: 'The sky at the moment you were born',
    todayTitle: 'The sky today', moonToday: 'Moon today', moonIn: 'Moon in', moonHouse: 'transiting your house',
    moonAspects: "Today's Moon aspects", transitsTitle: 'Transits to your chart', upcoming: 'Major exact aspects in the next two months',
    noChart: 'No chart saved yet. Start with your birth details.',
    synTitle: 'Between two charts', personA: 'First chart', personB: 'Second chart',
    relationType: 'What you are to each other', concern: 'What you want to understand',
    synCalc: 'Compare charts', crossAspects: 'Aspects between the charts', composite: 'Composite chart (midpoints)',
    compositeHint: 'The composite takes the midpoint between each planet in both charts, drawing a third chart for the relationship itself.',
    synScore: 'Harmony index', report: 'Relationship reading',
    learnTitle: 'Meanings', learnHint: 'Tap any planet, sign or aspect to read about it.',
    aboutTitle: 'About Falak', disclaimer: 'Astrology here is for study and symbolic reflection. It is not medical or psychological diagnosis and does not predict accidents or illness. Your decisions stay yours.',
    credits: 'Positions computed with the open-source astronomy-engine library (MIT), cross-checked against Swiss Ephemeris and JPL data. No server, no accounts, no ads.',
    unknownBadge: 'unknown time', approx: 'approximate', equalFromAsc: 'equal from Ascendant',
    houseApproxPolar: 'This latitude is inside the polar circle, where Placidus houses are not mathematically defined. The houses shown are an approximation (equal from the Ascendant); read them as a general indication, not as exact detail.',
    houseApproxNum: 'The numerical Placidus solution is not stable at this latitude, so the houses shown are an approximation (equal from the Ascendant).',
    creditsDetail: 'Positions computed with the open-source astronomy-engine library (MIT) and compared against Swiss Ephemeris. Chiron is approximate: its orbit comes from JPL SBDB elements (solution 171) and can differ by 0.1-0.5 degrees, so it is not verified like the other planets. Houses: Placidus solved numerically; where it is undefined (high latitudes) we show equal houses from the Ascendant. DST comes from IANA time-zone data via Intl.',
    strength: 'Aspect strength', orb: 'Orb', applying: 'applying', separating: 'separating',
    houseCusp: 'Cusp', emptyList: 'No aspects within orb.',
    planet: 'Planet', inSign: 'in', inHouse: 'in house'
  },
  signs: [
    { name: 'Aries', glyph: '♈', element: 'Fire', mode: 'Cardinal', ruler: 'Mars', key: 'beginnings and nerve' },
    { name: 'Taurus', glyph: '♉', element: 'Earth', mode: 'Fixed', ruler: 'Venus', key: 'steadiness and pleasure' },
    { name: 'Gemini', glyph: '♊', element: 'Air', mode: 'Mutable', ruler: 'Mercury', key: 'words and curiosity' },
    { name: 'Cancer', glyph: '♋', element: 'Water', mode: 'Cardinal', ruler: 'Moon', key: 'home and feeling' },
    { name: 'Leo', glyph: '♌', element: 'Fire', mode: 'Fixed', ruler: 'Sun', key: 'heart and presence' },
    { name: 'Virgo', glyph: '♍', element: 'Earth', mode: 'Mutable', ruler: 'Mercury', key: 'detail and craft' },
    { name: 'Libra', glyph: '♎', element: 'Air', mode: 'Cardinal', ruler: 'Venus', key: 'relationship and balance' },
    { name: 'Scorpio', glyph: '♏', element: 'Water', mode: 'Fixed', ruler: 'Pluto', key: 'depth and transformation' },
    { name: 'Sagittarius', glyph: '♐', element: 'Fire', mode: 'Mutable', ruler: 'Jupiter', key: 'meaning and travel' },
    { name: 'Capricorn', glyph: '♑', element: 'Earth', mode: 'Cardinal', ruler: 'Saturn', key: 'building and duty' },
    { name: 'Aquarius', glyph: '♒', element: 'Air', mode: 'Fixed', ruler: 'Uranus', key: 'freedom and ideas' },
    { name: 'Pisces', glyph: '♓', element: 'Water', mode: 'Mutable', ruler: 'Neptune', key: 'dream and mercy' }
  ],
  planets: {
    Sun: { name: 'Sun', glyph: '☉', role: 'your core and identity' },
    Moon: { name: 'Moon', glyph: '☽', role: 'your feelings and safety' },
    Mercury: { name: 'Mercury', glyph: '☿', role: 'your mind and words' },
    Venus: { name: 'Venus', glyph: '♀', role: 'your love and taste' },
    Mars: { name: 'Mars', glyph: '♂', role: 'your drive and anger' },
    Jupiter: { name: 'Jupiter', glyph: '♃', role: 'your growth and luck' },
    Saturn: { name: 'Saturn', glyph: '♄', role: 'your limits and duty' },
    Uranus: { name: 'Uranus', glyph: '♅', role: 'your freedom and rebellion' },
    Neptune: { name: 'Neptune', glyph: '♆', role: 'your dreams and intuition' },
    Pluto: { name: 'Pluto', glyph: '♇', role: 'your power and rebirth' },
    Chiron: { name: 'Chiron', glyph: '⚷', role: 'your old wound and healing' },
    NorthNode: { name: 'North Node', glyph: '☊', role: 'your growth direction' },
    Asc: { name: 'Ascendant', glyph: 'AC', role: 'the face people meet' },
    MC: { name: 'Midheaven', glyph: 'MC', role: 'your public path' }
  },
  houses: [
    { name: '1st house', field: 'self, body, how you begin' },
    { name: '2nd house', field: 'money, worth, material safety' },
    { name: '3rd house', field: 'speech, daily learning, siblings, short trips' },
    { name: '4th house', field: 'home, family, roots' },
    { name: '5th house', field: 'love, creativity, joy, children' },
    { name: '6th house', field: 'daily work, routine, health, service' },
    { name: '7th house', field: 'partners, marriage, contracts' },
    { name: '8th house', field: 'depth, intimacy, shared money, change' },
    { name: '9th house', field: 'travel, study, belief, meaning' },
    { name: '10th house', field: 'career, reputation, public place' },
    { name: '11th house', field: 'friends, big wishes, community' },
    { name: '12th house', field: 'solitude, the unconscious, retreat' }
  ],
  planetInHouse: {
    Sun: 'You shine here, and you want to be recognised for it.',
    Moon: 'Your heart settles here; this is where you need safety.',
    Mercury: 'Your mind stays busy here and you talk and think about it often.',
    Venus: 'You give love and beauty here, and you want softness in return.',
    Mars: 'Your energy burns here; this is where you push and compete.',
    Jupiter: 'A door opens here, and you expand easily.',
    Saturn: 'This is the harder lesson, where patience gets built.',
    Uranus: 'You break the rule here and need freedom.',
    Neptune: 'The dream floods here; intuition and art run strong.',
    Pluto: 'Deep change happens here, and your power shows.',
    Chiron: 'The old wound lives here, and so does your wisdom.',
    NorthNode: 'This is your growth direction, the theme life keeps handing you.'
  },
  aspects: {
    conjunction: { name: 'conjunction', glyph: '☌', flavor: 'A conjunction fuses the two energies: stronger together, no distance left.' },
    opposition: { name: 'opposition', glyph: '☍', flavor: 'An opposition pulls both ways and asks you to balance the two sides.' },
    trine: { name: 'trine', glyph: '△', flavor: 'A trine flows: the energy moves without resistance.' },
    square: { name: 'square', glyph: '□', flavor: 'A square is friction. It stings, and it is what makes you grow.' },
    sextile: { name: 'sextile', glyph: '⚹', flavor: 'A sextile is an open door: a chance if you take it.' },
    quincunx: { name: 'quincunx', glyph: '⚻', flavor: 'An awkward angle: the two sides never quite understand each other.' },
    semisextile: { name: 'semisextile', glyph: '⚺', flavor: 'A light touch that points at a small detail.' },
    semisquare: { name: 'semisquare', glyph: '∠', flavor: 'A small irritation that shows up in the details.' },
    sesquiquadrate: { name: 'sesquiquadrate', glyph: '⚼', flavor: 'Hidden tension that surfaces under pressure.' }
  },
  phases: [
    { name: 'New Moon', line: 'A new start; the energy is still inside. Time to plan.' },
    { name: 'Waxing crescent', line: 'A seed growing: hope and the first step.' },
    { name: 'First quarter', line: 'First friction: a decision and a move.' },
    { name: 'Waxing gibbous', line: 'The path is clear and the work needs patience.' },
    { name: 'Full Moon', line: 'Everything is visible: harvest and clarity.' },
    { name: 'Waning gibbous', line: 'Time to share, understand and sort.' },
    { name: 'Last quarter', line: 'Time to release what no longer works.' },
    { name: 'Waning crescent', line: 'Quiet and review; clearing the space.' }
  ],
  relation: {
    types: ['Romance', 'Engagement', 'Marriage', 'Friendship', 'Complicated', 'Someone I see often'],
    concerns: ['Overall fit', 'How he feels', 'Where it goes', 'The conflicts', 'What we are inside this']
  }
};
window.FALAK_TEXT.en.planetInSign = {
  Sun: [
    'You are a starter: bold, quick to move, short on patience.',
    'Your identity is steady and grounded; you build slowly and hold.',
    'Curious and verbal: your mind runs fast and lives in questions.',
    'Home and family are your core; feeling rules your day.',
    'You are presence and heart; being seen matters to you.',
    'Precision is who you are; order calms you.',
    'You are relationship and balance; you see yourself in the other.',
    'Depth is your power; you do not settle for the surface.',
    'You are travel and meaning; freedom keeps you alive.',
    'You are structure and duty; you play the long game.',
    'You are a different idea; you need distance to see clearly.',
    'You are dream and feeling; imagination is wider than the room.'
  ],
  Moon: [
    'Feelings arrive fast and leave fast; waiting is hard.',
    'Safety means steadiness, touch and comfort; sudden change unsettles you.',
    'Talking it through calms you; words are how you love.',
    'Feelings run deep; home is your shelter.',
    'You need to be seen and valued; pride runs close to the heart.',
    'Order soothes you; you show love by being useful.',
    'You need peace and a gentle person beside you.',
    'You love deeply and privately; trust is slow.',
    'You need space, laughter and room to move.',
    'You hide feeling and show it in action; control is safety.',
    'You process feelings through your mind and need room of your own.',
    'You absorb the room; solitude puts you back together.'
  ],
  Mercury: [
    'You think fast and speak first; long explanations bore you.',
    'You think slowly and settle; once decided, you rarely move.',
    'Your mind is a radio: quick, curious, fluent.',
    'You think with feeling and remember old details.',
    'You speak with presence and a touch of drama.',
    'Analytical and tidy: you catch the small error.',
    'You weigh how it lands on others; you avoid the clash.',
    'You think deep and speak little, but it lands.',
    'Big picture first; details bore you.',
    'Practical, considered, long-range; small talk is not your thing.',
    'Original and detached; odd ideas attract you.',
    'You think in images and mood; logic comes second.'
  ],
  Venus: [
    'You love fast and boldly; boredom is the enemy.',
    'You love through the senses: touch, gifts, good food, steadiness.',
    'You love through talk and play; love is a story told.',
    'You love with warmth and need a home in someone.',
    'You want admiration and generosity, publicly.',
    'You love practically: small acts that help.',
    'You want beauty, romance and fairness.',
    'You love all-in, and half a love is not enough.',
    'You love adventure and laughter; a cage makes you leave.',
    'You love seriously; commitment beats sweet words.',
    'You love as a friend, with space to breathe.',
    'You love softly and give more than you take.'
  ],
  Mars: [
    'Your energy is fire: you move first and cool fast.',
    'You move slowly and firmly; anger builds, decisions stick.',
    'Your drive is verbal: argument energises you.',
    'You fight for the people you love.',
    'Your energy is public; you perform and you protect your pride.',
    'You work with precision; anger shows as critique.',
    'You move for fairness and avoid the open fight.',
    'Your drive is deep and quiet; you do not forget.',
    'You move for freedom and adventure; routine drains you.',
    'Your energy is disciplined; anger becomes work.',
    'You move for ideas and hate being ordered around.',
    'Your energy rises and fades; you work on inspiration.'
  ],
  Jupiter: [
    'Luck comes through starting and daring.',
    'Luck grows through building and keeping.',
    'Luck comes through words, learning and stories.',
    'Luck grows through home and family.',
    'Luck comes through generosity and being seen.',
    'Luck grows through craft and service.',
    'Luck comes through partnership and other people.',
    'Luck grows through depth and shared resources.',
    'Luck comes through travel, study and belief.',
    'Luck grows through patience and long commitment.',
    'Luck comes through community and ideas.',
    'Luck grows through compassion and imagination.'
  ],
  Saturn: [
    'Your lesson is to move without waiting for permission.',
    'Your lesson is about money and worth, learned through effort.',
    'Your lesson is focus: everything needs study.',
    'Your lesson is to protect your heart without closing it.',
    'Your lesson is self-worth that does not need applause.',
    'Your lesson is to accept the imperfect.',
    'Your lesson is boundaries inside love.',
    'Your lesson is letting go of what hurts.',
    'Your lesson is that wisdom is earned.',
    'Your lesson is that building takes time.',
    'Your lesson is belonging while staying different.',
    'Your lesson is saying no without guilt.'
  ],
  Uranus: [
    'You rebel against limits and change your life fast.',
    'You rebel against routine and reshape what you value.',
    'Your mind breaks the template.',
    'You rebel inside home and family patterns.',
    'You rebel in how you express yourself.',
    'You rebel against conventional work.',
    'You rebel in relationships and want new shapes.',
    'You rebel deeply and transform when cornered.',
    'You rebel against rules that make no sense.',
    'You rebel against authority and build success your way.',
    'You see the future before the room does.',
    'Your rebellion is quiet and internal.'
  ],
  Neptune: [
    'Intuition pushes you to begin, then you look under the dream.',
    'You dream of safety and beauty.',
    'Imagination lives in your words and images.',
    'Your intuition is tied to home and family.',
    'You dream big and art is how you understand yourself.',
    'You imagine perfection in the details.',
    'You dream of ideal love.',
    'You read what is not said.',
    'You dream of meaning and a wider faith.',
    'Your dreams are practical and ambitious.',
    'You imagine a better world.',
    'You are closest to the dream; feeling comes before words.'
  ],
  Pluto: [
    'Change begins with you and a bold decision.',
    'You transform your relationship with money and things.',
    'You rebuild how you think.',
    'You transform what safety means.',
    'You transform how you love and are seen.',
    'You transform your daily routine.',
    'You transform how you partner.',
    'Your change is deep and total.',
    'You transform what you believe.',
    'You redefine success.',
    'You transform where you belong.',
    'Your change is spiritual and quiet.'
  ],
  Chiron: [
    'Your wound is trusting yourself to start alone.',
    'Your wound is feeling enough; healing comes from inner worth.',
    'Your wound is being heard; writing and speaking heal it.',
    'Your wound is home and tenderness.',
    'Your wound is being valued; heal by delighting yourself.',
    'Your wound is perfectionism; heal by forgiving yourself.',
    'Your wound is fairness in love; heal by choosing respect.',
    'Your wound is loss and control; heal by trusting again.',
    'Your wound is meaning; a journey heals it.',
    'Your wound is carrying everything; heal by resting.',
    'Your wound is belonging; find people who get you.',
    'Your wound is sensitivity; heal with boundaries and mercy.'
  ],
  NorthNode: [
    'Grow toward independence and your own decisions.',
    'Grow toward real security and stability.',
    'Grow through words, learning and asking.',
    'Grow toward home, feeling and tenderness.',
    'Grow toward visibility and self-expression.',
    'Grow through service, detail and healthy routine.',
    'Grow through partnership and balance.',
    'Grow through depth, trust and transformation.',
    'Grow through meaning, travel and belief.',
    'Grow through responsibility and building.',
    'Grow through community, ideas and freedom.',
    'Grow through compassion and the inner life.'
  ]
};
window.FALAK_TEXT.en.pairs = {
  'Sun|Moon': 'Your heart and your needs sit on the same line.',
  'Sun|Mercury': 'Identity and words: you explain yourself, and speech defines you.',
  'Sun|Venus': 'Self and love: your presence is warm and you want to be wanted.',
  'Sun|Mars': 'Self and drive: energy shows in what you do, decisions come fast.',
  'Sun|Jupiter': 'Self and growth: optimism is part of who you are.',
  'Sun|Saturn': 'Self and duty: you push yourself and earn what you build.',
  'Sun|Uranus': 'Self and freedom: you want to be different, not moulded.',
  'Sun|Neptune': 'Self and dream: high sensitivity colours your days.',
  'Sun|Pluto': 'Self and power: you remake yourself, and strength shows in crisis.',
  'Sun|Chiron': 'Self and wound: your sensitivity comes from somewhere old.',
  'Sun|NorthNode': 'Self and direction: your character grows along this path.',
  'Moon|Mercury': 'Feeling and words: saying it out loud settles you.',
  'Moon|Venus': 'Feeling and love: you love softly and need tenderness back.',
  'Moon|Mars': 'Feeling and anger: emotion moves you, upset turns into action.',
  'Moon|Jupiter': 'Feeling and optimism: you need comfort and laughter.',
  'Moon|Saturn': 'Feeling and limits: you hide what you feel and need safety.',
  'Moon|Uranus': 'Feeling and freedom: you need space, and change unsettles you.',
  'Moon|Neptune': 'Feeling and intuition: you sense before you speak.',
  'Moon|Pluto': 'Feeling and depth: you feel hard, and change runs through emotion.',
  'Moon|Chiron': 'Feeling and wound: tenderness is what heals it.',
  'Moon|NorthNode': 'Feeling and path: your heart points to your growth.',
  'Mercury|Venus': 'Words and love: you show love in the way you speak.',
  'Mercury|Mars': 'Words and anger: you answer fast and argue sharp.',
  'Mercury|Jupiter': 'Mind and growth: you love to learn and think big.',
  'Mercury|Saturn': 'Mind and limits: careful, structured thinking.',
  'Mercury|Uranus': 'Mind and rebellion: bold ideas, surprising opinions.',
  'Mercury|Neptune': 'Mind and intuition: you understand by feeling.',
  'Mercury|Pluto': 'Mind and depth: you think under the surface and your words land.',
  'Mercury|Chiron': 'Mind and wound: words touch the old sore, and writing helps.',
  'Mercury|NorthNode': 'Mind and path: learning and talking are the way forward.',
  'Venus|Mars': 'Love and drive: strong attraction, passion with movement.',
  'Venus|Jupiter': 'Love and growth: generous heart, big affection.',
  'Venus|Saturn': 'Love and limits: you value commitment and need safety.',
  'Venus|Uranus': 'Love and freedom: novelty attracts you, routine cools you.',
  'Venus|Neptune': 'Love and dream: you love the ideal and imagine past the facts.',
  'Venus|Pluto': 'Love and depth: you love hard, jealousy and change included.',
  'Venus|Chiron': 'Love and wound: love opens an old ache and heals slowly.',
  'Venus|NorthNode': 'Love and path: relationship is your school.',
  'Mars|Jupiter': 'Drive and growth: enthusiasm moves you toward chances.',
  'Mars|Saturn': 'Drive and limits: hard work builds real strength.',
  'Mars|Uranus': 'Drive and rebellion: sudden moves and fast decisions.',
  'Mars|Neptune': 'Drive and dream: inspired action, sometimes scattered.',
  'Mars|Pluto': 'Drive and depth: fierce persistence under pressure.',
  'Mars|Chiron': 'Drive and wound: you fight for the tender spot.',
  'Mars|NorthNode': 'Drive and path: courage opens the door.',
  'Jupiter|Saturn': 'Growth and limits: between enthusiasm and discipline.',
  'Jupiter|Uranus': 'Growth and rebellion: you want big freedom and new ideas.',
  'Jupiter|Neptune': 'Growth and dream: faith is large and imagination expands you.',
  'Jupiter|Pluto': 'Growth and depth: big ambition, power that grows you.',
  'Jupiter|Chiron': 'Growth and wound: you heal others with words and wisdom.',
  'Jupiter|NorthNode': 'Growth and path: study and travel point the way.',
  'Saturn|Uranus': 'Limits and freedom: finding your own shape between duty and rebellion.',
  'Saturn|Neptune': 'Limits and dream: building something real out of the ideal.',
  'Saturn|Pluto': 'Limits and power: slow, durable strength.',
  'Saturn|Chiron': 'Limits and wound: the wound teaches patience, time heals.',
  'Saturn|NorthNode': 'Limits and path: responsibility is the key.',
  'Uranus|Neptune': 'Rebellion and dream: a generational search for a new world.',
  'Uranus|Pluto': 'Rebellion and power: radical change, breaking what no longer works.',
  'Uranus|Chiron': 'Rebellion and wound: healing comes from leaving the template.',
  'Uranus|NorthNode': 'Rebellion and path: being different is the way.',
  'Neptune|Pluto': 'Dream and depth: a quiet, deep transformation.',
  'Neptune|Chiron': 'Dream and wound: sensitivity that is both hurt and cure.',
  'Neptune|NorthNode': 'Dream and path: compassion and spirit lead.',
  'Pluto|Chiron': 'Depth and wound: change starts at the wound and power is born there.',
  'Pluto|NorthNode': 'Depth and path: power and transformation are your school.',
  'Chiron|NorthNode': 'Wound and path: healing itself is the direction.'
};
(function () {
  var ar = window.FALAK_TEXT.ar, en = window.FALAK_TEXT.en;
  ar.ui.scoreTitle = 'نسبة التوافق';
  ar.ui.scoreBreakdown = 'النسبة جاية من إيه';
  ar.ui.forecast = 'توقع العلاقة — الـ١٢ شهر الجايين';
  ar.ui.scenarios = 'سيناريوهات اللقاء المحتملة';
  ar.ui.disclaimerScore = 'النسبة مؤشر رمزي محسوب من زوايا الخريطتين بأوزان، مش حكم على العلاقة ولا وعد.';
  ar.ui.disclaimerScenarios = 'القصص دي سيناريوهات رمزية من نمط الخريطة، للتفكير والكتابة، مش تنبؤ ومش وعد.';
  ar.ui.hisChart = 'خريطته';
  ar.ui.herChart = 'خريطتك';
  ar.ui.months = 'شهر';
  ar.ui.count = 'زاوية';
  ar.scoreCats = {
    emotional: 'الجانب العاطفي', passion: 'الشغف والجذب', mind: 'العقل والكلام',
    stability: 'الاستقرار والالتزام', friction: 'الاحتكاك (كل ما يقل يبقى أهدى)'
  };
  ar.scenarios = [
    { key: 'venus_saturn', title: 'لقاء بيبني ببطء',
      text: 'الحكاية دي بتبدأ هادية، من غير موسيقى تصويرية. غالبًا اللقاء في مكان له علاقة بالشغل أو الدراسة، أو عن طريق حد عاقل يعرّفكم. الأول ممكن تحسي إنه تقيل أو مش متحمس، وبعدين تكتشفي إن الثقل ده جدية مش برود. العلاقة اللي بتبني بالشكل ده بتكبر ببطء وبتفضل واقفة سنين، بس محتاجة صبر ووضوح في الكلام.' },
    { key: 'venus_mars', title: 'شد وحركة من أول لحظة',
      text: 'اللقاء فيه حركة وشد من أول دقيقة، وممكن خلاف صغير على حاجة تافهة يفتح باب الكلام. فيه انجذاب واضح وسرعة في التقدم، ولمسة تحدي بتخلي الحكاية مش مملة. الحكاية دي بتعيش لو فيه مساحة للحركة، وبتتعب لو حد حاول يمسك التاني بالعافية.' },
    { key: 'neptune', title: 'لقاء في وقت حلم',
      text: 'اللقاء بيحصل في وقت بتكوني فيه مشغولة بحاجة بتتمنيها. ممكن يكون في مكان فيه ماء أو موسيقى أو ليل، والإحساس إنك تعرفيه من زمان ييجي من غير سبب واضح. الجمال هنا حقيقي، بس الضباب كمان حقيقي، فمهم تشوفي الشخص على حقيقته مش على الصورة اللي في دماغك.' },
    { key: 'uranus', title: 'لقاء مش مخطط',
      text: 'اللقاء بيحصل في لحظة كسر روتين: سفر، أو تغيير شغل، أو صدفة غريبة. فيه كهربا ومفاجأة وسرعة في القرار. الحكاية دي بتفضل حية لو كل واحد فيه مساحة، وبتنطفئ لو بقت كل يوم نفس الحاجة.' },
    { key: 'node', title: 'حكاية مألوفة',
      text: 'بتحسي إن الحكاية دي مألوفة، كأنها اتكتبت قبل كده. ممكن حد يقولك «إنت شبه حد أعرفه»، أو تلاقي في تفاصيله حاجة بتفكرك بطفولتك. اللي بتتعلميه في اللقاء ده كبير: شكل حياتك بيتغير بعد ما تعرفيه، حتى لو العلاقة نفسها ما كملتش.' },
    { key: 'pluto', title: 'لقاء بيلامس نقطة عميقة',
      text: 'اللقاء ده مش بيعدي بسلام، بيلامس نقطة عميقة عندك. ممكن يبدأ بجذب قوي، وبعدين يفتح ملفات قديمة عن الثقة والسيطرة. اللي بتخرج من الحكاية دي بتكون أقوى وأصدق مع نفسها، بس المشوار مش سهل.' },
    { key: 'moon', title: 'لقاء في مكان دافي',
      text: 'اللقاء بيحصل في مكان دافي: بيت حد، عيلة، أو عزومة. الإحساس الأول إنك مرتاحة وكأنك مش محتاجة تمثلي. الحكاية دي بتكبر في الأمان والتفاصيل الصغيرة، مش في الكلام الكبير.' }
  ];
  en.ui.scoreTitle = 'Compatibility score';
  en.ui.scoreBreakdown = 'Where the number comes from';
  en.ui.forecast = 'Relationship forecast — next 12 months';
  en.ui.scenarios = 'Possible meeting scenarios';
  en.ui.disclaimerScore = 'The percentage is a symbolic index computed from the aspects between the two charts, not a verdict and not a promise.';
  en.ui.disclaimerScenarios = 'These are symbolic scenarios drawn from the chart pattern, for reflection and writing, not predictions.';
  en.ui.hisChart = 'Their chart';
  en.ui.herChart = 'Your chart';
  en.ui.months = 'months';
  en.ui.count = 'aspects';
  en.scoreCats = {
    emotional: 'Emotional', passion: 'Attraction and drive', mind: 'Mind and words',
    stability: 'Stability and commitment', friction: 'Friction (lower is calmer)'
  };
  en.scenarios = [
    { key: 'venus_saturn', title: 'The slow build',
      text: 'It starts quietly, no soundtrack. Often the meeting is tied to work or study, or a sensible friend introduces you. At first he may read as heavy or unmoved; later you find that the weight was seriousness, not coldness. A bond built this way grows slowly and lasts, but it needs patience and plain words.' },
    { key: 'venus_mars', title: 'Sparks and motion',
      text: 'There is push and pull from the first minute, and a small argument about nothing may open the conversation. The attraction is obvious and things move fast, with enough challenge to keep it from getting dull. It lives when both have room to move, and strains when one tries to hold the other.' },
    { key: 'neptune', title: 'A meeting in a dreamy season',
      text: 'It happens while you are busy with something you wish for. Water, music or late night may be in the scene, and the feeling of having known him arrives without a reason. The beauty is real and so is the fog, so look at the person rather than the picture in your head.' },
    { key: 'uranus', title: 'The unplanned meeting',
      text: 'It arrives in a break from routine: travel, a job change, an odd coincidence. There is electricity, surprise and fast decisions. It stays alive while both keep room, and fades if every day becomes the same.' },
    { key: 'node', title: 'A familiar story',
      text: 'It feels familiar, as if written before. Someone may say you remind them of a person they know, or a detail of his echoes your childhood. What you learn here is large: your life changes shape after knowing him, even if the relationship itself does not continue.' },
    { key: 'pluto', title: 'The meeting that touches something deep',
      text: 'This one does not pass quietly; it touches something deep. It may begin with strong pull, then open old files about trust and control. You come out stronger and more honest with yourself, though the road is not easy.' },
    { key: 'moon', title: 'A meeting somewhere warm',
      text: 'It happens somewhere warm: a home, a family, a dinner. The first feeling is ease, as if you did not have to perform. It grows in safety and small details, not in grand words.' }
  ];
})();
(function () {
  var ar = window.FALAK_TEXT.ar, en = window.FALAK_TEXT.en;
  ar.ui.futureStories = 'قصص المستقبل — من ترانزيت الـ٢٤ شهر';
  ar.ui.stations = 'محطات حقيقية من الخريطة';
  ar.ui.synIntro = 'السينستري: مقارنة خريطتين بالزوايا بين كواكب كل واحد. الكومبوزيت: خريطة تالتة بنص المسافة بين الكواكب. النسبة والقصص قراءة رمزية للتفكير.';
  ar.futureStories = [
    { key: 'opening', title: 'باب بيتفتح على مهل',
      text: 'في الفترة دي حاجة بتتوسّع: فرصة شغل، سفر، أو مساحة جديدة في العلاقة نفسها. الباب بيفتح بس مش بيدفعك لجوّه، واللي بياخد الخطوة بيحس إن الطريق بقى أسهل.' },
    { key: 'commitment', title: 'مرحلة بتطلب قرار',
      text: 'الترانزيت هنا بيحط العلاقة قدام سؤال واضح: نكمل بشكل جدّي ولا لأ. مش لازم يكون كلام صريح، ساعات الغياب أو التأجيل هو اللي بيتكلم. اللي بيتقرر في المرحلة دي بيعيش سنين.' },
    { key: 'change', title: 'تغيير مفاجئ يفتح الهوا',
      text: 'حاجة بتتكسر في الروتين: شكل تواصل، مسافة، أو خطة كانت ثابتة. في الأول بيربك، وبعدين بيدي مساحة تتنفسي فيها.' },
    { key: 'fog', title: 'ضباب وحلم في نفس الوقت',
      text: 'المرحلة دي فيها حنية وضباب: كلام حلو، ووعود مش واضحة، وإحساس إنك مش شايفة الأرض. الوقت مناسب للفن والكتابة، ومش مناسب لقرار كبير على أساس كلام.' },
    { key: 'transform', title: 'تحول عميق بيفضح الحقيقة',
      text: 'قوة أكبر من الكلام بتلمس العلاقة: غيرة، سيطرة، أو ملف قديم بيتفتح. اللي بيخرج منها بيكون أصدق مع نفسه، حتى لو الطريق وجع.' },
    { key: 'newrole', title: 'دور جديد بيتكتب',
      text: 'اتجاه جديد بيظهر: شخص بيدخل حياتك بصفة مختلفة، أو انتي بتاخدي دور مش متوقع. الطريق ده بيطلب منك تخرجي من الصورة القديمة عن نفسك.' },
    { key: 'heal', title: 'جرح قديم بيلتئم',
      text: 'حاجة كانت بتوجع بترجع تبان بشكل أهدى، ومعاها فرصة تفهميها بدل ما تهربي منها. الشفاء هنا بالوقت والكلام، مش بقرار سريع.' }
  ];
  en.ui.futureStories = 'Future stories — from the next 24 months of transits';
  en.ui.stations = 'Real chart stations';
  en.ui.synIntro = 'Synastry compares the two charts by the aspects between their planets. The composite is a third chart made of midpoints. The score and the stories are symbolic reading, for reflection.';
  en.futureStories = [
    { key: 'opening', title: 'A door opens slowly',
      text: 'Something widens in this stretch: work, travel, or room inside the relationship itself. The door opens but does not push you through; whoever takes the step finds the road easier.' },
    { key: 'commitment', title: 'A stretch that asks for a decision',
      text: 'The transits put a plain question in front of the relationship: do we continue seriously, or not. It may not arrive as words; distance or delay often speaks instead. What is decided here lasts years.' },
    { key: 'change', title: 'A sudden change that lets air in',
      text: 'Something breaks in the routine: a way of talking, a distance, a plan that felt fixed. It unsettles first, then gives you room to breathe.' },
    { key: 'fog', title: 'Fog and dream at once',
      text: 'This stretch holds tenderness and fog: sweet words, unclear promises, a sense of not seeing the ground. Good for art and writing, not for a large decision built on talk.' },
    { key: 'transform', title: 'A deep turn that shows the truth',
      text: 'Something stronger than words touches the relationship: jealousy, control, an old file reopening. Whoever comes out of it is more honest with themselves, even if the road hurt.' },
    { key: 'newrole', title: 'A new role gets written',
      text: 'A new direction appears: someone enters in a different capacity, or you take a role you did not expect. It asks you to step out of the old picture of yourself.' },
    { key: 'heal', title: 'An old wound closes',
      text: 'Something that used to ache returns more quietly, and with it a chance to understand it instead of fleeing it. Healing here takes time and words, not a fast decision.' }
  ];
})();
(function () {
  var ar = window.FALAK_TEXT.ar, en = window.FALAK_TEXT.en;
  ar.ui.navObs = 'المرصد';
  ar.ui.obsTitle = 'مرصد السماء';
  ar.ui.obsNote = 'كل اللي في الصفحة دي محسوب فلكيًا من مكتبة astronomy-engine — دي أرصاد وحسابات، والتفسير الرمزي حاجة تانية خالص.';
  ar.ui.moonQuarters = 'مراحل القمر القادمة';
  ar.ui.seasons = 'الاعتدال والانقلاب';
  ar.ui.retroTitle = 'تراجع الكواكب';
  ar.ui.retroNow = 'راجِع النهاردة';
  ar.ui.retroNone = 'مفيش كوكب راجِع النهاردة.';
  ar.ui.retroNext = 'فترات التراجع القادمة';
  ar.ui.conjTitle = 'اقترانات قادمة';
  ar.ui.conjHint = 'أقل من ٣ درجات خلال ٩٠ يوم';
  ar.ui.eclipseTitle = 'الكسوف والخسوف القادم';
  ar.ui.quarterNames = ['محاق', 'تربيع أول', 'بدر', 'تربيع أخير'];
  ar.ui.seasonNames = { mar_equinox: 'اعتدال مارس', jun_solstice: 'انقلاب يونيو', sep_equinox: 'اعتدال سبتمبر', dec_solstice: 'انقلاب ديسمبر' };
  ar.ui.eclipseKinds = { lunar: 'خسوف قمر', solar: 'كسوف شمس' };
  ar.ui.eclipseTypes = { total: 'كلي', annular: 'حلقي', partial: 'جزئي', penumbral: 'شبه ظل' };
  ar.ui.inDays = 'يوم';
  ar.ui.nowRunning = 'شغّال دلوقتي';
  en.ui.navObs = 'Observatory';
  en.ui.obsTitle = 'Sky observatory';
  en.ui.obsNote = 'Everything here is computed from the astronomy-engine library: these are observations and calculations, while symbolic interpretation is a separate thing.';
  en.ui.moonQuarters = 'Coming Moon phases';
  en.ui.seasons = 'Equinoxes and solstices';
  en.ui.retroTitle = 'Planetary retrogrades';
  en.ui.retroNow = 'Retrograde now';
  en.ui.retroNone = 'No planet is retrograde today.';
  en.ui.retroNext = 'Coming retrograde periods';
  en.ui.conjTitle = 'Coming conjunctions';
  en.ui.conjHint = 'within 3° over 90 days';
  en.ui.eclipseTitle = 'Coming eclipses';
  en.ui.quarterNames = ['New Moon', 'First quarter', 'Full Moon', 'Last quarter'];
  en.ui.seasonNames = { mar_equinox: 'March equinox', jun_solstice: 'June solstice', sep_equinox: 'September equinox', dec_solstice: 'December solstice' };
  en.ui.eclipseKinds = { lunar: 'Lunar eclipse', solar: 'Solar eclipse' };
  en.ui.eclipseTypes = { total: 'total', annular: 'annular', partial: 'partial', penumbral: 'penumbral' };
  en.ui.inDays = 'days';
  en.ui.nowRunning = 'in progress';
})();
(function () {
  var ar = window.FALAK_TEXT.ar, en = window.FALAK_TEXT.en;
  ar.ui.dailyTitle = 'مرآتي — رسالة اليوم';
  ar.ui.dailyNote = 'رسالة رمزية من ترانزيت النهاردة على خريطتك، للتفكير مش للتنبؤ.';
  ar.ui.dailyNoChart = 'اعملي خريطتك الأول وأنا أكتبلك رسالة النهاردة.';
  ar.daily = {
    easy: {
      Sun: ['الشمس بتعمل زاوية سهلة مع {t} — نورك باين النهاردة، واللي بتعمليه بيتمشي بسلاسة.',
             'الشمس بتدعم {t} — يوم كويس توري فيه نفسك من غير ما تبرري وجودك.'],
      Mercury: ['عطارد بيسهّل الكلام مع {t} — كلمة واحدة النهاردة تقدر تفتح حاجة مقفولة.',
                'عطارد في زاوية مريحة مع {t} — عقلك صافي، والورقة والقلم أحسن من التفكير في السرير.'],
      Venus: ['الزهرة بتلطف {t} — حنية النهاردة بتوصل، والذوق بيفتح أبواب.',
              'الزهرة بتعمل زاوية سهلة مع {t} — يوم حلو لحاجة بتحبيها، وحد بيحبك هيتذكّرك.'],
      Mars: ['المريخ بيدفع {t} من غير خناقة — طاقتك النهاردة تقدر تخلص حاجة كانت واقفة.',
             'المريخ في زاوية مريحة مع {t} — اتحركي، الجسم بيحب الحركة والدماغ بترتاح بعدها.'],
      Jupiter: ['المشتري بيسدّد {t} — باب بيتفتح على مهل، واللي بتطلبيه بييجي أسهل.',
                'المشتري بيدعم {t} — يوم مناسب لحاجة كبيرة، ولو خدتي خطوة زيادة مش هتندمي.'],
      Saturn: ['زحل بيدّي {t} هدوء مش ضغط — الصبر النهاردة بيبني حاجة هتفضل.',
               'زحل في زاوية مريحة مع {t} — رتبي، نظّمي، وخلّي الشغل يتكلم بدالك.'],
      Uranus: ['أورانوس بيلخبط {t} بشكل لطيف — فكرة جديدة هتيجي في وقت مش متوقع.',
               'أورانوس بيعمل زاوية سهلة مع {t} — خدي طريق تاني النهاردة، هتلاقي حاجة أحسن.'],
      Neptune: ['نبتون بيداعب {t} — إحساسك النهاردة أصدق من أرقامك، اسمعي حدسك.',
                'نبتون في زاوية مريحة مع {t} — فن، موسيقى، أو وقت هادي هيرجعوكي لنفسك.'],
      Pluto: ['بلوتو بيدعم {t} من جوّه — حاجة قديمة بتفك النهاردة من غير وجع.',
              'بلوتو في زاوية سهلة مع {t} — قوتك هادية النهاردة، ومحدش هيقدر يهزّها.'],
      Chiron: ['كيرون بيلطف {t} — حتة كانت بتوجع بقت أهدى، وده تقدم.',
               'كيرون في زاوية مريحة مع {t} — كلامك مع حد بيشبهك بيشفي حاجة صغيرة.'],
      NorthNode: ['العقدة بتشد {t} ناحية الطريق الصح — خطوة صغيرة النهاردة بتبان كبيرة بعدين.',
                  'العقدة الشمالية بتعمل زاوية سهلة مع {t} — الباب اللي بيترمي في طريقك ده هو المقصود.']
    },
    hard: {
      Sun: ['الشمس بتعمل زاوية صعبة مع {t} — حد ممكن يفهمك غلط، فوضّحي بكلمة بسيطة بدل الزعل.',
             'الشمس بتشد {t} — النهاردة بينك وبين نفسك شد، وخفّفي الطلبات على قلبك.'],
      Mercury: ['عطارد بيعمل زاوية متعبة مع {t} — الكلام ممكن يتفهم غلط، فاسألي قبل ما تزعلي.',
                'عطارد بيتخانق مع {t} — أجّلي الرسالة المهمة شوية، واكتبيها بعدين بهدوء.'],
      Venus: ['الزهرة بتتعارض مع {t} — حاجة في العلاقة محتاجة توضيح، مش تنازل.',
              'الزهرة في زاوية صعبة مع {t} — اللي بتحبيه النهاردة محتاج صبر مش أكتر.'],
      Mars: ['المريخ بيعمل تربيع مع {t} — غضب سريع ممكن يطلع في المكان الغلط، فخدي نفس قبل الرد.',
             'المريخ بيشد {t} — طاقة كتير؛ حطيها في المشي أو الشغل مش في الجدال.'],
      Jupiter: ['المشتري بيكبر {t} أكتر من اللازم — حماس النهاردة محتاج خطة، مش بس نية.',
                'المشتري في زاوية صعبة مع {t} — الوعد الكبير النهاردة محتاج حساب صغير قبل ما تقولي أه.'],
      Saturn: ['زحل بيدوس على {t} — النهاردة تقيل شوية، والصح إنك تاخدي أصغر خطوة بدل ما توقفي.',
               'زحل بيتحدى {t} — حد أو حاجة بيقولك لأ؛ ده مش رفض ليكي، ده حدود وقت.'],
      Uranus: ['أورانوس بيكسر {t} — مفاجأة النهاردة ممكن تزعّلك، بس هي بتفتح مساحة.',
               'أورانوس في زاوية صعبة مع {t} — التغيير اللي مش طالباه ممكن يكون أذكى حاجة حصلت.'],
      Neptune: ['نبتون بيلخبط {t} — النهاردة مش يوم قرارات على أساس إحساس بس.',
                'نبتون بيعمل زاوية ضبابية مع {t} — لو حاجة مش واضحة، استني يومين قبل ما تصدقيها.'],
      Pluto: ['بلوتو بيشد {t} بقوة — موضوع قديم بيرجع يبان، وده فرصة تقفليه نهائي.',
              'بلوتو في زاوية صعبة مع {t} — سيطرة مش هتنفع النهاردة؛ الحقيقة أريح.'],
      Chiron: ['كيرون بيلمس {t} — حاجة صغيرة بتوجع زيادة عن حجمها، وده جرح قديم مش الموقف.',
               'كيرون في زاوية صعبة مع {t} — ارحمي نفسك النهاردة بدل ما تسألي ليه.'],
      NorthNode: ['العقدة بتشد {t} — حاجة بتتكرر في حياتك؛ المرة دي جربي رد مختلف.',
                  'العقدة الشمالية في زاوية صعبة مع {t} — الطريق الصح النهاردة هو الأصعب، ومش غلط.']
    },
    close: ['خدي النهاردة على مهل، وخلي عندك مساحة لحد يسمعك.',
            'مش كل حاجة لازم تتحل النهاردة؛ بعض الحاجات محتاجة أسبوع.',
            'اكتبي اللي في دماغك، الورقة بتسمع أحسن من الناس.',
            'لو الدنيا زحمة، اخرجي عشر دقايق تحت السما وبس.']
  };
  en.ui.dailyTitle = 'Mirror — today’s message';
  en.ui.dailyNote = 'A symbolic message from today’s transits to your chart, for reflection not prediction.';
  en.ui.dailyNoChart = 'Cast your chart first and the message writes itself.';
  en.daily = {
    easy: {
      Sun: ['The Sun makes an easy angle to {t}: you are visible today, and what you do flows.',
            'The Sun supports {t}: a good day to show up without explaining yourself.'],
      Mercury: ['Mercury eases your words with {t}: one sentence today can open something shut.',
                'Mercury sits comfortably with {t}: your mind is clear, and paper beats the bed.'],
      Venus: ['Venus softens {t}: tenderness lands today, and taste opens doors.',
              'Venus makes an easy angle to {t}: a good day for something you love, and someone remembers you.'],
      Mars: ['Mars pushes {t} without a fight: your energy can finish what was stuck.',
             'Mars sits easily with {t}: move; the body likes it and the mind settles after.'],
      Jupiter: ['Jupiter trines {t}: a door opens slowly, and what you ask for arrives easier.',
                'Jupiter supports {t}: a day for something big, and one extra step will not hurt.'],
      Saturn: ['Saturn gives {t} calm, not pressure: patience builds something that lasts.',
               'Saturn sits easily with {t}: tidy, organise, let the work speak.'],
      Uranus: ['Uranus stirs {t} kindly: a new idea arrives at an odd hour.',
               'Uranus makes an easy angle to {t}: take another route today and find something better.'],
      Neptune: ['Neptune plays with {t}: your feeling is truer than your numbers today.',
                'Neptune sits easily with {t}: art, music or quiet time brings you back.'],
      Pluto: ['Pluto supports {t} from deep inside: something old loosens without pain.',
              'Pluto makes an easy angle to {t}: your power is quiet today, and steady.'],
      Chiron: ['Chiron soothes {t}: a spot that ached is quieter, and that is progress.',
               'Chiron sits easily with {t}: talking to someone like you heals a small thing.'],
      NorthNode: ['The Node pulls {t} toward the right road: a small step looks big later.',
                  'The North Node makes an easy angle to {t}: the door life keeps handing you is the one.']
    },
    hard: {
      Sun: ['The Sun makes a hard angle to {t}: someone may misread you, so say it plainly.',
            'The Sun pulls at {t}: there is friction inside today, so ask less of your heart.'],
      Mercury: ['Mercury makes a tiring angle to {t}: words can land wrong, so ask before you hurt.',
                'Mercury argues with {t}: postpone the important message and write it later, calmly.'],
      Venus: ['Venus opposes {t}: something in a relationship needs clarity, not a concession.',
              'Venus makes a hard angle to {t}: what you love today needs patience, nothing more.'],
      Mars: ['Mars squares {t}: quick anger may land in the wrong place, so breathe before answering.',
             'Mars pulls at {t}: a lot of energy; put it into a walk or work, not an argument.'],
      Jupiter: ['Jupiter enlarges {t} too much: today’s enthusiasm needs a plan, not just intent.',
                'Jupiter makes a hard angle to {t}: the big promise needs a small sum before you say yes.'],
      Saturn: ['Saturn presses on {t}: today is heavy, and the right move is the smallest step, not stopping.',
               'Saturn challenges {t}: someone or something says no; that is a limit, not a rejection.'],
      Uranus: ['Uranus breaks {t}: today’s surprise may upset you, and it opens space.',
               'Uranus makes a hard angle to {t}: the change you did not ask for may be the smartest thing.'],
      Neptune: ['Neptune fogs {t}: today is not for decisions on feeling alone.',
                'Neptune makes a hazy angle to {t}: if something is unclear, wait two days before believing it.'],
      Pluto: ['Pluto pulls hard at {t}: an old matter resurfaces, and this is the chance to close it.',
              'Pluto makes a hard angle to {t}: control will not work today; honesty is easier.'],
      Chiron: ['Chiron touches {t}: something small hurts more than its size, because the wound is old.',
               'Chiron makes a hard angle to {t}: be kind to yourself instead of asking why.'],
      NorthNode: ['The Node pulls at {t}: a pattern repeats; try a different answer this time.',
                  'The North Node makes a hard angle to {t}: the right road today is the harder one.']
    },
    close: ['Take today slowly, and leave room for someone to be heard.',
            'Not everything must be solved today; some things need a week.',
            'Write it down: paper listens better than people.',
            'If the day gets crowded, stand under the sky for ten minutes.']
  };
})();
(function () {
  var ar = window.FALAK_TEXT.ar, en = window.FALAK_TEXT.en;
  ar.possessive = { Sun: 'شمسك', Moon: 'قمرك', Mercury: 'عطاردك', Venus: 'زهرتك', Mars: 'مريخك', Jupiter: 'مشتريك', Saturn: 'زحلك', Uranus: 'أورانوسك', Neptune: 'نبتونك', Pluto: 'بلوتوك', Chiron: 'كيرونك', NorthNode: 'عقدتك', Asc: 'طالعك', MC: 'وسط سماك' };
  en.possessive = { Sun: 'your Sun', Moon: 'your Moon', Mercury: 'your Mercury', Venus: 'your Venus', Mars: 'your Mars', Jupiter: 'your Jupiter', Saturn: 'your Saturn', Uranus: 'your Uranus', Neptune: 'your Neptune', Pluto: 'your Pluto', Chiron: 'your Chiron', NorthNode: 'your Node', Asc: 'your Ascendant', MC: 'your Midheaven' };
  ar.ui.dailyMoon = 'القمر النهاردة';
  en.ui.dailyMoon = 'The Moon today';
})();

(function () {
  var ar = window.FALAK_TEXT.ar, en = window.FALAK_TEXT.en;
  ar.ui.catExplain = {
    emotional: 'قد إيه قلوبكم بتفهم بعض: القمر والزهرة والطالع بينكم.',
    passion: 'الجذب والحركة: المريخ والزهرة وبلوتو — الشغف والإيقاع.',
    mind: 'الكلام والعقل: عطارد والقمر — هل تقدروا تتكلموا بنفس اللغة.',
    stability: 'الاستقرار: زحل والمشتري والعقدة — مين بيثبت وقت الجد.',
    friction: 'الاحتكاك: الزوايا الصعبة بين المريخ وزحل وبلوتو — كل ما يقل، العلاقة تبقى أهدى.'
  };
  ar.ui.compositeExplain = 'الكومبوزيت بيوصف العلاقة نفسها ككيان تالت، مش أي واحد فيكم لوحده: شمسه = هدف العلاقة، قمره = إحساسها، طالعه = شكلها من برّه.';
  ar.ui.forecastExplain = 'كل سطر: كوكب عابر بيعمل زاوية لنقطة في خريطة حد فيكم، والتاريخ هو لحظة الزاوية الدقيقة.';
  ar.ui.scoreWhyExplain = 'أقوى الزوايا اللي حسبت منها النسبة، مرتبة بالتأثير.';
  ar.ui.installTitle = 'ثبّتي فلك على شاشتك';
  ar.ui.resetChart = 'مسح الخريطة المحفوظة';
  ar.ui.resetConfirm = 'متأكدة إنك عايزة تمسحي خريطتك من الجهاز؟';
  ar.ui.theme = 'الثيم';
  ar.ui.themeNames = { night: 'ليلي بنفسجي', sky: 'سماوي', gold: 'ذهبي داكن', rose: 'وردي', emerald: 'أخضر زمردي', day: 'نهاري فاتح' };
  ar.ui.themeHint = 'الثيم بيتحفظ على جهازك وبيتطبق على كل الشاشات.';
  en.ui.catExplain = {
    emotional: 'How well your hearts read each other: Moon, Venus and Ascendant.',
    passion: 'Attraction and pace: Mars, Venus and Pluto.',
    mind: 'Words and thought: Mercury and Moon — do you speak the same language.',
    stability: 'Stability: Saturn, Jupiter and the Node — who holds when it gets real.',
    friction: 'Friction: hard angles between Mars, Saturn and Pluto — lower is calmer.'
  };
  en.ui.compositeExplain = 'The composite describes the relationship as a third entity: its Sun is the relationship aim, its Moon its feeling, its Ascendant how it looks from outside.';
  en.ui.forecastExplain = 'Each line is a transiting planet making an aspect to a point in one of your charts; the date is the exact hit.';
  en.ui.scoreWhyExplain = 'The strongest aspects behind the score, ordered by weight.';
  en.ui.installTitle = 'Install Falak';
  en.ui.resetChart = 'Clear the saved chart';
  en.ui.resetConfirm = 'Remove your chart from this device?';
  en.ui.theme = 'Theme';
  en.ui.themeNames = { night: 'Night violet', sky: 'Sky blue', gold: 'Dark gold', rose: 'Rose', emerald: 'Emerald', day: 'Light day' };
  en.ui.themeHint = 'The theme is saved on your device and applies to every screen.';
})();

(function () {
  var ar = window.FALAK_TEXT.ar, en = window.FALAK_TEXT.en;
  ar.ui.navPeople = 'الناس في حياتي';
  ar.ui.peopleTitle = 'الناس في حياتي';
  ar.ui.peopleEmpty = 'لسه مفيش حد. ضيفي شخص وهتلاقي خريطته والتوافق بينكم وأهم تأثيرات النهاردة.';
  ar.ui.addPerson = 'ضيفي شخص';
  ar.ui.editPerson = 'تعديل';
  ar.ui.deletePerson = 'حذف';
  ar.ui.savePerson = 'حفظ';
  ar.ui.cancel = 'إلغاء';
  ar.ui.relation = 'العلاقة';
  ar.ui.personName = 'الاسم';
  ar.ui.openPerson = 'افتحي';
  ar.ui.backToList = 'رجوع للناس';
  ar.ui.personChart = 'خريطته';
  ar.ui.personSyn = 'بينك وبينه';
  ar.ui.personToday = 'أهم ٣ تأثيرات النهاردة عليه';
  ar.ui.personRelation = 'تأثير النهاردة على العلاقة';
  ar.ui.deleteConfirm = 'تحذفي الشخص ده من جهازك؟';
  ar.ui.relations = ['شريك', 'أم', 'أب', 'ابن', 'ابنة', 'صديق', 'زميل', 'حبيب', 'قريب'];
  ar.ui.needChartFirst = 'اعملي خريطتك الأول عشان نقارن.';
  en.ui.navPeople = 'People';
  en.ui.peopleTitle = 'People in my life';
  en.ui.peopleEmpty = 'Nobody yet. Add someone and you get their chart, your compatibility, and today’s main influences.';
  en.ui.addPerson = 'Add a person';
  en.ui.editPerson = 'Edit';
  en.ui.deletePerson = 'Delete';
  en.ui.savePerson = 'Save';
  en.ui.cancel = 'Cancel';
  en.ui.relation = 'Relationship';
  en.ui.personName = 'Name';
  en.ui.openPerson = 'Open';
  en.ui.backToList = 'Back to people';
  en.ui.personChart = 'Their chart';
  en.ui.personSyn = 'Between you';
  en.ui.personToday = 'Today’s top 3 for them';
  en.ui.personRelation = 'Today on the relationship';
  en.ui.deleteConfirm = 'Delete this person from your device?';
  en.ui.relations = ['Partner', 'Mother', 'Father', 'Son', 'Daughter', 'Friend', 'Colleague', 'Lover', 'Relative'];
  en.ui.needChartFirst = 'Cast your own chart first so we can compare.';
})();

(function () {
  var ar = window.FALAK_TEXT.ar, en = window.FALAK_TEXT.en;
  ar.ui.cosmosTitle = 'الكون النهاردة';
  ar.ui.cosmosNote = 'دي الحاجات اللي اتغيرت فعلاً في السما خلال آخر ٢٤ ساعة، وبعدها قراءة قصيرة رمزية.';
  ar.ui.ingress = 'كوكب دخل برج';
  ar.ui.retroStart = 'بدأ تراجع';
  ar.ui.retroEnd = 'خلص تراجع';
  ar.ui.exactToday = 'زاوية دقيقة النهاردة';
  ar.ui.phaseChange = 'القمر غيّر طوره';
  ar.ui.noSkyChange = 'مفيش تغيير كبير في السما النهاردة — يوم هادي نسبيًا.';
  ar.ui.shortRead = 'قراءة قصيرة';
  ar.ui.heart = 'القلب';
  ar.ui.work = 'الشغل';
  ar.ui.rest = 'الراحة';
  ar.ui.tipsTitle = '٣ نصايح عملية';
  ar.ui.tipsNote = 'النصايح دي مبنية على نوع الترانزيت نفسه، مش تنبؤ.';
  ar.tips = {
    Sun: 'قرار واحد واضح النهاردة أحسن من عشر أفكار في دماغك.',
    Moon: 'اسألي نفسك إيه اللي محتاجاه فعلًا قبل ما تجاوبي الناس.',
    Mercury: 'اكتبي اللي عايزة تقوليه قبل ما تقوليه بصوت عالي.',
    Venus: 'حاجة صغيرة حلوة النهاردة — وردة أو مكالمة — بتغيّر المزاج.',
    Mars: 'فرّغي الطاقة في حركة قبل أي كلام متوتر.',
    Jupiter: 'اطلبي اللي عايزاه؛ الفرص بتحب اللي بتتحرك.',
    Saturn: 'خطوة صغيرة مضمونة أحسن من قفزة كبيرة النهاردة.',
    Uranus: 'جرّبي طريق تاني ولو مرة واحدة.',
    Neptune: 'متاخديش قرار على إساس إحساس بس؛ اكتبيه واستني يوم.',
    Pluto: 'سيبي اللي مش في إيدك وركزي على اللي في إيدك.',
    Chiron: 'كلام لطيف مع نفسك النهاردة مش رفاهية.',
    NorthNode: 'خطوة صغيرة في اتجاه جديد، ولو حسّيتي إنها متأخرة.'
  };
  en.ui.cosmosTitle = 'The sky today';
  en.ui.cosmosNote = 'What actually changed in the sky in the last 24 hours, followed by a short symbolic reading.';
  en.ui.ingress = 'planet changed sign';
  en.ui.retroStart = 'retrograde began';
  en.ui.retroEnd = 'retrograde ended';
  en.ui.exactToday = 'exact aspect today';
  en.ui.phaseChange = 'the Moon changed phase';
  en.ui.noSkyChange = 'No major sky change today — a relatively quiet day.';
  en.ui.shortRead = 'Short reading';
  en.ui.heart = 'Heart';
  en.ui.work = 'Work';
  en.ui.rest = 'Rest';
  en.ui.tipsTitle = '3 practical tips';
  en.ui.tipsNote = 'These follow the nature of the transit itself; they are not predictions.';
  en.tips = {
    Sun: 'One clear decision today beats ten ideas in your head.',
    Moon: 'Ask yourself what you need before answering everyone else.',
    Mercury: 'Write it down before you say it out loud.',
    Venus: 'One small lovely thing today changes the mood.',
    Mars: 'Burn the energy in movement before any tense conversation.',
    Jupiter: 'Ask for what you want; chances like movement.',
    Saturn: 'One small certain step beats a big leap today.',
    Uranus: 'Try another route, just once.',
    Neptune: 'Do not decide on feeling alone; write it and wait a day.',
    Pluto: 'Let go of what is not yours to hold and keep what is.',
    Chiron: 'Kind words to yourself are not a luxury today.',
    NorthNode: 'One small step in the new direction, even if it feels late.'
  };
})();

(function () {
  var ar = window.FALAK_TEXT.ar, en = window.FALAK_TEXT.en;
  ar.ui.settings = 'الإعدادات';
  ar.ui.settingsOpen = 'افتحي الإعدادات';
  ar.ui.close = 'إغلاق';
  ar.ui.language = 'اللغة';
  en.ui.settings = 'Settings';
  en.ui.settingsOpen = 'Open settings';
  en.ui.close = 'Close';
  en.ui.language = 'Language';
})();
