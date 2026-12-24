// Shop copy. Prices, options, stock and photos come from amerproducts.com (npm run sync).
// `made` is filled only where the ingredients were read from the pack label or the live product page.
export const CATS = [
  { id: 'spreads', ar: 'دهنات ومعاجين', en: 'Spreads', photo: '1446-1' },
  { id: 'molasses', ar: 'دبس وخل', en: 'Molasses and vinegar', photo: '1135-2' },
  { id: 'pantry', ar: 'بهارات ومونة', en: 'Spices and pantry', photo: '1119-1' },
  { id: 'grains', ar: 'طحين وحبوب ووجبات', en: 'Flour, grains and meals', photo: '1130-1' },
  { id: 'oils', ar: 'زيوت', en: 'Oils', photo: '1138-1' },
  { id: 'waters', ar: 'ماء الورد والزهر', en: 'Rose and blossom water', photo: '1142-1' },
  { id: 'honey', ar: 'عسل وبروبوليس', en: 'Honey and propolis', photo: '1572-3' },
];

const oil = (id, slug, ar, en, size, usear, useen) => ({
  id, slug, cat: 'oils', ar, en, size: [`${size} مل`, `${size} ml`],
  line: ['معصور على البارد، بدون إضافات.', 'Cold pressed, nothing added.'], use: [usear, useen],
});
const skin = ['للبشرة والشعر، كمية صغيرة بتكفي.', 'For skin and hair. A few drops are enough.'];
const cook = ['على السلطة أو فوق الأكل بعد ما يستوي.', 'On salads, or over food once it is cooked.'];

export const PRODUCTS = [
  { id: 1108, slug: 'amer-chocolate', cat: 'spreads', ar: 'عامر شوكليت', en: 'Amer Chocolate', size: ['200 أو 400 غ', '200 or 400 g'],
    line: ['دهن شوكولاتة بالبندق وزيت جوز الهند.', 'Hazelnut chocolate spread made with coconut oil.'],
    made: ['سكر، زيت جوز الهند الطبيعي، بندق طبيعي، حليب كامل الدسم، كاكاو نقي، ليسيثين الصويا، نكهة البندق الطبيعية.', 'Sugar, natural coconut oil, natural hazelnuts, whole milk, pure cocoa, soy lecithin, natural hazelnut flavour.'],
    allergy: ['يحتوي على الحليب والصويا والبندق.', 'Contains milk, soy and hazelnuts.'],
    use: ['على الخبز أو البانكيك أو بالملعقة.', 'On bread, on pancakes, or off the spoon.'],
    keep: ['بتقسى بالبرد وبتطرى بالحر لأن زيتها زيت جوز هند.', 'It firms up in the cold and softens in the heat because the only oil in it is coconut oil.'] },
  { id: 1131, slug: 'peanut-butter', cat: 'spreads', ar: 'زبدة الفول السوداني', en: 'Peanut Butter', size: ['400 غ', '400 g'],
    line: ['فول سوداني مطحون، بدون سكر ولا زيت مضاف.', 'Ground peanuts. No added sugar or oil.'], made: ['فول سوداني 100%.', '100% peanuts.'], allergy: ['يحتوي على الفول السوداني.', 'Contains peanuts.'],
    use: ['على التوست، بالشوفان، أو مع الموز.', 'On toast, in oats, or with banana.'], keep: ['بالثلاجة بعد الفتح. إذا طلع الزيت لفوق حرّكها.', 'Refrigerate after opening. If the oil rises, stir it back in.'] },
  { id: 1446, slug: 'black-seed-honey', cat: 'spreads', ar: 'معجون حبة البركة بالعسل', en: 'Black Seed Paste with Honey', size: ['400 غ', '400 g'],
    line: ['حبة البركة مع عسل طبيعي.', 'Black seed with natural honey.'], use: ['ملعقة لحالها، أو على خبز قمح كامل.', 'By the spoon, or on wholewheat bread.'] },
  { id: 1310, slug: 'black-seed-paste', cat: 'spreads', ar: 'معجون حبة البركة', en: 'Black Seed Paste', size: ['400 غ', '400 g'],
    line: ['حبة البركة وسمسم، ولا إشي ثاني.', 'Black seed and sesame, nothing else.'], made: ['حبة البركة، سمسم.', 'Black seed, sesame.'], allergy: ['يحتوي على السمسم.', 'Contains sesame.'],
    use: ['مع العسل أو الدبس على الخبز.', 'With honey or molasses on bread.'], keep: ['بمكان بارد وجاف.', 'Keep in a cool, dry place.'] },
  { id: 1129, slug: 'tahini', cat: 'spreads', ar: 'طحينية', en: 'Tahini', size: ['400 غ', '400 g'],
    line: ['سمسم 100%، بدون نشا ولا طحين.', '100% sesame. No starch, no flour.'], made: ['سمسم 100%.', '100% sesame.'], allergy: ['يحتوي على السمسم.', 'Contains sesame.'],
    use: ['للحمص والمتبل والطراطور، أو مع الدبس.', 'For hummus, mutabbal and tarator, or with molasses.'], keep: ['بمكان بارد وجاف.', 'Keep in a cool, dry place.'] },
  { id: 1796, slug: 'raw-cocoa', cat: 'spreads', ar: 'كاكاو خام', en: 'Raw Cocoa', size: ['200 غ', '200 g'],
    line: ['كاكاو هولندي غير محلّى.', 'Unsweetened Dutch cocoa.'], made: ['كاكاو 100%.', '100% cocoa.'], use: ['للكيك والبراوني والكاكاو الساخن.', 'For cakes, brownies and hot cocoa.'] },

  { id: 1135, slug: 'pomegranate-molasses', cat: 'molasses', ar: 'دبس الرمان', en: 'Pomegranate Molasses', size: ['420 غ', '420 g'],
    line: ['رمان بس. بدون سكر ولا ملح ليمون.', 'Only pomegranate. No sugar, no citric acid.'], made: ['رمان 100%.', '100% pomegranate.'],
    use: ['للفتوش، المحاشي، وتتبيلة اللحمة.', 'For fattoush, stuffed vegetables and meat marinades.'], keep: ['صالح سنة من تاريخ الإنتاج.', 'Good for one year from the production date.'] },
  { id: 1128, slug: 'date-molasses', cat: 'molasses', ar: 'دبس التمر', en: 'Date Molasses', size: ['325 غ', '325 g'],
    line: ['من التمر، بدون سكر مضاف.', 'Made from dates, no added sugar.'], use: ['بدل السكر بالشوفان والحلويات، أو مع الطحينية.', 'Instead of sugar in oats and desserts, or with tahini.'] },
  { id: 1115, slug: 'carob-molasses', cat: 'molasses', ar: 'دبس الخروب', en: 'Carob Molasses', size: ['325 غ', '325 g'],
    line: ['من الخروب، بدون سكر مضاف.', 'Made from carob, no added sugar.'], use: ['مع الطحينية على الفطور، أو مع مي باردة.', 'With tahini at breakfast, or stirred into cold water.'] },
  { id: 1136, slug: 'apple-vinegar', cat: 'molasses', ar: 'خل التفاح', en: 'Apple Cider Vinegar', size: null,
    line: ['غير مصفّى وغير مبستر.', 'Unfiltered and unpasteurised.'], use: ['للسلطات والمخللات والتتبيل.', 'For salads, pickles and marinades.'] },
  { id: 1116, slug: 'herb-vinegar', cat: 'molasses', ar: 'خل التفاح بالأعشاب', en: 'Apple Vinegar with Herbs', size: ['250 مل', '250 ml'],
    line: ['خل تفاح غير مصفّى مع أعشاب.', 'Unfiltered apple vinegar with herbs.'], use: ['للسلطة وتتبيلة الدجاج.', 'For salads and chicken marinades.'] },

  { id: 1133, slug: 'naturavege', cat: 'pantry', ar: 'ناترافيج', en: 'Naturavege', size: ['200 غ', '200 g'],
    line: ['بديل مكعبات الدجاج، من خضار مجففة وتوابل.', 'A chicken stock alternative made from dried vegetables and spices.'], made: ['خضار مجففة وتوابل. بدون MSG.', 'Dried vegetables and spices. No MSG.'],
    use: ['للشوربة والرز والصلصات، بدل المكعب.', 'In soups, rice and sauces, wherever you would use a cube.'] },
  { id: 1134, slug: 'naturavege-saver', cat: 'pantry', ar: 'ناترافيج، العبوة التوفيرية', en: 'Naturavege Saver Pack', size: null,
    line: ['نفس ناترافيج بكيس أكبر.', 'The same Naturavege in a bigger bag.'], made: ['خضار مجففة وتوابل. بدون MSG.', 'Dried vegetables and spices. No MSG.'],
    use: ['للشوربة والرز والصلصات، بدل المكعب.', 'In soups, rice and sauces, wherever you would use a cube.'] },
  { id: 1103, slug: 'zaatar', cat: 'pantry', ar: 'زعتر بلدي', en: 'Baladi Zaatar', size: ['250 غ', '250 g'], line: ['خلطة زعتر أردنية.', 'A Jordanian zaatar blend.'], use: ['مع زيت الزيتون، أو على المناقيش.', 'With olive oil, or on manakish.'] },
  { id: 1119, slug: 'sumac', cat: 'pantry', ar: 'سماق بلدي', en: 'Baladi Sumac', size: ['250 غ', '250 g'], line: ['سماق محلي، بدون ملح ليمون ولا ألوان.', 'Local sumac, no citric acid or colouring.'], use: ['للمسخن والسلطات والبيض.', 'For musakhan, salads and eggs.'] },
  { id: 1112, slug: 'dukkah', cat: 'pantry', ar: 'دقة بلدي', en: 'Baladi Dukkah', size: ['250 غ', '250 g'], line: ['توابل وبذور مطحونة.', 'Ground spices and seeds.'], use: ['مع زيت الزيتون والخبز.', 'With olive oil and bread.'] },
  { id: 1120, slug: 'himalayan-salt', cat: 'pantry', ar: 'ملح الهيمالايا', en: 'Himalayan Salt', size: ['500 غ', '500 g'], line: ['ملح زهري بدون إضافات.', 'Pink salt, nothing added.'], use: ['للطبخ وعلى السفرة.', 'For cooking and for the table.'] },

  { id: 2276, slug: 'sambousek', cat: 'grains', ar: 'سمبوسك القمح الكامل والشعير', en: 'Wholewheat and Barley Sambousek', size: ['11 حبة، 500 غ', '11 pieces, 500 g'],
    line: ['مجمّد، محشي جبنة غنم بلدية وأوريجانو.', 'Frozen, filled with local sheep cheese and oregano.'],
    made: ['العجينة: طحين القمح الكامل، طحين الشعير، زيت زيتون بلدي، بيكنج باودر، ملح الهيمالايا. الحشوة: جبنة غنم بلدية، أوريجانو.', 'Dough: wholewheat flour, barley flour, local olive oil, baking powder, Himalayan salt. Filling: local sheep cheese, oregano.'],
    allergy: ['يحتوي على الغلوتين والحليب.', 'Contains gluten and milk.'],
    use: ['من الفريزر مباشرة: قلي 5 دقايق، أو فرن 180 درجة لمدة 15 دقيقة بعد دهنه بزيت زيتون.', 'Straight from the freezer: fry for 5 minutes, or brush with olive oil and bake at 180°C for 15 minutes.'],
    keep: ['بالفريزر على 18- لحد 6 أشهر. ما بنجمّده مرة ثانية بعد ما يذوب.', 'Freeze at -18°C for up to 6 months. Do not refreeze once thawed.'] },
  { id: 1095, slug: 'wholewheat-flour', cat: 'grains', ar: 'طحين القمح الكامل', en: 'Wholewheat Flour', size: ['500 غ', '500 g'], line: ['قمح محلي مطحون كامل.', 'Local wheat, milled whole.'], allergy: ['يحتوي على الغلوتين.', 'Contains gluten.'], use: ['للخبز والمعجنات والكيك.', 'For bread, pastry and cakes.'] },
  { id: 1130, slug: 'barley-flour', cat: 'grains', ar: 'طحين الشعير (تلبينة)', en: 'Barley Flour (Talbina)', size: ['500 غ', '500 g'], line: ['شعير محلي، بدون إضافات.', 'Local barley, nothing added.'], allergy: ['يحتوي على الغلوتين.', 'Contains gluten.'], use: ['للتلبينة مع الحليب، أو مع طحين القمح بالخبز.', 'For talbina with milk, or mixed with wheat flour for bread.'] },
  { id: 1118, slug: 'gluten-free-flour', cat: 'grains', ar: 'طحين خالي من الغلوتين', en: 'Gluten-Free Flour', size: ['500 غ', '500 g'], line: ['خليط من الذرة والرز.', 'A corn and rice blend.'], use: ['للكيك والخبز والعجين.', 'For cakes, bread and dough.'] },
  { id: 1117, slug: 'barley-coffee', cat: 'grains', ar: 'قهوة الشعير', en: 'Barley Coffee', size: ['250 غ', '250 g'], line: ['بطعم قريب من القهوة العربية، بدون كافيين.', 'Close to Arabic coffee in taste, with no caffeine.'], allergy: ['يحتوي على الغلوتين.', 'Contains gluten.'], use: ['بتنغلى زي القهوة العربية.', 'Brew it the way you brew Arabic coffee.'] },
  { id: 1141, slug: 'amer-meal', cat: 'grains', ar: 'عامر ميل', en: "Amer's Meal", size: ['كاسة، أو باكيت 4 وجبات', 'Cup, or pack of 4'], line: ['وجبة سريعة بتجهز بمي مغلية.', 'An instant meal. Just add boiling water.'], use: ['250 مل مي مغلية على الكيس، حرّك واستنّى دقايق.', 'Pour 250 ml of boiling water over one sachet, stir and wait a few minutes.'] },
  { id: 1125, slug: 'coated-nuts', cat: 'grains', ar: 'مكسرات الشعير والقمح', en: 'Barley and Wheat Peanuts', size: ['200 غ', '200 g'], line: ['فستق مغلّف ومحمّص، بدون زيت ولا طحين أبيض.', 'Coated roasted peanuts, no oil or white flour.'], allergy: ['يحتوي على الفول السوداني والغلوتين.', 'Contains peanuts and gluten.'], use: ['تسلاية، أو بلانش بوكس الولاد.', 'A snack, or for a lunchbox.'] },

  oil(1121, 'coconut-oil', 'زيت جوز الهند', 'Coconut Oil', 90, 'للطبخ والبشرة والشعر.', 'For cooking, skin and hair.'),
  oil(1114, 'sesame-oil', 'زيت السمسم', 'Sesame Oil', 100, ...cook),
  oil(1122, 'black-seed-oil', 'زيت الحبة السوداء', 'Black Seed Oil', 30, ...cook),
  oil(1105, 'flaxseed-oil', 'زيت بذور الكتان', 'Flaxseed Oil', 30, ...cook),
  oil(1106, 'walnut-oil', 'زيت الجوز', 'Walnut Oil', 30, ...cook),
  oil(1107, 'pumpkin-seed-oil', 'زيت بذور اليقطين', 'Pumpkin Seed Oil', 30, ...cook),
  oil(1111, 'rosemary-oil', 'زيت إكليل الجبل', 'Rosemary Oil', 30, ...skin),
  oil(1124, 'castor-oil', 'زيت الخروع', 'Castor Oil', 30, ...skin),
  oil(1113, 'sweet-almond-oil', 'زيت اللوز الحلو', 'Sweet Almond Oil', 30, ...skin),
  oil(1139, 'bitter-almond-oil', 'زيت اللوز المر', 'Bitter Almond Oil', 30, ...skin),
  oil(1138, 'mustard-oil', 'زيت الخردل', 'Mustard Oil', 30, ...skin),

  { id: 1142, slug: 'rose-water', cat: 'waters', ar: 'ماء الورد', en: 'Rose Water', size: ['250 مل', '250 ml'], line: ['للأكل، بدون عطور صناعية.', 'For food, no artificial fragrance.'], use: ['للحلويات والرز بحليب والمشروبات.', 'For desserts, rice pudding and drinks.'] },
  { id: 1137, slug: 'orange-blossom-water', cat: 'waters', ar: 'ماء زهر البرتقال', en: 'Orange Blossom Water', size: ['250 مل', '250 ml'], line: ['للأكل، بدون عطور صناعية.', 'For food, no artificial fragrance.'], use: ['للقطر والحلويات والقهوة البيضا.', 'For syrup, desserts and white coffee.'] },
  { id: 1132, slug: 'rose-water-skin', cat: 'waters', ar: 'ماء الورد للبشرة', en: 'Rose Water for Skin', size: ['250 مل', '250 ml'], line: ['بخّاخ للوجه، بدون عطور.', 'A face mist with no added fragrance.'], use: ['رشّة على بشرة نظيفة. للاستخدام الخارجي.', 'Spray on clean skin. External use only.'] },

  { id: 1096, slug: 'honey', cat: 'honey', ar: 'عسل طبيعي', en: 'Natural Honey', size: ['500 غ', '500 g'], line: ['من نحل مش مغذّى على السكر.', 'From bees that are not fed sugar.'], use: ['على الفطور، أو بالشاي بعد ما يبرد شوي.', 'At breakfast, or in tea once it cools a little.'], keep: ['مش مناسب للأطفال تحت السنة.', 'Not suitable for babies under one year.'] },
  { id: 1123, slug: 'propolis', cat: 'honey', ar: 'مستخلص البروبوليس', en: 'Propolis Extract', size: ['20 مل', '20 ml'], line: ['بروبوليس النحل بقطّارة.', 'Bee propolis in a dropper bottle.'], keep: ['إذا عندك حساسية من منتجات النحل لا تستخدمه.', 'Do not use it if you are allergic to bee products.'] },
  { id: 1572, slug: 'propolis-soap', cat: 'honey', ar: 'صابونة العكبر بالعسل', en: 'Propolis and Honey Soap', size: null, line: ['صابونة للوجه والجسم.', 'A bar for face and body.'], keep: ['للاستخدام الخارجي. إذا عندك حساسية من منتجات النحل لا تستخدمها.', 'External use only. Do not use it if you are allergic to bee products.'] },
];

export const OPTIONS = {
  '200 غ': '200 g', '400 غ': '400 g', 'كاسة - وجبة واحدة': 'Cup, one meal', 'باكيت - 4 وجبات': 'Pack of 4',
  'عسل الحبة السوداء': 'Black seed honey', 'عسل السدر': 'Sidr honey', 'عسل الكينا': 'Eucalyptus honey', 'الشعير': 'Barley', 'القمح': 'Wheat',
};
// Same four the live store lists as best sellers.
export const BEST = ['naturavege-saver', 'amer-chocolate', 'black-seed-paste', 'pomegranate-molasses'];
