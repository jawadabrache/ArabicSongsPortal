/**
 * maqam_song_dossier.js
 * Drop-in Song Background, Maqam Ethos, Lyricist/Era Profiler & Liner-Notes Drawer Plugin
 * Automatically enriches #songDetails across all 35 Artist Maqam Keyboard HTML files.
 * Works 100% offline with built-in musicological profiles, curated historical stories, instant lyric/history links, and persistent custom notes.
 */
(function () {
  if (window.__MAQAM_DOSSIER_LOADED__) return;
  window.__MAQAM_DOSSIER_LOADED__ = true;

  // 1. Musicological & Emotional Ethos Profiles by Maqam Family
  const MAQAM_PROFILES = {
    bayati: {
      family: "Bayati Family (عائلة البياتي)",
      ethos: "Tender, intimate, and deeply expressive—balancing earthly warmth with soulful longing.",
      sayr: "Typically opens around the tonic (Qarar) and 3rd degree, pivots through the 4th degree (Ghammaz) into Jins Rast or Nahawand, and resolves gently downward.",
      rhythmHint: "Frequently paired with Maqsoum, Baladi, or Wahda Kabira."
    },
    rast: {
      family: "Rast Family (عائلة الراست)",
      ethos: "Noble, balanced, dignified, and uplifting—considered the foundational pillar of Arabic maqam.",
      sayr: "Ascends with pride from the tonic through the quarter-tone 3rd (Sika) to the 5th (Nawa), often modulating to Suznak (Hijaz on 5th) or Nahawand.",
      rhythmHint: "Thrives in Masmoudi Kabir, Maqsoum, and Andalusi/Moroccan Mizane."
    },
    nahawand: {
      family: "Nahawand Family (عائلة النهاوند)",
      ethos: "Romantic, dramatic, and poignant—resembling natural/harmonic minor with rich orchestral sweep.",
      sayr: "Establishes a expressive lower tetrachord and frequently modulates to Hijaz on the 5th degree or Kurd on the 4th.",
      rhythmHint: "Commonly set to Wahda, Maqsoum, or waltz/ballad orchestrations."
    },
    hijaz: {
      family: "Hijaz Family (عائلة الحجاز)",
      ethos: "Mystical, passionate, and desert-evocative—driven by its signature augmented second leap.",
      sayr: "Highlights the dramatic interval between the 2nd and 3rd degrees, resolving upward to the 4th (Ghammaz) with frequent shifts to Rast or Nahawand.",
      rhythmHint: "Iconic in Mawawil, Samai Thaqil, Sa'idi, and Andalusi san'at."
    },
    kurd: {
      family: "Kurd Family (عائلة الكرد)",
      ethos: "Lyrical, bittersweet, and modern—blending classical vulnerability with contemporary melodic flow.",
      sayr: "Moves smoothly through a half-step lower tetrachord without quarter-tones, often brightening into Ajam or Nahawand in the chorus.",
      rhythmHint: "Widely used in modern Arabic ballads, pop, and romantic tarab."
    },
    sikah: {
      family: "Sikah / Huzam Family (عائلة السيكاه والهزام)",
      ethos: "Wistful, ecstatic, and celebratory—anchored directly on a quarter-tone tonic.",
      sayr: "Begins on the microtonal 3rd degree (E½♭ or B½♭), leaping gracefully to the 5th and weaving through Hijaz or Rast upper tetrachords.",
      rhythmHint: "Beloved in Muwashshahat, Aleppo Qudud, and celebratory folk dances."
    },
    huzam: {
      family: "Sikah / Huzam Family (عائلة السيكاه والهزام)",
      ethos: "Joyful yet nostalgic—combining a microtonal Sikah base with an upper Hijaz tetrachord.",
      sayr: "Centers on E½♭–G–A♭–B, creating a shimmering contrast between quarter-tone poise and Hijaz intensity.",
      rhythmHint: "Classic in Samai, Qudud, and Golden Age Egyptian theater songs."
    },
    saba: {
      family: "Saba Family (عائلة الصبا)",
      ethos: "Deeply sorrowful, pleading, and cathartic—the quintessential maqam of heartbreak and lament.",
      sayr: "Built on a compressed diminished-4th tetrachord (D–E½♭–F–G♭), creating intense harmonic gravity before releasing into Hijaz or Ajam.",
      rhythmHint: "Often introduced by an unmetered Taqsim or Mawal before entering slow Wahda."
    },
    ajam: {
      family: "Ajam Family (عائلة العجم)",
      ethos: "Bright, triumphant, radiant, and resolute—projecting optimism, anthemic pride, or pure joy.",
      sayr: "Traces a bold major-like contour with characteristic Arabic ornamentation around the 3rd, 5th, and octave.",
      rhythmHint: "Featured in patriotic anthems, festive marches, and uplifting love songs."
    },
    nawa_athar: {
      family: "Nawa Athar / Nikriz Family (عائلة نوى أثر والنكريز)",
      ethos: "Theatrical, mysterious, and symphonic—featuring two dramatic augmented-second intervals.",
      sayr: "Combines a Nikriz lower tetrachord with a Hijaz upper tetrachord for high dramatic tension.",
      rhythmHint: "Favored by Mohammed Abdelwahab and Farid Al Atrash for grand orchestral overtures."
    },
    nikriz: {
      family: "Nawa Athar / Nikriz Family (عائلة نوى أثر والنكريز)",
      ethos: "Intricate, expressive, and cinematic—bridging classical modal depth with orchestral drama.",
      sayr: "Highlights the raised 4th degree alongside a flat 3rd, frequently pivoting to Nahawand or Hijaz.",
      rhythmHint: "Common in instrumental Longas, Samaiyat, and dramatic film songs."
    }
  };

  // 2. Curated Historical Backstories for Cornerstone Repertoire
  const CURATED_STORIES = {
    "Enta Omri": {
      lyricist: "Ahmed Shafik Kamel (أحمد شفيق كامل)",
      form: "Long-Form Orchestral Tarab (أغنية طويلة)",
      backstory: "Known as 'Liqa' Al-Sahab' (Meeting of the Clouds), this 1964 masterpiece marked the historic first collaboration between Umm Kulthum and composer Mohammed Abdelwahab, famously introducing electric guitar into the classical Arabic takht."
    },
    "Al-Atlal": {
      lyricist: "Ibrahim Nagi (إبراهيم ناجي)",
      form: "Classical Qasida (قصيدة فصحى)",
      backstory: "Composed by Riad Al Sunbati in 1966 from verses by romantic poet Ibrahim Nagi, 'The Ruins' stands as one of the pinnacle classical Arabic odes, celebrated for its sweeping vocal ascents and dramatic modal shifts."
    },
    "Alf Leila Wa Leila": {
      lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
      form: "Long-Form Orchestral Tarab (أغنية طويلة)",
      backstory: "Composed by Baligh Hamdi in 1969, its iconic orchestral overture blends symphonic strings, accordion, and qanun solo breaks before Umm Kulthum enters on a radiant Maqam Nahawand."
    },
    "Siret El Hob": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Baligh Hamdi in 1964, this luminous Maqam Sikah classic became famous for its playful qanun-and-accordion call-and-response and Umm Kulthum's effortless, joyful improvisation."
  },
  "El Hob Kolloh": {
    lyricist: "Ahmed Shafik Kamel (أحمد شفيق كامل)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Premiered in 1971 with music by Baligh Hamdi, 'El Hob Kolloh' opens with triumphant brass and string fanfares in Maqam Rast on C, celebrating unconditional love with commanding vocal radiance."
  },
  "Fakkarouni": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Mohammed Abdelwahab in 1966, this grand work pairs sweeping symphonic overtures in Maqam Rast with intimate, reflective vocal passages reminiscing on a past love."
  },
  "Amal Hayati": {
    lyricist: "Ahmed Shafik Kamel (أحمد شفيق كامل)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Marking the third collaboration between Umm Kulthum and Mohammed Abdelwahab in 1965, 'Amal Hayati' radiates optimism through its bright Maqam Ajam melody and lush romantic strings."
  },
  "Baeed Annak": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Baligh Hamdi in 1965, its unforgettable nay and string introduction in Maqam Bayati sets the stage for one of Umm Kulthum's most beloved live concert staples."
  },
  "Ghanili Shwayya Shwayya": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Taqtuqa / Folk-Tarab Gem (طقطوقة)",
    backstory: "Written for the 1945 film 'Sallama' and composed by Zakariya Ahmad, this pure Maqam Rast gem captures authentic Cairene folk spirit and remains a cornerstone of Arabic vocal training."
  },
  "Enta El Hob": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Mohammed Abdelwahab in 1965 on lyrics by lifelong collaborator Ahmed Rami, this deeply expressive Maqam Bayati work balances modern orchestration with intricate traditional takht solos."
  },
  "Daret El Ayam": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Released in 1970 with music by Mohammed Abdelwahab, 'Daret El Ayam' launches with dramatic accordion and string phrasing in Maqam Nahawand before unfolding into soaring tarab refrains."
  },
  "Arouh Le Meen": {
    lyricist: "Abdel Moneim El-Sebai (عبد المنعم السباعي)",
    form: "Classical Monologue / Tarab (مونولوج غنائي)",
    backstory: "Composed by Riad Al Sunbati in 1958, this soulful Maqam Rast meditation showcases Umm Kulthum's unmatched ability to convey quiet vulnerability and spiritual longing."
  },
  "Lessah Faker": {
    lyricist: "Abdel Fattah Mostafa (عبد الفتاح مصطفى)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed by Riad Al Sunbati in 1960, 'Lessah Faker' begins with a tender Maqam Ajam melody that seamlessly modulates into emotional Huzam refrains as memories resurface."
  },
  "Fat El Ma'ad": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Premiered in 1967 with music by Baligh Hamdi, this rhythmic Maqam Sikah tour de force pairs punchy brass accents with defiant, high-energy vocal lines."
  },
  "Hazihi Laylati": {
    lyricist: "George Jordac (جورج جرداق)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Mohammed Abdelwahab in 1968 from verses by Lebanese poet George Jordac, 'Hazihi Laylati' sets passionate classical Arabic poetry against a dramatic Maqam Kurd backdrop."
  },
  "Habib El Alb": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Classical Tarab (أغنية طربية)",
    backstory: "Composed by Riad Al Sunbati in 1961 on poetic verses by Ahmed Rami, this refined Maqam Bayati piece highlights traditional Cairene phrasing and subtle dynamic shading."
  },
  "Rubaiyat Al Khayyam": {
    lyricist: "Omar Khayyam / Trans. Ahmed Rami (عمر الخيام / ترجمة أحمد رامي)",
    form: "Philosophical Qasida (قصيدة فلسفية)",
    backstory: "Composed by Riad Al Sunbati in 1950 from Ahmed Rami's celebrated Arabic translation of Omar Khayyam's quatrains, rendering existential philosophy in contemplative Maqam Rast."
  },
  "Ana Fi Intizarak": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Taqtuqa / Takht Classic (طقطوقة)",
    backstory: "Composed by Zakariya Ahmad in 1943, this timeless Maqam Hijaz favorite captures the restless anticipation of waiting for a beloved with vivid colloquial imagery."
  },
  "El Ahat": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Extended Takht Tarab (أغنية طربية)",
    backstory: "Created in 1943 by Zakariya Ahmad and Bayram Al-Tunisi, 'El Ahat' is famed for its extended live improvisations on Maqam Huzam and Umm Kulthum's expressive command of vocal sighs."
  },
  "Hayyart Albi Ma'ak": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed by Riad Al Sunbati in 1961, this lyrical Maqam Nahawand masterpiece features an intimate musical conversation between solo violin, qanun, and Umm Kulthum's voice."
  },
  "Zalamna El Hob": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed by Baligh Hamdi in 1962, 'Zalamna El Hob' draws on the poignant diminished-fourth intervals of Maqam Saba to reflect on heartbreak and misunderstanding."
  },
  "Hobb Eih": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed in 1960 when Baligh Hamdi was still a rising young musician, 'Hobb Eih' launched his historic partnership with Umm Kulthum through its vibrant Maqam Bayati energy."
  },
  "Ansak Ya Salam": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed by Baligh Hamdi in 1961, this spirited Maqam Rast anthem became legendary for its lively takht improvisations and playful audience interaction during Thursday night concerts."
  },
  "Es'al Rouhak": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Mohammed El Mougi in 1970, this theatrical masterpiece moves through rich Maqam Huzam modulations as Umm Kulthum delivers a dramatic monologue of reproach."
  },
  "Lil-Sabr Hodoud": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Mohammed El Mougi in 1964, 'Lil-Sabr Hodoud' builds suspense with tense rhythmic ostinatos in Maqam Nahawand before erupting into soaring vocal climaxes."
  },
  "Raq El Habib": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Modernist Takht Masterwork (أغنية طربية)",
    backstory: "Composed by Mohammed El Qasabgi in 1941, 'Raq El Habib' revolutionized Arabic song structure with its delicate Maqam Nahawand lyricism, subtle tempo shifts, and orchestral color."
  },
  "Ya Msaharni": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Marked the sole collaboration between Umm Kulthum and composer Sayed Mekawy in 1972, blending warm, conversational Maqam Rast phrasing with authentic Cairene folk charm."
  },
  "Leilet Hob": {
    lyricist: "Ahmed Shafik Kamel (أحمد شفيق كامل)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Recorded in 1973 with music by Mohammed Abdelwahab, 'Leilet Hob' stands as Umm Kulthum's final studio recording, opening in lush Maqam Nahawand on D."
  },
  "Agghadan Alqak": {
    lyricist: "Al-Hadi Adam (الهادي آدم)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Set to verses by Sudanese poet Al-Hadi Adam and composed by Mohammed Abdelwahab in 1971, this radiant Maqam Ajam qasida overflows with joyful anticipation."
  },
  "El Ward Gamil": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Film Song / Takht Classic (أغنية سينمائية)",
    backstory: "Composed by Zakariya Ahmad for the 1946 film 'Fatma', this beloved ode to nature pairs Bayram Al-Tunisi's imagery with sweet, flowing Maqam Huzam phrasing."
  },
  "Oulouli": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Classical Tarab (أغنية طربية)",
    backstory: "Composed by Riad Al Sunbati in 1957, 'Oulouli' showcases classical Maqam Bayati phrasing with expressive improvisational cadences."
  },
  "Awedt Eini": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed by Riad Al Sunbati in 1958, this serene Maqam Kurd masterpiece explores quiet devotion and acceptance through poised, unhurried melodic development."
  },
  "Dalili Ehtar": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed by Riad Al Sunbati in 1955, 'Dalili Ehtar' highlights Umm Kulthum's extraordinary breath control and subtle dynamic shading within Maqam Kurd."
  },
  "Sahran Liwahdi": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Classical Monologue (مونولوج غنائي)",
    backstory: "Composed by Riad Al Sunbati in 1950, this nocturnal Maqam Saba meditation evokes the stillness of late-night solitude and unspoken longing."
  },
  "Ya Zalemni": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Premiered in 1954 with music by Riad Al Sunbati, 'Ya Zalemni' became one of Umm Kulthum's greatest live concert triumphs, celebrated for its ecstatic Maqam Kurd improvisations."
  },
  "Gaddedt Hobbak Leih": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed by Riad Al Sunbati in 1952, this rhythmic Maqam Nahawand classic stages a poignant dialogue between Umm Kulthum's voice and the traditional takht."
  },
  "Haseebak Lil-Zaman": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed by Riad Al Sunbati in 1962, 'Haseebak Lil-Zaman' pairs dignified Maqam Bayati melodies with classic qanun taqasim and measured emotional restraint."
  },
  "Thawrat Al-Shakk": {
    lyricist: "Prince Abdullah Al-Faisal (الأمير عبد الله الفيصل)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Riad Al Sunbati in 1962 from verses by Saudi poet Prince Abdullah Al-Faisal, capturing inner turmoil and jealousy through turbulent Maqam Nahawand shifts."
  },
  "Arak Asiyya Al-Dam'i": {
    lyricist: "Abu Firas Al-Hamdani (أبو فراس الحمداني)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Setting 10th-century Abbasid poet Abu Firas al-Hamdani's timeless verses to music by Riad Al Sunbati in 1964, this noble Maqam Bayati qasida exemplifies classical Arabic pride and tenderness."
  },
  "Nahj Al-Burda": {
    lyricist: "Ahmed Shawqi (أحمد شوقي)",
    form: "Devotional Qasida (قصيدة دينية)",
    backstory: "Composed by Riad Al Sunbati in 1946 from Prince of Poets Ahmed Shawqi's famous panegyric, 'Nahj Al-Burda' elevates devotional poetry through reverent Maqam Rast modulations."
  },
  "Salou Qalbi": {
    lyricist: "Ahmed Shawqi (أحمد شوقي)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Riad Al Sunbati in 1946 on verses by Ahmed Shawqi, this monumental qasida blends spiritual gravity and philosophical reflection with soaring Maqam Rast refrains."
  },
  "Wulida Al-Huda": {
    lyricist: "Ahmed Shawqi (أحمد شوقي)",
    form: "Devotional Qasida (قصيدة دينية)",
    backstory: "Composed by Riad Al Sunbati in 1949 from Ahmed Shawqi's celebratory poem on the birth of the Prophet, anchored in luminous, uplifting Maqam Rast."
  },
  "Al-Qalb Ya'shaq Kull Gamil": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Devotional Song (أنشودة روحية)",
    backstory: "Composed by Riad Al Sunbati in 1971 from Bayram Al-Tunisi's spiritual lyrics, this late-career masterpiece radiates serene devotion in pure Maqam Bayati."
  },
  "Min Agl Einayk": {
    lyricist: "Prince Abdullah Al-Faisal (الأمير عبد الله الفيصل)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Riad Al Sunbati in 1972, this late-career qasida pairs Prince Abdullah Al-Faisal's romantic verses with poised, aristocratic Maqam Rast phrasing."
  },
  "El Amal": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Composed by Zakariya Ahmad in 1946, 'El Amal' weaves the yearning of Maqam Saba with uplifting Bayati passages celebrating resilience and hope."
  },
  "Hulm": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Extended Takht Tarab (أغنية طربية)",
    backstory: "Composed by Zakariya Ahmad in 1946, 'Hulm' is treasured by tarab connoisseurs for its dreamlike Maqam Bayati atmosphere and expansive vocal improvisations."
  },
  "El Awwila Fil Gharam": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Taqtuqa / Takht Classic (طقطوقة)",
    backstory: "Composed by Zakariya Ahmad in 1944, this playful, rhythmic Cairene classic in Maqam Bayati encapsulates the wit and warmth of the golden takht era."
  },
  "Howa Sahih El Hawa Ghallab": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Long-Form Tarab (أغنية طويلة)",
    backstory: "Marking the final collaboration between Umm Kulthum and Zakariya Ahmad in 1960, its iconic Maqam Saba opening remains one of the most recognizable phrases in Arabic music."
  },
  "Ya Toul Azabi": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Classical Takht Song (أغنية طربية)",
    backstory: "Composed by Zakariya Ahmad in 1940 on lyrics by Ahmed Rami, this traditional takht work showcases authentic Maqam Sikah phrasing from Umm Kulthum's classical period."
  },
  "Hakim Oyounak": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Baligh Hamdi in 1973, 'Hakim Oyounak' was the final song Baligh wrote for Umm Kulthum, blending Maqam Bayati with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Aatini El Nay Wa Ghanni": {
    lyricist: "Gibran Khalil Gibran (جبران خليل جبران)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Drawn from Gibran Khalil Gibran's philosophical poem 'Al-Mawakib' and set to music by Najib Hankash in 1966, this serene Maqam Nahawand piece showcases the pastoral breath of the nay flute."
  },
  "Nassam Alayna El Hawa": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Modernist Levantine Song (أغنية رحبانية)",
    backstory: "Premiered in 1967, this iconic anthem of longing and exile pairs Fairuz's crystalline upper register with an unforgettable Maqam Kurd melody that became a symbol of home across the Arab world."
  },
  "Bahebbak Ya Lebnan": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Patriotic Orchestral Anthem (نشيد وطني)",
    backstory: "Written and composed by the Rahbani Brothers in 1976 during the early years of the Lebanese Civil War, this soaring Maqam Nahawand anthem became an enduring emblem of resilience and devotion to Lebanon."
  },
  "Kifak Inta": {
    lyricist: "Ziad Rahbani (زياد رحباني)",
    form: "Contemporary Jazz-Oriental Song (أغنية معاصرة)",
    backstory: "Released in 1991 as the title track of Fairuz's landmark collaboration with her son Ziad Rahbani, its conversational lyrics and jazz-inflected Maqam Nahawand harmonies redefined modern Arabic pop."
  },
  "Sa'alouni El Nas": {
    lyricist: "Mansour Rahbani (منصور رحباني)",
    form: "Theatrical Ballad (أغنية مسرحية)",
    backstory: "Composed in 1973 by a 17-year-old Ziad Rahbani while his father Assi Rahbani was hospitalized during the staging of 'Al-Mahatta', this deeply moving Maqam Bayati ballad marked Ziad's debut for his mother."
  },
  "Ana La Habibi": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Romantic Ballad (أغنية عاطفية)",
    backstory: "Introduced in 1967, 'Ana La Habibi' exemplifies the Rahbani Brothers' gift for intimate, poetic songwriting, setting tender devotion against a smooth Maqam Kurd accompaniment."
  },
  "Habbaytak Bel Saif": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Chanson-Inspired Ballad (أغنية رحبانية)",
    backstory: "Composed in 1970, this melancholic autumn classic blends French chanson elegance with Levantine Maqam Nahawand lyricism, tracing a love that fades with the passing seasons."
  },
  "Zahrat Al Mada'en": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Symphonic Choral Ode (قصيدة سيمفونية)",
    backstory: "Composed immediately following the June 1967 war and premiered at the Cedars Festival, this monumental ode to Jerusalem opens in solemn Maqam Rast before building into a stirring choral hymn."
  },
  "Kan El Zaman W Kan": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Narrative Folk Ballad (موال وقصة غنائية)",
    backstory: "Featured in the 1968 musical film 'Bint El-Hares', this storybook ballad weaves rural Levantine folklore with poetic Maqam Nahawand modulations."
  },
  "Li Beirut": {
    lyricist: "Joseph Harb (جوزيف حرب)",
    form: "Elegiac Orchestral Song (أغنية رثائية)",
    backstory: "Recorded in 1984 with lyrics by Lebanese poet Joseph Harb set to the Adagio from Joaquín Rodrigo's 'Concierto de Aranjuez', 'Li Beirut' became the definitive musical elegy for war-torn Beirut."
  },
  "Shadi": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Allegorical Folk Song (أغنية رمزية)",
    backstory: "Released in 1971, 'Shadi' contrasts lively Levantine folk rhythms in Maqam Bayati with the haunting story of a young boy lost to the violence of war."
  },
  "Shatti Ya Deni": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Pastoral Folk Song (أغنية فولكلورية)",
    backstory: "Composed in 1965, this joyous winter song celebrates the arrival of life-giving rain and rural harvest abundance through a radiant Maqam Ajam melody."
  },
  "Ya Tayr": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Levantine Folk-Tarab (أغنية تراثية مطورة)",
    backstory: "Composed in 1962, 'Ya Tayr' draws on traditional Levantine mountain song forms in Maqam Bayati, showcasing the effortless clarity and agility of Fairuz's upper register."
  },
  "Bint El Shalabiya": {
    lyricist: "Traditional / Arr. Rahbani Brothers (تراث / الأخوين رحباني)",
    form: "Traditional Levantine Song (أغنية تراثية)",
    backstory: "Arranged by the Rahbani Brothers in 1957 from a beloved Levantine traditional melody, its crisp rhythm and bright Maqam Nahawand phrasing introduced Fairuz to audiences across the Arab world."
  },
  "Bektoub Ismak Ya Habibi": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Lyrical Ballad (أغنية عاطفية)",
    backstory: "Premiered in 1971, this tender love song pairs evocative imagery of writing a beloved's name on the trees and sky with a warm, flowing Maqam Kurd melody."
  },
  "Al-Bosta": {
    lyricist: "Ziad Rahbani (زياد رحباني)",
    form: "Oriental Funk / Theatrical Groove (أغنية إيقاعية حديثة)",
    backstory: "Featured on the 1979 album 'Wahdon', Ziad Rahbani's funky, syncopated Maqam Bayati arrangement turns a humorous bus ride through northern Lebanese villages into a rhythmic tour de force."
  },
  "Rej'et El Shatwiyyi": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Seasonal Ballad (أغنية رحبانية)",
    backstory: "Composed in 1972, this atmospheric winter ballad wraps memories of past companionship in warm orchestral Maqam Nahawand harmonies."
  },
  "Oudak Rannan": {
    lyricist: "Ziad Rahbani (زياد رحباني)",
    form: "Acoustic Tarab Tribute (أغنية طربية حديثة)",
    backstory: "Composed by Ziad Rahbani in 1979, 'Oudak Rannan' pays affectionate homage to the classical Arabic oud, anchoring Fairuz's poised vocal lines in pure Maqam Rast on C."
  },
  "Sanarja'u Yawman": {
    lyricist: "Harun Hashim Rashid (هارون هاشم رشيد)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by the Rahbani Brothers in 1957 from verses by Palestinian poet Harun Hashim Rashid, this resolute Maqam Hijaz qasida became an enduring hymn of return."
  },
  "Habbaytak Ta Nsit El Nawm": {
    lyricist: "Joseph Harb (جوزيف حرب)",
    form: "Jazz-Orchestral Ballad (أغنية أوركسترالية حديثة)",
    backstory: "From the groundbreaking 1979 album 'Wahdon', Ziad Rahbani sets Joseph Harb's poetic lyrics over lush strings, brass, and jazz piano harmonies rooted in Maqam Kurd."
  },
  "Ya Ana Ya Ana": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Classical-Oriental Adaptation (اقتباس كلاسيكي)",
    backstory: "Created in 1972 by adapting the opening theme of Wolfgang Amadeus Mozart's Symphony No. 40 into sparkling Maqam Nahawand on D, highlighting Fairuz's agile vocal precision."
  },
  "Lamma Bada Yatathanna": {
    lyricist: "Traditional Andalusian Muwashshah (موشح أندلسي تراثي)",
    form: "Andalusian Muwashshah (موشح)",
    backstory: "Recorded in 1966 for the film 'Safar Barlik', Fairuz's luminous interpretation of this classical Andalusian muwashshah in 10/8 Samai Thaqil rhythm introduced the form to a modern global audience."
  },
  "Jadaka Al-Ghaithu": {
    lyricist: "Lisan Al-Din Ibn Al-Khatib (لسان الدين بن الخطيب)",
    form: "Andalusian Muwashshah (موشح أندلسي)",
    backstory: "Setting 14th-century Granadan poet Lisan al-Din Ibn al-Khatib's celebrated verses in refined Maqam Nahawand, Fairuz recorded this muwashshah in 1966 with delicate chamber orchestration."
  },
  "Wa Habibi": {
    lyricist: "Traditional Syriac-Byzantine Hymn / Arr. Rahbani (ترنيمة تقليدية)",
    form: "Sacred Good Friday Hymn (ترنيمة دينية)",
    backstory: "Recorded in 1962 as part of Fairuz's Good Friday sacred repertoire, this meditative Maqam Bayati hymn showcases the spiritual purity and stillness of her voice."
  },
  "Fayeq Ya Hawa": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Festival Pastoral Song (أغنية مهرجانات)",
    backstory: "Premiered in 1968, this breezy Maqam Rast classic captures the sunlit nostalgia of Lebanese summer festivals and open-air village evenings."
  },
  "Ya Karm El Alali": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Lebanese Mountain Folk Song (أغنية جبلية)",
    backstory: "Composed by Philemon Wehbe in 1963, 'Ya Karm El Alali' pairs earthy Lebanese mountain folk spirit in Maqam Bayati with Fairuz's soaring vocal clarity."
  },
  "Tala'ali El Baki": {
    lyricist: "Joseph Harb (جوزيف حرب)",
    form: "Levantine Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Philemon Wehbe in 1971 on lyrics by Joseph Harb, this deeply expressive ballad leans into the microtonal pathos of Maqam Saba."
  },
  "Aswaret El Arous": {
    lyricist: "Joseph Harb (جوزيف حرب)",
    form: "Traditional Bridal Folk Song (أغنية أعراس تراثية)",
    backstory: "Composed by Philemon Wehbe in 1965, this celebratory bridal song rests on the sweet E half-flat intervals of Maqam Huzam."
  },
  "Shayef El Bahr Shou Kbir": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Lyrical Ballad (أغنية عاطفية)",
    backstory: "Composed in 1969, this expansive Maqam Ajam classic measures the immensity of love against the vastness of the Mediterranean sea and sky."
  },
  "Sawah (La Inta Habibi)": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Theatrical Dramatic Song (أغنية مسرحية)",
    backstory: "Introduced in 1965, 'La Inta Habibi' unfolds with dramatic string countermelodies in Maqam Nahawand as the singer confronts sudden estrangement."
  },
  "Addeish Kan Fi Nas": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Poetic Ballad (أغنية رحبانية)",
    backstory: "Composed by Ziad Rahbani in 1974 for the musical play 'Loulou', this reflective Maqam Nahawand piece contrasts bustling crowds with quiet personal solitude."
  },
  "Zourouni Kull Sana Marra": {
    lyricist: "Younis Al-Qadi (يونس القاضي)",
    form: "Classical Egyptian Taqtuqa (طقطوقة مصرية)",
    backstory: "Recorded in 1966 as a tribute to Egyptian pioneer Sayed Darwish, Fairuz brings delicate chamber phrasing to this beloved Maqam Ajam classic."
  },
  "El Helwa Di": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Egyptian Folk-Theater Classic (طقطوقة تراثية)",
    backstory: "Also part of Fairuz's 1966 homage to Sayed Darwish, 'El Helwa Di' celebrates early-morning Egyptian artisans with vibrant Maqam Hijaz energy."
  },
  "Ya Dara Douri Fina": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Village Dabke Song (أغنية دبكة)",
    backstory: "Composed by Philemon Wehbe in 1972, this spirited Maqam Rast song evokes the circular energy of traditional Levantine village dabke dances."
  },
  "Kanou Ya Habibi": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Folk-Inspired Orchestral Ballad (أغنية رحبانية)",
    backstory: "Released in 1974, this nostalgic Rahbani arrangement adapts a Russian folk melody ('Polyushko-Polye') into dramatic minor-toned Maqam Nahawand."
  },
  "Beini W Beinak": {
    lyricist: "Ziad Rahbani (زياد رحباني)",
    form: "Bossa-Oriental Fusion (أغنية معاصرة)",
    backstory: "Featured on the 1987 album 'Maarefti Feek', Ziad Rahbani pairs subtle bossa-nova rhythms with smooth Maqam Kurd phrasing."
  },
  "Sabah W Masa": {
    lyricist: "Ziad Rahbani (زياد رحباني)",
    form: "Chamber-Pop Ballad (أغنية معاصرة)",
    backstory: "Released in 2001, 'Sabah W Masa' blends intimate acoustic chamber strings with understated, poetic Maqam Nahawand lyricism."
  },
  "Eh Fi Amal": {
    lyricist: "Ziad Rahbani (زياد رحباني)",
    form: "Contemporary Acoustic Song (أغنية معاصرة)",
    backstory: "The title track of Fairuz's 2010 studio album, composed by Ziad Rahbani in breezy, optimistic Maqam Ajam."
  },
  "Is'alouni El Nas (Mawal Ya Mariam)": {
    lyricist: "Traditional Hymn / Arr. Rahbani (ترنيمة مريمية)",
    form: "Sacred Marian Hymn (ترنيمة دينية)",
    backstory: "Recorded in 1965, this reverent Marian hymn highlights Fairuz's serene vocal control over the contemplative intervals of Maqam Sikah."
  },
  "Ya Rayeh": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Levantine Travel Ballad (أغنية سفر تراثية)",
    backstory: "Composed in 1964, 'Ya Rayeh' draws on traditional Levantine travel songs in expressive Maqam Bayati on D."
  },
  "Raji'oun": {
    lyricist: "Harun Hashim Rashid / Rahbani (هارون هاشم رشيد / الأخوين رحباني)",
    form: "Early Orchestral Anthem (نشيد أوركسترالي)",
    backstory: "Recorded in 1955, this early orchestral work sets themes of homeland and return to a resolute, driving Maqam Hijaz score."
  },
  "Bessaha": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Theatrical Village Song (أغنية مسرحية)",
    backstory: "Composed in 1961, 'Bessaha Talaqayna' captures lively village-square storytelling anchored in bright Maqam Rast."
  },
  "Ya Qamar Ana Wiyyak": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Nocturnal Lyrical Ballad (أغنية ليلية)",
    backstory: "Composed in 1963, this poetic nocturnal dialogue with the moon unfolds through gentle, intimate Maqam Nahawand phrasing."
  },
  "Am Be'tini El Shams": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Pastoral Morning Song (أغنية صباحية)",
    backstory: "Composed in 1967, this sunlit pastoral song greets the morning with radiant Maqam Ajam optimism."
  },
  "Hanna El Sakran": {
    lyricist: "Elias Rahbani (إلياس رحباني)",
    form: "Theatrical Character Song (أغنية مسرحية)",
    backstory: "Written and composed by Elias Rahbani in 1972, this lively theatrical portrait pairs witty storytelling with crisp Maqam Nahawand orchestration."
  },
  "Tayr El Warwar": {
    lyricist: "Mansour Rahbani (منصور رحباني)",
    form: "Folk-Orchestral Song (أغنية فولكلورية)",
    backstory: "Composed by Elias Rahbani in 1973, 'Tayr El Warwar' blends traditional Levantine Maqam Bayati motifs with lush contemporary strings."
  },
  "Ya Mersal El Marasil": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Lebanese Mountain Folk Song (أغنية جبلية)",
    backstory: "Composed in 1966, this iconic mountain folk song in Maqam Bayati evokes messengers carrying letters across Lebanese valleys."
  },
  "Sa'altak Habibi": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Theatrical Ballad (أغنية مسرحية)",
    backstory: "Featured in the 1973 musical play 'Al-Mahatta', this sweeping romantic ballad showcases Fairuz's lyrical poise in Maqam Kurd."
  },
  "Layali El Shimal": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Theatrical Ballad (أغنية مسرحية)",
    backstory: "Also from the 1973 production 'Al-Mahatta', 'Layali El Shimal El Hazina' evokes northern Lebanese nights by pairing Maqam Bayati with Hijaz on G (Bayati Shuri)."
  },
  "Wahdon": {
    lyricist: "Talal Haidar (طلال حيدر)",
    form: "Symphonic Poetic Ode (قصيدة أوركسترالية)",
    backstory: "The title piece of Fairuz and Ziad Rahbani's landmark 1979 album, setting Lebanese poet Talal Haidar's haunting verses to dramatic orchestral Maqam Nahawand."
  },
      "Al-Rabee' (Spring)": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Seasonal Orchestral Masterpiece (قصيدة غنائية طويلة)",
    backstory: "Premiered in 1949, 'Al-Rabee'' is Farid Al Atrash's crowning seasonal opus, opening with an unforgettable solo oud taqsim in Maqam Nahawand that traces the cycle of nature and renewal across all four seasons."
  },
  "Awal Hamsa": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Symphonic Waltz & Tango Fusion (أغنية أوركسترالية)",
    backstory: "Composed in 1949, 'Awal Hamsa' showcases Farid Al Atrash's pioneering fusion of European ballroom waltz and tango rhythms with lush Maqam Nahawand lyricism."
  },
  "Ya Zahratan Fi Khayali": {
    lyricist: "Saleh Gawdat (صالح جودت)",
    form: "Oriental Tango Ballad (تانغو شرقي)",
    backstory: "Introduced in the 1947 musical film 'Habib Al-Omr', this beloved tango-inflected serenade became one of Farid Al Atrash's signature international hits."
  },
  "Hebina Hebina": {
    lyricist: "Tawfiq Barakat (توفيق بركات)",
    form: "Levantine-Egyptian Dabke Anthem (أغنية دبكة)",
    backstory: "Released in 1973 in the film 'Nagham Fi Hayati', this joyous Maqam Bayati anthem unites Levantine dabke energy with Cairene orchestral celebration."
  },
  "Noura Ya Noura": {
    lyricist: "Mahmoud Fahmi Ibrahim (محمود فهمي إبراهيم)",
    form: "Cinematic Folk-Tarab (أغنية سينمائية)",
    backstory: "Featured in the 1953 film 'Lahn Hubbi', 'Noura Ya Noura' builds an infectious, celebratory groove around pure Maqam Rast on C."
  },
  "Ya Gamil Ya Gamil": {
    lyricist: "Abdel Aziz Salam (عبد العزيز سلام)",
    form: "Upbeat Cinema Serenade (أغنية خفيفة)",
    backstory: "Performed in the 1952 film 'Ayza Atgawez', this buoyant Maqam Ajam serenade highlights Farid Al Atrash's playful charm and crisp rhythmic phrasing."
  },
  "El Hayat Helwa": {
    lyricist: "Ahmed Badrakhan / Bayram Al-Tunisi (بيرم التونسي)",
    form: "Optimistic Cinema Anthem (أغنية سينمائية)",
    backstory: "Composed for the 1949 musical 'Ahebbak Inta', 'El Hayat Helwa' radiates postwar optimism through its bright, uplifting Maqam Ajam melody."
  },
  "Adnaytani Bel Hagr": {
    lyricist: "Bishara Al-Khoury / Al-Akhtal Al-Saghir (بشارة الخوري - الأخطل الصغير)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Setting verses by Lebanese poet laureate Bishara Al-Khoury in 1955, this tour de force displays Farid Al Atrash's virtuosic vocal agility across Maqam Hijaz Kar."
  },
  "Bannadi Aleik": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Long-Form Cinema Ballad (أغنية طربية)",
    backstory: "Introduced in the 1952 film 'Ma Tqulsh Lihad', 'Bannadi Aleik' channels deep romantic yearning through resonant Maqam Bayati phrasing."
  },
  "Zaman Ya Hob": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Late-Career Orchestral Ballad (أغنية طربية)",
    backstory: "Title track of Farid Al Atrash's 1973 film 'Zaman Ya Hob', pairing Morsi Gamil Aziz's nostalgic verses with smooth, sweeping Maqam Kurd strings."
  },
  "Wayak Wayak": {
    lyricist: "Abdel Aziz Salam (عبد العزيز سلام)",
    form: "Rhythmic Cinema Showpiece (أغنية استعراضية)",
    backstory: "Featured in the 1955 film 'Ahd Al-Hawa', 'Wayak Wayak' delights listeners with brisk tempo shifts and sparkling Maqam Rast instrumentation."
  },
  "Lahn El Kholoud": {
    lyricist: "Kamal El-Shenawy / Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Dramatic Film Theme (أغنية سينمائية)",
    backstory: "Title piece of the 1952 classic 'Lahn El Kholoud' starring Faten Hamama, blending romantic classical strings with expressive Maqam Nahawand."
  },
  "Gamil Gamal": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Musical Comedy Showpiece (أغنية استعراضية)",
    backstory: "Performed in the 1952 film 'Ayza Atgawez', this spirited Maqam Rast showpiece became famous for its theatrical humor and infectious rhythm."
  },
  "Is'al Alayya": {
    lyricist: "Nour El-Din Mostafa (نور الدين مصطفى)",
    form: "Intimate Oud & Vocal Ballad (أغنية عاطفية)",
    backstory: "Released in 1962 in the film 'Yom Bela Ghad', 'Is'al Alayya' pairs tender Maqam Bayati vocals with intimate, conversational solo oud responses."
  },
  "Habib El Omr": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Golden-Era Cinema Classic (أغنية سينمائية)",
    backstory: "Title song of the landmark 1947 film 'Habib Al-Omr' alongside Samia Gamal, anchored in warm, traditional Cairene Maqam Bayati."
  },
  "Ya Ritni Tair": {
    lyricist: "Yehia El-Lababidi (يحيى اللبابيدي)",
    form: "Early Tarab Breakthrough (أغنية طربية)",
    backstory: "Recorded in 1941, 'Ya Ritni Tair' was one of the earliest hits to establish Farid Al Atrash's signature blend of poetic longing and Maqam Bayati lyricism."
  },
  "Bousat El Reeh": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Pan-Arab Musical Suite (أوبريت استعراضي)",
    backstory: "Created for the 1951 film 'Afrita Hanem', this celebrated musical suite takes listeners on a flying-carpet tour of Arab capitals woven together in Maqam Rast."
  },
  "Albi W Moftaho": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Light Cinema Romance (أغنية خفيفة)",
    backstory: "Featured in the 1961 film 'Shatie El-Hob', 'Albi W Moftaho' charms with witty lyrics by Fathi Qoura and buoyant Maqam Rast intervals."
  },
  "Ahebbak Yaani Ahebbak": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Musical Comedy Number (أغنية استعراضية)",
    backstory: "Performed in the 1955 film 'Qisset Hobbi', this bright Maqam Ajam piece showcases Farid Al Atrash's effortless command of light cinematic comedy."
  },
  "Ya Habaybi Ya Ghaybeen": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Nostalgic Tarab Classic (أغنية طربية)",
    backstory: "Composed in 1962, 'Ya Habaybi Ya Ghaybeen' leans into the poignant microtonal intervals of Maqam Saba to honor distant family and absent friends."
  },
  "Ma Qal W Qult": {
    lyricist: "Abdel Aziz Salam (عبد العزيز سلام)",
    form: "Conversational Cinema Duet-Style Song (أغنية خفيفة)",
    backstory: "Introduced in the 1951 film 'Ta'ala Sallim', this playful Maqam Bayati number captures lighthearted romantic banter."
  },
  "Ishhadou Ya Nas": {
    lyricist: "Youssef Badros (يوسف بدروس)",
    form: "Theatrical Dramatic Song (أغنية مسرحية)",
    backstory: "Composed in 1954, 'Ishhadou Ya Nas' channels theatrical heartache through the bold, expressive intervals of Maqam Hijaz on D."
  },
  "Ana W Enta W Bas": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Romantic Waltz Ballad (فالس شرقي)",
    backstory: "Featured in the 1953 film 'Lahn Hubbi', this intimate waltz-style romance unfolds over smooth Maqam Nahawand harmonies."
  },
  "Laila": {
    lyricist: "Youssef Badros (يوسف بدروس)",
    form: "Orchestral Tango Serenade (تانغو شرقي)",
    backstory: "Recorded in 1945, 'Laila' exemplifies Farid Al Atrash's early mastery of the Arabic tango idiom set in lush Maqam Nahawand."
  },
  "Hekayet Gharami": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Autobiographical Cinema Ballad (أغنية طربية)",
    backstory: "Featured in the 1962 film 'Hekayet Gharami', this sweeping Maqam Kurd ballad reflects on the highs and sorrows of an artist's romantic life."
  },
  "Ta'ala Sallim": {
    lyricist: "Mahmoud Fahmi Ibrahim (محمود فهمي إبراهيم)",
    form: "Levantine-Egyptian Cinema Song (أغنية سينمائية)",
    backstory: "Title track of the 1951 film 'Ta'ala Sallim', blending inviting Levantine rhythmic charm with bright Maqam Rast phrasing."
  },
  "Ana W Elly Bahebbo": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Joyous Cinema Classic (أغنية سينمائية)",
    backstory: "Performed in the 1950 film 'Akher Kedba', this spirited Maqam Rast song radiates carefree musical joy."
  },
  "Ba'atlak Ya Habib El Rouh": {
    lyricist: "Youssef Badros (يوسف بدروس)",
    form: "Lyrical Tarab Ballad (أغنية طربية)",
    backstory: "Composed in 1954, this tender musical letter rests on the sweet E half-flat intervals of Maqam Huzam."
  },
  "Ya Qalbi Ya Magrouh": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Classical Tarab Lament (أغنية طربية)",
    backstory: "Featured in the 1948 film 'Bolbol Effendi', 'Ya Qalbi Ya Magrouh' pairs deeply emotive solo oud phrasing with Maqam Saba pathos."
  },
  "Khelas Ra'aytak": {
    lyricist: "Ismail El-Habrouk (إسماعيل الحبروك)",
    form: "Cairene Tarab Classic (أغنية طربية)",
    backstory: "Composed in 1957, 'Khelas Ra'aytak' showcases poised, classic Cairene tarab structure in pure Maqam Bayati."
  },
  "Oulouli Eih": {
    lyricist: "Ismail El-Habrouk (إسماعيل الحبروك)",
    form: "Takht & String Tarab (أغنية طربية)",
    backstory: "Introduced in 1956, 'Oulouli Eih' highlights delicate dialogues between qanun, strings, and voice within Maqam Sikah."
  },
  "Eish Enta": {
    lyricist: "Ismail El-Habrouk (إسماعيل الحبروك)",
    form: "Dramatic Film Ballad (أغنية سينمائية)",
    backstory: "Featured in the 1958 film 'Malish Ghirak', this dramatic ballad builds emotional tension through expressive Maqam Nahawand cadences."
  },
  "Ya Salam Al Hob": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Celebratory Cinema Song (أغنية خفيفة)",
    backstory: "Performed in the 1957 film 'Inta Habibi' alongside Shadia, celebrating romance with vibrant Maqam Rast energy."
  },
  "Tala'a El Badr Alayna (Mawal)": {
    lyricist: "Traditional / Folk Mawwal (موال تراثي)",
    form: "Improvisational Mawwal & Oud (موال وتقاسيم)",
    backstory: "Recorded around 1950, this improvisational vocal and oud mawwal demonstrates Farid Al Atrash's deep command of classical Maqam Bayati nuances."
  },
  "Sana W Santayn": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Long-Form Tarab Ballad (أغنية طربية)",
    backstory: "Composed in 1961, 'Sana W Santayn' became an enduring concert favorite for its warm, unhurried Maqam Bayati storytelling."
  },
  "Raja'atlak Ya Habibi": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Lyrical Reunion Ballad (أغنية عاطفية)",
    backstory: "Composed in 1963, this tender reunion song glides through smooth, heartfelt Maqam Kurd phrasing."
  },
  "La Wa Einaik": {
    lyricist: "Kamel El-Shenawy (كامل الشناوي)",
    form: "Poetic Tarab Pledge (قصيدة غنائية)",
    backstory: "Setting verses by poet Kamel El-Shenawy in 1960, 'La Wa Einaik' anchors a passionate vow in dramatic Maqam Hijaz on D."
  },
  "Maktoub Alayya": {
    lyricist: "Abdel Aziz Salam (عبد العزيز سلام)",
    form: "Orchestral Cinema Ballad (أغنية سينمائية)",
    backstory: "Featured in the 1955 film 'Ahd Al-Hawa', this poetic meditation on fate unfolds over lush orchestral Maqam Nahawand."
  },
  "Ahwaak": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Romantic Cinema Classic (أغنية سينمائية)",
    backstory: "Composed in 1948 on lyrics by Ahmed Rami, 'Ahwaak' pairs classical poetic elegance with radiant Maqam Ajam."
  },
  "Ya Malikat El Qalb": {
    lyricist: "Saleh Gawdat (صالح جودت)",
    form: "Aristocratic Serenade (أغنية طربية)",
    backstory: "Recorded in 1946, this stately serenade showcases Farid Al Atrash's refined vocal poise in Maqam Rast."
  },
  "Daya't Mustaqbal Hayati": {
    lyricist: "Youssef Badros (يوسف بدروس)",
    form: "Dramatic Monologue (مونولوج غنائي)",
    backstory: "Featured in the 1952 film 'Ma Tqulsh Lihad', this intense dramatic monologue exploits the full emotional gravity of Maqam Saba."
  },
  "Ya Bent Baladi": {
    lyricist: "Mahmoud Fahmi Ibrahim (محمود فهمي إبراهيم)",
    form: "Folk-Inspired Tribute (أغنية شعبية مطورة)",
    backstory: "Composed in 1954, 'Ya Bent Baladi' celebrates local charm and authenticity with a lively Maqam Bayati rhythm."
  },
  "Ana W Inta Fil Hawa": {
    lyricist: "Bayram Al-Tunisi (بيرم التونسي)",
    form: "Lyrical Tarab Song (أغنية طربية)",
    backstory: "Composed in 1959 on lyrics by Bayram Al-Tunisi, this sweet, flowing duet-inspired piece rests on Maqam Huzam."
  },
  "Qalbi Itmanna": {
    lyricist: "Abdel Aziz Salam (عبد العزيز سلام)",
    form: "Latin-Inflected Cinema Song (أغنية خفيفة)",
    backstory: "Introduced in the 1953 film 'Lahn Hubbi', 'Qalbi Itmanna' blends light Latin percussion with graceful Maqam Nahawand."
  },
  "Ya Aaz Min Eini": {
    lyricist: "Nour El-Din Mostafa (نور الدين مصطفى)",
    form: "Affectionate Tarab Classic (أغنية عاطفية)",
    backstory: "Composed in 1966, this warm, sincere dedication is anchored in pure, heartfelt Maqam Bayati."
  },
  "Fawq Ghosn El Ban": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Pastoral Poetic Song (أغنية طربية)",
    backstory: "Featured in the 1951 film 'Afrita Hanem', this pastoral melody sets Ahmed Rami's imagery in traditional Maqam Sikah."
  },
  "Al-Ashiqin": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Romantic Orchestral Song (أغنية عاطفية)",
    backstory: "Composed in 1968, 'Al-Ashiqin' highlights Farid Al Atrash's late-career orchestral richness and signature Maqam Kurd lyricism."
  },
  "Ma Inharamsh El Omr": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Celebratory Tarab Song (أغنية طربية)",
    backstory: "Released in 1965 in the film 'Resala Min Imra'a Maghoola', this grateful, uplifting song builds on bright Maqam Rast intervals."
  },
  "Wahashtini": {
    lyricist: "Salah Faiz (صلاح فايز)",
    form: "Expressive Tarab Ballad (أغنية طربية)",
    backstory: "Composed in 1958, 'Wahashtini' pairs a yearning lower Bayati tetrachord with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Taqasim Oud (Improvisation)": {
    lyricist: "Instrumental Solo (تقاسيم عود منفردة)",
    form: "Solo Oud Taqsim (تقاسيم)",
    backstory: "Showcasing why Farid Al Atrash was crowned 'Malik Al-Oud' (King of the Oud), this solo improvisation displays his lightning tremolo, sweeping arpeggios, and modal command in Maqam Hijaz Kar."
  },
    "Ahwak": {
      lyricist: "Hussein El-Sayed (حسين السيد)",
      form: "Romantic Cinema Song (أغنية سينمائية)",
      backstory: "Composed by Mohammed Abdelwahab for the 1953 film 'Banat El-Yom', its intimate guitar-and-string opening helped define modern Egyptian romantic song."
    },
  "Al-Nahr Al-Khaled": {
    lyricist: "Mahmoud Hassan Ismail (محمود حسن إسماعيل)",
    form: "Symphonic Poetic Ode (قصيدة سيمفونية)",
    backstory: "Composed in 1954 from verses by Egyptian poet Mahmoud Hassan Ismail, 'Al-Nahr Al-Khaled' is an epic symphonic tribute to the Nile that blends Western orchestral color with sweeping Maqam Nahawand melodies."
  },
  "Al-Karnak": {
    lyricist: "Ali Mahmoud Taha (علي محمود طه)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Recorded in 1941 from Ali Mahmoud Taha's romantic verses contemplating the ancient temples of Thebes, 'Al-Karnak' showcases Mohammed Abdelwahab's dramatic theatrical orchestration in Maqam Nahawand."
  },
  "Cleopatra": {
    lyricist: "Ali Mahmoud Taha (علي محمود طه)",
    form: "Theatrical Tone-Poem & Qasida (قصيدة مسرحية)",
    backstory: "Premiered in 1943, 'Cleopatra' broke new ground in Arabic music by weaving Western waltz sections and programmatic orchestral storytelling into expressive Maqam Nahawand on D."
  },
  "Al-Gondol": {
    lyricist: "Ali Mahmoud Taha (علي محمود طه)",
    form: "Modernist Qasida (قصيدة حديثة)",
    backstory: "Released in 1939, this landmark Venetian-inspired ode revolutionized Arabic song form, moving seamlessly from stately Maqam Rast into spirited, dance-like rhythmic episodes."
  },
  "Ya Msafer Wahdak": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Rhumba-Inflected Tarab Ballad (أغنية عاطفية)",
    backstory: "Introduced in the 1946 film 'Mamnou' El-Hob', 'Ya Msafer Wahdak' pairs a subtle Afro-Cuban rhumba pulse with haunting, intimate phrasing in Maqam Hijaz on D."
  },
  "Ahwak": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Romantic Cinema Ballad (أغنية سينمائية)",
    backstory: "Composed in 1953 for Abdelhalim Hafez in the film 'Banat El-Yom' and also recorded by Abdelwahab himself, 'Ahwak' remains one of the most beloved romantic songs in Maqam Nahawand."
  },
  "Balash Tebousni Fi Einayya": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Early Cinema Taqtuqa (طقطوقة سينمائية)",
    backstory: "Featured in the 1935 film 'Doumou' El-Hob', this playful Cairene classic blends witty colloquial lyrics with bright, sparkling Maqam Rast phrasing."
  },
  "La Takzibi": {
    lyricist: "Kamel El-Shenawy (كامل الشناوي)",
    form: "Dramatic Qasida & Oud Monologue (قصيدة ومونولوج)",
    backstory: "Composed in 1962 from poet Kamel El-Shenawy's deeply personal verses, Abdelwahab's intimate solo-oud recording in Maqam Bayati became legendary for its raw emotional honesty."
  },
  "Min Gheir Leih": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Long-Form Philosophical Tarab (أغنية طويلة)",
    backstory: "Originally sketched for Abdelhalim Hafez and finally released by Mohammed Abdelwahab in 1989 at age 87, this monumental work opens in philosophical Maqam Bayati."
  },
  "Ya Ward Min Yeshterik": {
    lyricist: "Bishara Al-Khoury / Al-Akhtal Al-Saghir (بشارة الخوري)",
    form: "Golden-Era Film Classic (أغنية سينمائية)",
    backstory: "Introduced in 'Al-Warda Al-Bayda' (1933), the first Egyptian musical film, this pure Maqam Bayati masterpiece helped launch Arabic musical cinema."
  },
  "Jafnohu Allama Al-Ghazal": {
    lyricist: "Bishara Al-Khoury / Al-Akhtal Al-Saghir (بشارة الخوري)",
    form: "Rhumba-Classical Fusion (موشح وقصيدة إيقاعية)",
    backstory: "Featured in 'Al-Warda Al-Bayda' (1933), Abdelwahab caused a sensation by setting classical Arabic poetry to a lively Latin rhumba rhythm in radiant Maqam Ajam."
  },
  "Fi El Leil Lamma Khili": {
    lyricist: "Ahmed Shawqi (أحمد شوقي)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed in 1927 under the mentorship of Prince of Poets Ahmed Shawqi, this nocturnal meditation in Maqam Rast marked Abdelwahab's arrival as a major classical composer."
  },
  "Ya Jarat Al-Wadi": {
    lyricist: "Ahmed Shawqi (أحمد شوقي)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Written by Ahmed Shawqi in tribute to the Lebanese town of Zahle and set to music by Abdelwahab in 1928, 'Ya Jarat Al-Wadi' stands as an enduring Maqam Rast classic."
  },
  "Sakan Al-Leil": {
    lyricist: "Gibran Khalil Gibran (جبران خليل جبران)",
    form: "Nocturnal Qasida (قصيدة فصحى)",
    backstory: "Setting Gibran Khalil Gibran's mystical nocturnal verses to music in 1938, Abdelwahab evokes midnight stillness through serene, poetic Maqam Kurd."
  },
  "Ahebbak W Enta Faker": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Cinema Romance (أغنية سينمائية)",
    backstory: "Featured in the 1944 film 'Rossassa Fil Qalb', this graceful ballad showcases Abdelwahab's smooth, conversational Maqam Kurd lyricism."
  },
  "Emta El Zaman Yismah": {
    lyricist: "Amin Ezzat El-Hagin (أمين عزت الهجين)",
    form: "Classical Tarab Song (أغنية طربية)",
    backstory: "Recorded in 1945, 'Emta El Zaman Yismah' captures timeless romantic yearning through warm, unhurried Maqam Bayati phrasing."
  },
  "Kullina Nhibb El Qamar": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Light Cinema Serenade (أغنية خفيفة)",
    backstory: "Introduced in the 1946 film 'Lastu Malakan', this charming nocturnal serenade radiates lighthearted elegance in Maqam Ajam."
  },
  "Han El Widd": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Solo Oud & Voice Tarab (أغنية طربية)",
    backstory: "Composed in 1949 on lyrics by Ahmed Rami, 'Han El Widd' is treasured by connoisseurs for its intimate oud accompaniment and refined Maqam Huzam intervals."
  },
  "La Mosh Ana Elly Abki": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Dramatic Tarab Ballad (أغنية طربية)",
    backstory: "Released in 1951, this dignified declaration of self-respect pairs Hussein El-Sayed's direct lyrics with dramatic Maqam Nahawand cadences."
  },
  "El Qamh El Leila": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Pastoral Harvest Song (أغنية شعبية مطورة)",
    backstory: "Composed in 1947, 'El Qamh El Leila' celebrates the Egyptian wheat harvest with vibrant rural rhythms and bright Maqam Rast melodies."
  },
  "Mada' El Omr": {
    lyricist: "Ahmed Shawqi (أحمد شوقي)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Setting Ahmed Shawqi's famous verses ('Mudnaka Jafahu Marqaduhu') in 1938, Abdelwahab crafted a vocal tour de force anchored in symmetrical Maqam Hijaz Kar."
  },
  "Khatarat": {
    lyricist: "Traditional / Ahmed Shawqi School (شعر كلاسيكي)",
    form: "Takht Tarab Piece (أغنية تخت)",
    backstory: "Recorded in 1931 during Abdelwahab's classical takht period, 'Khatarat' highlights authentic Maqam Sikah phrasing and solo instrumental interplay."
  },
  "Ya Donya Ya Gharami": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Exuberant Cinema Anthem (أغنية سينمائية)",
    backstory: "Featured in the 1938 film 'Yahya El-Hob' alongside Leila Mourad, this joyous celebration of youth and music bursts with Maqam Ajam vitality."
  },
  "Ayouha Al-Raqedoun": {
    lyricist: "Ali Mahmoud Taha (علي محمود طه)",
    form: "Elegiac Qasida (قصيدة رثائية)",
    backstory: "Composed in 1936 from Ali Mahmoud Taha's solemn verses, 'Ayouha Al-Raqedoun' draws on the deep tragic pathos of Maqam Saba."
  },
  "Al-Khayyam": {
    lyricist: "Omar Khayyam / Trans. Ahmed Rami (عمر الخيام / ترجمة أحمد رامي)",
    form: "Philosophical Orchestral Song (قصيدة فلسفية)",
    backstory: "Recorded in 1948, Abdelwahab's setting of Omar Khayyam's verses pairs noble Maqam Rast vocal lines with rich symphonic interludes."
  },
  "Khayef Aqoul Elly Fi Qalbi": {
    lyricist: "Ahmed Abdel Meguid (أحمد عبد المجيد)",
    form: "Romantic Film Hit (أغنية سينمائية)",
    backstory: "Introduced in the 1936 film 'Doumou' El-Hob', this tender confession of shy affection became an instant classic in warm Maqam Bayati."
  },
  "Sirtu Lil-Nil": {
    lyricist: "Ahmed Shawqi (أحمد شوقي)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed in 1932 on verses by Ahmed Shawqi, this poetic reverie along the banks of the Nile is crafted in stately, traditional Maqam Rast."
  },
  "Hakeem Oyoun": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Theatrical Cinema Duet (ديالوج سينمائي)",
    backstory: "Featured in the 1947 film 'Ghazal El-Banat' with Leila Mourad, this playful duet blends theatrical humor with lively Maqam Bayati."
  },
  "Ana W El Azab W Hawak": {
    lyricist: "Abdel Moneim El-Sebai (عبد المنعم السباعي)",
    form: "Dramatic Tarab Monologue (مونولوج غنائي)",
    backstory: "Released in 1955, this intense romantic monologue builds emotional momentum through sweeping Maqam Nahawand phrases on D."
  },
  "Qalbi Byeqoulli Kalam": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Lyrical Film Ballad (أغنية سينمائية)",
    backstory: "Composed in 1953, 'Qalbi Byeqoulli Kalam' showcases graceful melodic contours set in smooth Maqam Kurd on D."
  },
  "Ya Shira'an Wara'a Dijla": {
    lyricist: "Ahmed Shawqi (أحمد شوقي)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Setting Ahmed Shawqi's evocative tribute to Baghdad and the Tigris River in 1934, this qasida glows with luminous Maqam Huzam phrasing."
  },
  "Al-Siba Wal-Jamal": {
    lyricist: "Bishara Al-Khoury / Al-Akhtal Al-Saghir (بشارة الخوري)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed in 1939 from Bishara Al-Khoury's celebrated ode to youth and beauty, 'Al-Siba Wal-Jamal' shines in radiant Maqam Rast."
  },
  "El Habib El Maghou": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Atmospheric Cinema Ballad (أغنية سينمائية)",
    backstory: "Introduced in the 1941 film 'Mamnou' El-Hob', this mysterious, nocturnal ballad weaves suspenseful orchestration through Maqam Nahawand."
  },
  "Masr Tatakallam An Nafsiha": {
    lyricist: "Hafez Ibrahim (حافظ إبراهيم)",
    form: "Monumental Patriotic Qasida (قصيدة وطنية)",
    backstory: "Composed in 1951 from Nile Poet Hafez Ibrahim's famous verses, this majestic Maqam Rast qasida stands among the grandest patriotic works in Arabic music."
  },
  "Qalouli Hona": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Intimate Tarab Song (أغنية طربية)",
    backstory: "Recorded in 1949, this reflective oud-and-voice meditation explores quiet heartbreak within the subtle intervals of Maqam Sikah."
  },
  "Nida' Al-Hurriyya": {
    lyricist: "Mahmoud Hassan Ismail (محمود حسن إسماعيل)",
    form: "Pan-Arab Choral Anthem (نشيد قومي)",
    backstory: "Composed in 1954 ('Dou'a Al-Sharq'), this stirring orchestral and choral anthem unites bold brass fanfares with noble Maqam Ajam."
  },
  "Bafakkar Filly Nasini": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Solo Oud & Voice Ballad (أغنية طربية)",
    backstory: "Released in 1958, Abdelwahab's wistful solo rendition anchored in conversational Maqam Bayati highlights his unmatched vocal nuance."
  },
  "Ashiq El Rouh": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Cinematic Tarab Monologue (مونولوج سينمائي)",
    backstory: "Performed in the iconic 1949 film 'Ghazal El-Banat' alongside Naguib El-Rihani, this poignant Maqam Saba monologue is one of the most celebrated scenes in Egyptian cinema."
  },
  "Khayyi Khayyi": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Levantine Folk Tribute (أغنية فولكلورية)",
    backstory: "Composed in 1950, 'Khayyi Khayyi' pays warm homage to Lebanese folk rhythms and mountain hospitality in lively Maqam Bayati."
  },
  "Tala'a Al-Badr (Mawal)": {
    lyricist: "Traditional Mawwal (موال تراثي)",
    form: "Improvisational Layali & Mawwal (ليالي وموال)",
    backstory: "Recorded in 1935, this classical vocal layali and mawwal demonstrates Abdelwahab's deep command of traditional Maqam Bayati improvisation."
  },
  "El Helwa Di (Arrangement)": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Joyous Cinema Duet (ديالوج غنائي)",
    backstory: "Featured as 'Yadi El-Na'im' in the 1938 film 'Yahya El-Hob' with Leila Mourad, this effervescent duet sparkles in radiant Maqam Ajam."
  },
  "Ya Qalbi Ya Khali": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Romantic Film Classic (أغنية سينمائية)",
    backstory: "Composed by Abdelwahab in 1957 for Abdelhalim Hafez in 'Ayyamna El-Helwa', this breezy, unforgettable hit glides effortlessly through Maqam Kurd."
  },
  "Foug El Shouk": {
    lyricist: "Ali Mahmoud Taha (علي محمود طه)",
    form: "Dramatic Orchestral Ballad (قصيدة غنائية)",
    backstory: "Composed in 1958, 'Foug El Shouk' pairs poetic intensity with rich orchestral scoring in expressive Maqam Nahawand."
  },
  "Wahashtini (Oud Solo)": {
    lyricist: "Instrumental Composition (معزوفة موسيقية)",
    form: "Instrumental Dance & Oud Piece (معزوفة راقصة)",
    backstory: "Recorded in 1968 ('Khatwet Habiby'), this celebrated instrumental showpiece showcases Abdelwahab's rhythmic inventiveness and oud mastery in Maqam Hijaz."
  },
  "Aziza (Instrumental)": {
    lyricist: "Instrumental Composition (معزوفة موسيقية)",
    form: "Oriental Dance Instrumental (معزوفة شرقية)",
    backstory: "Composed in 1955 for the film 'Aziza', this iconic instrumental piece built on symmetrical Maqam Hijaz Kar became a worldwide standard of Middle Eastern dance music."
  },
  "Bint El Balad (Instrumental)": {
    lyricist: "Instrumental Composition (معزوفة موسيقية)",
    form: "Cairene Instrumental Suite (معزوفة مصرية)",
    backstory: "Composed in 1951, 'Bint El Balad' captures the vibrant spirit of traditional Cairo through lively Maqam Bayati orchestration."
  },
  "Hadiyat Al-Eid": {
    lyricist: "Instrumental Composition (معزوفة موسيقية)",
    form: "Festive Instrumental Piece (معزوفة احتفالية)",
    backstory: "Composed in 1952 to celebrate Eid festivities, this bright, uplifting instrumental work shines in pure Maqam Rast."
  },
  "Zikrayat (Instrumental)": {
    lyricist: "Instrumental Composition (معزوفة موسيقية)",
    form: "Symphonic Instrumental Suite (معزوفة سيمفونية)",
    backstory: "Composed in 1956, 'Zikrayat' blends lush string counterpoint with nostalgic Maqam Nahawand melodies."
  },
  "Al-Watan Al-Akbar": {
    lyricist: "Ahmed Shafik Kamel (أحمد شفيق كامل)",
    form: "Pan-Arab Operetta Anthem (أوبريت وطني)",
    backstory: "Premiered in 1960 featuring an all-star chorus led by Abdelhalim Hafez, Warda, Sabah, and Najat, this soaring Maqam Ajam anthem became the quintessential pan-Arab musical landmark."
  },
  "Qariat Al-Fingan (Prelude)": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Symphonic Prelude & Overture (مقدمة موسيقية)",
    backstory: "Composed in 1976 as the dramatic overture to Abdelhalim Hafez's final masterpiece 'Qariat Al-Fingan', showcasing theatrical modulations between Maqam Bayati on D and Hijaz on G (Bayati Shuri)."
  },
  "Sawah": {
    lyricist: "Mohammed Hamza (محمد حمزة)",
    form: "Rhythmic Concert Tarab (أغنية إيقاعية طربية)",
    backstory: "Composed by Baligh Hamdi in 1966 on lyrics by Mohammed Hamza, 'Sawah' became an instant concert phenomenon, pairing driving strings and infectious Maqam Bayati energy with the restless spirit of a wanderer in love."
  },
  "Zay El Hawa": {
    lyricist: "Mohammed Hamza (محمد حمزة)",
    form: "Long-Form Concert Tarab (أغنية طويلة)",
    backstory: "Premiered in 1970, this iconic collaboration between Baligh Hamdi and Mohammed Hamza is celebrated for its soaring orchestral Nahawand overture and Abdelhalim's electrifying live improvisations."
  },
  "Qariat Al-Fingan": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Symphonic Poetic Epic (قصيدة سيمفونية)",
    backstory: "Setting Syrian poet Nizar Qabbani's dramatic verses to music by Mohammed El Mougi in 1976, 'Qariat Al-Fingan' was Abdelhalim Hafez's final towering concert masterpiece, opening in brooding Maqam Bayati."
  },
  "Ahwak": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Romantic Cinema Serenade (أغنية سينمائية)",
    backstory: "Introduced in the 1953 film 'Banat El-Yom', Mohammed Abdelwahab's timeless Maqam Nahawand serenade—accented by solo acoustic guitar—defined modern romantic intimacy in Egyptian cinema."
  },
  "Gana El Hawa": {
    lyricist: "Mohammed Hamza (محمد حمزة)",
    form: "Celebratory Concert Tarab (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1969, 'Gana El Hawa' radiates triumphant joy in Maqam Rast on C, becoming one of Abdelhalim's most beloved live audience sing-alongs."
  },
  "Maw'oud": {
    lyricist: "Mohammed Hamza (محمد حمزة)",
    form: "Long-Form Dramatic Tarab (أغنية طويلة)",
    backstory: "Premiered in 1971, Baligh Hamdi's dramatic Maqam Nahawand score sets Mohammed Hamza's meditation on fate and heartbreak against bold orchestral brass and string statements."
  },
  "Safini Marra": {
    lyricist: "Samir Mahgoub (سمير محجوب)",
    form: "Early Tarab Breakthrough (أغنية طربية)",
    backstory: "Composed by Mohammed El Mougi in 1953, 'Safini Marra' was Abdelhalim Hafez's breakthrough hit, establishing his signature sincere, conversational vocal style in bright Maqam Rast."
  },
  "Khosara": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Latin-Egyptian Cinema Fusion (أغنية استعراضية)",
    backstory: "Featured in the 1957 film 'Fata Ahlami', Baligh Hamdi fused brisk Latin dance rhythms with crisp Maqam Nahawand phrasing, creating a melody that later gained worldwide fame."
  },
  "Nebtidi Minein El Hekaya": {
    lyricist: "Mohammed Hamza (محمد حمزة)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Mohammed Abdelwahab in 1975, this grand late-career opus opens with a sweeping symphonic overture before unfolding in passionate Maqam Kurd."
  },
  "Ala Hesb Wedad": {
    lyricist: "Salah Abu Salem (صلاح أبو سالم)",
    form: "Sa'idi Folk-Tarab Anthem (أغنية شعبية مطورة)",
    backstory: "Introduced in 1963, Baligh Hamdi wove authentic Upper Egyptian (Sa'idi) mizmar and folk rhythms into earthy Maqam Bayati, creating an enduring classic of Egyptian musical identity."
  },
  "Resala Min Taht El Ma'": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Modernist Qasida (قصيدة حديثة)",
    backstory: "Composed by Mohammed El Mougi in 1973 from Nizar Qabbani's haunting poem, this deeply emotional Maqam Nahawand piece showcases Abdelhalim's vulnerable, dramatic vocal range."
  },
  "Habibati Man Takoun": {
    lyricist: "Khaled Bin Saud (خالد بن سعود)",
    form: "Symphonic Poetic Ballad (قصيدة أوركسترالية)",
    backstory: "Composed by Baligh Hamdi and released posthumously in 1977, this lush orchestral masterpiece channels sweeping romantic longing through Maqam Nahawand on D."
  },
  "Awel Marra": {
    lyricist: "Ismail El-Habrouk (إسماعيل الحبروك)",
    form: "Upbeat Cinema Classic (أغنية سينمائية)",
    backstory: "Composed by Mounir Mourad for the 1955 film 'Widad El-Ghaziya', 'Awel Marra' bursts with youthful exuberance in radiant Maqam Ajam."
  },
  "Takhounouh": {
    lyricist: "Ismail El-Habrouk (إسماعيل الحبروك)",
    form: "Cinema Tarab Ballad (أغنية سينمائية)",
    backstory: "Featured in the 1957 film 'El-Wesada El-Khaliya', this early Baligh Hamdi gem anchors poignant romantic reproach on the E half-flat intervals of Maqam Huzam."
  },
  "Gabbar": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Theatrical Concert Monologue (مونولوج غنائي)",
    backstory: "Composed by Mohammed El Mougi in 1960, 'Gabbar' is a tour de force of dramatic dynamics, moving from hushed confession to thunderous Maqam Nahawand climaxes."
  },
  "Ya Qalbi Ya Khali": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Romantic Cinema Classic (أغنية سينمائية)",
    backstory: "Composed by Mohammed Abdelwahab for the iconic 1957 film 'Ayyamna El-Helwa', this graceful Maqam Kurd melody captures the bittersweet charm of young love in Cairo."
  },
  "Asmar Ya Asmarani": {
    lyricist: "Ismail El-Habrouk (إسماعيل الحبروك)",
    form: "Cairene Folk-Tarab Song (أغنية شعبية مطورة)",
    backstory: "Featured in the 1956 film 'El-Banat Wel-Saif', Kamal Al Taweel's iconic Maqam Bayati melody became one of the defining songs of Abdelhalim's golden cinema years."
  },
  "Betloumouni Leih": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Spirited Cinema Ballad (أغنية سينمائية)",
    backstory: "Introduced in the 1959 film 'Hekayet Hob', Kamal Al Taweel sets Morsi Gamil Aziz's passionate defense of love to bright, driving Maqam Rast."
  },
  "Fi Youm Fi Shahr Fi Sana": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Intimate Farewell Ballad (أغنية عاطفية)",
    backstory: "Also from the 1959 film 'Hekayet Hob', this tender, tearful farewell ballad showcases Kamal Al Taweel's gift for delicate Maqam Nahawand lyricism."
  },
  "Sodfa": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Light Cinema Romance (أغنية خفيفة)",
    backstory: "Featured in the 1958 film 'Share' El-Hob', Kamal Al Taweel's charming Maqam Ajam melody celebrates a serendipitous romantic encounter."
  },
  "Ala Ad El Shouq": {
    lyricist: "Mohammed Ali Ahmed (محمد علي أحمد)",
    form: "Early Tarab Landmark (أغنية طربية)",
    backstory: "Recorded in 1954, 'Ala Ad El Shouq' cemented the lifelong artistic partnership between Abdelhalim Hafez and Kamal Al Taweel in warm, expressive Maqam Bayati."
  },
  "Hawa Ya Hawa (Bahr El Hawa)": {
    lyricist: "Mohammed Hamza (محمد حمزة)",
    form: "Rhythmic Tarab Song (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1961, this breezy nautical-themed classic rides buoyant Maqam Rast intervals with effortless rhythmic swing."
  },
  "El Helwa": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Playful Cinema Serenade (أغنية خفيفة)",
    backstory: "Introduced in the 1955 film 'Layali El-Hob', Kamal Al Taweel's bright Maqam Ajam serenade radiates lighthearted cinematic charm."
  },
  "Baye' El Hawa": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Folk-Inspired Cinema Song (أغنية سينمائية)",
    backstory: "Featured in the 1955 film 'Ayyam W Layali', Kamal Al Taweel draws on traditional Cairene street-vendor calls in expressive Maqam Bayati."
  },
  "Zalem": {
    lyricist: "Mohammed Ali Ahmed (محمد علي أحمد)",
    form: "Classical Tarab Ballad (أغنية طربية)",
    backstory: "Recorded in 1954, this early ballad pairs Kamal Al Taweel's poignant melodic writing with the deep emotional gravity of Maqam Saba."
  },
  "Koll Ma Aqoul El Touba": {
    lyricist: "Abdel Rahman El-Abnudi (عبد الرحمن الأبنودي)",
    form: "Folk-Tarab Concert Classic (أغنية شعبية مطورة)",
    backstory: "Uniting poet Abdel Rahman el-Abnudi with Baligh Hamdi in 1961, this witty, rhythmic Maqam Bayati classic became a staple of Abdelhalim's live concerts."
  },
  "A'az El Nas": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Affectionate Tarab Song (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1965, 'A'az El Nas' blends warm, conversational intimacy with bright Maqam Rast phrasing."
  },
  "Madah El Qamar": {
    lyricist: "Mohammed Hamza (محمد حمزة)",
    form: "Long-Form Concert Suite (أغنية طويلة)",
    backstory: "Premiered in 1968, Baligh Hamdi's extended concert suite celebrates moonlight and romance through sweeping Maqam Kurd modulations."
  },
  "Haga Ghariba": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Iconic Cinema Duet (ديالوج غنائي)",
    backstory: "Performed with Shadia in the 1959 film 'Ma'boudat El-Gamahir' and composed by Mounir Mourad, this joyful Maqam Ajam duet remains one of Egyptian cinema's finest musical moments."
  },
  "El Touba": {
    lyricist: "Abdel Rahman El-Abnudi (عبد الرحمن الأبنودي)",
    form: "Spirited Folk-Tarab (أغنية شعبية)",
    backstory: "Composed by Baligh Hamdi in 1961 on colloquial verses by Abdel Rahman el-Abnudi, this lively number showcases authentic Maqam Sikah intervals."
  },
  "Qouloulou": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Lyrical Message Song (أغنية سينمائية)",
    backstory: "Featured in the 1957 film 'Fata Ahlami', Kamal Al Taweel sets Ma'moun El-Shenawy's tender message of devotion on the sweet E half-flat scale of Maqam Huzam."
  },
  "Ya Khali El Alb": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Cinema Tarab Ballad (أغنية سينمائية)",
    backstory: "Composed by Mohammed Abdelwahab for the 1960 film 'El-Banat Wel-Saif', this refined ballad glides gracefully through Maqam Nahawand."
  },
  "Fatat El Sharq (Ana Lak Ala Toul)": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Romantic Cinema Landmark (أغنية سينمائية)",
    backstory: "Composed by Mohammed Abdelwahab in 1955 for the film 'Ayyam W Layali', 'Ana Lak Ala Toul' marked Abdelwahab's first composition for Abdelhalim Hafez, crafted in lush Maqam Nahawand on D."
  },
  "Shaghalouni": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Breezy Cinema Classic (أغنية سينمائية)",
    backstory: "Featured in the 1955 film 'Ayyam W Layali', Kamal Al Taweel's buoyant Maqam Rast melody captures carefree romantic infatuation."
  },
  "Ta'ala Oulak": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Lively Cinema Duet (ديالوج غنائي)",
    backstory: "Performed with Shadia in the 1956 film 'Dalila' and composed by Mounir Mourad, this playful duet sparkles in upbeat Maqam Ajam."
  },
  "Nida' El Hawa (Nari)": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Dramatic Dance Showpiece (أغنية استعراضية)",
    backstory: "Featured in the 1960 film 'Hekayet Hob', Mounir Mourad pairs fiery orchestral percussion with bold Maqam Hijaz phrasing."
  },
  "Balamouni": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Jazz-Pop Cinema Fusion (أغنية خفيفة)",
    backstory: "Introduced in the 1961 film 'Bi-Amr El-Hob', Mounir Mourad blends lively brass-band swing with crisp Maqam Nahawand melodies."
  },
  "Habbaytak W Bahaibak": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Sincere Tarab Ballad (أغنية عاطفية)",
    backstory: "Composed by Kamal Al Taweel in 1962, this heartfelt declaration of enduring love rests on pure, expressive Maqam Bayati."
  },
  "Lahn El Wafa": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Classical Cinema Duet (ديالوج طربي)",
    backstory: "Composed by Riad Al Sunbati for the 1955 film 'Lahn El-Wafa' alongside Shadia, anchoring noble vocal interplay in Maqam Rast."
  },
  "Lastu Adri": {
    lyricist: "Elia Abu Madi (إيليا أبو ماضي)",
    form: "Philosophical Qasida (قصيدة فلسفية)",
    backstory: "Setting Lebanese-American Mahjar poet Elia Abu Madi's existential verses to music by Mohammed Abdelwahab in 1961, this contemplative qasida unfolds in Maqam Kurd."
  },
  "Abou Oyoun Gari'a": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Jaunty Cinema Classic (أغنية سينمائية)",
    backstory: "Featured in the 1958 film 'Share' El-Hob', Kamal Al Taweel's spirited Maqam Bayati rhythm made this flirtatious serenade a timeless favorite."
  },
  "Ya Sidi Amrak": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Early Radio Classic (أغنية إذاعية)",
    backstory: "Composed by Mahmoud El-Sherif in 1954, this early radio hit showcases clean, traditional Maqam Rast intervals and Abdelhalim's youthful charm."
  },
  "Bahlif Bi Samaha": {
    lyricist: "Abdel Rahman El-Abnudi (عبد الرحمن الأبنودي)",
    form: "Patriotic Anthem (نشيد وطني)",
    backstory: "Composed by Kamal Al Taweel in 1967 on fiery verses by Abdel Rahman el-Abnudi, 'Bahlif Bi Samaha' became one of the most iconic patriotic anthems in Maqam Ajam."
  },
  "Ehna El Shaab": {
    lyricist: "Salah Jahin (صلاح جاهين)",
    form: "Celebratory Civic Anthem (نشيد وطني)",
    backstory: "Uniting poet Salah Jahin and composer Kamal Al Taweel in 1956, this uplifting civic anthem radiates collective optimism in bright Maqam Rast."
  },
  "Sourat El Shaab (Soura)": {
    lyricist: "Salah Jahin (صلاح جاهين)",
    form: "Folk-Inflected National Anthem (نشيد شعبي)",
    backstory: "Composed by Kamal Al Taweel in 1966 on Salah Jahin's vivid snapshot of Egyptian society, driven by energetic Maqam Bayati folk rhythms."
  },
  "Adani El Eib": {
    lyricist: "Abdel Rahman El-Abnudi (عبد الرحمن الأبنودي)",
    form: "Patriotic Elegy (مرثية وطنية)",
    backstory: "Composed by Baligh Hamdi in June 1967 ('Adda El-Nahar') on haunting lyrics by Abdel Rahman el-Abnudi, this deeply moving Maqam Saba elegy captured the collective grief of an entire generation."
  },
  "El Masih": {
    lyricist: "Abdel Rahman El-Abnudi (عبد الرحمن الأبنودي)",
    form: "Symphonic Dramatic Ballad (قصيدة أوركسترالية)",
    backstory: "Composed by Baligh Hamdi in 1967 and famously performed by Abdelhalim Hafez at London's Royal Albert Hall, this dramatic Maqam Nahawand piece weaves spiritual symbolism with orchestral grandeur."
  },
  "Ayam W Layali": {
    lyricist: "Ma'moun El-Shenawy (مأمون الشناوي)",
    form: "Golden-Era Film Theme (أغنية سينمائية)",
    backstory: "Title song of the 1955 musical 'Ayam W Layali', composed by Mohammed Abdelwahab in expressive, romantic Maqam Bayati."
  },
  "Kont Feen": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Light Cinema Song (أغنية خفيفة)",
    backstory: "Featured in the 1956 film 'Dalila', Mounir Mourad's playful melody highlights traditional Maqam Sikah intervals with light orchestral backing."
  },
  "Hawel Teftekerni": {
    lyricist: "Mohammed Hamza (محمد حمزة)",
    form: "Late-Career Concert Classic (أغنية طويلة)",
    backstory: "Composed by Baligh Hamdi in 1973, 'Hawel Teftekerni' pairs an intimate Maqam Bayati opening on D with dramatic modulations into Hijaz on G (Bayati Shuri)."
  },
  "Qadduka Al-Mayyas": {
    lyricist: "Traditional Aleppine / Mulla Othman Al-Mawsili (تراث حلبي / الملا عثمان الموصلي)",
    form: "Aleppine Qadd (قد حلبي)",
    backstory: "The quintessential Aleppine qadd made famous worldwide by Sabah Fakhri, 'Qadduka Al-Mayyas' builds irresistible rhythmic momentum in Maqam Hijaz on D and remains the centerpiece of his live concert finales."
  },
  "Ya Mal El Sham": {
    lyricist: "Abu Khalil Al-Qabbani (أبو خليل القباني)",
    form: "Damascene Qadd & Theatrical Song (قد دمشقي)",
    backstory: "Composed in the late 19th century by Syrian theater pioneer Abu Khalil Al-Qabbani and revitalized by Sabah Fakhri, this Damascene classic celebrates the beauty and gardens of Damascus in radiant Maqam Rast."
  },
  "Khamrat Al-Hubb": {
    lyricist: "Umar Ibn Al-Farid (عمر بن الفارض)",
    form: "Sufi Qasida & Wasla Finale (قصيدة صوفية)",
    backstory: "Setting mystical Sufi verses by 13th-century poet Ibn al-Farid, Sabah Fakhri's monumental performance in Maqam Bayati became legendary for his extraordinary vocal stamina and ecstatic audience rapport."
  },
  "Malik Ya Hilwa": {
    lyricist: "Traditional Aleppine (تراث حلبي)",
    form: "Aleppine Qadd (قد حلبي)",
    backstory: "A joyous staple of Aleppo's musical heritage, 'Malik Ya Hilwa' delights listeners with playful dialogue and crisp quarter-tone inflections in Maqam Rast on C."
  },
  "Ab'atli Jawab": {
    lyricist: "Traditional Syrian (تراث سوري)",
    form: "Levantine Folk-Classical Song (أغنية تراثية)",
    backstory: "Rooted in warm, conversational Maqam Bayati, 'Ab'atli Jawab' bridges intimate Levantine folk storytelling with Sabah Fakhri's polished classical delivery."
  },
  "Ya Tira Tiri Ya Hamama": {
    lyricist: "Abu Khalil Al-Qabbani (أبو خليل القباني)",
    form: "Classical Qadd (قد تراثي)",
    backstory: "Another timeless creation by Abu Khalil Al-Qabbani, this airy, graceful melody uses bright Maqam Rast intervals to evoke a messenger dove soaring over the Levant."
  },
  "Sibouni Ya Nas": {
    lyricist: "Sayed Darwish / Traditional (سيد درويش / تراث)",
    form: "Tarab Showcase (طقطوقة طربية)",
    backstory: "Originally popularized by Sayed Darwish and adopted into the Aleppine repertoire by Sabah Fakhri, this passionate showcase highlights the expressive E half-flat intervals of Maqam Huzam."
  },
  "Ya Shadi Al-Alhan": {
    lyricist: "Sayed Darwish / Classical Muwashshah (سيد درويش / موشح)",
    form: "Muwashshah (موشح)",
    backstory: "Celebrating the uplifting power of music and song, this classical muwashshah pairs crisp rhythmic cycles with noble, stately phrasing in Maqam Rast."
  },
  "Al-Bulbul Nagha": {
    lyricist: "Traditional Aleppine (تراث حلبي)",
    form: "Pastoral Qadd (قد حلبي)",
    backstory: "Inspired by the song of the nightingale in Aleppo's orchards, 'Al-Bulbul Nagha' showcases Sabah Fakhri's agile trills and ornamental mastery in Maqam Rast."
  },
  "Qul Lil-Maliha Fil Khimar Al-Aswad": {
    lyricist: "Rabi'ah Al-Miskin Al-Darimi (ربيعة بن عامر الدارمي)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Setting classic Umayyad-era verses celebrating beauty in a black veil, Sabah Fakhri transforms this poem into a dramatic, soaring tour de force in Maqam Hijaz."
  },
  "Lamma Bada Yatathanna": {
    lyricist: "Traditional Andalusian Muwashshah (موشح أندلسي تراثي)",
    form: "Muwashshah in Samai Thaqil 10/8 (موشح)",
    backstory: "One of the oldest surviving Andalusian muwashshahat, performed by Sabah Fakhri with full Aleppine ensemble precision in the stately 10/8 Samai Thaqil rhythm and Maqam Nahawand."
  },
  "Jadaka Al-Ghaithu": {
    lyricist: "Lisan Al-Din Ibn Al-Khatib (لسان الدين بن الخطيب)",
    form: "Andalusian Muwashshah (موشح أندلسي)",
    backstory: "Written in 14th-century Granada by poet-statesman Ibn al-Khatib and arranged by Majdi Al-Aqili, this refined muwashshah unfolds in flowing, lyrical Maqam Nahawand."
  },
  "Ya Ghazali": {
    lyricist: "Traditional Aleppine (تراث حلبي)",
    form: "Aleppine Qadd (قد حلبي)",
    backstory: "Driven by infectious Levantine percussion and brisk call-and-response phrasing, 'Ya Ghazali' exemplifies the festive energy of Aleppo's Qudud tradition in Maqam Bayati."
  },
  "Ala Dal'ona": {
    lyricist: "Traditional Levantine Folk (تراث شامي)",
    form: "Levantine Dabke & Folk Song (دلعونا تراثية)",
    backstory: "The quintessential Levantine folk dance anthem, elevated by Sabah Fakhri's commanding vocal resonance and authentic Maqam Bayati improvisations."
  },
  "Marrou Alayya El Helween": {
    lyricist: "Wadih El Safi / Traditional (وديع الصافي / تراث)",
    form: "Levantine Tarab Song (أغنية شامية)",
    backstory: "Uniting Lebanese and Syrian musical traditions, Sabah Fakhri's spirited rendition shines with bright, resonant Maqam Rast phrasing."
  },
  "Ya Ho Braidak": {
    lyricist: "Traditional Syrian (تراث سوري)",
    form: "Syrian Folk-Classical Song (أغنية تراثية)",
    backstory: "Preserving traditional Syrian melodic contours, 'Ya Ho Braidak' highlights the subtle quarter-tone nuances of authentic Maqam Sikah."
  },
  "Imla Li Al-Aqdah": {
    lyricist: "Traditional Aleppine Muwashshah (موشح حلبي تراثي)",
    form: "Classical Muwashshah (موشح)",
    backstory: "A cornerstone of the Aleppine wasla repertoire, this classical muwashshah opens in stately Maqam Bayati before accelerating into exuberant rhythmic sections."
  },
  "Ahebbak Yaani Ahebbak (Qadd)": {
    lyricist: "Traditional / Sabah Fakhri (تراث / صباح فخري)",
    form: "Aleppine Qadd (قد حلبي)",
    backstory: "Demonstrating deep microtonal control in Maqam Saba, Sabah Fakhri turns poignant romantic longing into an unforgettable display of classical tarab."
  },
  "Ya Bahjat Al-Rouh": {
    lyricist: "Traditional Muwashshah (موشح تراثي)",
    form: "Classical Muwashshah (موشح)",
    backstory: "A beloved classical muwashshah anchored on E half-flat, showcasing the delicate balance between poetic meter and Maqam Huzam lyricism."
  },
  "Fi Youm Wa Leila (Mawal Ya Leil)": {
    lyricist: "Abu Al-Hasan Al-Husri Al-Qayrawani (أبو الحسن الحصري القيرواني)",
    form: "Improvised Mawwal & Qasida (موال وقصيدة)",
    backstory: "Improvising on Al-Husri's famous Andalusian opening line ('Ya Laylu Al-Sabbu Mata Ghaduhu'), Sabah Fakhri displays extraordinary breath control and modal mastery in Maqam Hijaz Kar."
  },
  "Hiam": {
    lyricist: "Traditional Aleppine (تراث حلبي)",
    form: "Lyrical Aleppine Song (أغنية حلبية)",
    backstory: "Set in smooth, expressive Maqam Kurd, 'Hiam' highlights the tender, romantic side of Aleppo's classical vocal repertoire."
  },
  "Nagma": {
    lyricist: "Sabah Fakhri / Contemporary Syrian (صباح فخري)",
    form: "Original Composition (أغنية ملحنة)",
    backstory: "Composed by Sabah Fakhri himself in 1976, 'Nagma' radiates pure musical joy through bright, sunlit Maqam Ajam melodies."
  },
  "Hal Asmar El Loun": {
    lyricist: "Traditional Levantine (تراث شامي)",
    form: "Levantine Folk Classic (أغنية فولكلورية)",
    backstory: "One of the most recognizable folk songs across the Arab world, propelled by crisp rhythmic drive and pure Maqam Bayati phrasing."
  },
  "Ya Nasim Al-Saba": {
    lyricist: "Traditional Muwashshah (موشح تراثي)",
    form: "Classical Muwashshah (موشح)",
    backstory: "Invoking the gentle morning breeze (al-saba), this classical muwashshah embodies the soulful microtonal character of Maqam Saba."
  },
  "Atini Bikra Al-Dinan": {
    lyricist: "Classical Poetry / Traditional Aleppine (تراث حلبي)",
    form: "Aleppine Wasla Centerpiece (موشح وقد)",
    backstory: "A stately centerpiece of the traditional Aleppine wasla, uniting classical poetic imagery with majestic Maqam Rast intervals."
  },
  "Ya Hilalan": {
    lyricist: "Traditional Muwashshah (موشح تراثي)",
    form: "Classical Muwashshah (موشح)",
    backstory: "Comparing the beloved to a crescent moon, this graceful muwashshah unfolds in expressive Maqam Nahawand on D."
  },
  "Bint El Shalabiya (Aleppine Qadd)": {
    lyricist: "Traditional Levantine (تراث شامي)",
    form: "Concert Qadd (قد حفلات)",
    backstory: "In Sabah Fakhri's spirited live concert arrangement, this beloved Levantine melody transforms into a clapping, celebratory Maqam Nahawand finale."
  },
  "Skaba Ya Dumou' El Ein": {
    lyricist: "Traditional Levantine (تراث شامي)",
    form: "Levantine Folk Lament (أغنية تراثية)",
    backstory: "A deeply moving Levantine folk classic showcasing Sabah Fakhri's rich lower register and heartfelt emotional depth in Maqam Bayati."
  },
  "Ya Oyoun Oyoun": {
    lyricist: "Traditional Aleppine (تراث حلبي)",
    form: "Aleppine Qadd (قد حلبي)",
    backstory: "An energetic qadd built on vibrant Maqam Hijaz intervals, designed to ignite festive audience participation."
  },
  "Al-Qarasya": {
    lyricist: "Traditional Aleppine (تراث حلبي)",
    form: "Aleppine Folk Qadd (قد شعبي حلبي)",
    backstory: "Named after Aleppo's famous cherry-plum dish, this playful folk classic celebrates local Aleppine culture in bright Maqam Rast."
  },
  "Zouruni Kull Sana Marra": {
    lyricist: "Mohammed Younis Al-Qadi / Sayed Darwish (محمد يونس القاضي)",
    form: "Classical Taqtuqa (طقطوقة)",
    backstory: "Sayed Darwish's immortal plea for remembrance, performed by Sabah Fakhri with grand Levantine orchestral warmth in radiant Maqam Ajam."
  },
  "Tal'a Min Beit Abuha": {
    lyricist: "Traditional Iraqi & Levantine Folk (تراث عراقي وشامي)",
    form: "Pan-Regional Folk Song (أغنية تراثية)",
    backstory: "Bridging Mesopotamian and Levantine folk heritage, this joyful bridal song shines in Sabah Fakhri's exuberant Maqam Rast rendition."
  },
  "Fog El Nakhal": {
    lyricist: "Traditional Iraqi / Mulla Othman Al-Mawsili (تراث عراقي)",
    form: "Maqam & Folk Classic (أغنية تراثية)",
    backstory: "Sabah Fakhri's celebrated concert interpretation of this beloved Iraqi-Levantine classic infuses vibrant Maqam Hijaz phrasing with infectious rhythmic drive."
  },
  "Ya Mayla Al-Ghousoun": {
    lyricist: "Traditional Levantine (تراث شامي)",
    form: "Folk-Classical Song (أغنية تراثية)",
    backstory: "A graceful Levantine melody comparing a swaying silhouette to tender branches, built on warm, traditional Maqam Bayati."
  },
  "Ayouha Al-Saqi": {
    lyricist: "Abu Bakr Ibn Zuhr (أبو بكر بن زهر)",
    form: "Andalusian Muwashshah (موشح أندلسي)",
    backstory: "Written by 12th-century Andalusian physician-poet Ibn Zuhr, this venerable muwashshah rests on the pure quarter-tone intervals of Maqam Sikah."
  },
  "Rama Allah": {
    lyricist: "Traditional Aleppine (تراث حلبي)",
    form: "Aleppine Qadd (قد حلبي)",
    backstory: "An expressive Aleppine melody anchored on E half-flat, demonstrating Sabah Fakhri's effortless transition between lyrical tenderness and vocal power in Maqam Huzam."
  },
  "Wein A Ramallah": {
    lyricist: "Traditional Palestinian & Levantine (تراث فلسطيني وشامي)",
    form: "Levantine Dabke Anthem (دبكة تراثية)",
    backstory: "A spirited Levantine dabke anthem driven by crisp percussion and uplifting Maqam Bayati motifs."
  },
  "Ya Ein Moulayyitein": {
    lyricist: "Traditional Syrian (تراث سوري)",
    form: "Syrian Folk Classic (أغنية تراثية)",
    backstory: "Combining a yearning lower Bayati tetrachord with dramatic Hijaz on G (Bayati Shuri), this Syrian classic showcases rich modal color."
  },
  "Habibi Ala El Donya": {
    lyricist: "Sabah Fakhri / Contemporary Syrian (صباح فخري)",
    form: "Original Tarab Composition (أغنية ملحنة)",
    backstory: "Composed by Sabah Fakhri in 1978, this lyrical piece pairs modern Syrian orchestral arrangement with smooth Maqam Kurd phrasing."
  },
  "Waslat Al-Rast (Aleppine Suite)": {
    lyricist: "Traditional Aleppine Repertoire (تراث حلب الكلاسيكي)",
    form: "Complete Aleppine Wasla Suite (وصلة طربية كاملة)",
    backstory: "The crown jewel of Aleppo's classical tradition: a multi-movement suite uniting instrumental bashraf, classical muwashshahat, improvised layali, and rhythmic qudud all anchored in Maqam Rast."
  },
  "Ya Bent Ennas": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Modern Moroccan Orchestral Song (الأغنية المغربية العصرية)",
    backstory: "Composed by Abdessalam Amer in 1966 on lyrics by Ali El-Haddani, 'Ya Bent Ennas' is a towering landmark of modern Moroccan music, pairing rich symphonic strings with Abdelhadi Belkhayat's expressive baritone in Maqam Nahawand."
  },
  "Al-Qamar Al-Ahmar": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Symphonic Poetic Ode (قصيدة غنائية)",
    backstory: "Uniting poet Abdelrafie El-Jawahiri and composer Abdessalam Amer in 1968, 'Al-Qamar Al-Ahmar' weaves sweeping orchestral movements with soulful Maqam Bayati phrasing."
  },
  "Qitar Al-Hayat": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Philosophical Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Abderrahim Sekkat in 1971, 'Qitar Al-Hayat' compares human existence to a passing train, matching Ali El-Haddani's reflective lyrics with smooth Maqam Kurd lines."
  },
  "Fi Qalbi Jarh Qadim": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Romantic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Abdelati Amanna in 1974, this deeply moving ballad showcases Belkhayat's resonant vocal warmth and dramatic phrasing in Maqam Nahawand on D."
  },
  "Ya Dak El Insan": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Humanist Tarab Classic (أغنية اجتماعية طربية)",
    backstory: "Composed and sung by Abdelhadi Belkhayat himself in 1976, 'Ya Dak El Insan' is a beloved humanist reflection anchored in noble Maqam Rast."
  },
  "Sawt Al-Hassan": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "National Patriotic Anthem (نشيد وطني)",
    backstory: "Composed by Abdallah Issami in 1975 on lyrics by Fathallah Lamghari, 'Sawt Al-Hassan' became the iconic anthem of Morocco's Green March, brimming with triumphant Maqam Ajam energy."
  },
  "El-Mounfarija": {
    lyricist: "Ibn Al-Nahwi (ابن النحوي)",
    form: "Spiritual Sufi Qasida (قصيدة صوفية)",
    backstory: "Setting 11th-century Maghrebi scholar Ibn al-Nahwi's famous devotional poem to music in 1995, Belkhayat crafted an uplifting spiritual masterpiece in Maqam Rast."
  },
  "Ma Ta'shiqsh": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Classic Moroccan Tarab (أغنية مغربية أصيلة)",
    backstory: "Composed by Abderrahim Sekkat in 1970 ('Ma Taqsh Biya'), this conversational Moroccan classic pairs rhythmic charm with warm Maqam Bayati intervals."
  },
  "Rihlat Al-Omr": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Orchestral Suite (ملحمة غنائية)",
    backstory: "Composed by Abdessalam Amer in 1969, 'Rihlat Al-Omr' blends distinct Moroccan melodic cadences with lush symphonic harmonies in Maqam Nahawand."
  },
  "Sadaqta Ya Habibi": {
    lyricist: "Ahmed El Bidaoui / Classical Verse (أحمد البيضاوي)",
    form: "Classical Moroccan Qasida (قصيدة عصرية)",
    backstory: "Composed in 1965 by Moroccan modern-song pioneer Ahmed El Bidaoui, this stately work highlights Belkhayat's poised classical diction in Maqam Bayati."
  },
  "Al-Shate' (The Shore)": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Poetic Seaside Reverie (قصيدة غنائية)",
    backstory: "Composed by Abdessalam Amer in 1967, 'Al-Shate'' evokes ocean waves and twilight contemplation through the expressive E half-flat intervals of Maqam Huzam."
  },
  "Kifash Nensak": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Golden-Era Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Abderrahim Sekkat in 1972 during Casablanca's golden era of modern Moroccan song, 'Kifash Nensak' glides smoothly through Maqam Kurd."
  },
  "Ahebbak Ya Watani": {
    lyricist: "Abdelhadi Belkhayat / National Verse (عبد الهادي بلخياط)",
    form: "Patriotic Orchestral Ode (نشيد وطني)",
    backstory: "Composed by Belkhayat in 1978, this heartfelt tribute to Morocco combines bold brass and string fanfares with radiant Maqam Ajam."
  },
  "Habibi Anta": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Moroccan Love Song (أغنية عاطفية)",
    backstory: "Composed by Hassan El Qadiri in 1973, 'Habibi Anta' radiates warmth and lyrical grace over bright Maqam Rast intervals."
  },
  "Ya Ghayeb An Eini": {
    lyricist: "Abdelhadi Belkhayat / Traditional Verse (عبد الهادي بلخياط)",
    form: "Tarab Lament (أغنية طربية)",
    backstory: "Composed by Belkhayat in 1975, this deeply moving meditation on distance and longing draws on the microtonal pathos of Maqam Saba."
  },
  "Al-Madi La Ya'oud": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Reflective Orchestral Ballad (أغنية طربية)",
    backstory: "Composed by Abderrahim Sekkat in 1973, 'Al-Madi La Ya'oud' explores memory and passing time with refined string writing in Maqam Nahawand."
  },
  "Zina": {
    lyricist: "Abdelhadi Belkhayat / Moroccan Colloquial (عبد الهادي بلخياط)",
    form: "Rhythmic Moroccan Song (أغنية إيقاعية)",
    backstory: "Released in 1977, 'Zina' celebrates Moroccan grace and festive rhythm with lively percussion and vibrant Maqam Bayati phrasing."
  },
  "Qalbi Ma'ak": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Orchestral Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Abdessalam Amer in 1968, this refined ballad pairs lush Moroccan orchestral textures with authentic Maqam Sikah intervals."
  },
  "Layali Al-Uns": {
    lyricist: "Ahmed El Bidaoui / Classical Verse (أحمد البيضاوي)",
    form: "Moroccan-Andalusian Crossover (قصيدة أندلسية عصرية)",
    backstory: "Composed by Ahmed El Bidaoui in 1966, 'Layali Al-Uns' bridges traditional Andalusian-Moroccan sensibility with dramatic Maqam Hijaz."
  },
  "Ana W Enta": {
    lyricist: "Abdelhadi Belkhayat (عبد الهادي بلخياط)",
    form: "Intimate Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Belkhayat in 1979, this tender dialogue of devotion unfolds over smooth, lyrical Maqam Kurd harmonies."
  },
  "Bint Bladi": {
    lyricist: "Abdelhadi Belkhayat / Moroccan Verse (عبد الهادي بلخياط)",
    form: "Heritage Tribute Song (أغنية وطنية تراثية)",
    backstory: "Released in 1974, 'Bint Bladi' honors Moroccan cultural heritage and identity with proud, uplifting melodies in Maqam Rast."
  },
  "A'tini Qalbak": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "String-Driven Romance (أغنية عاطفية)",
    backstory: "Composed by Abdelati Amanna in 1976, 'A'tini Qalbak' surrounds Belkhayat's expressive baritone with sweeping strings in Maqam Nahawand on D."
  },
  "Ya Qalbi Sabran": {
    lyricist: "Abdelhadi Belkhayat (عبد الهادي بلخياط)",
    form: "Philosophical Tarab Song (أغنية طربية)",
    backstory: "Composed by Belkhayat in 1982, this soulful exhortation to patience and inner strength rests on warm, steady Maqam Bayati phrasing."
  },
  "Nida' Al-Hubb": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Dramatic Orchestral Invocation (قصيدة غنائية)",
    backstory: "Composed by Abdessalam Amer in 1970, 'Nida' Al-Hubb' builds dramatic orchestral tension over the E half-flat scale of Maqam Huzam."
  },
  "Law Kan Li Qalban": {
    lyricist: "Classical Arabic Verse (شعر عربي فصيح)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Set to music by Belkhayat in 1980, this classical Arabic qasida showcases his command of symmetrical Maqam Hijaz Kar intervals."
  },
  "Fi Kull Makan": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Optimistic Orchestral Song (أغنية عصرية)",
    backstory: "Composed by Abderrahim Sekkat in 1975, 'Fi Kull Makan' radiates warmth and optimism through bright Maqam Ajam orchestration."
  },
  "Mawal Maghribi": {
    lyricist: "Traditional Moroccan & Classical Verse (موال مغربي)",
    form: "Improvised Mawwal (موال)",
    backstory: "Recorded in 1977, this free-rhythm vocal improvisation seamlessly fuses Eastern tarab ornamentation with authentic Moroccan cadences in Maqam Bayati."
  },
  "Hobbak Ghayyar Hayati": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Joyous Tarab Classic (أغنية عاطفية)",
    backstory: "Composed by Hassan El Qadiri in 1978, this celebratory song of romantic renewal rides lively, uplifting Maqam Rast phrases."
  },
  "Dem'at Farah": {
    lyricist: "Abdelhadi Belkhayat (عبد الهادي بلخياط)",
    form: "Expressive Tarab Ballad (أغنية طربية)",
    backstory: "Released in 1984, 'Dem'at Farah' captures bittersweet joy by pairing a lower Bayati tetrachord on D with Hijaz on G (Bayati Shuri)."
  },
  "Asma' Allah Al-Husna": {
    lyricist: "Islamic Devotional Text (الأسماء الحسنى)",
    form: "Spiritual Devotional Recording (ابتهال ديني)",
    backstory: "Recorded in 1998 during Belkhayat's spiritual repertoire period, this serene, reverent invocation of the Divine Names shines in pure Maqam Rast."
  },
  "Marsoul Al-Hob": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Pan-Arab Orchestral Masterpiece (رائعة أوركسترالية)",
    backstory: "Composed by Abdelwahab Doukkali in 1972 on lyrics by Ali El-Haddani, 'Marsoul Al-Hob' became an iconic pan-Arab hit across both the Maghreb and Mashriq, celebrated for its sweeping Maqam Nahawand strings and unforgettable qanun and oud interludes."
  },
  "Ma Ana Illa Bashar": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Introspective Moroccan Tarab (أغنية مغربية عصرية)",
    backstory: "Released in 1966, 'Ma Ana Illa Bashar' marked a turning point in modern Moroccan song, blending poetic humility with expressive Maqam Bayati phrasing and refined orchestral accompaniment."
  },
  "La Tatrokni Wahdi": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Dramatic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed in 1968, this heartfelt plea pairs lush, minor-toned orchestration in Maqam Nahawand on D with Doukkali's poignant, soaring vocal delivery."
  },
  "Al-Thuluth Al-Khali": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Late-Night Philosophical Qasida (قصيدة فلسفية)",
    backstory: "Setting poet Abdelrafie El-Jawahiri's contemplative verses to music in 1984, 'Al-Thuluth Al-Khali' stands among Doukkali's deepest compositional achievements, unfolding over stately Maqam Rast intervals."
  },
  "Kan Ya Makan": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Nostalgic Narrative Ballad (أغنية قصصية)",
    backstory: "Composed in 1974, 'Kan Ya Makan' weaves nostalgic storytelling with smooth, lyrical Maqam Kurd lines and warm acoustic textures."
  },
  "Souq Al-Bashariya": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Philosophical Social Ode (قصيدة اجتماعية)",
    backstory: "Premiered in 1988, this incisive meditation on human nature and society pairs Abdelrafie El-Jawahiri's vivid imagery with driving Moroccan rhythms in Maqam Bayati."
  },
  "Ya Ghayeb Anni": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Tarab Ballad of Longing (أغنية طربية)",
    backstory: "Recorded in 1969, 'Ya Ghayeb Anni' explores distance and devotion through the sweet E half-flat intervals of Maqam Huzam."
  },
  "Al-Qalb Al-Kabeer": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Uplifting Orchestral Song (أغنية عصرية)",
    backstory: "Composed in 1975, 'Al-Qalb Al-Kabeer' celebrates generosity and warmth of spirit with bright, buoyant orchestration in Maqam Ajam."
  },
  "Habib Al-Jamahir": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Celebratory Concert Piece (أغنية احتفالية)",
    backstory: "Released in 1976, this festive tribute to public affection rides stately, resonant Maqam Rast phrases with grand orchestral backing."
  },
  "Montassaf Al-Layl": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Nocturnal Oud & String Suite (قصيدة ليلية)",
    backstory: "Composed in 1979, 'Montassaf Al-Layl' evokes midnight solitude by weaving solo oud taqasim seamlessly into dramatic Maqam Nahawand strings."
  },
  "Ya Bent Bladi": {
    lyricist: "Abdelwahab Doukkali / Moroccan Colloquial (عبد الوهاب الدكالي)",
    form: "Moroccan Heritage Classic (أغنية تراثية عصرية)",
    backstory: "An early 1965 classic celebrating Moroccan cultural pride and charm through lively rhythms and authentic Maqam Bayati phrasing."
  },
  "Nida' Al-Hassan": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Patriotic Green March Anthem (نشيد وطني)",
    backstory: "Composed in 1975 during Morocco's historic Green March, 'Nida' Al-Hassan' channels collective national resolve into bright, resolute Maqam Ajam fanfares."
  },
  "Katabt Laka": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Epistolary Love Song (أغنية عاطفية)",
    backstory: "Released in 1971, this intimate musical letter pairs delicate acoustic accompaniment with smooth, expressive Maqam Kurd melodies."
  },
  "Al-Wada'": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Elegiac Farewell Ballad (أغنية طربية)",
    backstory: "Composed in 1977, 'Al-Wada'' draws on the poignant microtonal intervals of Maqam Saba to capture the solemn emotion of parting."
  },
  "Mawlid Al-Qamar": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Early Radio Breakthrough (أغنية إذاعية)",
    backstory: "Recorded in 1964 with lyrics by celebrated playwright Ahmed Taieb El-Alj, this early breakthrough showcased Doukkali's gift for lyrical Maqam Rast writing."
  },
  "Leila Wa Leila": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Orchestral Fantasy Suite (ملحمة غنائية)",
    backstory: "Composed in 1973, 'Leila Wa Leila' conjures an Arabian Nights atmosphere through rich orchestral color and vibrant Maqam Hijaz on D."
  },
  "Ana W El Oud": {
    lyricist: "Abdelwahab Doukkali (عبد الوهاب الدكالي)",
    form: "Voice & Solo Oud Dialogue (حوار العود والصوت)",
    backstory: "Released in 1981, this intimate conversation between composer and instrument highlights Doukkali's virtuosic oud technique in pure Maqam Bayati."
  },
  "Rihlat Al-Shouq": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Classical Tarab Composition (أغنية طربية)",
    backstory: "Composed in 1970, 'Rihlat Al-Shouq' guides the listener through refined modal modulations anchored on authentic Maqam Sikah intervals."
  },
  "Ah Ya Zine": {
    lyricist: "Abdelwahab Doukkali / Traditional (عبد الوهاب الدكالي)",
    form: "Moroccan Folk-Pop Fusion (أغنية شعبية مطورة)",
    backstory: "Released in 1967, 'Ah Ya Zine' blends infectious Moroccan folk percussion with bright, celebratory Maqam Rast melodies."
  },
  "Ashwaq": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Modern Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed in 1978, 'Ashwaq' pairs sophisticated harmonic arrangements with tender, yearning phrases in Maqam Nahawand."
  },
  "Qissat Hob": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Romantic Cinema Ballad (أغنية سينمائية)",
    backstory: "Released in 1976, 'Qissat Hob' unfolds like a cinematic romance with sweeping string countermelodies in smooth Maqam Kurd."
  },
  "Ya Malikat Al-Jamal": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Graceful Serenade (أغنية غزلية)",
    backstory: "Composed in 1968, this sunlit serenade radiates classical charm and optimism through buoyant Maqam Ajam intervals."
  },
  "Al-Amal": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Poetic Ode to Renewal (قصيدة غنائية)",
    backstory: "Composed in 1982, 'Al-Amal' transforms Abdelrafie El-Jawahiri's verses of hope and perseverance into noble, uplifting Maqam Rast music."
  },
  "Min Aglik Ya Watani": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Patriotic Orchestral Qasida (قصيدة وطنية)",
    backstory: "Premiered in 1980, this dramatic patriotic ode showcases Doukkali's command of symmetrical Maqam Hijaz Kar cadences and grand choral scoring."
  },
  "Layali Al-Rabat": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "City Tribute Song (أغنية وطنية)",
    backstory: "Composed in 1974 in homage to Morocco's capital city, 'Layali Al-Rabat' glows with warm E half-flat phrasing in Maqam Huzam."
  },
  "Hobbak Malak Qalbi": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Classic Moroccan Love Song (أغنية عاطفية)",
    backstory: "Released in 1971, this beloved romantic standard pairs sincere poetic devotion with warm, melodic Maqam Bayati phrasing."
  },
  "Sawt Al-Andalus (Taqsim)": {
    lyricist: "Instrumental Composition (تقاسيم موسيقية)",
    form: "Solo Oud Improvisation (تقاسيم عود)",
    backstory: "Recorded in 1985, this solo oud taqsim bridges the modal heritage of Moroccan Al-Ala Andalusian music with expressive Maqam Nahawand on D."
  },
  "Dem'at Al-Gharib": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Ballad of Homesickness (أغنية غربة وحنين)",
    backstory: "Composed in 1975, 'Dem'at Al-Gharib' speaks to Moroccan expatriates abroad through the deeply moving microtonal intervals of Maqam Saba."
  },
  "Ahebbak Hatta Al-Mawt": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Passionate Tarab Ballad (أغنية طربية)",
    backstory: "Released in 1986, this dramatic declaration of lifelong love pairs a yearning lower Bayati tetrachord on D with Hijaz on G (Bayati Shuri)."
  },
  "Allahu Akbar (Spiritual)": {
    lyricist: "Islamic Devotional Text (ابتهال ديني)",
    form: "Spiritual Devotional Recording (ابتهال وتواشيح)",
    backstory: "Recorded in 1996, this reverent spiritual invocation showcases Doukkali's poised, meditative vocal artistry in serene Maqam Rast."
  },
  "Rahila": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Symphonic Moroccan Masterpiece (رائعة أوركسترالية مغربية)",
    backstory: "Uniting poet Abdelrafie El-Jawahiri, composer Abdessalam Amer, and the velvety tenor voice of Mohammed El Hayani in 1971, 'Rahila' stands as one of the crowning jewels of modern Moroccan music, celebrated for its sweeping Maqam Nahawand orchestration."
  },
  "Bard W Skhoun": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Modern Moroccan Tarab Classic (أغنية مغربية عصرية)",
    backstory: "Composed by Abdelati Amanna in 1973 on lyrics by Ali El-Haddani, 'Bard W Skhoun' captures the emotional contrasts of love and hesitation over warm, conversational Maqam Bayati phrasing."
  },
  "Ya Sidi Ana Hor": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Spirited Orchestral Song (أغنية عصرية)",
    backstory: "Composed by Hassan El Qadiri in 1974, this proud, spirited declaration of personal independence rides bright, confident intervals in Maqam Rast on C."
  },
  "Dmou' El Nadam": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Cinema Tarab Ballad (أغنية سينمائية)",
    backstory: "Featured in the 1975 Moroccan film 'Dmou' El Nadam' (Tears of Regret) in which El Hayani starred, Abderrahim Sekkat's poignant score unfolds in smooth, lyrical Maqam Kurd."
  },
  "Waqif Ala Babkom": {
    lyricist: "Traditional Moroccan / Colloquial Verse (تراث مغربي)",
    form: "Moroccan Tarab Favorite (أغنية طربية أصيلة)",
    backstory: "Recorded in 1972, this beloved classic highlights Mohammed El Hayani's reputation as 'Andalib Al-Maghrib' (Nightingale of Morocco), pairing soulful humility with expressive Maqam Bayati ornamentations."
  },
  "Qissat Al-Ashwaq": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Early Orchestral Suite (قصيدة أوركسترالية)",
    backstory: "An early 1970 landmark collaboration between Abdessalam Amer and El Hayani, 'Qissat Al-Ashwaq' weaves rich string countermelodies through Maqam Nahawand on D."
  },
  "Men Yeqoul": {
    lyricist: "Mohamed Benabdessalam / Moroccan Verse (محمد بن عبد السلام)",
    form: "Lyrical Moroccan Classic (أغنية مغربية عصرية)",
    backstory: "Composed by Mohamed Benabdessalam in 1976, 'Men Yeqoul' blends crisp Moroccan rhythmic cycles with luminous, soaring phrases in Maqam Rast."
  },
  "Ya Qalbi Khalli El Hal": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Refined Orchestral Tarab (أغنية طربية)",
    backstory: "Composed by Abdelkader Rachdi in 1974, this poised philosophical ballad centers on the sweet E half-flat intervals of Maqam Huzam."
  },
  "Al-Ghorba": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Ballad of Exile & Nostalgia (أغنية غربة وحنين)",
    backstory: "Composed by Abdelati Amanna in 1977, 'Al-Ghorba' speaks to the longing of distance and homesickness through the deeply moving microtonal intervals of Maqam Saba."
  },
  "Sabah El Khir Ya Bladi": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Patriotic Morning Anthem (نشيد وطني)",
    backstory: "Composed by Abdallah Issami in 1976, this radiant morning salute to Morocco bursts with optimism and bright brass fanfares in Maqam Ajam."
  },
  "Layali Al-Shouq": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Nocturnal Tarab Composition (أغنية ليلية)",
    backstory: "Composed by Hassan El Qadiri in 1975, 'Layali Al-Shouq' showcases El Hayani's effortless vocal agility and warm, intimate Maqam Bayati phrasing."
  },
  "Enta Li": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Romantic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Abderrahim Sekkat in 1978, 'Enta Li' pairs tender poetic devotion with smooth, flowing string arrangements in Maqam Kurd on D."
  },
  "Malika": {
    lyricist: "Mohamed Benabdessalam (محمد بن عبد السلام)",
    form: "Celebratory Serenade (أغنية غزلية)",
    backstory: "Composed by Mohamed Benabdessalam in 1973, this joyous serenade rides traditional Moroccan rhythmic grooves anchored in bright Maqam Rast."
  },
  "Nida' Al-Watan": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "National Patriotic Anthem (نشيد وطني)",
    backstory: "Composed by Abdelkader Rachdi in 1975, 'Nida' Al-Watan' channels national pride and unity through stately orchestral scoring in Maqam Ajam."
  },
  "Habibi Ya Ghali": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Lyrical Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Abdessalam Amer in 1972, this sweeping romantic piece highlights El Hayani's crystalline upper register in Maqam Nahawand."
  },
  "Bahr Al-Hawa": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Classical Tarab Song (أغنية طربية)",
    backstory: "Composed by Hassan El Qadiri in 1979, 'Bahr Al-Hawa' glides through wave-like melodic contours rooted in traditional Maqam Sikah."
  },
  "Ya Bent El Madina": {
    lyricist: "Mohamed Benabdessalam (محمد بن عبد السلام)",
    form: "Urban Moroccan Song (أغنية حضرية)",
    backstory: "Composed by Mohamed Benabdessalam in 1974, this charming portrait of Moroccan city life pairs lively percussion with expressive Maqam Bayati melodies."
  },
  "Fi Rihab Al-Hubb": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Dramatic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Abdelati Amanna in 1980, 'Fi Rihab Al-Hubb' builds dramatic emotional intensity over vibrant Maqam Hijaz intervals on D."
  },
  "Ahebbak Ya Qamar": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Nocturnal Serenade (أغنية ليلية)",
    backstory: "Composed by Abderrahim Sekkat in 1977, this poetic nocturne blends delicate acoustic accompaniment with smooth Maqam Nahawand harmonies."
  },
  "Sawt Al-Andalus": {
    lyricist: "Abdelkader Rachdi / Classical Verse (عبد القادر الراشدي)",
    form: "Andalusian-Inspired Orchestral Suite (قصيدة أندلسية)",
    backstory: "Composed by Abdelkader Rachdi in 1976, 'Sawt Al-Andalus' celebrates Morocco's Andalusian musical heritage through symmetrical Maqam Hijaz Kar cadences."
  },
  "Raja'at Al-Ayam": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Reflective Tarab Song (أغنية طربية)",
    backstory: "Composed by Hassan El Qadiri in 1981, 'Raja'at Al-Ayam' reflects on returning memories with poised, balanced phrasing in Maqam Rast."
  },
  "Ya Nasim Al-Layl": {
    lyricist: "Abdelrafie El-Jawahiri (عبد الرفيع الجواهري)",
    form: "Poetic Evening Song (قصيدة غنائية)",
    backstory: "Composed by Abdessalam Amer in 1973, this delicate evening meditation rests gently on the E half-flat intervals of Maqam Huzam."
  },
  "Mawal Fassi": {
    lyricist: "Traditional Fassi & Classical Verse (موال فاسي تراثي)",
    form: "Improvised Mawwal (موال)",
    backstory: "Recorded in 1975, this free-rhythm vocal improvisation honors the classical vocal heritage of Fez while showcasing El Hayani's mastery of Maqam Bayati."
  },
  "Zaman Al-Wafa": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Expressive Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Abdelati Amanna in 1983, 'Zaman Al-Wafa' pairs a yearning lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Ana W Qalbi": {
    lyricist: "Mohamed Benabdessalam (محمد بن عبد السلام)",
    form: "Intimate Late-Career Ballad (أغنية عاطفية)",
    backstory: "Composed by Mohamed Benabdessalam in 1985, this intimate dialogue with the heart highlights El Hayani's warm, mature lyricism in Maqam Kurd on D."
  },
"Jrit W Jarit": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Modern Moroccan Tarab Anthem (أغنية مغربية عصرية)",
    backstory: "Composed by Abdelkader Rachdi in 1974 on lyrics by Ali El-Haddani, 'Jrit W Jarit' became Naima Samih's signature masterpiece, pairing her deeply expressive, husky timbre with soaring strings in Maqam Bayati."
  },
  "Ya Kassi": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Classical Moroccan Tarab (أغنية طربية أصيلة)",
    backstory: "Composed in 1972 by Moroccan modern-song pioneer Ahmed El Bidaoui, 'Ya Kassi' showcases Naima Samih's remarkable vocal poise and emotional warmth in Maqam Nahawand."
  },
  "Ala Ghafla": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Modern Moroccan Classic (أغنية مغربية عصرية)",
    backstory: "Composed by Abdelkader Rachdi in 1975, 'Ala Ghafla' pairs crisp Moroccan rhythmic phrasing with bright, expressive intervals in Maqam Rast on C."
  },
  "Kif El Ma'ani": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Poetic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Abdelati Amanna in 1976, 'Kif El Ma'ani' explores subtle emotional shifts through smooth, flowing string arrangements in Maqam Kurd."
  },
  "Amri Lillah": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Tarab Lament (أغنية طربية)",
    backstory: "Composed by Abdelkader Rachdi in 1977, 'Amri Lillah' highlights Naima Samih's unmistakable vocal pathos as she navigates the poignant microtonal intervals of Maqam Saba."
  },
  "Waqif Ala Babkom": {
    lyricist: "Traditional Moroccan / Colloquial Verse (تراث مغربي)",
    form: "Moroccan Tarab Standard (أغنية تراثية عصرية)",
    backstory: "Recorded in 1973, Naima Samih's soulful interpretation of this beloved Moroccan standard brings deep spiritual humility and warm ornamentation to Maqam Bayati."
  },
  "Bahja": {
    lyricist: "Mohamed Benabdessalam / Moroccan Verse (محمد بن عبد السلام)",
    form: "City Celebration Song (أغنية احتفالية)",
    backstory: "Composed by Mohamed Benabdessalam in 1978 in tribute to Marrakech ('Al-Bahja'), this joyous piece radiates festive energy through bright Maqam Ajam orchestration."
  },
  "Ghab Al-Hilal": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Nocturnal Poetic Ballad (قصيدة غنائية)",
    backstory: "Composed by Hassan El Qadiri in 1975, 'Ghab Al-Hilal' captures twilight longing through the sweet E half-flat phrasing of Maqam Huzam."
  },
  "Nahawand Al-Qalb": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Intimate Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Abderrahim Sekkat in 1976 ('Ya Ainiya'), this tender confession pairs delicate acoustic accompaniment with minor-toned Maqam Nahawand on D."
  },
  "Nida' Al-Sahra": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Patriotic Green March Anthem (نشيد وطني)",
    backstory: "Composed by Abdallah Issami in 1975 during Morocco's Green March, 'Nida' Al-Sahra' channels national pride and unity through stately Maqam Rast fanfares."
  },
  "Ma Bqach Aman": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Rhythmic Moroccan Tarab (أغنية مغربية عصرية)",
    backstory: "Composed by Abdelkader Rachdi in 1979, 'Ma Bqach Aman' combines driving Moroccan percussion with expressive, conversational phrasing in Maqam Bayati."
  },
  "Habibi Ya Ghali": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Romantic Orchestral Song (أغنية عاطفية)",
    backstory: "Composed by Abdelati Amanna in 1977, 'Habibi Ya Ghali' surrounds Naima Samih's warm vocal delivery with smooth, lyrical string lines in Maqam Kurd."
  },
  "Layali Al-Andalus": {
    lyricist: "Ahmed El Bidaoui / Classical Verse (أحمد البيضاوي)",
    form: "Andalusian-Moroccan Crossover (قصيدة أندلسية عصرية)",
    backstory: "Composed by Ahmed El Bidaoui in 1974, 'Layali Al-Andalus' bridges classical Maghrebi-Andalusian heritage with dramatic Maqam Hijaz intervals on D."
  },
  "Sawt Al-Hob": {
    lyricist: "Mohamed Benabdessalam (محمد بن عبد السلام)",
    form: "Classical Tarab Composition (أغنية طربية)",
    backstory: "Composed by Mohamed Benabdessalam in 1980, 'Sawt Al-Hob' highlights refined modal phrasing rooted in traditional Maqam Sikah."
  },
  "Ya Bent El Madina": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Urban Moroccan Classic (أغنية حضرية)",
    backstory: "Composed by Hassan El Qadiri in 1978, this lively portrait of urban Moroccan grace celebrates Rabat and Casablanca over bright Maqam Rast intervals."
  },
  "Qalbi M'ak": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Sweeping Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Abderrahim Sekkat in 1981, 'Qalbi M'ak' pairs lush symphonic string countermelodies with Naima Samih's deeply emotive Maqam Nahawand delivery."
  },
  "Khellini B'id": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Poignant Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Abdelkader Rachdi in 1982, 'Khellini B'id' captures quiet resolve and heartbreak through the deeply moving microtonal intervals of Maqam Saba."
  },
  "Farhat Bladi": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "National Celebration Song (أغنية وطنية احتفالية)",
    backstory: "Composed by Mohamed Benabdessalam in 1976, 'Farhat Bladi' overflows with celebratory Moroccan rhythm and bright brass fanfares in Maqam Ajam."
  },
  "Ya Qalbi Sabran": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Philosophical Tarab Song (أغنية طربية)",
    backstory: "Composed by Abdelati Amanna in 1983, this soulful meditation on patience and endurance rests on steady, resonant phrasing in Maqam Bayati."
  },
  "Nagma Maghribiya": {
    lyricist: "Abdelkader Rachdi / Moroccan Verse (عبد القادر الراشدي)",
    form: "Vocal & Instrumental Showcase (معزوفة وأغنية طربية)",
    backstory: "Composed by Abdelkader Rachdi in 1979, 'Nagma Maghribiya' celebrates authentic Moroccan musical identity over the sweet E half-flat scale of Maqam Huzam."
  },
  "Mawal El Ashiqin": {
    lyricist: "Traditional Moroccan & Classical Verse (موال تراثي)",
    form: "Improvised Mawwal (موال)",
    backstory: "Recorded in 1977, this free-rhythm vocal improvisation showcases Naima Samih's unmatched emotional depth and mastery of Maqam Bayati ornamentations."
  },
  "Ashwaq Al-Layl": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Nocturnal Romantic Ballad (أغنية ليلية)",
    backstory: "Composed by Hassan El Qadiri in 1984, 'Ashwaq Al-Layl' unfolds with serene evening warmth over smooth, lyrical Maqam Kurd harmonies on D."
  },
  "Zaman Al-Hob": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Classical Orchestral Piece (أغنية طربية)",
    backstory: "Composed by Abderrahim Sekkat in 1985, 'Zaman Al-Hob' showcases Naima Samih's poise across the symmetrical cadences of Maqam Hijaz Kar."
  },
  "Ah Ya Habib": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Composed by Abdelkader Rachdi in 1981, 'Ah Ya Habib' pairs a yearning lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Salam Ala Bladi": {
    lyricist: "Mohamed Benabdessalam (محمد بن عبد السلام)",
    form: "Homeland Tribute Ode (أغنية وطنية)",
    backstory: "Composed by Mohamed Benabdessalam in 1988, 'Salam Ala Bladi' salutes Morocco's cultural and spiritual heritage in noble, uplifting Maqam Rast."
  },
  "Mistanyak": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Baligh Hamdi in 1983 on lyrics by Abdel Wahab Mohammed, 'Mistanyak' became Aziza Jalal's signature pan-Arab classic, opening with a sweeping orchestral prelude in Maqam Nahawand that showcases her extraordinary vocal range and control."
  },
  "Howa El Hob Le'ba": {
    lyricist: "Salah Fayez (صلاح فايز)",
    form: "Concert Tarab Masterpiece (أغنية طربية)",
    backstory: "Composed by Mohammed El Mougi in 1982, 'Howa El Hob Le'ba' stands as a demanding concert tour de force, pairing dramatic tempo shifts and intricate takht dialogues with Aziza Jalal's commanding delivery in Maqam Bayati."
  },
  "Men Haqqak T'atebni": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Classical Egyptian Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Kamal Al Taweel in 1981, this refined tarab work highlights Aziza Jalal's seamless navigation of quarter-tone intervals in Maqam Rast on C."
  },
  "Harramt Ahebbak (Ya Leil)": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Romantic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Baligh Hamdi in 1984 shortly before Aziza Jalal's retirement from the stage, 'Harramt Ahebbak' pairs passionate lyricism with soaring upper-register phrases in Maqam Kurd."
  },
  "Bta'raf Tihibb": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Late-Sunbati Tarab Composition (أغنية طربية)",
    backstory: "Composed by Riad Al Sunbati in 1980 during the final chapter of his career, 'Bta'raf Tihibb' demonstrates his enduring faith in Aziza Jalal's classical poise over the luminous E half-flat intervals of Maqam Huzam."
  },
  "Zayy Ma Enta": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Classical Takht & Orchestra Piece (أغنية طربية)",
    backstory: "Also composed by Riad Al Sunbati in 1980, 'Zayy Ma Enta' blends traditional Cairene tarab elegance with crisp microtonal precision in Maqam Bayati."
  },
  "Ella Awal Ma Tqabelna": {
    lyricist: "Mamoun El Shennawi (مأمون الشناوي)",
    form: "Romantic Orchestral Song (أغنية عاطفية)",
    backstory: "Composed by Mohammed El Mougi in 1979, this lush romantic dialogue marked a milestone in Aziza Jalal's Cairo recordings, unfolding in expressive Maqam Nahawand on D."
  },
  "Ya Shouk": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Modern Moroccan Classic (أغنية مغربية عصرية)",
    backstory: "Composed by Abdelkader Rachdi in 1977, 'Ya Shouk' ('Ya Shouk Hazzani') was one of Meknes-born Aziza Jalal's early Moroccan breakthroughs, highlighting her soulful resonance in Maqam Bayati."
  },
  "Halak Sabeel": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Moroccan Orchestral Tarab (أغنية مغربية عصرية)",
    backstory: "Composed by Abdelati Amanna in 1978, 'Halak Sabeel' pairs refined Moroccan melodic phrasing with bright, balanced intervals in Maqam Rast."
  },
  "Nida' Al-Massira": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Patriotic Green March Anthem (نشيد وطني)",
    backstory: "Recorded in 1975 during Morocco's historic Green March, this early recording introduced Aziza Jalal's powerful, crystal-clear voice to nationwide audiences in radiant Maqam Ajam."
  },
  "Qalbi Sa'id": {
    lyricist: "Abdel Salam Amin (عبد السلام أمين)",
    form: "Melodic Egyptian Classic (أغنية عاطفية)",
    backstory: "Composed by Helmi Bakr in 1981, 'Qalbi Sa'id' radiates warmth and optimism through buoyant melodic lines in Maqam Ajam."
  },
  "Mawal Al-Ghorba": {
    lyricist: "Traditional Moroccan & Classical Verse (موال تراثي)",
    form: "Improvised Mawwal (موال)",
    backstory: "Performed in 1982, this free-rhythm vocal improvisation explores themes of longing and distance through the deeply moving microtonal intervals of Maqam Saba."
  },
  "Layali Al-Uns": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Live Concert Tribute (حفلة حية — تحية لفريد الأطرش)",
    backstory: "Performed live in 1983 in tribute to Farid Al Atrash and Asmahan, Aziza Jalal's rendition of 'Layali Al-Uns' earned acclaim for its operatic agility in Maqam Nahawand."
  },
  "Ghanili Shwayya": {
    lyricist: "Bayram al-Tunisi (بيرم التونسي)",
    form: "Live Concert Tribute (حفلة حية — تحية لأم كلثوم)",
    backstory: "Delivered in 1983 in homage to Umm Kulthum and composer Zakariya Ahmad, this performance showcases Aziza Jalal's pure, unadorned command of Maqam Rast."
  },
  "Agghadan Alqak (Live)": {
    lyricist: "Al-Hadi Adam (الهادي آدم)",
    form: "Live Qasida Tribute (قصيدة حية)",
    backstory: "Sung live in 1984, her interpretation of Al-Hadi Adam's celebrated poem and Mohammed Abdelwahab's score highlights effortless breath control across soaring Maqam Ajam ascents."
  },
  "Al-Atlal (Live)": {
    lyricist: "Ibrahim Nagi (إبراهيم ناجي)",
    form: "Live Classical Qasida (قصيدة فصحى حية)",
    backstory: "Performed in 1984 before discerning tarab audiences, Aziza Jalal's live rendition of Riad Al Sunbati's masterpiece captures every dramatic modal shift of Maqam Huzam."
  },
  "Enta Omri (Live)": {
    lyricist: "Ahmed Shafik Kamel (أحمد شفيق كامل)",
    form: "Live Long-Form Tarab (أغنية طويلة حية)",
    backstory: "Recorded live in 1984, this poised concert performance honors Mohammed Abdelwahab's iconic 1964 score with nuanced phrasing in Maqam Kurd."
  },
  "Siret El Hob (Live)": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Live Long-Form Tarab (أغنية طويلة حية)",
    backstory: "Performed in 1985, Aziza Jalal's rendition of Baligh Hamdi's beloved classic glows with warm, expressive quarter-tone inflections in Maqam Sikah."
  },
  "Habib El Qalb": {
    lyricist: "Sayed Morsi (سيد مرسي)",
    form: "Egyptian Tarab Song (أغنية طربية)",
    backstory: "Composed by Sayed Mekawy in 1982, 'Habib El Qalb' blends Cairene intimacy with dramatic modal color by pairing a lower Bayati tetrachord on D with Hijaz on G (Bayati Shuri)."
  },
  "Mistanyak (AlUla Return Concert)": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Historic Comeback Concert Performance (حفل العودة في العلا)",
    backstory: "In December 2019 at the Winter at Tantora festival in AlUla, Aziza Jalal ended a 34-year absence from the stage with a triumphant live performance of 'Mistanyak', reaffirming her timeless mastery of Maqam Nahawand."
  },
  "Layali El Ouns Fi Vienna": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Viennese Waltz-Tarab Fusion (أغنية استعراضية)",
    backstory: "Composed by her brother Farid Al Atrash for her final film 'Gharam wa Intiqam' (1944), this sparkling Viennese waltz set in Maqam Nahawand highlights Asmahan's effortless agility across both classical Arabic tarab and European operatic phrasing."
  },
  "Ya Habibi Ta'ala Elhaqni": {
    lyricist: "Ahmed Galal / Medhat Assem (أحمد جلال / مدحت عاصم)",
    form: "Coloratura Tarab Showpiece (طقطوقة استعراضية)",
    backstory: "Composed by Medhat Assem in 1938, this playful yet technically demanding piece showcases Asmahan's crystalline coloratura agility across the symmetrical intervals of Maqam Hijaz Kar."
  },
  "Emta Hata'raf": {
    lyricist: "Mamoun El Shennawi (مأمون الشناوي)",
    form: "Tango-Inflected Dramatic Ballad (أغنية عاطفية)",
    backstory: "Composed by Mohammed El Qasabgi in 1944 for 'Gharam wa Intiqam', 'Emta Hata'raf' pairs a brooding tango pulse in Maqam Nahawand with one of the most famous chromatic vocal leaps in Arabic music."
  },
  "Ya Toyour (Taghrid El Balabel)": {
    lyricist: "Yusuf Badros (يوسف بدروس)",
    form: "Operatic Vocal Fantasy (قصيدة استعراضية)",
    backstory: "Written by Mohammed El Qasabgi in 1941 specifically to showcase Asmahan's extraordinary soprano-to-alto range, 'Ya Toyour' imitates birdsong with soaring trills and arpeggios in radiant Maqam Ajam."
  },
  "Ahwa": {
    lyricist: "Mamoun El Shennawi (مأمون الشناوي)",
    form: "Classical Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Farid Al Atrash in 1944, 'Ahwa' pairs tender romantic longing with subtle, expressive quarter-flat E (Sikah) inflections in Maqam Bayati on D."
  },
  "Alayk Salat Allah Wa Salamuh": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Devotional Spiritual Anthem (ابتهال ديني)",
    backstory: "Composed by Farid Al Atrash on lyrics by Badi' Khayri for their 1941 film 'Intisar Al-Shabab', this reverent hymn stands as a landmark religious recording anchored in pure Maqam Rast on C."
  },
  "Dakhlak Ya Tair El Warwar": {
    lyricist: "Traditional Levantine / Farid Al Atrash (تراث شامي)",
    form: "Levantine Folk-Tarab Song (أغنية شامية)",
    backstory: "Recorded in 1940 with her brother Farid Al Atrash, this charming Levantine folk-styled melody honors Asmahan's Syrian-Druze heritage through warm, conversational phrasing in Maqam Bayati."
  },
  "Eini Fi Eino": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Poetic Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Riad Al Sunbati in 1941, 'Eini Fi Eino' opens with the poignant microtonal longing of Maqam Saba before blossoming into dramatic Maqam Hijaz modulations."
  },
  "Ana Elli Astahal": {
    lyricist: "Bayram al-Tunisi (بيرم التونسي)",
    form: "Dramatic Monologue (مونولوج غنائي)",
    backstory: "Composed by Mohammed El Qasabgi in 1944 with lyrics by Bayram al-Tunisi, this poignant monologue captures regret and self-reflection over the E half-flat intervals of Maqam Huzam."
  },
  "Mahlaaha Eishet El Fallah": {
    lyricist: "Bayram al-Tunisi (بيرم التونسي)",
    form: "Pastoral Cinema Song (أغنية سينمائية)",
    backstory: "Composed by Mohammed Abdelwahab for the 1939 film 'Yawm Sa'id', this pastoral ode to rural Egyptian life radiates warmth and simplicity in bright Maqam Rast."
  },
  "Regou' El Hawa": {
    lyricist: "Yusuf Badros (يوسف بدروس)",
    form: "Classical Tarab Song (أغنية طربية)",
    backstory: "Composed by Farid Al Atrash in 1941, 'Regou' El Hawa' highlights Asmahan's dramatic poise and crisp augmented-second transitions in Maqam Hijaz on D."
  },
  "Faraq Ma Beinana Leih El Zaman": {
    lyricist: "Ali El-Kassar / Yusuf Badros (يوسف بدروس)",
    form: "Melancholic Oud & Voice Ballad (أغنية عاطفية)",
    backstory: "Recorded in 1940, this intimate collaboration between Asmahan and Farid Al Atrash weaves melancholic phrasing in Maqam Kurd on D with responsive solo oud passages."
  },
  "Isqini Al-Rah": {
    lyricist: "Bishara Al-Khoury (بشارة الخوري)",
    form: "Muwashshah-Inspired Qasida (موشح وقصيدة)",
    backstory: "Composed by Mohammed El Qasabgi in 1937 on verses by Lebanese poet Bishara Al-Khoury ('Al-Akhtal Al-Saghir'), this early masterpiece showcases Asmahan's command of classical Maqam Sikah."
  },
  "Kan Li Amal": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Cinema Dramatic Monologue (مونولوج سينمائي)",
    backstory: "Composed by Mohammed El Qasabgi for the 1941 film 'Intisar Al-Shabab', 'Kan Li Amal' ranks among the most emotionally devastating monologues in Arabic cinema, anchored in Maqam Saba."
  },
  "Shams El Asil (Asmar)": {
    lyricist: "Bayram al-Tunisi / Farid Al Atrash (بيرم التونسي)",
    form: "Levantine-Egyptian Tarab Song (أغنية طربية)",
    backstory: "Recorded in 1941 with Farid Al Atrash, this vibrant piece showcases Asmahan's modal versatility by pairing a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Fi Youm Wa Leila": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Mohammed Abdelwahab in 1978 on lyrics by Hussein Al-Sayed, 'Fi Youm Wa Leila' marked a historic milestone in Warda's career, unfolding from a noble Maqam Rast opening into sweeping, multi-movement orchestral modulations."
  },
  "Batwanes Beek": {
    lyricist: "Omar Batisha (عمر بطيشة)",
    form: "1990s Tarab-Pop Revival (أغنية طربية معاصرة)",
    backstory: "Composed by Salah El Sharnoubi in 1992 with lyrics by Omar Batisha, 'Batwanes Beek' sparked a 1990s renaissance for Warda across the Arab world, pairing an irresistible modern rhythm with authentic Maqam Bayati on D."
  },
  "El Oyoun El Soud": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Baligh Hamdi in 1972 as a deeply personal gift during their romance, 'El Oyoun El Soud' stands among their most iconic collaborations, showcasing Warda's soaring emotional range in Maqam Nahawand."
  },
  "Awqati Betehlaw": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Classical Cairene Tarab (أغنية طربية)",
    backstory: "Composed by Sayed Mekawy in 1979—and originally sketched for Umm Kulthum before her passing—'Awqati Betehlaw' found its definitive voice in Warda, radiating joy and effortless takht rapport in Maqam Rast on C."
  },
  "Harramt Ahebbak": {
    lyricist: "Omar Batisha (عمر بطيشة)",
    form: "Modern Arabic Classic (أغنية عصرية)",
    backstory: "Another blockbuster collaboration with composer Salah El Sharnoubi and lyricist Omar Batisha in 1993, 'Harramt Ahebbak' blends driving contemporary percussion with passionate, lyrical phrasing in Maqam Kurd on D."
  },
  "Esmaouni": {
    lyricist: "Sayed Morsi (سيد مرسي)",
    form: "Concert Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1973 on lyrics by Sayed Morsi, 'Esmaouni' invites the listener into an intimate musical confession, weaving warm Maqam Bayati phrases with responsive solo instrument dialogues."
  },
  "Khadni El Haneen": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Nostalgic Orchestral Tarab (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1975, 'Khadni El Haneen' opens with the poignant microtonal longing of Maqam Saba on D, capturing vulnerability and bittersweet memory with remarkable restraint."
  },
  "Lawla El Malamah": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Tango-Inflected Orchestral Song (أغنية عاطفية)",
    backstory: "Composed by Mohammed Abdelwahab in 1973 on lyrics by Morsi Gamil Aziz, 'Lawla El Malamah' fuses crisp Argentine tango syncopation with sophisticated Cairene string writing in Maqam Nahawand on D."
  },
  "Akdeb Aleik": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Theatrical Tarab Showpiece (أغنية طربية)",
    backstory: "Composed by Mohammed El Mougi in 1975 with lyrics by Morsi Gamil Aziz, 'Akdeb Aleik' builds dramatic tension through bold orchestral stabs and intense vocal climaxes in Maqam Hijaz on D."
  },
  "Narra't El-Gheera": {
    lyricist: "Omar Batisha (عمر بطيشة)",
    form: "Contemporary Tarab Song (أغنية طربية معاصرة)",
    backstory: "Composed by Salah El Sharnoubi in 1995, 'Narra't El-Gheera' channels fiery romantic jealousy across the dramatic augmented-second intervals of Maqam Hijaz Kar."
  },
  "Mahlak Ya Masri": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Celebratory Orchestral Anthem (أغنية وطنية واحتفالية)",
    backstory: "Composed by Baligh Hamdi in 1974 on lyrics by Mohamed Hamza, 'Mahlak Ya Masri' celebrates Egyptian warmth and spirit with bright brass fanfares and full orchestral energy in Maqam Ajam."
  },
  "Ya Habibi La Taghib": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Early Classical Tarab (أغنية طربية أصيلة)",
    backstory: "Recorded in 1962 during Warda's early years in Cairo, this collaboration with composer Riad Al Sunbati and poet Ahmed Rami showcases her classical poise over the sweet E half-flat intervals of Maqam Huzam."
  },
  "Qalbi Saeed": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Upbeat Cairene Tarab (أغنية طربية)",
    backstory: "Composed by Sayed Mekawy in 1977 on lyrics by Abdel Wahab Mohammed, 'Qalbi Saeed' bubbles with Cairene optimism and crisp quarter-tone E and B inflections in Maqam Rast."
  },
  "Dandanah": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Playful Orchestral Tarab (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1976, 'Dandanah' blends conversational charm with rich modal color by pairing a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Wahashtouni": {
    lyricist: "Sayed Morsi (سيد مرسي)",
    form: "Return-to-Stage Concert Anthem (أغنية العودة للمسرح)",
    backstory: "Composed by Baligh Hamdi in 1972 on lyrics by Sayed Morsi, 'Wahashtouni' marked Warda's triumphant return to the stage after a decade-long hiatus in Algeria, anchored on the luminous E half-flat tonic of Maqam Sikah."
  },
  "Sett El Habayeb": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Iconic Family & Mother's Day Anthem (أغنية عيد الأم الخالدة)",
    backstory: "Composed in 1958 by Mohammed Abdelwahab in a single inspired sitting after poet Hussein Al-Sayed wrote the verses for his mother, 'Sett El Habayeb' became the Arab world's quintessential tribute to motherhood, anchored in warm, tender Maqam Bayati on D."
  },
  "Ana Albi Leek Mayyal": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Breakthrough Egyptian Tarab Classic (طقطوقة عصرية)",
    backstory: "Composed by Mohammed El Mougi in 1957 on lyrics by Morsi Gamil Aziz, this joyous, lilting song launched Fayza Ahmed to superstardom in Cairo, showcasing her radiant tone across bright Maqam Rast intervals."
  },
  "Beit El Ezz": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Wedding & Family Celebration Anthem (أغنية أفراح خالدة)",
    backstory: "Composed by Mohammed El Mougi in 1960 for the film 'Ana W Banati', 'Beit El Ezz' remains an essential staple of Arab weddings and family gatherings, brimming with festive energy in Maqam Rast on C."
  },
  "Yamma El Qamar Al Bab": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Folk-Inflected Tarab Classic (أغنية شعبية عصرية)",
    backstory: "Composed by Mohammed El Mougi in 1957, 'Yamma El Qamar Al Bab' pairs playful rural storytelling with Fayza Ahmed's crystalline vocal agility and expressive ornamentations in Maqam Bayati."
  },
  "Asmar Ya Asmarani": {
    lyricist: "Ismail El Habrouk (إسماعيل الحبروك)",
    form: "Cinema Romantic Classic (أغنية سينمائية)",
    backstory: "Composed by Kamal Al Taweel for the beloved 1958 film 'El Wesada El Khaleya' starring Abdelhalim Hafez, Fayza Ahmed's version pairs intimate acoustic charm with lyrical phrasing in Maqam Nahawand."
  },
  "Tamar Henna": {
    lyricist: "Galil El Bendary (جليل البنداري)",
    form: "Theatrical Cinema Masterpiece (أغنية سينمائية استعراضية)",
    backstory: "Composed by Mohammed El Mougi for the 1957 musical drama 'Tamar Henna', this vivid, atmospheric number channels dramatic intensity through Maqam Hijaz on D."
  },
  "Hammal El Asiyya": {
    lyricist: "Ismail El Habrouk (إسماعيل الحبروك)",
    form: "Dramatic Tarab Monologue (مونولوج غنائي)",
    backstory: "Composed by Kamal Al Taweel in 1958, 'Hammal El Asiyya' highlights Fayza Ahmed's emotional depth and control as she navigates the poignant microtonal intervals of Maqam Saba."
  },
  "Ya Ghali Alayya": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Classical Abdelwahab Tarab (أغنية طربية)",
    backstory: "Composed by Mohammed Abdelwahab in 1959 on lyrics by Hussein Al-Sayed, 'Ya Ghali Alayya' blends refined Cairene string orchestration with the luminous E half-flat scale of Maqam Huzam."
  },
  "Khaleek Ma'aya": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "1970s Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed in 1974 by her husband and lifelong musical partner Mohammed Sultan, 'Khaleek Ma'aya' frames Fayza Ahmed's mature, expressive timbre in smooth Maqam Kurd on D."
  },
  "Gharib Ya Zaman": {
    lyricist: "Omar Batisha (عمر بطيشة)",
    form: "Orchestral Tarab Ballad (أغنية طربية معاصرة)",
    backstory: "Another acclaimed collaboration with composer Mohammed Sultan in 1976, 'Gharib Ya Zaman' pairs sweeping symphonic strings with dramatic phrasing in Maqam Nahawand on D."
  },
  "Ayouni Sahranin": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Composed by Mohammed Sultan in 1975, 'Ayouni Sahranin' captures sleepless romantic longing by combining a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Malish Illa Enta": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Classical Sunbati Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Riad Al Sunbati in 1963, 'Malish Illa Enta' showcases Fayza Ahmed's expansive vocal register and classical restraint over traditional Maqam Sikah."
  },
  "Hobbak Ya Hayati": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Melodic Orchestral Song (أغنية عاطفية)",
    backstory: "Composed by Baligh Hamdi in 1966, 'Hobbak Ya Hayati' radiates youthful warmth and celebratory orchestral color in bright Maqam Ajam."
  },
  "Bessaraha": {
    lyricist: "Mamoun El Shennawi (مأمون الشناوي)",
    form: "Long-Form Abdelwahab Showcase (أغنية طويلة)",
    backstory: "Composed by Mohammed Abdelwahab in 1961 on lyrics by Mamoun El Shennawi, 'Bessaraha' puts Fayza Ahmed's commanding vocal power on full display across the symmetrical intervals of Maqam Hijaz Kar."
  },
  "Te'alali Yaba": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Levantine-Egyptian Folk Gem (أغنية شعبية شامية مصرية)",
    backstory: "Composed by Mohammed El Mougi in 1958, 'Te'alali Yaba' playfully bridges Fayza Ahmed's Syrian-Lebanese upbringing with Cairene takht spirit in lively Maqam Bayati."
  },
  "Eyoun El Alb": {
    lyricist: "Abdel Rahman el-Abnudi (عبد الرحمن الأبنودي)",
    form: "Intimate Orchestral Tarab (أغنية طربية معاصرة)",
    backstory: "Composed by Mohammed El Mougi in 1980 on colloquial verses by poet Abdel Rahman el-Abnudi, 'Eyoun El Alb' became one of Najat Al Saghira's defining late-career masterpieces, showcasing her signature whisper-to-crescendo vocal control in Maqam Nahawand."
  },
  "Ana Ba'shaq El Bahr": {
    lyricist: "Abdel Rahim Mansour (عبد الرحيم منصور)",
    form: "Modernist Orchestral Ballad (أغنية عصرية)",
    backstory: "Composed and arranged by Hany Shenouda in 1982 on lyrics by Abdel Rahim Mansour, 'Ana Ba'shaq El Bahr' brought a breezy, contemporary chamber-pop sensibility to Najat's catalog over minor-toned Maqam Nahawand on D."
  },
  "La Takzibi": {
    lyricist: "Kamel El Shennawi (كامل الشناوي)",
    form: "Dramatic Classical Qasida (قصيدة غنائية)",
    backstory: "Composed by Mohammed Abdelwahab in 1962 on Kamel El Shennawi's anguished poem of romantic betrayal, 'La Takzibi' was performed in the film 'Al-Shumou' Al-Sawdaa' and stands as a towering dramatic showcase in Maqam Bayati on D."
  },
  "Ayazonno": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Mohammed Abdelwahab in 1960, 'Ayazonno' marked the historic first musical setting of Syrian poet Nizar Qabbani's verses, opening in stately Maqam Rast on C before unfolding through rich orchestral modulations."
  },
  "El Qareeb Mennak Baeid": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Long-Form Classical Tarab (أغنية طويلة)",
    backstory: "Composed by Mohammed Abdelwahab in 1966 on lyrics by Hussein Al-Sayed, this extended tarab work highlights Najat's poised breath control across intricate Bayati-to-Hijaz modal transitions."
  },
  "Ama Barawa": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Playful Cinema Song (طقطوقة سينمائية)",
    backstory: "Composed by Mohammed Abdelwahab for the 1971 film 'Ebnati Al-Aziza', 'Ama Barawa' reveals Najat's light-hearted, flirtatious charm over crisp quarter-tone intervals in Maqam Rast on C."
  },
  "Maza Aqoul Lahu": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Another celebrated collaboration uniting Nizar Qabbani, Mohammed Abdelwahab, and Najat Al Saghira in 1965, 'Maza Aqoul Lahu' captures delicate hesitation over the luminous E half-flat scale of Maqam Huzam."
  },
  "As'al Alayya": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Lyrical Tarab Ballad (أغنية عاطفية)",
    backstory: "Composed by Mohammed Abdelwahab in 1963 on lyrics by Hussein Al-Sayed, 'As'al Alayya' pairs Najat's tender, crystalline phrasing with intimate solo qanun and string dialogues in Maqam Kurd."
  },
  "Saken Fi Hayyena El Sayyida": {
    lyricist: "Zein El Abedin Abdullah (زين العابدين عبد الله)",
    form: "Cairene Folk-Inflected Song (أغنية قاهرية شعبية)",
    backstory: "Composed by Mohammed El Mougi in 1961, this charming portrait of Cairo's historic Sayyida Zeinab neighborhood blends warm local color with classic Maqam Bayati phrasing."
  },
  "Shakl Tani": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Upbeat Latin-Egyptian Tarab (أغنية استعراضية)",
    backstory: "Composed by Mohammed Abdelwahab in 1964, 'Shakl Tani' radiates buoyant optimism by blending lively Latin-inspired percussion with bright, celebratory melodies in Maqam Ajam."
  },
  "Bahlam Ma'ak": {
    lyricist: "Abdel Rahim Mansour (عبد الرحيم منصور)",
    form: "Acoustic Contemporary Classic (أغنية معاصرة)",
    backstory: "Composed by Hany Shenouda in 1979 on lyrics by Abdel Rahim Mansour, 'Bahlam Ma'ak' helped usher in a modern Egyptian acoustic sound, pairing soft guitar arpeggios with dreamy phrasing in Maqam Kurd."
  },
  "Ya Msafer Wahdak": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Classical Tarab Reinterpretation (أغنية طربية)",
    backstory: "Originally composed and sung by Mohammed Abdelwahab in 1946, Najat Al Saghira's 1970 interpretation brings a hushed, intimate vulnerability to its rhumba pulse and dramatic Maqam Hijaz intervals."
  },
  "Fe West El Tariq": {
    lyricist: "Abdel Rahim Mansour / Ziad Rahbani (عبد الرحيم منصور)",
    form: "Lebanese-Egyptian Crossover Ballad (أغنية عاطفية)",
    backstory: "Composed and arranged by Lebanese innovator Ziad Rahbani in 1986, 'Fe West El Tariq' represents a rare, lushly orchestrated bridge between Beirut's modern chamber jazz aesthetic and Najat's Cairene lyricism in Maqam Nahawand."
  },
  "Ouloulou": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Dramatic Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Kamal Al Taweel in 1962, 'Ouloulou' channels understated heartbreak and longing through the deeply expressive microtonal intervals of Maqam Saba."
  },
  "Illi Tahibbu": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1972 on lyrics by Morsi Gamil Aziz, 'Illi Tahibbu' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "El Leil Ya Leila": {
    lyricist: "Moustafa Mahmoud / Traditional Lebanese Verse (مصطفى محمود)",
    form: "Lebanese Mountain Mawwal & Tarab Song (موال وأغنية جبلية)",
    backstory: "Composed and sung by Wadih El Safi in 1968, 'El Leil Ya Leila' stands as the ultimate showcase of his monumental baritone-tenor vocal range, opening with an iconic free-rhythm mawwal before settling into deep, resonant Maqam Bayati on D."
  },
  "Allah Ma'ak Ya Hawana": {
    lyricist: "Asaad Saba (أسعد سابا)",
    form: "Heroic Tarab Farewell Ballad (أغنية طربية)",
    backstory: "Composed by Wadih El Safi in 1970 on lyrics by Lebanese zajal poet Asaad Saba, 'Allah Ma'ak Ya Hawana' combines dramatic orchestral swells with commanding, soaring vocal declamation in Maqam Bayati."
  },
  "Dar Ya Dar": {
    lyricist: "Rahbani Brothers / Tawfiq Barakat (توفيق بركات)",
    form: "Nostalgic Pan-Arab Anthem (أغنية وطنية وحنين)",
    backstory: "Composed by Egyptian master Baligh Hamdi in 1973, 'Dar Ya Dar' became a universal anthem of homeland and memory across the Arab world, pairing Wadih El Safi's warm, fatherly timbre with stately Maqam Rast on C."
  },
  "Andak Bahriyya Ya Rayyis": {
    lyricist: "Michel Tohmé (ميشال طعمة)",
    form: "Coastal Levantine Folk Dance (أغنية فولكلورية بحرية)",
    backstory: "Composed by Wadih El Safi in 1966, this exuberant tribute to Lebanese sailors and fishermen pulses with coastal dabke energy and crisp quarter-tone inflections in Maqam Rast."
  },
  "Lebnan Ya Qit'at Sama": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Patriotic Mountain Ode (نشيد وطني لبناني)",
    backstory: "Composed by Philemon Wehbe in 1964 on lyrics by Maroun Karam, 'Lebnan Ya Qit'at Sama' ('Lebanon, Piece of Heaven') channels pure mountain pride through soaring, crystalline phrases in Maqam Bayati."
  },
  "Wayn El Malayean": {
    lyricist: "Ali El-Kilani / Wadih El Safi (علي الكيلاني)",
    form: "Pan-Arab Dramatic Anthem (نشيد قومي)",
    backstory: "Composed by Wadih El Safi in 1967, this impassioned pan-Arab invocation pairs grand orchestral brass and strings with heroic vocal phrasing in minor-toned Maqam Nahawand."
  },
  "Ya Eini Al Sabr": {
    lyricist: "Asaad Saba (أسعد سابا)",
    form: "Poignant Tarab Lament (أغنية طربية)",
    backstory: "Composed by Wadih El Safi in 1965 on verses by Asaad Saba, 'Ya Eini Al Sabr' highlights his unmatched mastery of traditional Levantine ornamentations across the sorrowful microtonal intervals of Maqam Saba."
  },
  "Zarani El Mahboub": {
    lyricist: "Traditional Levantine Qadd (قد تراثي)",
    form: "Traditional Qadd & Tarab (قدّ حلبي وشامي)",
    backstory: "Arranged and performed by Wadih El Safi in 1962, 'Zarani El Mahboub' infuses a classic Levantine qadd with rich mountain resonance and vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Ala Allah T'oud": {
    lyricist: "Michel Tohmé (ميشال طعمة)",
    form: "Orchestral Romantic Classic (أغنية طربية)",
    backstory: "Composed by Farid Al Atrash in 1971 specifically for Wadih El Safi, this historic meeting of two Levantine giants blends Farid's signature orchestral lyricism with Wadih's majestic voice in Maqam Nahawand on D."
  },
  "Kifak Ya Jar": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Theatrical Village Song (أغنية مسرحية رحبانية)",
    backstory: "Written by the Rahbani Brothers in 1961 for their Baalbeck musical theater productions, 'Kifak Ya Jar' radiates neighborly warmth and pastoral charm in bright Maqam Ajam."
  },
  "Ya Qamar El Dar": {
    lyricist: "Abdel Jalil Wehbe (عبد الجليل وهبي)",
    form: "Village Serenade (أغنية قروية)",
    backstory: "Composed by Wadih El Safi in 1969, 'Ya Qamar El Dar' celebrates traditional Lebanese hospitality and evening gatherings over the sweet E half-flat scale of Maqam Huzam."
  },
  "Mijana & Ataba (Jabalna)": {
    lyricist: "Traditional Lebanese Zajal (ميجانا وعتابا تراثية)",
    form: "Improvised Lebanese Folk Form (ميجانا وعتابا)",
    backstory: "Recorded in 1960, Wadih El Safi's rendition of 'Mijana & Ataba' established the gold standard for Lebanese folk vocal improvisation, exploring the full expressive compass of Maqam Bayati on D."
  },
  "Rah Halfak Bel Ghosn Ya Asfour": {
    lyricist: "Michel Tohmé (ميشال طعمة)",
    form: "Lyrical Mountain Ballad (أغنية جبلية)",
    backstory: "Composed by Philemon Wehbe in 1963 on lyrics by Michel Tohmé, this tender pastoral song weaves delicate dialogue between voice and traditional folk instruments in Maqam Sikah."
  },
  "Tlou' Ya Qamar": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Nocturnal Mountain Ballad (أغنية ليلية)",
    backstory: "Composed by Wadih El Safi in 1972, 'Tlou' Ya Qamar' evokes moonlit nights in the Chouf mountains through smooth, contemplative melodic lines in Maqam Kurd on D."
  },
  "Ya Ibni": {
    lyricist: "Wadih El Safi / Lebanese Verse (وديع الصافي)",
    form: "Paternal Wisdom Song (أغنية إنسانية)",
    backstory: "Composed by Wadih El Safi in 1975, 'Ya Ibni' delivers heartfelt fatherly counsel to the next generation by pairing a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Maqadir": {
    lyricist: "Prince Mohammed Al-Abdullah Al-Faisal (الأمير محمد العبد الله الفيصل)",
    form: "Pan-Arab Khaliji Tarab Classic (أغنية خليجية طربية)",
    backstory: "Composed by Siraj Omar in 1973 on lyrics by Prince Mohammed Al-Abdullah Al-Faisal, 'Maqadir' carried Saudi and Khaliji song across the entire Arab world, pairing sweeping orchestral strings with Talal Maddah's deeply soulful phrasing in Maqam Bayati on D."
  },
  "Watani Al-Habib": {
    lyricist: "Mustafa Balilah (مصطفى بليلة)",
    form: "Saudi National Classic (نشيد وطني سعودي)",
    backstory: "Composed and sung by Talal Maddah in 1961 on lyrics by Mustafa Balilah, 'Watani Al-Habib' ('My Beloved Homeland') became an enduring national anthem of devotion and pride, anchored in bright, noble Maqam Rast on C."
  },
  "Zaman Al-Samt": {
    lyricist: "Prince Badr bin Abdulmohsen (الأمير بدر بن عبد المحسن)",
    form: "Poetic Orchestral Ballad (قصيدة غنائية)",
    backstory: "A landmark 1979 collaboration with poet Prince Badr bin Abdulmohsen, 'Zaman Al-Samt' ('Time of Silence') weaves introspective verse and delicate acoustic accompaniment into expressive Maqam Nahawand."
  },
  "Agool Lak Eh": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Cairo-Hijaz Tarab Crossover (أغنية طربية)",
    backstory: "Composed in 1976 by Egyptian master Mohammed Abdelwahab on lyrics by Hussein Al-Sayed, 'Agool Lak Eh' marked a celebrated artistic bridge between Cairo's orchestral tarab tradition and Talal Maddah's warm Hijazi vocal timbre in Maqam Bayati."
  },
  "Wardak Ya Zare' Al-Ward": {
    lyricist: "Abdulkarim Khuzayim (عبد الكريم خزيم)",
    form: "Hijazi Folk-Classical Breakthrough (أغنية حجازية)",
    backstory: "Recorded in 1957, 'Wardak Ya Zare' Al-Ward' was Talal Maddah's breakthrough hit, introducing 'Sawt Al-Ard' (Voice of the Earth) to listeners through charming Hijazi phrasing and pure Maqam Rast intervals."
  },
  "Sawalif Leil": {
    lyricist: "Prince Badr bin Abdulmohsen (الأمير بدر بن عبد المحسن)",
    form: "Intimate Oud & Voice Tarab (جلسة عود وطرب)",
    backstory: "Composed by Talal Maddah in 1975 on verses by Prince Badr bin Abdulmohsen, 'Sawalif Leil' captures the intimacy of nocturnal Hijazi gatherings, highlighting his virtuosic oud taqasim in Maqam Hijaz on D."
  },
  "La Ta'tezer": {
    lyricist: "Prince Badr bin Abdulmohsen (الأمير بدر بن عبد المحسن)",
    form: "Modern Khaliji Ballad (أغنية عاطفية)",
    backstory: "Composed by Talal Maddah in 1981, 'La Ta'tezer' ('Do Not Apologize') pairs restrained poetic dignity with smooth, lyrical melodic lines in Maqam Kurd on D."
  },
  "Mirtah": {
    lyricist: "Traditional Hijazi / Thuraiya Qabil (ثريا قابل)",
    form: "Hijazi Danah Rhythm Song (دانة حجازية)",
    backstory: "Composed by Talal Maddah in 1978, 'Mirtah' draws on the traditional Meccan and Jeddawi 'Danah' rhythmic heritage, setting lilting syncopations over the luminous E half-flat scale of Maqam Sikah."
  },
  "Ya Sahibi": {
    lyricist: "Prince Khaled Al-Faisal (الأمير خالد الفيصل)",
    form: "Poetic Tarab Lament (أغنية طربية)",
    backstory: "Composed by Talal Maddah in 1974 on poignant verses by Prince Khaled Al-Faisal ('Da'im Al-Saif'), 'Ya Sahibi' explores emotional vulnerability through the microtonal depths of Maqam Saba."
  },
  "Aghrab": {
    lyricist: "Prince Mohammed Al-Abdullah Al-Faisal (الأمير محمد العبد الله الفيصل)",
    form: "Orchestral Khaliji Classic (أغنية خليجية أوركسترالية)",
    backstory: "Reuniting the celebrated creative trio of Siraj Omar, Prince Mohammed Al-Abdullah Al-Faisal, and Talal Maddah in 1976, 'Aghrab' ('Strangers') frames themes of alienation in dramatic Maqam Nahawand on D."
  },
  "Ma'ad Li Qalb": {
    lyricist: "Prince Khaled Al-Faisal (الأمير خالد الفيصل)",
    form: "Lyrical Khaliji Ballad (أغنية عاطفية)",
    backstory: "Composed by Talal Maddah in 1980 on lyrics by Prince Khaled Al-Faisal, 'Ma'ad Li Qalb' balances tender vocal vulnerability on E half-flat (Maqam Huzam) with expressive string responses."
  },
  "Ya Bint": {
    lyricist: "Ibrahim Khafaji (إبراهيم خفاجي)",
    form: "Upbeat Hijazi Classic (أغنية حجازية)",
    backstory: "Composed by Talal Maddah in 1968 on lyrics by Saudi poet Ibrahim Khafaji, 'Ya Bint' radiates youthful Hijazi charm and rhythmic vitality in bright Maqam Ajam."
  },
  "Kasr Al-Khawatir": {
    lyricist: "Latifa Al-Shatti / Khaliji Verse (لطيفة الشطي)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Composed by Talal Maddah in 1977, 'Kasr Al-Khawatir' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri) to underscore its heartfelt plea."
  },
  "Tala' Al-Badr Alayna (Folk / Hijazi)": {
    lyricist: "Traditional Hijazi & Devotional Verse (تراث حجازي)",
    form: "Solo Oud Taqsim & Hijazi Mawwal (تقاسيم عود وموال حجازي)",
    backstory: "Recorded in 1972, this showcase highlights Talal Maddah's mastery of the Hijazi oud tradition, weaving devotional heritage and intricate improvisations across Maqam Hijaz Kar."
  },
  "Qassat Ghram": {
    lyricist: "Talal Maddah / Khaliji Lyricist (طلال مداح)",
    form: "Late-Career Romantic Classic (أغنية طربية)",
    backstory: "Composed and recorded in 1983, 'Qassat Ghram' reflects Talal Maddah's mature artistry, delivering intimate storytelling with effortless warmth in Maqam Bayati."
  },
  "Al-Amaken": {
    lyricist: "Mansour Al-Shadi (منصور الشادي)",
    form: "Modern Khaliji Orchestral Tarab (أغنية خليجية طربية)",
    backstory: "Composed by Nasser Al-Saleh in 2005 on deeply evocative lyrics by Mansour Al-Shadi, 'Al-Amaken' became a defining modern masterpiece across the Arab world, pairing sweeping symphonic dynamics with Mohammed Abdu's soaring phrasing in Maqam Nahawand."
  },
  "Leilat Khamis": {
    lyricist: "Prince Khaled bin Yazid (الأمير خالد بن يزيد)",
    form: "Celebratory Khaliji Tarab Classic (أغنية احتفالية خليجية)",
    backstory: "Composed by Omar Kadres in 1986 on lyrics by Prince Khaled bin Yazid, 'Leilat Khamis' remains an iconic wedding and festive anthem across the Gulf, driven by joyful percussion and expressive intervals in Maqam Bayati on D."
  },
  "Rasa'el": {
    lyricist: "Prince Badr bin Abdulmohsen (الأمير بدر بن عبد المحسن)",
    form: "Poetic Orchestral Tarab (قصيدة غنائية)",
    backstory: "Recorded in Cairo in 1974 with full Egyptian orchestral accompaniment, this landmark collaboration between poet Prince Badr bin Abdulmohsen and composer-singer Mohammed Abdu brought modern Saudi poetic tarab to pan-Arab prominence in Maqam Bayati."
  },
  "Lana Allah": {
    lyricist: "Ibrahim Khafaji (إبراهيم خفاجي)",
    form: "Breakthrough Hijazi Classic (أغنية حجازية)",
    backstory: "Composed by Saudi musical pioneer Tariq Abdulhakim in 1967 on lyrics by Ibrahim Khafaji, 'Lana Allah' marked Mohammed Abdu's early breakthrough, showcasing his clear, resonant tenor in noble Maqam Rast on C."
  },
  "Ab'ad Kuntum": {
    lyricist: "Fayeq Abduljaleel (فائق عبد الجليل)",
    form: "Signature Khaliji Tarab Anthem (أغنية خليجية طربية)",
    backstory: "Composed by Mohammed Abdu in 1978 on lyrics by Kuwaiti poet Fayeq Abduljaleel, 'Ab'ad Kuntum' fuses traditional Khaliji rhythmic vitality with extended live concert improvisations in Maqam Bayati."
  },
  "Mozhela": {
    lyricist: "Prince Abdulrahman bin Musaed (الأمير عبد الرحمن بن مساعد)",
    form: "Contemporary Poetic Ballad (قصيدة عصرية)",
    backstory: "Composed by Sadiq Al-Shaer in 2002 on verses by Prince Abdulrahman bin Musaed, 'Mozhela' pairs sophisticated modern poetry with smooth, lyrical melodic contours in Maqam Kurd on D."
  },
  "Bint Al-Nour": {
    lyricist: "Prince Abdulrahman bin Musaed (الأمير عبد الرحمن بن مساعد)",
    form: "Samri-Inflected Khaliji Classic (سامري خليجي)",
    backstory: "Composed by Nasser Al-Saleh in 2000, 'Bint Al-Nour' blends traditional Najdi Samri rhythmic grace with luminous orchestral writing in Maqam Rast."
  },
  "Ayouh": {
    lyricist: "Prince Khaled Al-Faisal (الأمير خالد الفيصل)",
    form: "Live Concert Call-and-Response (أغنية مسرحية تفاعلية)",
    backstory: "Composed by Mohammed Abdu in 1984 on lyrics by Prince Khaled Al-Faisal, 'Ayouh' is celebrated for its spirited live audience interaction and dramatic phrasing in Maqam Hijaz on D."
  },
  "Fawq Ham Al-Suhub": {
    lyricist: "Prince Badr bin Abdulmohsen (الأمير بدر بن عبد المحسن)",
    form: "Saudi National Anthem (نشيد وطني سعودي)",
    backstory: "Composed by Mohammed Abdu in 1989 on stirring verses by Prince Badr bin Abdulmohsen, 'Fawq Ham Al-Suhub' ('Above the Peaks of the Clouds') stands as an iconic Saudi patriotic anthem in bright, majestic Maqam Ajam."
  },
  "Sawtak Yunadini": {
    lyricist: "Prince Badr bin Abdulmohsen (الأمير بدر بن عبد المحسن)",
    form: "Poetic Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Mohammed Abdu in 1979 on lyrics by Prince Badr bin Abdulmohsen, 'Sawtak Yunadini' explores tender romantic longing through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Ma'ad Badri": {
    lyricist: "Prince Khaled Al-Faisal (الأمير خالد الفيصل)",
    form: "Khaliji Orchestral Classic (أغنية خليجية أوركسترالية)",
    backstory: "Composed by Dr. Abdulrab Idris in 1995 on verses by Prince Khaled Al-Faisal, 'Ma'ad Badri' balances poetic dignity and reflective melancholy over minor-toned Maqam Nahawand on D."
  },
  "Ya Mustajeb Lil-Da'i": {
    lyricist: "Traditional Hijazi Verse (تراث حجازي)",
    form: "Traditional Hijazi Danah (دانة حجازية)",
    backstory: "Recorded in 1976, Mohammed Abdu's rendition of 'Ya Mustajeb Lil-Da'i' preserves the classical Meccan and Jeddawi 'Danah' tradition, anchored on the luminous E half-flat scale of Maqam Sikah."
  },
  "Ana Al-Mawlou' Biha": {
    lyricist: "Prince Khaled Al-Faisal (الأمير خالد الفيصل)",
    form: "Lyrical Khaliji Tarab (أغنية طربية)",
    backstory: "Composed by Mohammed Abdu in 1982 on lyrics by Prince Khaled Al-Faisal, 'Ana Al-Mawlou' Biha' highlights subtle vocal ornamentations over the E half-flat intervals of Maqam Huzam."
  },
  "Ehtaj Laha": {
    lyricist: "Prince Abdulrahman bin Musaed (الأمير عبد الرحمن بن مساعد)",
    form: "Expressive Contemporary Tarab (أغنية طربية معاصرة)",
    backstory: "Composed by Mohammed Abdu in 1998, 'Ehtaj Laha' underscores emotional vulnerability by pairing a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Kull Ma Nasnas": {
    lyricist: "Prince Khaled Al-Faisal (الأمير خالد الفيصل)",
    form: "Traditional Najdi Samri (سامري نجدي)",
    backstory: "Composed by Mohammed Abdu in 1988 on lyrics by Prince Khaled Al-Faisal, 'Kull Ma Nasnas' captures the breezy desert spirit of Najdi Samri music in warm, inviting Maqam Bayati."
  },
  "Fog El Nakhal": {
    lyricist: "Traditional Iraqi Folk / Mulla Othman Al-Mawsili (تراث عراقي)",
    form: "Baghdadi Pasta & Classical Song (بستة بغدادية)",
    backstory: "Recorded in 1958, Nathem Al-Ghazali's iconic interpretation of 'Fog El Nakhal' ('Above the Palm Trees') carried Baghdad's 'Pasta' tradition across the entire Arab world, pairing buoyant rhythms with crisp augmented-second intervals in Maqam Hijaz on D."
  },
  "Tal'a Min Beit Abuha": {
    lyricist: "Traditional Iraqi Folk Verse (تراث عراقي)",
    form: "Baghdadi Pasta & Folk Classic (بستة بغدادية)",
    backstory: "Recorded in 1959, this beloved Iraqi folk-classical song tells the story of a bride leaving her father's house, illuminated by Nathem Al-Ghazali's warm, radiant phrasing in Maqam Rast on C."
  },
  "Ayerouni Bi Shaib": {
    lyricist: "Classical Arabic Verse (شعر فصيح تراثي)",
    form: "Iraqi Maqam Ibrahimi & Zuhayri (مقام إبراهيمي وزهيري)",
    backstory: "Performed in 1960 over delicate Iraqi Chalghi Baghdadi accompaniment of santur and joza, 'Ayerouni Bi Shaib' showcases Nathem Al-Ghazali's dignified mastery of classical Maqam Bayati."
  },
  "Qul Lil-Maliha": {
    lyricist: "Rabi'a ibn Amir Al-Darimi (مسكين الدارمي)",
    form: "Classical Qasida & Iraqi Maqam (قصيدة ومقام عراقي)",
    backstory: "Setting the famous Umayyad-era verses of Miskin Al-Darimi ('Say to the beauty in the black veil'), Nathem Al-Ghazali's 1961 recording elevates classical poetry through soaring vocal embellishments in Maqam Hijaz."
  },
  "Ya Umm El Oyoun El Soud": {
    lyricist: "Jubran Al-Khuri / Iraqi Verse (جبران الخوري)",
    form: "Baghdadi Romantic Classic (أغنية بغدادية)",
    backstory: "Composed by Iraqi master Nouri Al-Qazzaz in 1960, 'Ya Umm El Oyoun El Soud' blends Cairene-inspired orchestral polish with Nathem Al-Ghazali's velvety Baghdadi phrasing in Maqam Bayati."
  },
  "Marrou Alayya El Helween": {
    lyricist: "Lebanese Folk / Tawfiq Barakat (تراث لبناني)",
    form: "Levantine-Iraqi Concert Crossover (أغنية طربية)",
    backstory: "Recorded during Nathem Al-Ghazali's triumphant 1962 concert tour in Beirut, this spirited rendition of Wadih El Safi's classic celebrates deep musical kinship between Baghdad and Lebanon in Maqam Rast."
  },
  "Ahibbak Wa Ahib Kul Man Yihibbak": {
    lyricist: "Traditional Iraqi Colloquial Verse (تراث عراقي)",
    form: "Iraqi Maqam & Pasta (مقام وبستة عراقية)",
    backstory: "Recorded in 1957, 'Ahibbak Wa Ahib Kul Man Yihibbak' ('I love you and I love everyone who loves you') exemplifies quintessential Baghdadi vocal pathos across the poignant microtonal intervals of Maqam Saba."
  },
  "Hasibtu Wa Ashwaqi": {
    lyricist: "Al-Mu'tamid ibn Abbad / Classical Verse (شعر فصيح)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Recorded in 1959, this contemplative classical ode highlights Nathem Al-Ghazali's refined diction and melancholic dynamic control in minor-toned Maqam Nahawand."
  },
  "Samra Min Qawm Isa": {
    lyricist: "Classical Arabic Verse (شعر فصيح تراثي)",
    form: "Iraqi Maqam Segah / Huzam (مقام سيكاه وهزام)",
    backstory: "Performed in 1961, 'Samra Min Qawm Isa' demonstrates Nathem Al-Ghazali's effortless command of traditional Iraqi Maqam Segah and Huzam over luminous E half-flat intervals."
  },
  "Ya Bent El Chalabiyya": {
    lyricist: "Traditional Mesopotamian & Levantine Verse (تراث مشرقي)",
    form: "Lively Regional Folk-Tarab (أغنية تراثية)",
    backstory: "Recorded in 1962, Nathem Al-Ghazali's energetic interpretation of 'Ya Bent El Chalabiyya' highlights the shared Ottoman-Mesopotamian roots of the song in bright Maqam Nahawand on D."
  },
  "Khayin": {
    lyricist: "Traditional Iraqi Colloquial Verse (تراث عراقي)",
    form: "Baghdadi Tarab Ballad (أغنية بغدادية)",
    backstory: "Recorded in 1958, 'Khayin' pairs heartfelt Baghdadi storytelling with smooth, expressive phrasing across Maqam Kurd on D."
  },
  "Mayhana Mayhana": {
    lyricist: "Traditional Iraqi Folk Verse (تراث عراقي)",
    form: "Mesopotamian Folk Song (أغنية فولكلورية عراقية)",
    backstory: "Recorded in 1956, 'Mayhana Mayhana' preserves one of Iraq's oldest folk melodies, anchored on the expressive E half-flat tonic of Maqam Sikah."
  },
  "Asmar Ya Abu El Oyoun El Wisa'": {
    lyricist: "Traditional Baghdadi Verse (تراث بغدادي)",
    form: "Baghdadi Pasta (بستة بغدادية)",
    backstory: "Recorded in 1960, this lively Baghdadi staple blends a warm lower Bayati tetrachord on D with dramatic Hijaz on G (known in Iraq and the Levant as Bayati Shuri or Qarjighar)."
  },
  "Wein Ya Qalbi": {
    lyricist: "Lebanese / Iraqi Lyricist (سليم الحلو)",
    form: "Classical Tarab Song (أغنية طربية)",
    backstory: "Composed by Lebanese musicologist and composer Salim Al-Helou in 1961, 'Wein Ya Qalbi' showcases Nathem Al-Ghazali's bright, lyrical resonance in Maqam Ajam."
  },
  "Arak Asiyya Al-Dam'i": {
    lyricist: "Abu Firas al-Hamdani (أبو فراس الحمداني)",
    form: "Classical Qasida & Iraqi Maqam (قصيدة ومقام عراقي)",
    backstory: "Recorded in 1962, Nathem Al-Ghazali's rendition of 10th-century poet Abu Firas al-Hamdani's celebrated ode ('I see you holding back your tears') stands as a towering achievement in classical Arabic singing, anchored in dramatic Maqam Hijaz Kar."
  },
  "Ana Wa Laila": {
    lyricist: "Hassan Al-Marwani (حسن المرواني)",
    form: "Symphonic Modern Qasida (قصيدة سيمفونية)",
    backstory: "Composed and sung by Kazem Al Saher in 1998 on Iraqi poet Hassan Al-Marwani's anguished university-era poem, 'Ana Wa Laila' became an international phenomenon—even ranking among the top songs worldwide in a BBC poll—driven by sweeping symphonic dynamics in Maqam Nahawand."
  },
  "Zidini Ishqan": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Released in 1996, 'Zidini Ishqan' ('Grant Me More Love') exemplifies the iconic partnership between Syrian poet Nizar Qabbani and Kazem Al Saher, building from an intimate acoustic opening into a soaring orchestral climax in Maqam Kurd."
  },
  "Ha Habibi": {
    lyricist: "Karim Al-Iraqi (كريم العراقي)",
    form: "Iraqi-Arabic Tarab Ballad (أغنية عراقية عربية)",
    backstory: "Written by Kazem Al Saher's longtime creative partner Karim Al-Iraqi in 1996, 'Ha Habibi' pairs tender, conversational Baghdadi warmth with lush modern string arrangements in Maqam Bayati on D."
  },
  "Qouli Ohibbouka": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Modern Poetic Qasida (قصيدة مغناة)",
    backstory: "Set to Nizar Qabbani's playful, charming verses in 1999, 'Qouli Ohibbouka' ('Say I Love You') showcases Kazem Al Saher's rhythmic vitality and theatrical flair in bright Maqam Nahawand on D."
  },
  "Madrasat Al-Hubb": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Long-Form Poetic Suite (قصيدة طويلة)",
    backstory: "Released in 1997, 'Madrasat Al-Hubb' ('The School of Love') opens with an iconic solo Spanish guitar prelude before unfolding into a grand, multi-section orchestral tribute to Nizar Qabbani's verse in noble Maqam Rast on C."
  },
  "Inni Khayyartuki": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Landmark Classical Qasida (قصيدة فصحى)",
    backstory: "Released in 1994, 'Inni Khayyartuki Fakhtari' ('I Have Given You the Choice, So Choose') marked the watershed collaboration with Nizar Qabbani that earned Kazem Al Saher the title 'Qaysar Al-Oughniya Al-Arabiya', anchored in commanding Maqam Kurd."
  },
  "Sallamtak Bi Yad Allah": {
    lyricist: "Aziz Al-Rassam (عزيز الرسام)",
    form: "Iraqi Tarab & Jurjina Classic (أغنية عراقية تراثية)",
    backstory: "Composed by Kazem Al Saher in 1993 on lyrics by Aziz Al-Rassam, 'Sallamtak Bi Yad Allah' propelled him across the Arab world by pairing Iraq's signature 10/8 Jurjina rhythm with heartfelt phrasing in Maqam Bayati."
  },
  "El-Mustabidda": {
    lyricist: "Karim Al-Iraqi (كريم العراقي)",
    form: "Theatrical Dramatic Song (أغنية درامية)",
    backstory: "Written by Karim Al-Iraqi in 2001, 'El-Mustabidda' ('The Tyrant') stages a passionate romantic confrontation propelled by bold brass, flamenco-tinged percussion, and fiery intervals in Maqam Hijaz on D."
  },
  "Ashhadu An La Imra'a": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Grand Orchestral Qasida (قصيدة أوركسترالية)",
    backstory: "Released in 2000 on Nizar Qabbani's celebrated ode ('I Bear Witness That No Woman...'), this sweeping composition weaves intricate string countermelodies and dramatic vocal ascents in Maqam Nahawand."
  },
  "Hal Indaki Shakk": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Joyous Poetic Qasida (قصيدة غنائية)",
    backstory: "Composed in 2003 on Nizar Qabbani's exuberant verses ('Do You Have Any Doubt?'), this radiant love song highlights Kazem Al Saher's buoyant vocal agility over bright Maqam Rast intervals."
  },
  "Ahebbini Bila Uqad": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Waltz-Inflected Qasida (قصيدة إيقاعية)",
    backstory: "Released in 2004, 'Ahebbini Bila Uqad' ('Love Me Without Complexes') pairs Qabbani's liberating romantic manifesto with a graceful, sunlit waltz orchestration in Maqam Ajam."
  },
  "La Ya Sadiqi": {
    lyricist: "Aziz Al-Rassam (عزيز الرسام)",
    form: "Early Baghdadi Tarab Epic (أغنية بغدادية طويلة)",
    backstory: "Recorded in 1990 during Kazem Al Saher's formative years in Baghdad, 'La Ya Sadiqi' ('No, My Friend') stands as an early tour de force of Iraqi vocal pathos, exploring the deep microtonal nuances of Maqam Saba."
  },
  "Baghdad La Tata'allami": {
    lyricist: "Farouq Jweideh (فاروق جويدة)",
    form: "Patriotic & Elegiac Qasida (قصيدة وطنية)",
    backstory: "Composed in 2003 on poignant verses by Egyptian poet Farouq Jweideh, 'Baghdad La Tata'allami' ('Baghdad, Do Not Suffer') channels sorrow and resilience for Iraq's capital over the luminous E half-flat scale of Maqam Huzam."
  },
  "Eid Wa Hob": {
    lyricist: "Karim Al-Iraqi (كريم العراقي)",
    form: "Celebratory Romantic Song (أغنية احتفالية)",
    backstory: "Written by Karim Al-Iraqi in 2001, 'Eid Wa Hob' celebrates renewal and affection with bright orchestral fanfares and uplifting phrasing in Maqam Ajam."
  },
  "Kull Ma Takbar Tahla": {
    lyricist: "Karim Al-Iraqi (كريم العراقي)",
    form: "Iraqi Folk-Pop Classic (أغنية عراقية معاصرة)",
    backstory: "Released in 2002 on lyrics by Karim Al-Iraqi, 'Kull Ma Takbar Tahla' ('The Older You Grow, the Sweeter You Become') blends infectious Iraqi folk rhythms with warm, celebratory phrasing in Maqam Bayati."
  },
  "Mini Ana": {
    lyricist: "Kazem Al Saher (كاظم الساهر)",
    form: "Modern Iraqi-Levantine Crossover (أغنية عصرية)",
    backstory: "Written and composed by Kazem Al Saher in 2016 ('Mali Khalq'), this breezy, conversational hit pairs modern acoustic production with smooth, effortless phrasing in Maqam Kurd."
  },
  "Al-Mahkama (with Asma Lmnawar)": {
    lyricist: "Karim Al-Iraqi (كريم العراقي)",
    form: "Theatrical Vocal Duet (دويتو درامي)",
    backstory: "Composed by Kazem Al Saher in 2009 on lyrics by Karim Al-Iraqi, 'Al-Mahkama' ('The Courtroom') unites him with Moroccan powerhouse vocalist Asma Lmnawar in a dramatic courtroom dialogue set in Maqam Nahawand."
  },
  "Tathakkar": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Released in 1998 on Nizar Qabbani's evocative poem ('Remember'), 'Tathakkar' highlights Kazem Al Saher's dramatic dynamic range and symmetrical melodic turns in Maqam Hijaz Kar."
  },
  "Dil'a Al-Nisa'": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Playful Classical Qasida (قصيدة غنائية)",
    backstory: "Composed in 2009 on Nizar Qabbani's witty verses celebrating feminine charm, 'Dil'a Al-Nisa'' pairs lively traditional percussion with authentic quarter-tone intervals in Maqam Sikah."
  },
  "Ya Sayyidati": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Expressive Poetic Qasida (قصيدة فصحى)",
    backstory: "Released in 1997 on verses by Nizar Qabbani, 'Ya Sayyidati' ('My Lady') underscores emotional devotion by pairing a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Kalimat": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Symphonic Modern Qasida (قصيدة سيمفونية)",
    backstory: "Composed by Ihsan Al Mounzer in 1991 on Nizar Qabbani's iconic verses, 'Kalimat' ('Words') became Majida El Roumi's signature pan-Arab masterpiece, uniting operatic soprano ascents with sweeping orchestral writing in Maqam Nahawand."
  },
  "Ammihlamni": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Breakthrough Lebanese Classic (أغنية لبنانية)",
    backstory: "Composed by Nour El Mallah in 1975 shortly after Majida El Roumi's breakthrough on 'Studio El Fan', 'Ammihlamni' ('Am Yis'alouni Alayk El Nas') introduced her crystalline, lyrical soprano in warm Maqam Bayati on D."
  },
  "Beirut Set El Donia": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Patriotic & Elegiac Qasida (قصيدة وطنية)",
    backstory: "Composed by Egyptian maestro Jamal Salameh in 1991 on Nizar Qabbani's poignant ode to Beirut ('Ya Set El Donia Ya Beirut'), this monumental anthem pairs dramatic symphonic brass with emotional phrasing in Maqam Nahawand on D."
  },
  "Koun Sadiqi": {
    lyricist: "Suad Al-Sabah (سعاد الصباح)",
    form: "Poetic Qasida (قصيدة فصحى)",
    backstory: "Composed by Abdou Mounzer in 1991 on verses by Kuwaiti poet Dr. Suad Al-Sabah, 'Koun Sadiqi' ('Be My Friend') frames an intimate plea for intellectual and emotional companionship in smooth Maqam Kurd."
  },
  "Ahebbaka Jiddan": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Modern Romantic Qasida (قصيدة عاطفية)",
    backstory: "Composed by Marwan Khoury in 2006 on Nizar Qabbani's passionate verses, 'Ahebbaka Jiddan' ('I Love You Deeply') bridges contemporary Lebanese balladry with sweeping orchestral climaxes in Maqam Kurd."
  },
  "Ya Saken Afkari": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Lyrical Lebanese Tarab (أغنية طربية)",
    backstory: "Composed by Ihsan Al Mounzer in 1988, 'Ya Saken Afkari' showcases Majida El Roumi's soaring upper register and poised breath control over bright, balanced intervals in Maqam Rast on C."
  },
  "Itazalt El Gharam": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Dramatic Lebanese Tarab (أغنية طربية معاصرة)",
    backstory: "Composed by Melhem Barakat in 2006 on lyrics by Nizar Francis, 'Itazalt El Gharam' ('I Retired from Love') fuses dynamic Lebanese folk-tarab energy with theatrical vocal phrasing in Maqam Bayati."
  },
  "Ana Am Behlam": {
    lyricist: "Ziad Rahbani (زياد الرحباني)",
    form: "Jazz-Inflected Orchestral Ballad (أغنية أوركسترالية)",
    backstory: "Written, composed, and arranged by Ziad Rahbani in 1982, 'Ana Am Behlam' ('I Am Dreaming') pairs rich chamber-jazz harmonic progressions with Majida El Roumi's expressive delivery in Maqam Nahawand."
  },
  "Khoudni Habibi": {
    lyricist: "Henri Zoghaib (هنري زغيب)",
    form: "Pastoral Romantic Song (أغنية عاطفية)",
    backstory: "Composed in 1977 by her father, renowned Lebanese musician Halim El Roumi, 'Khoudni Habibi' radiates youthful optimism and classical clarity in bright Maqam Ajam."
  },
  "Mata Ya'ti Al-Masaa": {
    lyricist: "Mahmoud Darwish / Talal Maddah (محمود درويش)",
    form: "Poetic Evening Qasida (قصيدة غنائية)",
    backstory: "Recorded in 1994 with orchestral arrangement by Jamal Salameh, 'Mata Ya'ti Al-Masaa' captures twilight longing over the luminous E half-flat scale of Maqam Huzam."
  },
  "Ma'a Jarida": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Theatrical Narrative Qasida (قصيدة درامية)",
    backstory: "Composed by Jamal Salameh in 1994 on Nizar Qabbani's vivid storytelling poem ('With a Newspaper'), 'Ma'a Jarida' unfolds like a dramatic operatic scene driven by shifting dynamics in Maqam Nahawand."
  },
  "Tawq Al-Yasmin": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Damascene Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Kazem Al Saher in 1998 on Nizar Qabbani's evocative poem of Damascus ('Jasmine Necklace'), this celebrated collaboration unites two icons of modern Arabic song in noble Maqam Rast."
  },
  "Law Yom": {
    lyricist: "Tawfiq Barakat (توفيق بركات)",
    form: "Lebanese Tarab Classic (أغنية طربية)",
    backstory: "Composed by Ihsan Al Mounzer in 1990, 'Law Yom' ('Law Yom Ahad') highlights Majida El Roumi's dramatic control and expressive transitions across Maqam Hijaz on D."
  },
  "Eih Elly Beyehsal": {
    lyricist: "Omar Batisha (عمر بطيشة)",
    form: "Egyptian-Lebanese Tarab Crossover (أغنية طربية)",
    backstory: "Composed by Egyptian hitmaker Salah El Sharnoubi in 1998 on lyrics by Omar Batisha, 'Eih Elly Beyehsal' pairs lively Cairene rhythmic pulse with agile phrasing in Maqam Bayati."
  },
  "Sa'alouni El Nas (Mawal & Song)": {
    lyricist: "Suad Al-Sabah (سعاد الصباح)",
    form: "Poetic Summer Ode (قصيدة غنائية)",
    backstory: "Composed by Ihsan Al Mounzer in 1991 on verses by Dr. Suad Al-Sabah ('Aynaka Layalin Sayfiyya'), this luminous piece celebrates summer nights in radiant Maqam Ajam."
  },
  "Sayyidi Al-Ra'is": {
    lyricist: "Habib Younes (حبيب يونس)",
    form: "Humanitarian & Civic Anthem (قصيدة إنسانية)",
    backstory: "Composed by Joseph Khalife in 1996 on lyrics by Habib Younes, 'Sayyidi Al-Ra'is' ('Mr. President') channels conscience and compassion through the poignant microtonal intervals of Maqam Saba."
  },
  "La Taghdabi": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Classical Coloratura Qasida (قصيدة فصحى)",
    backstory: "Composed by Syrian musicologist and composer Saadallah Agha Al-Qalaa in 1998 on Nizar Qabbani's poem ('Do Not Be Angry'), 'La Taghdabi' showcases Majida El Roumi's operatic agility across symmetrical Maqam Hijaz Kar."
  },
  "Al-Qalb Al-Maftouh": {
    lyricist: "Ziad Rahbani (زياد الرحباني)",
    form: "Chamber-Orchestral Song (أغنية أوركسترالية)",
    backstory: "Written and arranged by Ziad Rahbani in 1982, 'Al-Qalb Al-Maftouh' ('The Open Heart') blends sophisticated modern counterpoint with authentic quarter-tone intervals in Maqam Sikah."
  },
  "Nashid Al-Hubb": {
    lyricist: "Majida El Roumi (ماجدة الرومي)",
    form: "Symphonic Romantic Anthem (نشيد الحب)",
    backstory: "Written by Majida El Roumi and arranged by Jean-Marie Riachi in 2012, 'Nashid Al-Hubb' ('Hymn of Love') pairs sweeping symphonic production with warm, lyrical phrasing in Maqam Kurd on D."
  },
  "Qalbi Ma'ak (Live Baalbek)": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Live Baalbek Festival Performance (حفلة بعلبك الحية)",
    backstory: "Composed by Ihsan Al Mounzer ('Muftaraq Al-Turuq', 1991), this dramatic concert showcase combines a lower Bayati tetrachord on D with Hijaz on G (Bayati Shuri) to heighten its emotional crossroads theme."
  },
  "Ala Babi Waqef Qamarein": {
    lyricist: "Chafic El-Maghribi (شفيق المغربي)",
    form: "Lebanese Tarab-Pop Masterpiece (أغنية طربية لبنانية)",
    backstory: "Composed and sung by Melhem Barakat in 1984 on lyrics by Chafic El-Maghribi, 'Ala Babi Waqef Qamarein' became his signature anthem across the Arab world, fusing infectious Lebanese rhythmic vitality with soaring vocal phrasing in Maqam Bayati."
  },
  "Abouha Radi": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Upbeat Lebanese Classic (أغنية لبنانية استعراضية)",
    backstory: "Composed by Melhem Barakat in 1981 on witty lyrics by Maroun Karam, 'Abouha Radi' radiates celebratory wedding-square energy and bright, crisp intervals in Maqam Rast on C."
  },
  "Hamama Bayda": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Orchestral Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Melhem Barakat in 1986, 'Hamama Bayda' ('White Dove') showcases his signature blend of classical Arabic tarab ornamentations and sweeping symphonic strings in Maqam Nahawand."
  },
  "Ya Hobbi Elly Ghab": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Dramatic Tarab Ballad (أغنية طربية)",
    backstory: "Released in 1995 on lyrics by his longtime creative partner Nizar Francis, 'Ya Hobbi Elly Ghab' puts Melhem Barakat's commanding vocal power and sustained upper-register climaxes on full display in Maqam Kurd."
  },
  "Wahdi Ana": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Theatrical Dramatic Monologue (مونولوج غنائي)",
    backstory: "Composed by Melhem Barakat in 1988, 'Wahdi Ana' ('All Alone') unfolds like an operatic monologue of solitude and pride over minor-toned Maqam Nahawand on D."
  },
  "Kabboush El Tout": {
    lyricist: "Michel Tohmé (ميشال طعمة)",
    form: "Lebanese Mountain Folk-Tarab (أغنية جبلية)",
    backstory: "Composed by Melhem Barakat in 1983 on lyrics by Michel Tohmé, 'Kabboush El Tout' ('Mulberry Cluster') celebrates Lebanese rural life with earthy mountain rhythms in Maqam Bayati."
  },
  "La Tehzi Ya Nawaris": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Coastal Poetic Ballad (أغنية عاطفية)",
    backstory: "Composed by Melhem Barakat in 1989, 'La Tehzi Ya Nawaris' ('Do Not Grieve, O Seagulls') pairs poetic seaside imagery with the sweet E half-flat intervals of Maqam Huzam."
  },
  "Mawal Ya Leil (Al-Rabi')": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Romantic Tarab Classic (أغنية طربية)",
    backstory: "Composed by Melhem Barakat in 1998 ('Ta'a Nensa'), this sweeping romantic favorite blends effortless vocal agility with smooth, lyrical string writing in Maqam Kurd."
  },
  "Amaren": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Celebratory Lebanese Hit (أغنية احتفالية)",
    backstory: "Composed by Melhem Barakat in 1992, 'Amaren' ('Two Moons') overflows with bright orchestral brass, lively dabke pulse, and joyous phrasing in Maqam Ajam."
  },
  "Sawt El Hada": {
    lyricist: "Traditional Lebanese / Maroun Karam (تراث لبناني)",
    form: "Lebanese Mountaineer Call-and-Response (حداء جبلي)",
    backstory: "Recorded in 1980, 'Sawt El Hada' channels the traditional 'Hada' mountain vocal call of Lebanon's highlands into a rousing choral and orchestral showcase in noble Maqam Rast."
  },
  "Farah El Nas": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Festival Celebration Song (أغنية مهرجانات)",
    backstory: "Composed by Melhem Barakat in 1994, 'Farah El Nas' ('The Joy of the People') became a staple of his live summer festival concerts, driven by upbeat rhythms in Maqam Ajam."
  },
  "Ma Fi Ward": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Expressive Tarab Composition (أغنية طربية)",
    backstory: "Composed by Melhem Barakat in 1991, 'Ma Fi Ward' ('There Are No Roses') highlights his dramatic dynamic shifts and expressive augmented-second transitions in Maqam Hijaz on D."
  },
  "Baddak Million Sana": {
    lyricist: "Chafic El-Maghribi (شفيق المغربي)",
    form: "High-Energy Lebanese Classic (أغنية لبنانية إيقاعية)",
    backstory: "Composed by Melhem Barakat in 1987, 'Baddak Million Sana' ('You Need a Million Years') combines witty, defiant lyrics with crisp, high-spirited rhythmic drive in Maqam Bayati."
  },
  "Al-Ghorba Sa'ba": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Exile & Nostalgia Lament (أغنية غربة وحنين)",
    backstory: "Composed by Melhem Barakat in 1990 during the height of Lebanese emigration, 'Al-Ghorba Sa'ba' ('Exile Is Hard') captures deep homesickness through the poignant microtonal intervals of Maqam Saba."
  },
  "Habibi Enta": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Modern Orchestral Romance (أغنية عاطفية معاصرة)",
    backstory: "Released in 2002 on lyrics by Nizar Francis, 'Habibi Enta' pairs lush symphonic string arrangements with Melhem Barakat's mature, impassioned delivery in Maqam Nahawand."
  },
  "Ya Samra Ya Tamr Hindi": {
    lyricist: "Traditional / Michel Tohmé (ميشال طعمة)",
    form: "Playful Levantine Folk-Tarab (أغنية شعبية طربية)",
    backstory: "Recorded in 1982, this lively Levantine classic showcases Melhem Barakat's charismatic humor and rhythmic precision over authentic quarter-tone intervals in Maqam Sikah."
  },
  "Lawla El Hawa": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Classical Tarab Showcase (أغنية طربية أصيلة)",
    backstory: "Composed by Melhem Barakat in 1985, 'Lawla El Hawa' highlights his mastery of classical Arabic vocal ornamentations and takht improvisation in Maqam Rast."
  },
  "Zaman El Hob": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Dramatic Orchestral Piece (أغنية طربية)",
    backstory: "Composed by Melhem Barakat in 1996 ('Ahla Oyoun'), this theatrical showcase pairs sweeping orchestral passages with symmetrical cadences in Maqam Hijaz Kar."
  },
  "Shouq": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Expressive Lebanese Tarab (أغنية طربية)",
    backstory: "Composed by Melhem Barakat in 1984 ('Shoubbak Habibi'), this expressive piece combines a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "A'tini Nay (Rahbani Theater)": {
    lyricist: "Gibran Khalil Gibran / Rahbani Brothers (جبران خليل جبران)",
    form: "Rahbani Musical Theater Showcase (مسرح الرحابنة)",
    backstory: "Performed during Melhem Barakat's formative years as a leading soloist in the Rahbani Brothers' musical theater productions in the 1970s, highlighting his pure classical diction in Maqam Bayati."
  },
  "El-Hawa Sultan": {
    lyricist: "George Yazbeck / Elias Nasser (إلياس ناصر)",
    form: "Breakthrough Levantine Tarab Classic (أغنية طربية)",
    backstory: "Composed by George Yazbeck in 1984, 'El-Hawa Sultan' ('Love Is Sovereign') launched George Wassouf to pan-Arab superstardom and bestowed upon him the enduring title 'Sultan El-Tarab', anchored in deeply soulful Maqam Bayati on D."
  },
  "Kalam El Nas": {
    lyricist: "Ahmed Sheta (أحمد شتا)",
    form: "1990s Tarab Revival Masterpiece (أغنية طربية معاصرة)",
    backstory: "Composed by Salah El Sharnoubi in 1994 on lyrics by Ahmed Sheta, 'Kalam El Nas' ('People's Gossip') became a defining 1990s phenomenon across the Arab world, pairing sweeping orchestral strings with Wassouf's gravelly, impassioned phrasing in Maqam Nahawand."
  },
  "Rouhi Ya Nesmah": {
    lyricist: "Tawfiq Barakat / Shaker El Mougi (توفيق بركات)",
    form: "Classical Levantine-Egyptian Tarab (أغنية طربية)",
    backstory: "Composed by Shaker El Mougi in 1986, 'Rouhi Ya Nesmah' ('Go, O Gentle Breeze') showcases George Wassouf's effortless vocal agility and warm quarter-tone inflections in Maqam Rast on C."
  },
  "Leil El Ashiqin": {
    lyricist: "Ahmed Sheta (أحمد شتا)",
    form: "Long-Form Concert Tarab Epic (أغنية طويلة)",
    backstory: "Composed by Shaker El Mougi in 1996 on lyrics by Ahmed Sheta, 'Leil El Ashiqin' ('Night of Lovers') unfolds as a nocturnal concert masterpiece built on smooth, expressive phrases in Maqam Kurd on D."
  },
  "Tabib Garrah": {
    lyricist: "Mustafa Kamel (مصطفى كامل)",
    form: "Dramatic Concert Anthem (أغنية درامية)",
    backstory: "Composed by Shaker El Mougi in 1998 on lyrics by Mustafa Kamel, 'Tabib Garrah' ('Surgeon Doctor') opens with bold orchestral statements and impassioned vocal declamation in Maqam Nahawand on D."
  },
  "Helf El Qamar": {
    lyricist: "Nour El Mallah / Maroun Karam (مارون كرم)",
    form: "Early Lebanese Tarab Classic (أغنية لبنانية طربية)",
    backstory: "Composed by Nour El Mallah in 1983 during George Wassouf's formative Beirut years, 'Helf El Qamar' ('The Moon Swore') highlights his crystalline youthful tenor and classical ornamentations in Maqam Bayati."
  },
  "Sabir W Radi": {
    lyricist: "Ahmed Sheta (أحمد شتا)",
    form: "Poetic Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Shaker El Mougi in 1992 on lyrics by Ahmed Sheta, 'Sabir W Radi' ('Patient and Content') channels quiet stoicism and heartbreak through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Salaf W Dein": {
    lyricist: "Nabil Khalaf (نبيل خلف)",
    form: "Philosophical Modern Tarab (أغنية عصرية طربية)",
    backstory: "Composed by Amjad Al-Atafi in 2003 on lyrics by Nabil Khalaf, 'Salaf W Dein' ('What Goes Around Comes Around') reflects on fate and life's lessons over expressive melodic lines in Maqam Kurd on D."
  },
  "Ana Asif": {
    lyricist: "Mustafa Kamel (مصطفى كامل)",
    form: "Emotional Apology Ballad (أغنية عاطفية)",
    backstory: "Composed by Shaker El Mougi in 1999 on lyrics by Mustafa Kamel, 'Ana Asif' ('I Am Sorry') pairs dramatic string swells with George Wassouf's raw, vulnerable vocal delivery in Maqam Nahawand."
  },
  "Khassamt El Noum": {
    lyricist: "Fawzi Ibrahim / Ziad Boutros (فوزي إبراهيم)",
    form: "Tarab Lament (أغنية طربية)",
    backstory: "Composed by Ziad Boutros in 2006 ('Khasirt Kull El Nas'), this deeply affecting ballad showcases Wassouf's mature expressive gravity over the luminous E half-flat scale of Maqam Huzam."
  },
  "Law Naweit": {
    lyricist: "Elias Nasser (إلياس ناصر)",
    form: "Classical Levantine Tarab (أغنية طربية)",
    backstory: "Composed by George Yazbeck in 1985 on lyrics by Elias Nasser, 'Law Naweit' highlights Wassouf's agile vocal ornamentations and command of traditional quarter-tone phrasing in Maqam Rast."
  },
  "Ya Bayya'in El Hawa": {
    lyricist: "Nour El Mallah / Lebanese Verse (نور الملاح)",
    form: "Levantine Folk-Tarab Song (أغنية شعبية طربية)",
    backstory: "Composed by Nour El Mallah in 1984, 'Ya Bayya'in El Hawa' ('O Sellers of Love') blends lively Levantine rhythmic drive with classic tarab improvisations in Maqam Bayati."
  },
  "Basta'nak": {
    lyricist: "Ahmed Sheta (أحمد شتا)",
    form: "Dance-Tarab Classic (أغنية إيقاعية طربية)",
    backstory: "Composed by Salah El Sharnoubi in 1994 on lyrics by Ahmed Sheta, 'Basta'nak' ('I Am Waiting for You') pairs infectious dance percussion with vibrant augmented-second intervals in Maqam Hijaz on D."
  },
  "El-Hob El-Awwalani": {
    lyricist: "Ahmed Sheta (أحمد شتا)",
    form: "Nostalgic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Shaker El Mougi in 1996 on lyrics by Ahmed Sheta, 'El-Hob El-Awwalani' ('First Love') evokes tender nostalgia through warm, melodic phrasing in Maqam Ajam."
  },
  "Dol Mush Habayeb": {
    lyricist: "Mustafa Kamel (مصطفى كامل)",
    form: "Concert Mawwal & Tarab Showpiece (موال وأغنية طربية)",
    backstory: "Composed by Shaker El Mougi in 2000 on lyrics by Mustafa Kamel, 'Dol Mush Habayeb' ('These Are Not Beloveds') is celebrated in live concerts for its extended improvised mawwal in Maqam Nahawand."
  },
  "Gharib El-Ray": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Modern Lebanese-Arabic Tarab (أغنية عصرية)",
    backstory: "Composed by Tarek Abou Jaoude in 2004 on lyrics by Mounir Bou Assaf, 'Gharib El-Ray' pairs contemporary acoustic polish with smooth, lyrical phrasing in Maqam Kurd."
  },
  "Mawal Ya Leil (Live)": {
    lyricist: "Traditional Levantine Zajal & Verse (موال تراثي)",
    form: "Improvised Live Concert Mawwal (موال حي)",
    backstory: "Recorded live in 1988, this free-rhythm concert improvisation showcases George Wassouf's legendary vocal stamina and quarter-tone precision across Maqam Sikah."
  },
  "Zaman El-Aja'eb": {
    lyricist: "Mustafa Kamel (مصطفى كامل)",
    form: "Social-Philosophical Tarab Song (أغنية اجتماعية)",
    backstory: "Composed by Shaker El Mougi in 2001 on lyrics by Mustafa Kamel, 'Zaman El-Aja'eb' ('Age of Wonders') delivers biting social reflection over the dramatic, symmetrical intervals of Maqam Hijaz Kar."
  },
  "Bet'atebni Ala Kelma": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Expressive Contemporary Tarab (أغنية طربية معاصرة)",
    backstory: "Composed by Waleed Saad in 2008 on lyrics by Bahaa El-Din Mohammed, 'Bet'atebni Ala Kelma' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Farhat El-Umr (Live)": {
    lyricist: "Elias Nasser (إلياس ناصر)",
    form: "Live Celebratory Tarab Classic (أغنية طربية حية)",
    backstory: "Composed by George Yazbeck in 1987, this spirited live concert favorite radiates festive joy and authentic quarter-tone warmth in Maqam Rast on C."
  },
  "Zayy El Assal": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Egyptian-Lebanese Tarab Classic (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1968 on lyrics by Mohamed Hamza, 'Zayy El Assal' ('Like Honey') became one of Sabah's most beloved pan-Arab hits, pairing radiant Cairene orchestral warmth with joyous intervals in Maqam Rast on C."
  },
  "Sa'at Sa'at": {
    lyricist: "Abdel Rahman el-Abnudi (عبد الرحمن الأبنودي)",
    form: "Dramatic Orchestral Ballad (أغنية درامية)",
    backstory: "Composed by Egyptian maestro Jamal Salameh in 1981 on colloquial verses by poet Abdel Rahman el-Abnudi, 'Sa'at Sa'at' ('Sometimes') showcases Sabah's sustained vocal power and theatrical range in Maqam Nahawand."
  },
  "Yana Yana": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Dance-Tarab Classic (أغنية استعراضية)",
    backstory: "Composed by Baligh Hamdi in 1969 on lyrics by Morsi Gamil Aziz, 'Yana Yana' fuses infectious rhythmic vitality with playful vocal agility in vibrant Maqam Bayati on D."
  },
  "Allo Beirut": {
    lyricist: "Elias Rahbani (إلياس الرحباني)",
    form: "Nostalgic City Anthem (أغنية وطنية لبيروت)",
    backstory: "Written and composed by Elias Rahbani in 1974, 'Allo Beirut' became a cherished ode to Lebanon's capital, blending upbeat modern orchestration with bright, melodic phrasing in Maqam Ajam."
  },
  "Akhadou El Rih": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Baalbek Festival Theatrical Classic (أغنية مسرحية رحبانية)",
    backstory: "Composed by the Rahbani Brothers in 1962 for the Baalbeck International Festival, 'Akhadou El Rih' pairs poetic mountain imagery with sweeping, minor-toned lyricism in Maqam Nahawand on D."
  },
  "Ashiqah W Ghalbanah": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Golden-Era Cinema Hit (أغنية سينمائية)",
    backstory: "Composed by Baligh Hamdi in 1969 during Sabah's prolific Egyptian cinema era, 'Ashiqah W Ghalbanah' charms listeners with light-hearted romantic wit over smooth Maqam Kurd."
  },
  "Ta'la Tet'ammar Ya Dar": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Lebanese Village Celebration Anthem (أغنية قروية)",
    backstory: "Written by the Rahbani Brothers in 1964, 'Ta'la Tet'ammar Ya Dar' celebrates hospitality, rebuilding, and communal joy through authentic Levantine rhythms in Maqam Bayati."
  },
  "Habibati Ya Habousha": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Lebanese Folk-Tarab Classic (أغنية لبنانية)",
    backstory: "Composed by Philemon Wehbe in 1971 on lyrics by Maroun Karam, 'Habibati Ya Habousha' sparkles with Lebanese mountain humor and crisp quarter-tone intervals in Maqam Rast."
  },
  "Ya Dal'a Dal'a": {
    lyricist: "Tawfiq Barakat (توفيق بركات)",
    form: "Playful Tarab Showpiece (أغنية استعراضية)",
    backstory: "Composed by Farid Al Atrash in 1973, 'Ya Dal'a Dal'a' highlights Sabah's effervescent stage charisma and vocal agility across the sweet E half-flat intervals of Maqam Huzam."
  },
  "El-Bousta": {
    lyricist: "Maroun Karam / Ziad Rahbani (مارون كرم)",
    form: "Mountain Dabke Classic (دبكة لبنانية)",
    backstory: "Driven by lively Lebanese mountain dabke rhythms in Maqam Bayati, Sabah's exuberant performance captures the humor and camaraderie of a rural bus journey through Lebanon's villages."
  },
  "Amri Lillah (Ataba & Mijana)": {
    lyricist: "Traditional Lebanese Zajal (ميجانا وعتابا تراثية)",
    form: "Traditional Lebanese Ataba & Mijana (عتابا وميجانا)",
    backstory: "Recorded in 1965, this showcase immortalizes Sabah's legendary breath control and soaring upper-register sustain in traditional Lebanese Ataba and Mijana improvisation on Maqam Bayati."
  },
  "Malika": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Lyrical Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Jamal Salameh in 1982 ('Mal El Hawa Malo'), this smooth, expressive ballad frames Sabah's warm timbre in flowing Maqam Kurd on D."
  },
  "Jib El Mejwez Ya Abboud": {
    lyricist: "Traditional Lebanese Folk Verse (تراث لبناني)",
    form: "High-Energy Village Dabke (دبكة شعبية)",
    backstory: "Recorded in 1970, 'Jib El Mejwez Ya Abboud' celebrates the traditional double-reed mijwiz pipe, propelling dancers with infectious rhythms in bright Maqam Rast."
  },
  "Bsat El Rih": {
    lyricist: "Bayram al-Tunisi (بيرم التونسي)",
    form: "Pan-Arab Cinema Duet (دويتو سينمائي)",
    backstory: "Composed by Farid Al Atrash on lyrics by Bayram al-Tunisi for the 1954 film 'Lahn Hobbi', this spirited musical magic-carpet tour salutes Arab capitals in radiant Maqam Ajam."
  },
  "Wahyatak Ya Habib": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Classical Abdelwahab Composition (أغنية طربية)",
    backstory: "Composed by Mohammed Abdelwahab in 1957 on lyrics by Hussein Al-Sayed, 'Wahyatak Ya Habib' pairs Cairene orchestral sophistication with Sabah's poised lyricism in Maqam Nahawand."
  },
  "Dakhil Oyounak": {
    lyricist: "Zaki Nassif (زكي نصيف)",
    form: "Lebanese Heritage Classic (أغنية لبنانية أصيلة)",
    backstory: "Written and composed by Lebanese musical pioneer Zaki Nassif in 1966, 'Dakhil Oyounak' exemplifies his signature blend of mountain folk spirit and refined modal craftsmanship in Maqam Sikah."
  },
  "Shams El Shamousa": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Rahbani Theatrical Song (أغنية مسرحية رحبانية)",
    backstory: "Composed by the Rahbani Brothers in 1967, 'Shams El Shamousa' radiates theatrical energy and crisp rhythmic drive over vibrant intervals in Maqam Hijaz on D."
  },
  "Ya Ahl El Hawa": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Classical Sunbati Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Riad Al Sunbati in 1955 on lyrics by Maamoun El Shennawi, this rare classical gem reveals Sabah's deep emotional control across the microtonal intervals of Maqam Saba."
  },
  "Habbeytak W Bhebbak": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Expressive Lebanese Tarab (أغنية طربية)",
    backstory: "Composed by Philemon Wehbe in 1972 on lyrics by Maroun Karam, 'Habbeytak W Bhebbak' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Sallimouly Ala Masr": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Beirut–Cairo Friendship Anthem (أغنية وطنية)",
    backstory: "Composed by Baligh Hamdi in 1971 on lyrics by Mohamed Hamza, 'Sallimouly Ala Masr' celebrates Sabah's deep lifelong bond with Egypt in jubilant, brass-accented Maqam Rast."
  },
  "Law Ta'rafou": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Breakthrough Egyptian Tarab Classic (أغنية طربية)",
    backstory: "Composed by Sayed Makkawi in 1993 on lyrics by Abdel Wahab Mohammed, 'Law Ta'rafou' marked Assala Nasri's landmark Cairo debut, showcasing her commanding vocal power and classical poise in authentic Maqam Bayati on D."
  },
  "Ya Sabra Yana": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Classical Tarab (أغنية طويلة)",
    backstory: "Composed by Mohammed El Mougi in 1993, 'Ya Sabra Yana' paired Assala's youthful, crystalline agility with intricate takht-and-orchestra modulations anchored in noble Maqam Rast on C."
  },
  "Ghadan Alqak (qasida)": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Dramatic Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Helmi Bakr in 1994 on Nizar Qabbani's fiery poem ('Ighdab'), this theatrical masterpiece unleashes soaring upper-register ascents and sweeping orchestral drama in Maqam Nahawand."
  },
  "Ya Majnoun": {
    lyricist: "Mustafa Kamel (مصطفى كامل)",
    form: "Pan-Arab Tarab-Pop Anthem (أغنية طربية معاصرة)",
    backstory: "Composed by Helmi Bakr in 1999 on lyrics by Mustafa Kamel, 'Ya Majnoun' became a defining pan-Arab hit across the turn of the century, propelled by impassioned vocal climaxes in Maqam Kurd."
  },
  "Aktar": {
    lyricist: "Mohamed Atef (محمد عاطف)",
    form: "Modern Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Tamer Ali in 2006 on lyrics by Mohamed Atef, 'Aktar' blends lush contemporary string writing with Assala's expressive, nuanced delivery in Maqam Nahawand on D."
  },
  "Al-Mushtaka": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Composed by Salah El Sharnoubi in 1996 on lyrics by Abdel Wahab Mohammed, 'Al-Mushtaka' stands as a centerpiece of 1990s neo-tarab, unfolding across rich improvisational passages in Maqam Bayati."
  },
  "Asfa": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Poetic Heartbreak Ballad (أغنية عاطفية)",
    backstory: "Composed by Mohamed Diaa in 1998 on lyrics by Bahaa El-Din Mohammed, 'Asfa' ('I Am Sorry') harnesses the deeply poignant microtonal intervals of Maqam Saba on D to convey quiet vulnerability."
  },
  "Maba'ash Ana": {
    lyricist: "Mohamed Diaa / Fawzi Ibrahim (فوزي إبراهيم)",
    form: "Dramatic Contemporary Ballad (أغنية درامية)",
    backstory: "Released in 2002, 'Maba'ash Ana' channels fierce emotional resolve and dynamic vocal power through soaring, minor-inflected phrasing in Maqam Kurd on D."
  },
  "Sawah (Live) / Ya Akhi Is'al": {
    lyricist: "Saoud bin Abdullah (سعود بن عبد الله)",
    form: "Khaliji-Arabic Tarab Crossover (أغنية خليجية طربية)",
    backstory: "Composed by Amir Abdel Majeed in 2002 on lyrics by Prince Saoud bin Abdullah, 'Ya Akhi Is'al' cemented Assala's mastery of Khaliji tarab, built on the luminous E half-flat scale of Maqam Huzam."
  },
  "Samehtak Ketir": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Early Baligh Hamdi Tarab (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1992 during his final creative chapter, 'Samehtak Ketir' entrusted Assala with his signature Cairene melodic warmth and crisp quarter-tone intervals in Maqam Rast."
  },
  "Bint Akaber": {
    lyricist: "Abu Na'ma (أبو نعمة)",
    form: "Upper-Egyptian Sa'idi Tarab Hit (أغنية صعيدية طربية)",
    backstory: "Composed by Mahmoud Khayami in 2019, 'Bint Akaber' fuses driving Upper-Egyptian Sa'idi mizmar and tabla grooves with Assala's commanding vocal ornaments in Maqam Bayati."
  },
  "60 Deqiqa Hayah": {
    lyricist: "Bassem Adel (باسم عادل)",
    form: "Contemporary Orchestral Ballad (أغنية عصرية)",
    backstory: "Composed by Mohamed Rahim in 2015 on lyrics by Bassem Adel, '60 Deqiqa Hayah' ('60 Minutes of Life') showcases sweeping harmonic modulations and sustained vocal intensity in Maqam Nahawand."
  },
  "Shukran": {
    lyricist: "Amr El Masry (عمرو المصري)",
    form: "Modern Acoustic-Orchestral Hit (أغنية عصرية)",
    backstory: "Composed by Mustafa Al-Assal in 2022, 'Shukran' pairs intimate, understated acoustic verses with soaring, cathartic choruses in Maqam Kurd on D."
  },
  "Al-Soura": {
    lyricist: "Alia (عالية)",
    form: "Khaliji Tarab Masterpiece (أغنية خليجية طربية)",
    backstory: "Composed by Saham in 2020 on poetic lyrics by Alia, 'Al-Soura' earned widespread acclaim across the Gulf and Arab world for its intricate melodic turns in resonant Maqam Rast."
  },
  "Qad El-Horouf": {
    lyricist: "Abdulrahman Al-Abnudi (عبد الرحمن الأبنودي)",
    form: "Grand Orchestral Anthem (أغنية أوركسترالية)",
    backstory: "Composed by Mahmoud Khayami in 2008 on verses by poet Abdel Rahman el-Abnudi, 'Qad El-Horouf' celebrates devotion and loyalty over radiant orchestral brass and strings in Maqam Ajam."
  },
  "Tasawwar": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Levantine-Egyptian Dance-Tarab (أغنية إيقاعية)",
    backstory: "Composed by Tarek Abou Jaoude in 2004 on lyrics by Nizar Francis, 'Tasawwar' blends lively Levantine rhythmic drive with dramatic augmented-second intervals in Maqam Hijaz on D."
  },
  "A'tini Na'mat": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Live Classical Tarab Tribute (أغنية طربية حية)",
    backstory: "Performed live in 1995 in homage to Riad Al Sunbati and Umm Kulthum, this concert showcase demonstrates Assala's effortless microtonal precision across authentic Maqam Sikah."
  },
  "Fawq": {
    lyricist: "Omar Al-Khairat / Ensemble (عمر خيرت)",
    form: "Contemporary Dramatic Qasida (قصيدة معاصرة)",
    backstory: "Released in 2023, 'Fawq' highlights Assala's commanding vocal authority and dramatic dynamic control across the symmetrical cadences of Maqam Hijaz Kar."
  },
  "Ghalban": {
    lyricist: "Menna El-Qei'i (منة القيعي)",
    form: "Upbeat Egyptian Pop-Tarab Hit (أغنية مصرية إيقاعية)",
    backstory: "Composed by Ihab Abdelwahed in 2022 on witty lyrics by Menna El-Qei'i, 'Ghalban' became a massive summer hit with its playful Cairene spirit and bright melodies in Maqam Ajam."
  },
  "Zayy El-Helm": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Neo-Tarab Classic (أغنية طربية)",
    backstory: "Composed by Salah El Sharnoubi in 1997 on lyrics by Abdel Wahab Mohammed, 'Zayy El-Helm' ('Like a Dream') pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Sidi Mansour": {
    lyricist: "Tunisian Heritage / Sameh El Agamy (تراث تونسي / سامح العجمي)",
    form: "Tunisian Folk-Pop Phenomenon (أغنية تونسية تراثية معاصرة)",
    backstory: "Arranged by Hamid El Shaeri in 2000 from a beloved Tunisian Sufi-folk heritage chant, 'Sidi Mansour' became an international smash hit across the Arab world and beyond, propelled by driving percussion and vibrant phrasing in Maqam Bayati."
  },
  "Atahadda Al-Alam": {
    lyricist: "Nader Abdallah (نادر عبد الله)",
    form: "Sweeping Romantic Anthem (أغنية عاطفية أوركسترالية)",
    backstory: "Composed by Khaled El Bakri in 2004 on lyrics by Nader Abdallah, 'Atahadda Al-Alam' ('I Challenge the World') cemented Saber Rebai's status as 'Amir Al-Tarab Al-Arabi', pairing soaring orchestral strings with passionate phrasing in Maqam Nahawand."
  },
  "Barsha Barsha": {
    lyricist: "Tunisian Lyricist / Saber Rebai (كلمات تونسية)",
    form: "Upbeat Tunisian Pop-Tarab (أغنية تونسية إيقاعية)",
    backstory: "Composed and sung by Saber Rebai in 2004, 'Barsha Barsha' celebrates Tunisian dialect and rhythmic joy over bright, festive quarter-tone intervals in Maqam Rast on C."
  },
  "Azz El Habayeb": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Lebanese-Style Romantic Ballad (أغنية رومانسية)",
    backstory: "Composed by Nouhad Najjar in 2004 on lyrics by Mounir Bou Assaf, 'Azz El Habayeb' showcases Saber Rebai's soaring tenor range and effortless legato control in Maqam Kurd."
  },
  "Ya Assal": {
    lyricist: "Saber Rebai / Tunisian Verse (صابر الرباعي)",
    form: "Festive Tunisian Rhythmic Song (أغنية تونسية احتفالية)",
    backstory: "Composed by Saber Rebai in 2007, 'Ya Assal' ('O Honey') blends infectious North African percussion with lively vocal ornamentations in bright Maqam Rast."
  },
  "Ajmal Nisa' Al-Dunya": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Orchestral Romantic Tribute (أغنية أوركسترالية)",
    backstory: "Composed by Rami Ayach and arranged by Jean-Marie Riachi in 2006 on lyrics by Nizar Francis, 'Ajmal Nisa' Al-Dunya' wraps Saber's expressive tenor in lush symphonic strings in Maqam Nahawand on D."
  },
  "Khellouni": {
    lyricist: "Tunisian Heritage (تراث تونسي)",
    form: "Mezoued-Inflected Tunisian Classic (أغنية شعبية تونسية)",
    backstory: "Released in 2001, 'Khellouni' honors Tunisia's traditional mezoued folk-tarab heritage, pairing earthy rhythmic energy with soulful vocal phrasing in Maqam Bayati."
  },
  "Yalli Bjamalek": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Levantine-Tunisian Crossover Ballad (أغنية عاطفية)",
    backstory: "Composed by Wissam Al Amir in 2009 on lyrics by Mounir Bou Assaf, 'Yalli Bjamalek' highlights Saber Rebai's smooth melodic transitions across Maqam Kurd on D."
  },
  "Al-Ghorba": {
    lyricist: "Saber Rebai / Tunisian Poet (صابر الرباعي)",
    form: "Exile & Nostalgia Tarab Ballad (أغنية غربة وحنين)",
    backstory: "Composed by Saber Rebai in 2002, 'Al-Ghorba' captures the ache of distance and homesickness through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Bibasata": {
    lyricist: "Hani Abdel Karim (هاني عبد الكريم)",
    form: "Modern Egyptian Romantic Hit (أغنية مصرية معاصرة)",
    backstory: "Composed by Waleed Saad in 2007 on lyrics by Hani Abdel Karim, 'Bibasata' ('Simply') radiates warmth and effortless charm in bright Maqam Ajam."
  },
  "Sarkha": {
    lyricist: "Tunisian Lyricist / Saber Rebai (صابر الرباعي)",
    form: "Classical Tarab Breakthrough (أغنية طربية)",
    backstory: "Released in 1995 during Saber Rebai's rise as a classical tarab vocalist in Tunisia, 'Sarkha' showcases his dramatic vocal command over the luminous E half-flat scale of Maqam Huzam."
  },
  "Adl El Rouh": {
    lyricist: "Salim Assaf (سليم عساف)",
    form: "Concert Tarab Showcase (أغنية طربية)",
    backstory: "Composed by Saber Rebai in 2011 on lyrics by Salim Assaf, 'Adl El Rouh' became a live concert staple renowned for its expressive vocal improvisations in Maqam Bayati."
  },
  "Mawal Tounsi (La Tahki)": {
    lyricist: "Traditional Tunisian Malouf & Folk Verse (تراث مالوف وموال تونسي)",
    form: "Improvised Tunisian Mawwal (موال تونسي)",
    backstory: "Recorded in 2005, this free-rhythm vocal showcase bridges Tunisia's classical Andalusian Malouf heritage with expressive Maqam Sikah ornamentations."
  },
  "Al-Basha": {
    lyricist: "Mohamed El-Bougha (محمد البوغة)",
    form: "Egyptian Shaabi-Tarab Fusion (أغنية إيقاعية مصرية)",
    backstory: "Composed by Mohamed Abdel Moneim in 2021 on lyrics by Mohamed El-Bougha, 'Al-Basha' pairs high-energy Cairene rhythm with vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Ya Lalla": {
    lyricist: "Tunisian Heritage / Saber Rebai (تراث تونسي)",
    form: "Maghrebi Wedding & Festival Anthem (أغنية مغاربية احتفالية)",
    backstory: "Released in 2000, 'Ya Lalla' brings Maghrebi wedding-celebration energy to concert stages across North Africa, anchored in buoyant Maqam Rast."
  },
  "Bint Bladi": {
    lyricist: "Tunisian Poet / Saber Rebai (صابر الرباعي)",
    form: "Tunisian Homeland Tribute (أغنية وطنية تونسية)",
    backstory: "Composed by Saber Rebai in 2008, 'Bint Bladi' salutes Tunisian identity, hospitality, and grace in radiant, celebratory Maqam Ajam."
  },
  "Wa'di Leek": {
    lyricist: "Hani Abdel Karim (هاني عبد الكريم)",
    form: "Lyrical Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Saber Rebai in 2006, 'Wa'di Leek' ('My Promise to You') highlights his sustained legato phrasing and emotional sincerity in Maqam Nahawand."
  },
  "Qari'at Al-Finjan (Carthage Live)": {
    lyricist: "Nizar Qabbani (نزار قباني)",
    form: "Live Carthage Festival Tribute (حفلة مهرجان قرطاج الحية)",
    backstory: "Performed live at Tunisia's historic Carthage International Festival in 2005 in homage to Abdelhalim Hafez and Mohammed El Mougi, showcasing Saber's vocal stamina across symmetrical Maqam Hijaz Kar passages."
  },
  "Amri Lillah": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Composed by Saber Rebai in 2014 on lyrics by Mounir Bou Assaf, 'Amri Lillah' combines a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Ghaltan": {
    lyricist: "Mazen Daher (مازن ضاهر)",
    form: "Contemporary Emotional Ballad (أغنية عصرية)",
    backstory: "Composed by Saber Rebai in 2019 on lyrics by Mazen Daher, 'Ghaltan' pairs understated modern instrumentation with deeply expressive phrasing in Maqam Kurd on D."
  },
  "Wahyati Andak": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "Breakthrough Egyptian Tarab Masterpiece (أغنية طربية)",
    backstory: "Composed by Salah El Sharnoubi in 1995 on lyrics by Walid Raziq, 'Wahyati Andak' served as Thekra's triumphant Egyptian debut, introducing her extraordinary vocal range and classical power to pan-Arab audiences in sweeping Maqam Nahawand."
  },
  "Al-Asami": {
    lyricist: "Magdi El-Naggar (مجدي النجار)",
    form: "Long-Form Concert Tarab Epic (أغنية طويلة)",
    backstory: "Composed by Salah El Sharnoubi in 1997 on poetic lyrics by Magdi El-Naggar, 'Al-Asami' ('The Names') stands as a towering live-concert tour de force, showcasing Thekra's effortless vocal stamina and ornamentations in Maqam Bayati on D."
  },
  "Yawm Aleik Wa Yawm Ma'ak": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "Late-Career Orchestral Tarab Anthem (أغنية طربية)",
    backstory: "Released in 2003 as the centerpiece of her final studio album, this Salah El Sharnoubi composition unites bold symphonic statements with Thekra's commanding vocal authority in luminous Maqam Rast on C."
  },
  "Mish Kol Hob": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "Dramatic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Salah El Sharnoubi in 1995 on lyrics by Walid Raziq, 'Mish Kol Hob' ('Not Every Love') pairs sweeping string countermelodies with Thekra's soaring upper register in expressive Maqam Kurd."
  },
  "Allah Ghalib": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "Emotional Orchestral Tarab (أغنية طربية)",
    backstory: "Composed by Salah El Sharnoubi in 2000 on lyrics by Walid Raziq, 'Allah Ghalib' channels dignified surrender and romantic depth over rich, minor-toned orchestral harmonies in Maqam Nahawand on D."
  },
  "Al-Musafir": {
    lyricist: "Prince Badr bin Abdulmohsen (الأمير بدر بن عبد المحسن)",
    form: "Pan-Arab Khaliji Tarab Classic (أغنية خليجية طربية)",
    backstory: "Composed by Rabeh Saqer in 1997 on verses by Prince Badr bin Abdulmohsen, 'Al-Musafir' ('The Traveler') cemented Thekra's status as a premier interpreter of Khaliji song across the Arab world, anchored in soulful Maqam Bayati."
  },
  "Ya Habibi": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Lyrical Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Riad Al Hamshari in 2001 on lyrics by Bahaa El-Din Mohammed, 'Ya Habibi' highlights Thekra's silky legato control and intimate warmth in smooth Maqam Kurd on D."
  },
  "Al-Maw'id": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "Poetic Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Waleed Saad in 2003 ('Allamni El Hob'), this refined tarab gem showcases Thekra's poise and expressive subtlety across the luminous E half-flat scale of Maqam Huzam."
  },
  "Ba'd El-Foraq": {
    lyricist: "Samir Zaki (سمير زكي)",
    form: "Sweeping Romantic Classic (أغنية طربية)",
    backstory: "Composed by Salah El Sharnoubi in 2003 ('Bahlam Belqaak'), this lush orchestral ballad highlights Thekra's radiant upper register and quarter-tone precision in Maqam Rast on C."
  },
  "Teb'ad Anni": {
    lyricist: "Ali Asiri (علي عسيري)",
    form: "Khaliji Tarab Masterpiece (أغنية خليجية طربية)",
    backstory: "Composed by Dr. Abdulrab Idris in 1998 on lyrics by Ali Asiri, 'Teb'ad Anni' ('You Distance Yourself from Me') harnesses the poignant microtonal intervals of Maqam Saba on D to convey deep longing."
  },
  "Qalbi Lih": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "Dramatic Egyptian Tarab (أغنية طربية)",
    backstory: "Composed by Salah El Sharnoubi in 1996 on lyrics by Walid Raziq, 'Qalbi Lih' pairs driving Cairene percussion with dramatic augmented-second transitions in Maqam Hijaz on D."
  },
  "Ya Khoufi": {
    lyricist: "Prince Mohammed Al-Abdullah Al-Faisal (الأمير محمد العبد الله الفيصل)",
    form: "Khaliji Oud & Orchestra Classic (أغنية خليجية)",
    backstory: "Composed by Saudi oud virtuoso Abadi Al Johar in 1999 on lyrics by Prince Mohammed Al-Abdullah Al-Faisal, 'Ya Khoufi' unites Abadi's intricate instrumental phrasing with Thekra's expressive command of Maqam Bayati."
  },
  "Law Ya Habibi": {
    lyricist: "Sameh El Agamy (سامح العجمي)",
    form: "Uplifting Romantic Classic (أغنية عاطفية)",
    backstory: "Arranged by Tarek Akef in 2000, 'Law Ya Habibi' radiates optimism and orchestral color through bright, buoyant melodic contours in Maqam Ajam."
  },
  "Liman Tahoun": {
    lyricist: "Abderrahmane Ayadi / Tunisian Poet (عبد الرحمان العيادي)",
    form: "Early Tunisian Classical Milestone (أغنية تونسية كلاسيكية)",
    backstory: "Composed by Tunisian maestro Abderrahmane Ayadi in 1987 during Thekra's formative years in Tunis, 'Liman Tahoun' demonstrated her early mastery of classical Arabic diction and quarter-tone intervals in Maqam Sikah."
  },
  "Asmar": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "Upbeat Tarab Favorite (أغنية طربية إيقاعية)",
    backstory: "Composed by Salah El Sharnoubi in 1995 on lyrics by Walid Raziq, 'Asmar' sparkles with playful Cairene rhythmic energy and bright intervals in Maqam Rast."
  },
  "Ahebbak Moot": {
    lyricist: "Saudi / Khaliji Lyricist (كلمات خليجية)",
    form: "Passionate Khaliji-Arabic Ballad (أغنية عاطفية)",
    backstory: "Recorded in 1998 in tribute to Saudi legend Talal Maddah, 'Ahebbak Moot' ('I Love You to Death') showcases Thekra's dynamic power and sustained phrasing in Maqam Nahawand."
  },
  "Wala Aref": {
    lyricist: "Ahmed Rami / Classical Verse (أحمد رامي)",
    form: "Live Classical Tarab Tribute (أغنية طربية حية)",
    backstory: "Performed live in 1996 in homage to golden-era master Mohammed El Qasabgi, this concert tour de force puts Thekra's classical agility on full display across symmetrical Maqam Hijaz Kar."
  },
  "Ghayeb": {
    lyricist: "Khaliji Lyricist / Mamdouh Saif (ممدوح سيف)",
    form: "Modern Khaliji-Arabic Ballad (أغنية خليجية عصرية)",
    backstory: "Composed by Mamdouh Saif in 2002, 'Ghayeb' ('Absent') pairs delicate acoustic instrumentation with smooth, reflective phrasing in Maqam Kurd on D."
  },
  "El-Hob El-Kabir": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "Grand Orchestral Anthem (أغنية أوركسترالية)",
    backstory: "Composed by Salah El Sharnoubi in 2001 on lyrics by Walid Raziq, 'El-Hob El-Kabir' celebrates enduring devotion over sweeping symphonic brass and strings in radiant Maqam Ajam."
  },
  "Eih El-Kalam": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Composed by Salah El Sharnoubi in 1997 on lyrics by Walid Raziq, 'Eih El-Kalam' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Soult Alik El Oud W El Nay": {
    lyricist: "Mustafa Baghdad / Hassan El-Mufti (مصطفى بغداد)",
    form: "Signature Moroccan Tarab Classic (أغنية مغربية طربية)",
    backstory: "Composed and sung by Ismail Ahmed in 1978, 'Soult Alik El Oud W El Nay' ('I Asked the Oud and the Nay About You') stands as his most beloved masterpiece, weaving intimate solo instrument dialogues with warm vocal phrasing in Maqam Bayati on D."
  },
  "Habibi Lamma Aad": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Moroccan Orchestral Tarab (أغنية مغربية عصرية)",
    backstory: "Composed by Ismail Ahmed in 1976 on lyrics by Ali El-Haddani, 'Habibi Lamma Aad' celebrates a beloved's return with radiant string orchestration and crisp quarter-tone intervals in Maqam Rast on C."
  },
  "Al-Asmar M'addebni": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Classic Moroccan Tarab Song (أغنية طربية أصيلة)",
    backstory: "Composed by Brahim El Alami in 1966 on lyrics by playwright Ahmed Taieb El-Alj, 'Al-Asmar M'addebni' became an enduring radio favorite, highlighting Ismail Ahmed's velvety baritone-tenor in Maqam Bayati."
  },
  "Ya Marrakech Ya Wrida": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "City Celebration Anthem (أغنية احتفالية لمراكش)",
    backstory: "Composed by Abdelkader Rachdi in 1968 on lyrics by Ahmed Taieb El-Alj, 'Ya Marrakech Ya Wrida' ('O Marrakech, Little Rose') salutes the Red City's charm and hospitality in bright, festive Maqam Ajam."
  },
  "Teghib W Tensani": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Emotional Moroccan Tarab Ballad (أغنية عاطفية)",
    backstory: "Composed by Ismail Ahmed in 1974 on lyrics by Hassan El-Mufti, 'Teghib W Tensani' pairs heartfelt poetic reproach with sweeping, lyrical string writing in Maqam Nahawand."
  },
  "El-Mathal Al-Aali": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Rabat Radio Orchestra Classic (أغنية طربية)",
    backstory: "Composed by Abdelkader Rachdi in 1964 on lyrics by Ahmed Taieb El-Alj, 'El-Mathal Al-Aali' exemplifies the golden age of Morocco's National Radio Orchestra, anchored in stately Maqam Rast on C."
  },
  "Ana W Habibi": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Intimate Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Ismail Ahmed in 1972, 'Ana W Habibi' highlights his smooth legato phrasing and gentle dynamic control across Maqam Kurd on D."
  },
  "Kheffat El Rejl": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Rhythmic Moroccan Folk-Tarab (أغنية مغربية إيقاعية)",
    backstory: "Composed by Abdelkader Rachdi in 1967 on witty lyrics by Ahmed Taieb El-Alj, 'Kheffat El Rejl' fuses lively traditional Moroccan dance rhythms with playful phrasing in Maqam Bayati."
  },
  "Bein El Doulou'": {
    lyricist: "Mustafa Baghdad (مصطفى بغداد)",
    form: "Poetic Tarab Lament (أغنية طربية)",
    backstory: "Composed by Ismail Ahmed in 1975, 'Bein El Doulou'' ('Between the Ribs') channels quiet, aching longing through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Wallah Ma Nkhoune El Ahd": {
    lyricist: "Ahmed El Bidaoui / Moroccan Verse (أحمد البيضاوي)",
    form: "Classical Moroccan Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Moroccan modern-song pioneer Ahmed El Bidaoui in 1963, 'Wallah Ma Nkhoune El Ahd' ('By God, I Will Never Betray the Pledge') rests on the luminous E half-flat scale of Maqam Huzam."
  },
  "Elly Bghitou Bghani": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Upbeat Moroccan Classic (أغنية مغربية عصرية)",
    backstory: "Composed by Ismail Ahmed in 1979, 'Elly Bghitou Bghani' ('The One I Loved, Loved Me Back') radiates joyful reciprocity and bright quarter-tone clarity in Maqam Rast."
  },
  "Laylaya": {
    lyricist: "Classical & Andalusian-Moroccan Verse (شعر أندلسي معاصر)",
    form: "Poetic Qasida (قصيدة مغناة)",
    backstory: "Composed by Ismail Ahmed in 1977, 'Laylaya' blends classical Maghrebi-Andalusian poetic refinement with expressive orchestral harmonies in Maqam Nahawand on D."
  },
  "Ach Dani": {
    lyricist: "Hassan El-Mufti (حسن المفتي)",
    form: "Expressive Moroccan Ballad (أغنية مغربية عصرية)",
    backstory: "Composed by Ismail Ahmed in 1980 on lyrics by Hassan El-Mufti, 'Ach Dani' pairs conversational Moroccan lyricism with smooth, flowing melodic lines in Maqam Kurd on D."
  },
  "Ozkori": {
    lyricist: "Classical Arabic Poet (شعر فصيح)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Ismail Ahmed in 1973, 'Ozkori' ('Remember') showcases his command of classical Arabic diction and dramatic augmented-second transitions in Maqam Hijaz on D."
  },
  "Ya Rassoul Allah": {
    lyricist: "Traditional Moroccan Madih Verse (مديح نبوي)",
    form: "Devotional Madih Nabawi (مديح نبوي)",
    backstory: "Composed and recorded by Ismail Ahmed in 1971, 'Ya Rassoul Allah' honors Morocco's rich spiritual Madih tradition with serene, reverent phrasing in Maqam Sikah."
  },
  "Machi Aadtek Hadi": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Rabat Radio Orchestra Classic (أغنية طربية)",
    backstory: "Composed by Abdelkader Rachdi in 1969 on lyrics by Ahmed Taieb El-Alj, 'Machi Aadtek Hadi' ('This Is Not Like You') blends gentle reproach with warm Cairene-Moroccan string orchestration in Maqam Bayati."
  },
  "Tayf El Habib": {
    lyricist: "Ahmed El Bidaoui / Classical Verse (أحمد البيضاوي)",
    form: "Classical Orchestral Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Ahmed El Bidaoui in 1965, 'Tayf El Habib' ('Vision of the Beloved') highlights Ismail Ahmed's refined vocal poise across symmetrical Maqam Hijaz Kar passages."
  },
  "Ibtassim Ya Ghazalan": {
    lyricist: "Andalusian Muwashshah Verse (موشح أندلسي)",
    form: "Muwashshah-Inspired Song (موشح غنائي)",
    backstory: "Composed by Ismail Ahmed in 1970, 'Ibtassim Ya Ghazalan' draws inspiration from classical Andalusian muwashshah poetry, set in radiant, graceful Maqam Ajam."
  },
  "Tawwalt El Ghiba Alina": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Expressive Moroccan Tarab (أغنية طربية)",
    backstory: "Composed by Ismail Ahmed in 1976, 'Tawwalt El Ghiba Alina' ('Your Absence Has Been Too Long') pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Ya Sayel Alayya": {
    lyricist: "Mustafa Baghdad (مصطفى بغداد)",
    form: "Late-Career Moroccan Classic (أغنية مغربية طربية)",
    backstory: "Composed by Ismail Ahmed in 1981 on lyrics by Mustafa Baghdad, 'Ya Sayel Alayya' ('O You Who Ask About Me') offers a poised, philosophical reflection anchored in noble Maqam Rast."
  },
  "Alach Ya Ghzali": {
    lyricist: "Fathallah Lamghari / Maati Benkacem (فتح الله المغاري)",
    form: "Foundational Modern Moroccan Song (الأغنية المغربية العصرية)",
    backstory: "Recorded in 1957 by Salé pioneer Maati Benkacem, 'Alach Ya Ghzali' is widely celebrated as one of the cornerstone songs that launched the modern Moroccan song movement (Al-Oughniya Al-Maghribiya Al-Asriya), anchored in soulful Maqam Bayati on D."
  },
  "Ya Bent Lemdina": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Salé–Rabat Urban Classic (أغنية حضرية مغربية)",
    backstory: "Composed and sung by Maati Benkacem in 1958 on lyrics by Hammadi Tounsi, 'Ya Bent Lemdina' captures the elegance and poetic charm of the twin cities of Salé and Rabat over bright, uplifting intervals in Maqam Rast."
  },
  "Kan Qalbi Khali": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Classical Moroccan Tarab Ballad (أغنية طربية أصيلة)",
    backstory: "Composed by Abdenbi El Jirari in 1962 on lyrics by Hammadi Tounsi, 'Kan Qalbi Khali' pairs warm orchestral lyricism with Maati Benkacem's expressive phrasing in minor-toned Maqam Nahawand."
  },
  "Ayam El Rabi'": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Pastoral Spring Anthem (أغنية الربيع)",
    backstory: "Composed by Abderrahim Sekkat in 1958 on verses by playwright Ahmed Taieb El-Alj, 'Ayam El Rabi'' radiates seasonal optimism and celebratory orchestral color in bright Maqam Ajam."
  },
  "Ya El Masrara": {
    lyricist: "Traditional Moroccan Zajal / Maati Benkacem (زجل مغربي)",
    form: "Moroccan Zajal Classic (أغنية زجلية)",
    backstory: "Composed by Maati Benkacem in 1961, 'Ya El Masrara' blends traditional Moroccan poetic wit with lively rhythmic pulse and crisp quarter-tone intervals in Maqam Rast."
  },
  "Mahbouba": {
    lyricist: "Hammadi Tounsi / Fez Ensemble (حمادي التونسي)",
    form: "Fez Radio Orchestra Recording (تسجيل إذاعة فاس)",
    backstory: "Recorded in 1963 with the regional radio orchestra in Fez, 'Mahbouba' highlights Maati Benkacem's accomplished oud phrasing and intimate vocal warmth in Maqam Bayati."
  },
  "Adabti Qalbi": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Lyrical Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Maati Benkacem in 1964, 'Adabti Qalbi' channels tender romantic devotion through smooth, flowing melodic lines in Maqam Kurd on D."
  },
  "Khalik Ma'aya": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Intimate Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Abderrahim Sekkat in 1965, 'Khalik Ma'aya' pairs delicate string countermelodies with Maati Benkacem's understated elegance in Maqam Nahawand on D."
  },
  "Moukhabara": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Long-Form Moroccan Tarab (أغنية طويلة)",
    backstory: "Composed by Maati Benkacem in 1968, 'Moukhabara' ('Proud Resistance') stands as an extended orchestral tarab centerpiece showcasing rich improvisational passages in Maqam Bayati."
  },
  "Yal Kaouini": {
    lyricist: "Traditional Moroccan Zajal / Maati Benkacem (زجل مغربي)",
    form: "Poetic Tarab Lament (أغنية طربية)",
    backstory: "Composed by Maati Benkacem in 1966, 'Yal Kaouini' harnesses the deeply poignant microtonal intervals of Maqam Saba on D to convey heartfelt longing."
  },
  "Kan Yhan Aliya": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Nostalgic Tarab Ballad (أغنية عاطفية)",
    backstory: "Composed by Maati Benkacem in 1967, 'Kan Yhan Aliya' balances bittersweet memory with luminous E half-flat phrasing in Maqam Huzam."
  },
  "Dani Yama Mkhasemni": {
    lyricist: "Traditional Salé–Rabat Verse (تراث سلا والرباط)",
    form: "Salé–Rabat Heritage Song (أغنية تراثية عصرية)",
    backstory: "Arranged and performed by Maati Benkacem in 1969, this lively classic honors the musical folklore of Salé and Rabat over buoyant intervals in Maqam Rast."
  },
  "Hwani Hwani": {
    lyricist: "Traditional Moroccan Folk Verse (تراث مغربي)",
    form: "Moroccan Folk-Tarab Classic (أغنية شعبية طربية)",
    backstory: "Recorded in 1970, 'Hwani Hwani' pairs playful regional rhythmic drive with authentic quarter-tone phrasing in Maqam Sikah."
  },
  "Ya Lkhatef Aqli": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Romantic Serenade (أغنية عاطفية)",
    backstory: "Composed by Maati Benkacem in 1965, 'Ya Lkhatef Aqli' ('O Captivator of My Mind') showcases graceful melodic turns in smooth Maqam Kurd on D."
  },
  "Ya El Houssade": {
    lyricist: "Maati Benkacem / Moroccan Verse (المعطي بلقاسم)",
    form: "Early 1960s Tarab Classic (أغنية طربية)",
    backstory: "Recorded in 1960 during the formative years of Moroccan modern song, 'Ya El Houssade' pairs defiant poetic wit with dramatic intervals in Maqam Hijaz on D."
  },
  "Ma Tkalamt Ma Douit": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Reflective Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Maati Benkacem in 1971, 'Ma Tkalamt Ma Douit' ('I Neither Spoke Nor Uttered a Word') highlights restrained emotional dignity over subtle string harmonies in Maqam Nahawand."
  },
  "Moul El Khal": {
    lyricist: "Traditional Moroccan Verse (تراث مغربي)",
    form: "Upbeat Traditional Favorite (أغنية تراثية)",
    backstory: "Recorded in 1964, 'Moul El Khal' celebrates classic Maghrebi poetic imagery with lively rhythmic vitality in bright Maqam Ajam."
  },
  "Men Bab El Chebak": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Classical Moroccan Tarab Gem (أغنية طربية أصيلة)",
    backstory: "Composed by Maati Benkacem in 1966, 'Men Bab El Chebak' showcases his refined vocal agility across symmetrical melodic turns in Maqam Hijaz Kar."
  },
  "Ala Qadr El Hawa": {
    lyricist: "Classical Arabic Verse / Maati Benkacem (شعر فصيح)",
    form: "Poetic Qasida (قصيدة مغناة)",
    backstory: "Composed by Maati Benkacem in 1972, 'Ala Qadr El Hawa' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri) to underscore its classical verses."
  },
  "Hadi Ou Touba": {
    lyricist: "Hammadi Tounsi / Moroccan Zajal (حمادي التونسي)",
    form: "Late-Career Zajal Classic (أغنية زجلية)",
    backstory: "Recorded in 1979, 'Hadi Ou Touba' ('This Time and Never Again') blends charismatic Moroccan zajal humor with timeless phrasing in Maqam Rast on C."
  },
  "Hada Chhal Ma Soult Fiya": {
    lyricist: "Ahmed Zaki Boukhriss / Moroccan Verse (أحمد زكي بوخريص)",
    form: "Signature Moroccan Tarab Masterpiece (أغنية مغربية طربية)",
    backstory: "Composed and sung by Brahim El Alami in 1968, 'Hada Chhal Ma Soult Fiya' ('How Long Since You Asked About Me') became his signature masterpiece, blending velvety tenor phrasing with expressive solo violin and oud responses in Maqam Bayati on D."
  },
  "Allah Yessameh": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Classical Moroccan Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Brahim El Alami in 1972 on lyrics by Ali El-Haddani, 'Allah Yessameh' ('May God Forgive You') balances dignified forgiveness with luminous quarter-tone phrasing and lush string answers in Maqam Rast on C."
  },
  "Yalli Sourtek Bin Ainiya": {
    lyricist: "Ahmed Zaki Boukhriss (أحمد زكي بوخريص)",
    form: "Poetic Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed and sung by Brahim El Alami in 1967, 'Yalli Sourtek Bin Ainiya' ('O You Whose Image Is Before My Eyes') unfolds with sweeping orchestral lyricism in minor-toned Maqam Nahawand."
  },
  "Mahla Ifrane": {
    lyricist: "Ahmed Zaki Boukhriss (أحمد زكي بوخريص)",
    form: "Middle Atlas City Ode (أغنية وطنية وسياحية لإفران)",
    backstory: "Composed by Brahim El Alami in 1975 on evocative lyrics by poet Ahmed Zaki Boukhriss, 'Mahla Ifrane' ('How Lovely Is Ifrane') celebrates the cedar forests, pure springs, and alpine charm of Morocco's Middle Atlas jewel in bright, sunlit Maqam Ajam."
  },
  "Doub Ya Qalbi Doub": {
    lyricist: "Omar Touzani (عمر التوزاني)",
    form: "Intimate Emotional Ballad (أغنية عاطفية)",
    backstory: "Composed by Brahim El Alami in 1970 on lyrics by Omar Touzani, 'Doub Ya Qalbi Doub' showcases his warm, effortless tenor phrasing over smooth, lyrical string lines in Maqam Kurd on D."
  },
  "Chaghlat Bali Ou Mchat": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Moroccan Radio Orchestra Classic (أغنية طربية)",
    backstory: "Composed by Brahim El Alami in 1965 on witty, poetic verses by playwright Ahmed Taieb El-Alj, 'Chaghlat Bali Ou Mchat' captures the golden age of Casablanca and Rabat radio recordings in authentic Maqam Bayati."
  },
  "Khalini Baid": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Dramatic Orchestral Tarab (أغنية طربية)",
    backstory: "Composed by Brahim El Alami in 1973, 'Khalini Baid' ('Leave Me Far Away') pairs dramatic orchestral swells with restrained emotional dignity in Maqam Nahawand on D."
  },
  "Ya Sakhi Biya": {
    lyricist: "Ahmed Zaki Boukhriss (أحمد زكي بوخريص)",
    form: "Melodic Moroccan Classic (أغنية مغربية عصرية)",
    backstory: "Composed by Brahim El Alami in 1976, 'Ya Sakhi Biya' blends gentle poetic reproach with buoyant rhythmic momentum and crisp quarter-tone cadences in Maqam Rast."
  },
  "Ghadban Alayya W Mkhasemni": {
    lyricist: "Ahmed Zaki Boukhriss (أحمد زكي بوخريص)",
    form: "Tarab Ballad of Reconciliation (أغنية طربية)",
    backstory: "Composed by Brahim El Alami in 1969 on lyrics by Ahmed Zaki Boukhriss, 'Ghadban Alayya W Mkhasemni' highlights his expressive subtlety across the luminous E half-flat scale of Maqam Huzam."
  },
  "Messak Messak": {
    lyricist: "Omar Touzani (عمر التوزاني)",
    form: "Evening Serenade (أغنية مسائية)",
    backstory: "Composed by Brahim El Alami in 1974, 'Messak Messak' offers a warm, conversational evening greeting anchored in flowing, balanced intervals in Maqam Rast on C."
  },
  "Ya Nassi El Ahd": {
    lyricist: "Ahmed Zaki Boukhriss (أحمد زكي بوخريص)",
    form: "Poetic Tarab Lament (أغنية طربية)",
    backstory: "Composed by Brahim El Alami in 1971, 'Ya Nassi El Ahd' ('O Forgetter of the Covenant') channels sorrow and reproach through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Dima Nkhammem Fik": {
    lyricist: "Omar Touzani (عمر التوزاني)",
    form: "Classic Takht & Radio Ballad (أغنية طربية أصيلة)",
    backstory: "Recorded in 1966, 'Dima Nkhammem Fik' ('Always Thinking of You') became a staple of Moroccan radio, pairing delicate qanun and oud accompaniment with warm phrasing in Maqam Bayati."
  },
  "Ya Tir Ghanni (Ait Ourir)": {
    lyricist: "Ahmed Zaki Boukhriss (أحمد زكي بوخريص)",
    form: "Pastoral Regional Tribute (أغنية قروية احتفالية)",
    backstory: "Composed by Brahim El Alami in 1977 in tribute to the lush orchards and Haouz plains of Ait Ourir near Marrakech, 'Ya Tir Ghanni' radiates pastoral joy in bright Maqam Ajam."
  },
  "Salam Ya Salam": {
    lyricist: "Omar Touzani (عمر التوزاني)",
    form: "Lyrical Moroccan Tarab (أغنية طربية)",
    backstory: "Composed by Brahim El Alami in 1968 on lyrics by Omar Touzani, 'Salam Ya Salam' highlights authentic Moroccan modal phrasing over the E half-flat scale of Maqam Sikah."
  },
  "Enta Rak Dari": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Reflective Romantic Song (أغنية عاطفية)",
    backstory: "Composed by Brahim El Alami in 1972, 'Enta Rak Dari' ('You Already Know') pairs understated poetic intimacy with smooth, flowing melodic lines in Maqam Kurd on D."
  },
  "El-Leil Wana Sahran": {
    lyricist: "Ahmed Zaki Boukhriss (أحمد زكي بوخريص)",
    form: "Nocturnal Tarab Piece (أغنية ليلية طربية)",
    backstory: "Composed by Brahim El Alami in 1969, 'El-Leil Wana Sahran' captures midnight solitude and reflection through expressive augmented-second transitions in Maqam Hijaz on D."
  },
  "Khalik Ma'aya": {
    lyricist: "Omar Touzani (عمر التوزاني)",
    form: "Romantic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Brahim El Alami in 1970, 'Khalik Ma'aya' ('Stay With Me') surrounds his warm tenor delivery with tender string countermelodies in Maqam Nahawand."
  },
  "Fik Nass Ya Leil": {
    lyricist: "Classical & Moroccan Verse / Brahim El Alami (إبراهيم العلمي)",
    form: "Early Classical Moroccan Tarab (أغنية طربية أصيلة)",
    backstory: "Recorded in 1964 during the formative years of modern Moroccan orchestral song, 'Fik Nass Ya Leil' showcases El Alami's classical precision across symmetrical Maqam Hijaz Kar passages."
  },
  "Ya Khali El Bal": {
    lyricist: "Ahmed Taieb El-Alj / Moroccan Verse (أحمد الطيب العلج)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Composed by Brahim El Alami in 1971, 'Ya Khali El Bal' ('O Carefree Heart') pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "El-Maghreb Ya Bladi": {
    lyricist: "Ahmed Zaki Boukhriss (أحمد زكي بوخريص)",
    form: "Patriotic Moroccan Anthem (نشيد وطني مغربي)",
    backstory: "Composed by Brahim El Alami in 1975, 'El-Maghreb Ya Bladi' ('Morocco, My Homeland') celebrates national unity and heritage with uplifting orchestral brass in majestic Maqam Rast."
  },
  "Wallah Ma Nta Ma'ana": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Signature Moroccan Tarab Masterpiece (أغنية مغربية طربية)",
    backstory: "Written, composed, and sung by Fathallah Lamghari in 1968, 'Wallah Ma Nta Ma'ana' stands as one of the supreme jewels of modern Moroccan song, blending poignant zajal poetry with deeply expressive phrasing in Maqam Bayati on D."
  },
  "Rijal Allah": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Spiritual & Heritage Ode (قصيدة روحية وتراثية)",
    backstory: "Written and composed by Fathallah Lamghari in 1974, 'Rijal Allah' invokes the spiritual saints and centuries-old scholarly heritage of Fez and Morocco in noble, stately Maqam Rast on C."
  },
  "Allah Ala Raha": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Orchestral Moroccan Tarab (أغنية طربية أوركسترالية)",
    backstory: "Released in 1971, 'Allah Ala Raha' is celebrated across the Maghreb for its serene orchestral prelude and sweeping, lyrical string responses in minor-toned Maqam Nahawand."
  },
  "Kass El Bellar": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Fassi Poetic Tarab Classic (أغنية فاسية طربية)",
    backstory: "Written and composed by Fathallah Lamghari in 1972, 'Kass El Bellar' ('The Crystal Cup') reflects the refined poetic sensibility of his native Fez, pairing intimate solo oud phrasing with Maqam Bayati."
  },
  "Rah Khallani": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Lyrical Romantic Ballad (أغنية عاطفية)",
    backstory: "Written and composed by Lamghari in 1976, 'Rah Khallani' ('He Left Me Behind') channels quiet heartbreak through smooth, flowing melodic lines in Maqam Kurd on D."
  },
  "Allah Ykemmel Rjak": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Moroccan Wedding & Blessing Anthem (أغنية أفراح خالدة)",
    backstory: "Written and composed by Fathallah Lamghari in 1978, 'Allah Ykemmel Rjak' became an indispensable anthem at Moroccan weddings and family celebrations, radiating warmth and joy in Maqam Rast."
  },
  "Da'at Li Nouara": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Poetic Allegory Ballad (أغنية رمزية)",
    backstory: "Written and composed by Lamghari in 1969, 'Da'at Li Nouara' ('I Lost a Blossom') uses delicate floral symbolism to express lost affection in expressive Maqam Nahawand on D."
  },
  "Elly Bnitou El Rih Ddah": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Poetic Tarab Lament (أغنية طربية)",
    backstory: "Written and composed by Lamghari in 1973, 'Elly Bnitou El Rih Ddah' ('What I Built, the Wind Carried Away') harnesses the poignant microtonal intervals of Maqam Saba on D."
  },
  "Khasara Fik Gharami": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Dramatic Concert Classic (أغنية مسرحية طربية)",
    backstory: "Released in 1975, 'Khasara Fik Gharami' showcases Fathallah Lamghari's dramatic vocal authority and emotional intensity across Maqam Kurd on D."
  },
  "Nida' Al-Hassan": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Historic Green March National Anthem (نشيد المسيرة الخضراء)",
    backstory: "Penned by Fathallah Lamghari in 1975 with music by Abdellatif Amrani during Morocco's Green March, 'Nida' Al-Hassan' ('Sawt Al-Hassan') became an immortal national anthem set in triumphant Maqam Ajam."
  },
  "Finek A Lahbib": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Tarab Ballad of Longing (أغنية طربية)",
    backstory: "Written and composed by Lamghari in 1970, 'Finek A Lahbib' ('Where Are You, Beloved?') pairs heartfelt Moroccan colloquial verse with the luminous E half-flat scale of Maqam Huzam."
  },
  "Ana F'arek Fareqni": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Moroccan Zajal Plea (أغنية زجلية)",
    backstory: "Written and composed by Lamghari in 1974, 'Ana F'arek Fareqni' draws on traditional Moroccan poetic idioms ('Ana F'arek') over warm, conversational phrasing in Maqam Bayati."
  },
  "Fi Qalbi Jorh Qdim": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Landmark Lyricist-Composer Collaboration (أغنية مغربية خالدة)",
    backstory: "Written by Fathallah Lamghari and famously sung by Abdelhadi Belkhayat in 1966, 'Fi Qalbi Jorh Qdim' was praised by Abdelhalim Hafez as a masterpiece of modern Arabic songwriting in Maqam Nahawand."
  },
  "El-Sennara": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Poetic Zajal Classic (أغنية زجلية عصرية)",
    backstory: "Penned by Fathallah Lamghari and composed by Abdessalam Amer in 1967, 'El-Sennara' pairs Lamghari's signature metaphorical wit with bright, crisp intervals in Maqam Rast."
  },
  "Moughyara": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "1980s Moroccan Pop-Tarab Classic (أغنية مغربية معاصرة)",
    backstory: "Written by Fathallah Lamghari and composed by Abdelati Amanna in 1985 for Latifa Raafat, 'Moughyara' became a massive pan-Maghrebi hit sparkling with rhythmic vitality in Maqam Rast."
  },
  "Mohal Yensak El Bal": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Classic Moroccan Love Song (أغنية عاطفية)",
    backstory: "Penned by Fathallah Lamghari in 1968 for Abdelhadi Belkhayat, 'Mohal Yensak El Bal' ('Impossible for the Mind to Forget You') exemplifies his gift for memorable, poetic Moroccan lyrics in Maqam Bayati."
  },
  "Daba Terja'ak Liyamek": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Expressive Moroccan Tarab (أغنية طربية)",
    backstory: "Written and composed by Lamghari in 1977, 'Daba Terja'ak Liyamek' combines prophetic poetic wisdom with dramatic augmented-second transitions in Maqam Hijaz on D."
  },
  "Aawed Rja'ti Tfakkri": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Reflective Late-1970s Tarab (أغنية طربية)",
    backstory: "Written and composed by Lamghari in 1979, 'Aawed Rja'ti Tfakkri' highlights subtle microtonal phrasing over the E half-flat scale of Maqam Sikah."
  },
  "Ya Fes Ya Dar El Ilm": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Homage to Fez (أغنية وطنية لفاس)",
    backstory: "Written and composed by Fathallah Lamghari in 1980 in tribute to his beloved native city of Fez ('O Fez, House of Knowledge'), celebrating Al-Qarawiyyin and Fassi culture in radiant Maqam Ajam."
  },
  "Qalbi Sbar": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Written and composed by Lamghari in 1972, 'Qalbi Sbar' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri) to underscore its theme of patient endurance."
  },
  "Habibi Ta'ala": {
    lyricist: "Ahmed El Bidaoui / Classical Verse (أحمد البيضاوي)",
    form: "Classical Moroccan Qasida (قصيدة مغربية كلاسيكية)",
    backstory: "Composed and sung by Ahmed El Bidaoui—revered as the Dean of Moroccan Classical Song—in 1958, 'Habibi Ta'ala' sets a benchmark for orchestral dignity and microtonal precision in noble Maqam Rast on C."
  },
  "Ya Sahib Al-Sawla Wal-Sawlajan": {
    lyricist: "Wajih Fahmi Salah (وجيه فهمي صلاح)",
    form: "Royal Independence-Era Ode (قصيدة ملكية ووطنية)",
    backstory: "Composed in 1956 shortly after Morocco's independence and the return of King Mohammed V, this grand symphonic ode pairs solemn national pride with triumphant brass fanfares in Maqam Ajam."
  },
  "Qol Liman Sadda Wa Khane": {
    lyricist: "Mohamed Ben El-Hussein (محمد بن الحسين)",
    form: "Classical Arabic Qasida (قصيدة فصحى)",
    backstory: "Composed by Ahmed El Bidaoui in 1962 on verses by Moroccan poet Mohamed Ben El-Hussein, 'Qol Liman Sadda Wa Khane' exemplifies his mastery of classical Arabic prosody over dramatic orchestral harmonies in Maqam Nahawand."
  },
  "Ya Ghazalan": {
    lyricist: "Classical Arabic & Andalusian Verse (شعر فصيح تراثي)",
    form: "Landmark Classical Qasida (قصيدة فصحى خالدة)",
    backstory: "Recorded in 1956, 'Ya Ghazalan' famously drew admiration from Farid Al Atrash during his historic visit to Morocco, who praised Ahmed El Bidaoui's classical craftsmanship and refined phrasing in Maqam Bayati on D."
  },
  "Ounchoudat Al-Hob": {
    lyricist: "Mohamed Ben El-Hussein / Classical Verse (محمد بن الحسين)",
    form: "Symphonic Classical Suite (قصيدة سيمفونية)",
    backstory: "Composed by Ahmed El Bidaoui in 1960, 'Ounchoudat Al-Hob' ('Hymn of Love') unfolds as an ambitious multi-movement orchestral suite celebrating spiritual and romantic devotion in Maqam Nahawand on D."
  },
  "Adha Al-Tana'i": {
    lyricist: "Ibn Zaydun (ابن زيدون)",
    form: "Andalusian Nuniya Qasida (النونية الأندلسية لابن زيدون)",
    backstory: "Composed in 1963 on 11th-century Cordoban poet Ibn Zaydun's immortal 'Nuniya' ('Adha Al-Tana'i Badilan Min Tadanina'), this monumental setting bridges Maghrebi-Andalusian heritage with deeply expressive Maqam Bayati."
  },
  "Ya Habiban": {
    lyricist: "Classical Arabic Verse (شعر فصيح)",
    form: "Lyrical Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Ahmed El Bidaoui in 1961, 'Ya Habiban' showcases his poised breath control, classical diction, and smooth melodic transitions in Maqam Kurd on D."
  },
  "Nahj Al-Burda": {
    lyricist: "Ahmed Shawqi (أحمد شوقي)",
    form: "Devotional Classical Qasida (قصيدة مديح نبوي)",
    backstory: "Composed in 1964 on Ahmed Shawqi's celebrated devotional ode, Ahmed El Bidaoui's 'Nahj Al-Burda' stands as a cornerstone of Moroccan religious-classical repertoire in stately Maqam Rast on C."
  },
  "Kam Ba'athna Ma'a Al-Nasim Salaman": {
    lyricist: "Ibn Al-Mu'tazz / Classical Verse (شعر فصيح تراثي)",
    form: "Poetic Classical Qasida (قصيدة فصحى)",
    backstory: "Recorded in 1965, 'Kam Ba'athna Ma'a Al-Nasim Salaman' ('How Often We Sent Greetings with the Breeze') pairs delicate classical imagery with the luminous E half-flat scale of Maqam Huzam."
  },
  "Afdihi In Hafidha Al-Hawa": {
    lyricist: "Ibn Al-Nabih Al-Masri (ابن النبيه المصري)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed in 1962 on verses by Ayyubid-era poet Ibn Al-Nabih, 'Afdihi In Hafidha Al-Hawa' channels tender devotion through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Ya Habibi Afiq": {
    lyricist: "Classical Arabic Verse (شعر فصيح)",
    form: "Early Radio Orchestra Qasida (تسجيل الإذاعة الوطنية)",
    backstory: "Recorded in 1959 with Morocco's National Radio Orchestra—which Ahmed El Bidaoui helped shape and lead—'Ya Habibi Afiq' highlights rich solo oud and violin dialogues in Maqam Bayati."
  },
  "Intidhar": {
    lyricist: "Mohamed Ben El-Hussein (محمد بن الحسين)",
    form: "Extended Classical Qasida (قصيدة طويلة)",
    backstory: "Composed by Ahmed El Bidaoui in 1966, 'Intidhar' ('Waiting') explores patient longing through sustained legato lines and refined orchestral counterpoint in Maqam Kurd on D."
  },
  "Al-Farha Al-Kubra": {
    lyricist: "Wajih Fahmi Salah (وجيه فهمي صلاح)",
    form: "Independence-Era Symphonic Ode (نشيد الاستقلال)",
    backstory: "Composed in November 1955 to celebrate King Mohammed V's return from exile and the dawn of Moroccan independence, 'Al-Farha Al-Kubra' ('The Greatest Joy') radiates historic jubilation in Maqam Rast."
  },
  "Lamma Enta Aref Inni Ahebbak": {
    lyricist: "Maamoun El Shennawi / Classical Verse (مأمون الشناوي)",
    form: "Classical Tarab Song (أغنية طربية أصيلة)",
    backstory: "Recorded in 1961, this expressive piece blends Cairene-inspired romantic lyricism with Ahmed El Bidaoui's formal precision across Maqam Hijaz on D."
  },
  "Dhikra Khalasi": {
    lyricist: "Classical Arabic Verse (شعر فصيح)",
    form: "Classical Tarab Composition (أغنية طربية)",
    backstory: "Composed by Ahmed El Bidaoui in 1963, 'Dhikra Khalasi' demonstrates his scholarly command of microtonal intervals and traditional cadence structures in Maqam Sikah."
  },
  "An Sirr Dam'i Betes'al Leih": {
    lyricist: "Moroccan & Levantine Lyricist (كلمات فصحى وعامية)",
    form: "Orchestral Tarab Ballad (أغنية طربية)",
    backstory: "Recorded in 1960, 'An Sirr Dam'i Betes'al Leih' ('Why Do You Ask About the Secret of My Tears?') pairs understated vocal dignity with warm string countermelodies in Maqam Nahawand."
  },
  "Sama'i Nahawand (Instrumental)": {
    lyricist: "Instrumental Composition (معزوفة موسيقية)",
    form: "Classical Ottoman-Arabic Sama'i in 10/8 (سماعي نهاوند)",
    backstory: "Composed by Ahmed El Bidaoui in 1964 in the classical 10/8 Samai Thaqil rhythmic cycle, 'Sama'i Nahawand' remains a prized instrumental repertoire piece studied by conservatory ensembles across Morocco and the Arab world."
  },
  "Dhikra Araqq Min Al-Rabi'": {
    lyricist: "Classical Arabic Poet (شعر فصيح)",
    form: "Poetic Elegy & Qasida (قصيدة رثاء وغزل)",
    backstory: "Composed by Ahmed El Bidaoui in 1967, 'Dhikra Araqq Min Al-Rabi'' ('A Memory More Delicate Than Spring') showcases poised dynamic control across symmetrical Maqam Hijaz Kar passages."
  },
  "Fou'adi Amrouhou Ajib": {
    lyricist: "Classical Arabic Verse (شعر فصيح تراثي)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Ahmed El Bidaoui in 1962, 'Fou'adi Amrouhou Ajib' ('My Heart's Affair Is Wondrous') pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Nida' Al-Watan": {
    lyricist: "Wajih Fahmi Salah (وجيه فهمي صلاح)",
    form: "Patriotic Moroccan Anthem (نشيد وطني مغربي)",
    backstory: "Composed by Ahmed El Bidaoui in 1957 on lyrics by Wajih Fahmi Salah, 'Nida' Al-Watan' ('Call of the Homeland') channels post-independence civic pride in bright, stately Maqam Ajam."
  },
  "Bint El Sultan": {
    lyricist: "Hassan Abou El Seoud / Cairene Shaabi Verse (حسن أبو السعود)",
    form: "Epochal Egyptian Shaabi-Tarab Anthem (أغنية شعبية طربية)",
    backstory: "Arranged by accordion virtuoso Hassan Abou El Seoud in 1974, 'Bint El Sultan' became Ahmed Adaweya's signature anthem across the Arab world, fusing infectious Cairene street rhythm with authentic mawwal phrasing in Maqam Bayati on D."
  },
  "Zahma Ya Donia Zahma": {
    lyricist: "Hassan Abou El Seoud / Hani Shenouda (هاني شنودة)",
    form: "Urban Cairo Pop-Shaabi Classic (أغنية شعبية عصرية)",
    backstory: "Composed and arranged by Hani Shenouda in 1977, 'Zahma Ya Donia Zahma' ('Crowded World, So Crowded') captured the bustling pulse of 1970s Cairo with punchy brass riffs and bright Maqam Rast phrasing."
  },
  "El-Sah El-Dah Embo": {
    lyricist: "Mohamed El-Melligi / Traditional Cairene Verse (محمد المليجي)",
    form: "Breakthrough Modern Shaabi Phenomenon (أغنية شعبية)",
    backstory: "Released in 1972, 'El-Sah El-Dah Embo' sparked a cultural revolution in Egyptian music, launching the modern urban Shaabi movement and turning Ahmed Adaweya into a household name in pure Maqam Bayati."
  },
  "Salametha Umm Hassan": {
    lyricist: "Hassan Abou El Seoud / Cairene Verse (حسن أبو السعود)",
    form: "Accordion-Driven Folk-Tarab Classic (أغنية شعبية طربية)",
    backstory: "Composed and arranged by Hassan Abou El Seoud in 1973, 'Salametha Umm Hassan' pairs witty neighborhood storytelling with lively microtonal accordion ornamentations in Maqam Rast on C."
  },
  "Ya Bint El Eih": {
    lyricist: "Hassan Abou El Seoud / Cairene Lyricist (حسن أبو السعود)",
    form: "Shaabi-Tarab Classic (أغنية طربية شعبية)",
    backstory: "Composed by Hassan Abou El Seoud in 1975, 'Ya Bint El Eih' highlights Ahmed Adaweya's remarkable vocal agility and soulful mawwal sensibility over expressive harmonies in Maqam Nahawand."
  },
  "Sabah El-Sabah": {
    lyricist: "Abdel Wahab Mohammed / Baligh Hamdi (عبد الوهاب محمد)",
    form: "Baligh Hamdi Shaabi-Tarab Crossover (أغنية طربية)",
    backstory: "Composed by legendary maestro Baligh Hamdi in 1978 specifically for Ahmed Adaweya—symbolizing his acceptance by Cairo's classical elite—'Sabah El-Sabah' radiates morning optimism in bright Maqam Ajam."
  },
  "Kollo Ala Kollo": {
    lyricist: "Hassan Abou El Seoud / Cairene Verse (حسن أبو السعود)",
    form: "High-Energy Wedding & Celebration Classic (أغنية أفراح شعبية)",
    backstory: "Composed by Hassan Abou El Seoud in 1979, 'Kollo Ala Kollo' became an indispensable Egyptian wedding staple, driven by relentless tabla grooves and festive phrasing in Maqam Bayati."
  },
  "Siba' El-Hawa": {
    lyricist: "Sayed Morsi / Sayed Makkawi (سيد مرسي)",
    form: "Cairene Tarab Masterpiece (أغنية طربية قاهرية)",
    backstory: "Composed by Sayed Makkawi in 1976 ('Ya Leil Ya Basha'), this acclaimed collaboration showcases Ahmed Adaweya's deep grounding in traditional Cairene tarab over the E half-flat scale of Maqam Huzam."
  },
  "Habibi Ya Asmar": {
    lyricist: "Hassan Abou El Seoud / Cairene Verse (حسن أبو السعود)",
    form: "Lyrical Shaabi-Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Hassan Abou El Seoud in 1976, 'Habibi Ya Asmar' softens the high-energy cabaret sound into an intimate, warm serenade set in smooth Maqam Kurd on D."
  },
  "Gamal El-Donia": {
    lyricist: "Mohamed El-Melligi / Alexandrian Verse (محمد المليجي)",
    form: "Alexandrian Coastal Serenade (أغنية إسكندرانية)",
    backstory: "Composed by Mohamed El-Melligi in 1975 ('Qamar Iskandarani'), this breezy tribute to Alexandria's seaside charm sparkles with festive quarter-tone intervals in Maqam Rast."
  },
  "Ya Helw Ya Meli": {
    lyricist: "Hassan Abou El Seoud / Cairene Verse (حسن أبو السعود)",
    form: "Egyptian Baladi Dance-Tarab (أغنية بلدي طربية)",
    backstory: "Composed by Hassan Abou El Seoud in 1977, 'Ya Helw Ya Meli' blends earthy Egyptian baladi percussion with vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Mawal El-Ghorba": {
    lyricist: "Traditional Egyptian Folk Verse (موال شعبي مصري)",
    form: "Improvisational Egyptian Mawwal (موال سبعاوي)",
    backstory: "Recorded in 1974, 'Mawal El-Ghorba Wal-Sabr' demonstrates Ahmed Adaweya's mastery of traditional Egyptian folk vocal improvisation, channeling raw emotion through the poignant intervals of Maqam Saba."
  },
  " Karkashangi": {
    lyricist: "Hassan Abou El Seoud / Cairene Folk Verse (حسن أبو السعود)",
    form: "Humorous Narrative Folk Song (أغنية فكاهية شعبية)",
    backstory: "Arranged by Hassan Abou El Seoud in 1976, 'Karkashangi Dabah Kabsho' delights audiences with theatrical humor, playful accordion riffs, and lively Cairene rhythmic pulse in Maqam Bayati."
  },
  "Haqik Alayya": {
    lyricist: "Farouk Salama / Cairene Lyricist (فاروق سلامة)",
    form: "Accordion-Led Tarab Ballad (أغنية طربية)",
    backstory: "Composed by renowned accordionist Farouk Salama in 1978, 'Haqik Alayya' pairs expressive solo accordion countermelodies with heartfelt vocal delivery in Maqam Nahawand on D."
  },
  "Al-Helw Wasal": {
    lyricist: "Hassan Abou El Seoud / Cairene Verse (حسن أبو السعود)",
    form: "Celebratory Entrance Anthem (أغنية احتفالية)",
    backstory: "Composed by Hassan Abou El Seoud in 1980, 'Al-Helw Wasal' ('The Sweet One Has Arrived') radiates wedding-hall jubilation and bright brass energy in Maqam Ajam."
  },
  "Mawal Ya Leil Ya Ein": {
    lyricist: "Traditional Cairene Mawwal Verse (موال ليالي وعين)",
    form: "Free-Rhythm Folk Mawwal (موال مصري)",
    backstory: "Recorded in 1975, this traditional 'Ya Leil Ya Ein' vocal showcase highlights Ahmed Adaweya's microtonal control and expressive breath phrasing in authentic Maqam Sikah."
  },
  "Shaykh El-Arab": {
    lyricist: "Hassan Abou El Seoud / Sa'idi Verse (حسن أبو السعود)",
    form: "Upper-Egyptian Sa'idi Anthem (أغنية صعيدية)",
    backstory: "Composed by Hassan Abou El Seoud in 1981, 'Shaykh El-Arab' honors Upper-Egyptian Sa'idi pride and hospitality with driving mizmar-inspired rhythms in Maqam Rast."
  },
  "Al-Nas El-Rayqa": {
    lyricist: "Ayman Bahgat Kamar (أيمن بهجت قمر)",
    form: "Modern Pan-Arab Duet (دويتو عربي معاصر)",
    backstory: "Composed by Mohamed Yehia on lyrics by Ayman Bahgat Kamar in 2010, 'Al-Nas El-Rayqa' united Ahmed Adaweya with Lebanese star Ramy Ayach in a smash hit celebrating joyful camaraderie in smooth Maqam Kurd."
  },
  "Bte'mel Eih Ya Habib": {
    lyricist: "Hassan Abou El Seoud / Cairene Verse (حسن أبو السعود)",
    form: "Expressive Shaabi-Tarab Song (أغنية طربية)",
    backstory: "Composed by Hassan Abou El Seoud in 1977, 'Bte'mel Eih Ya Habib' combines a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Ya Wad Ya Ta'il (Cabaret Suite)": {
    lyricist: "Salah Jahin (صلاح جاهين)",
    form: "Live Cairo Concert Medley (حفلة حية — توزيع شعبي)",
    backstory: "Performed live in Cairo in 1979, this spirited concert medley reimagines Kamal Al Taweel and Salah Jahin's classic with dazzling quarter-tone accordion flourishes in Maqam Hijaz Kar."
  },
  "Zourouni Kol Sana Marra": {
    lyricist: "Younis El-Qadi (يونس القاضي)",
    form: "Classical Taqtouqa (طقطوقة مصرية خالدة)",
    backstory: "Composed by Sayed Darwish in 1919 on lyrics by Younis El-Qadi, 'Zourouni Kol Sana Marra' ('Visit Me Once a Year') became one of the most cherished melodies across the entire Arab world—later immortalized by Fairuz—built on warm, unforgettable phrasing in Maqam Ajam."
  },
  "El-Helwa Di Qamet Te'gen": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Theatrical Dawn Workers' Anthem (لحن مسرحي شعبي)",
    backstory: "Written with longtime collaborator Badi' Khayri for the 1920 operetta 'Qoloulu Laha', 'El-Helwa Di Qamet Te'gen' celebrates Egyptian bakers and artisans rising at dawn, anchored in vibrant, folk-rooted Maqam Bayati on D."
  },
  "Ana Haweit W Intaheit": {
    lyricist: "Younis El-Qadi (يونس القاضي)",
    form: "Landmark Classical Dawr (دور غنائي)",
    backstory: "Composed in 1921 on lyrics by Younis El-Qadi, 'Ana Haweit W Intaheit' revolutionized the traditional Egyptian dawr by replacing rigid ornamental conventions with dramatic octave leaps and direct emotional expression in smooth Maqam Kurd."
  },
  "Salma Ya Salama": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Homecoming Theatrical Anthem (نشيد العودة)",
    backstory: "Composed in 1919 with lyrics by Badi' Khayri to welcome returning Egyptian workers and travelers after World War I, 'Salma Ya Salama' became a timeless pan-Arab and international classic in vibrant Maqam Hijaz on D."
  },
  "Biladi Biladi Biladi": {
    lyricist: "Younis El-Qadi / Inspired by Mustafa Kamil (يونس القاضي)",
    form: "National Anthem of Egypt (النشيد الوطني المصري)",
    backstory: "Composed by Sayed Darwish in 1923 on lyrics adapted by Younis El-Qadi from nationalist leader Mustafa Kamil's speeches, 'Biladi Biladi Biladi' was officially adopted as Egypt's national anthem in 1979, set in noble, resolute Maqam Ajam."
  },
  "Aho Dah Elly Sar": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "1919 Revolution Anthem (نشيد ثورة ١٩١٩)",
    backstory: "Written with Badi' Khayri during the 1919 Egyptian Revolution, 'Aho Dah Elly Sar' ('That Is What Happened') pairs defiant anti-colonial pride with dramatic, symmetrical intervals in Maqam Hijaz Kar."
  },
  "Ya Shadi El-Alhan": {
    lyricist: "Traditional / Sayed Darwish Circle (تراث الموشحات)",
    form: "Classical Muwashshah in 8/4 Masmoudi Kabir (موشح)",
    backstory: "Composed in 1918 in the stately 8/4 Masmoudi Kabir rhythmic cycle, 'Ya Shadi El-Alhan' ('O Singer of Melodies') showcases Sayed Darwish's supreme mastery of classical muwashshah architecture in pure Maqam Rast on C."
  },
  "El-Bahr Beyedhak Leih": {
    lyricist: "Younis El-Qadi (يونس القاضي)",
    form: "Alexandrian Coastal Taqtouqa (طقطوقة إسكندرانية)",
    backstory: "Composed in 1921 on lyrics by Younis El-Qadi, 'El-Bahr Beyedhak Leih' ('Why Is the Sea Laughing?') captures the sunlit humor of Sayed Darwish's native Alexandria over bright, buoyant intervals in Maqam Rast."
  },
  "Tala'at Ya Mahla Nourha": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Pastoral Dawn Theatrical Song (أغنية مسرحية)",
    backstory: "Composed in 1920 for the theatrical stage on lyrics by Badi' Khayri, 'Tala'at Ya Mahla Nourha' celebrates the rising morning sun ('Shams El-Shamousa') with radiant cadences in Maqam Jiharkah."
  },
  "Khoufi Ala Elly Hebbouh": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Theatrical Taqtouqa (طقطوقة مسرحية)",
    backstory: "Composed in 1922 ('Khafif El-Rouh Beyet'ageb'), this witty theatrical piece blends Cairene conversational charm with graceful melodic contours in minor-toned Maqam Nahawand."
  },
  "Dayya'ti Mostaqbal Hayati": {
    lyricist: "Younis El-Qadi (يونس القاضي)",
    form: "Expressive Classical Dawr (دور غنائي)",
    backstory: "Composed in 1921 on lyrics by Younis El-Qadi, 'Dayya'ti Mostaqbal Hayati' channels profound regret and emotional vulnerability through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Oum Ya Masri": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Patriotic Awakening March (نشيد وطني)",
    backstory: "Written with Badi' Khayri during the height of the 1919 national awakening, 'Oum Ya Masri' ('Rise, O Egyptian') summons civic pride and unity through bold, marching fanfares in Maqam Ajam."
  },
  "Shedd El-Hizam": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Working-Class Theatrical Anthem (لحن العمال)",
    backstory: "Composed in 1921 on lyrics by Badi' Khayri, 'Shedd El-Hizam Ala Westak' ('Tighten Your Belt') gave voice to everyday Egyptian workers and artisans through driving, infectious rhythms in Maqam Bayati."
  },
  "Wallah Testahil Ya Qalbi": {
    lyricist: "Bayram al-Tunisi (بيرم التونسي)",
    form: "Satirical & Poetic Taqtouqa (طقطوقة)",
    backstory: "Composed in 1922 on bitingly witty verses by poet Bayram al-Tunisi, 'Wallah Testahil Ya Qalbi' blends self-reproach with luminous E half-flat phrasing in Maqam Huzam."
  },
  "Min Youm Ma Habbeitak": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Operetta Romantic Ballad (أغنية من أوبريت العشرة الطيبة)",
    backstory: "Composed for the landmark 1920 operetta 'Al-Ashara Al-Tayyiba', 'Min Youm Ma Habbeitak' highlights Sayed Darwish's gift for tender, lyrical dramatic storytelling in Maqam Nahawand on D."
  },
  "Ya Nas Ana Moutt Fi Hobbi": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Theatrical Tarab Song (لحن مسرحي)",
    backstory: "Composed in 1920, 'Ya Nas Ana Moutt Fi Hobbi' pairs theatrical humor and expressive vocal agility with authentic quarter-tone intervals in Maqam Sikah."
  },
  "Mahsoubkom Endas": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Satirical Theatrical Showpiece (مونولوج مسرحي فكاهي)",
    backstory: "Written with Badi' Khayri in 1921, 'Mahsoubkom Endas' satirizes colonial-era affectations with hilarious Arabic–French wordplay set to brisk, sparkling phrasing in Maqam Rast."
  },
  "Fi Shar' Min": {
    lyricist: "Younis El-Qadi (يونس القاضي)",
    form: "Classical Dawr (دور غنائي)",
    backstory: "Composed in 1922 on lyrics by Younis El-Qadi, 'Fi Shar' Min' exemplifies Sayed Darwish's innovative modal architecture by combining a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Al-Ward Jamil (Ya Ward Ala Foll)": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Street-Call Theatrical Gem (لحن الباعة الجائلين)",
    backstory: "Composed in 1920, 'Ya Ward Ala Foll Wi Yasmin' famously transforms the authentic melodic street cries of Cairo's flower sellers into high musical art in joyful Maqam Rast."
  },
  "Ya Halawat El Donia": {
    lyricist: "Badi' Khayri (بديع خيري)",
    form: "Celebratory Theatrical Finale (خاتمة مسرحية)",
    backstory: "Composed in 1922 on lyrics by Badi' Khayri, 'Ya Halawat El Donia' ('How Sweet Is Life') closes on an uplifting note of optimism and communal joy in warm Maqam Kurd on D."
  },
  "Tamally Ma'ak": {
    lyricist: "Ahmed Ali Moussa (أحمد علي موسى)",
    form: "Mediterranean-Arabic Pop Ballad (أغنية رومانسية عالمية)",
    backstory: "Composed by Sherif Tag and arranged by Tarek Madkour in 2000 on lyrics by Ahmed Ali Moussa, 'Tamally Ma'ak' ('Always With You') became an international phenomenon—translated and covered in over a dozen languages—anchored by iconic Spanish guitar arpeggios in Maqam Nahawand."
  },
  "Nour El-Ain (Habibi)": {
    lyricist: "Ahmed Sheta (أحمد شتا)",
    form: "Flamenco-Arabic Pop Fusion (أغنية بوب متوسطية)",
    backstory: "Composed by Nasser El-Mezdawy and arranged by Hamid El Shaeri in 1996 on lyrics by Ahmed Sheta, 'Nour El-Ain' earned Amr Diab his first World Music Award and carried Egyptian Mediterranean pop onto global dance floors in Maqam Kurd on D."
  },
  "Amarain": {
    lyricist: "Mohamed Refai (محمد رفاعي)",
    form: "Maqsoum-Driven Pan-Arab Anthem (أغنية إيقاعية)",
    backstory: "Composed by Sherif Tag in 1999 on lyrics by Mohamed Refai, 'Amarain' ('Two Moons') pairs driving Egyptian maqsoum percussion with fiery flamenco guitar riffs and bold augmented-second transitions in Maqam Hijaz on D."
  },
  "We Yloumouni": {
    lyricist: "Adel Omar (عادل عمر)",
    form: "1990s Pop-Tarab Classic (أغنية طربية معاصرة)",
    backstory: "Composed by Amr Diab himself in 1994 on lyrics by Adel Omar, 'We Yloumouni' ('And They Blame Me') showcases his deep grounding in traditional Egyptian tarab phrasing and quarter-tone inflections in Maqam Bayati on D."
  },
  "El-Allem Allah": {
    lyricist: "Amir Teima (أمير طعيمة)",
    form: "Latin-Arabic Pop Anthem (أغنية بوب عصرية)",
    backstory: "Marking the breakout collaboration between Amr Diab, composer Amr Mostafa, and lyricist Amir Teima in 2000, 'El-Allem Allah' ('God Knows') fuses brisk Latin percussion with soaring vocal hooks in Maqam Kurd."
  },
  "Leily Nahary": {
    lyricist: "Khaled Tag El-Din (خالد تاج الدين)",
    form: "Mediterranean Dance-Pop Classic (أغنية بوب متوسطية)",
    backstory: "Composed by Amr Mostafa and arranged by Nader Hamdy in 2004 on lyrics by Khaled Tag El-Din, 'Leily Nahary' ('My Nights and Days') exemplifies Amr Diab's sleek 2000s Mediterranean sound in expressive Maqam Nahawand on D."
  },
  "Wayah": {
    lyricist: "Tamer Hussein (تامر حسين)",
    form: "Pan-Arab Summer Pop Anthem (أغنية صيفية عصرية)",
    backstory: "Composed by Amr Mostafa in 2009 on lyrics by Tamer Hussein, 'Wayah' ('With Her') dominated airwaves across the Arab world by weaving infectious quarter-tone string and synth hooks into bright Maqam Rast on C."
  },
  "Mayyal": {
    lyricist: "Adel Omar (عادل عمر)",
    form: "1980s Egyptian Pop Revolution Hit (أغنية الجيل)",
    backstory: "Composed by Haggag Abdelrahman and arranged by Hamid El Shaeri in 1988 on lyrics by Adel Omar, 'Mayyal' was the watershed hit that redefined modern Egyptian pop music with crisp synth-pop grooves in bright Maqam Ajam."
  },
  "Shouqna": {
    lyricist: "Magdi El-Naggar (مجدي النجار)",
    form: "Late-1980s Nostalgia Classic (أغنية عصرية)",
    backstory: "Composed and arranged by Hamid El Shaeri in 1989 on lyrics by Magdi El-Naggar, 'Shouqna' blends warm acoustic oud passages with 1980s electronic textures in heartfelt Maqam Bayati."
  },
  "Ana Ayesh": {
    lyricist: "Rabea El-Seoufy (ربيع السيوفي)",
    form: "Dramatic Orchestral Pop Ballad (أغنية عاطفية)",
    backstory: "Composed by Amr Mostafa for the 2003 album 'Allem Alby', 'Ana Ayesh' ('I Am Alive') builds from an intimate acoustic opening into sweeping, dramatic orchestral strings in Maqam Nahawand."
  },
  "Wahashtiny": {
    lyricist: "Mohamed Refai (محمد رفاعي)",
    form: "Romantic Acoustic-Pop Ballad (أغنية رومانسية)",
    backstory: "Composed by Amr Mostafa in 2004 on lyrics by Mohamed Refai, 'Wahashtiny' ('I Missed You') highlights tender vocal restraint and smooth melodic contours in Maqam Kurd on D."
  },
  "Kammel Kalamak": {
    lyricist: "Amir Teima (أمير طعيمة)",
    form: "Accordion-Inflected Pop-Tarab Ballad (أغنية عاطفية)",
    backstory: "Composed by Nasser El-Mezdawy in 2005 on lyrics by Amir Teima, 'Kammel Kalamak' ('Finish What You Were Saying') pairs moody Mediterranean accordion riffs with poignant phrasing in Maqam Nahawand."
  },
  "El-Leila De": {
    lyricist: "Ayman Bahgat Kamar (أيمن بهجت قمر)",
    form: "Festive Dance-Pop Anthem (أغنية احتفالية)",
    backstory: "Composed by Amr Mostafa in 2007 on lyrics by Ayman Bahgat Kamar, 'El-Leila De' ('Tonight') became an instant party and wedding staple across the Arab world, radiating energy in bright Maqam Ajam."
  },
  "Agmal Eyoun (Bourg El Hoot)": {
    lyricist: "Turki Al-Sheikh (تركي آل الشيخ)",
    form: "Viral Live Concert Favorite (أغنية حفلات جماهيرية)",
    backstory: "Composed by Amr Mostafa in 2017 on lyrics by Turki Al-Sheikh, 'Agmal Eyoun' ('Most Beautiful Eyes', nicknamed 'Bourg El Hoot') sparked a cultural phenomenon across concerts and social media in buoyant Maqam Rast."
  },
  "Awedouny": {
    lyricist: "Abdel Moneim Taha (عبد المنعم طه)",
    form: "Nubian-Inflected Pop-Tarab Classic (أغنية نوبية عصرية)",
    backstory: "Composed by Amr Tantawi and arranged by Hamid El Shaeri in 1998, 'Awedouny' ('They Accustomed Me') infuses sunny Nubian rhythmic grooves with warm quarter-tone melodies in Maqam Bayati."
  },
  "Habibi Ya Omri": {
    lyricist: "Magdi El-Naggar (مجدي النجار)",
    form: "1990s Tarab-Oriented Ballad (أغنية طربية)",
    backstory: "Composed by Amr Diab in 1993 on lyrics by Magdi El-Naggar, 'Habibi Ya Omri' leans into classic Egyptian tarab sensibility over the luminous E half-flat scale of Maqam Huzam."
  },
  "Allem Alby": {
    lyricist: "Walid Galal (وليد جلال)",
    form: "R&B-Arabic Pop Milestone (أغنية بوب عصرية)",
    backstory: "Co-composed by Amr Diab and Khaled Ezz in 2003 on lyrics by Walid Galal, 'Allem Alby' ('Teach My Heart') pioneered contemporary R&B-inflected grooves within smooth, modern Maqam Kurd."
  },
  "Ya Agmal Eyoun / Sebt Faragh Kbir": {
    lyricist: "Magdi El-Naggar (مجدي النجار)",
    form: "Poetic Ballad of Absence (أغنية عاطفية)",
    backstory: "Composed by Khalil Mustafa in 2013 on poignant lyrics by Magdi El-Naggar, 'Sebt Faragh Kbir' ('You Left a Huge Void') channels quiet heartbreak through the microtonal depths of Maqam Saba on D."
  },
  "Ba'ed El-Layali": {
    lyricist: "Mohamed Refai (محمد رفاعي)",
    form: "Dance-Floor Pop-Tarab Classic (أغنية إيقاعية)",
    backstory: "Composed by Khaled Ezz in 2000 on lyrics by Mohamed Refai, 'Ba'ed El-Layali' ('I Count the Nights') blends high-energy Mediterranean dance beats with symmetrical melodic hooks in Maqam Hijaz Kar."
  },
  "El-Hazz": {
    lyricist: "Ayman Bahgat Kamar (أيمن بهجت قمر)",
    form: "Contemporary Pop-Tarab Hit (أغنية عصرية)",
    backstory: "Composed by Mohamed Yehia in 2021 on lyrics by Ayman Bahgat Kamar ('Ya Ana Ya La'), this contemporary hit pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Ali El-Dahkaia": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Signature Upbeat Egyptian Classic (أغنية مصرية إيقاعية)",
    backstory: "Composed by Salah El-Sharnoubi in 1987 on lyrics by Bahaa El-Din Mohammed, 'Ali El-Dahkaia' ('Turn Up the Laughter') became Hany Shaker's ultimate concert anthem of joy, pairing bright Maqam Rast phrasing with infectious Cairene rhythm."
  },
  "Keda Bardo Ya Amar": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Breakthrough Early Tarab Hit (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1974 on lyrics by Mohamed Hamza, 'Keda Bardo Ya Amar' launched young Hany Shaker to pan-Arab stardom, introducing 'Amir Al-Ghena' Al-Arabi' with sweeping, lyrical contours in Maqam Nahawand."
  },
  "Helwa Ya Donia": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Early Solo Milestone (أغنية عاطفية)",
    backstory: "Composed by Mohamed El-Mougi in 1973 on lyrics by Mohamed Hamza, 'Helwa Ya Donia' ('How Sweet Is Life') marked Hany Shaker's debut solo recording, radiating youthful optimism in bright Maqam Ajam."
  },
  "Nesyani Saab Akeed": {
    lyricist: "Wael Hilal (وائل هلال)",
    form: "1980s Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Sami El-Hefnawi in 1989 on lyrics by Wael Hilal, 'Nesyani Saab Akeed' ('Forgetting Me Is Surely Hard') became a defining late-1980s romantic ballad built on expressive minor-second steps in Maqam Kurd."
  },
  "Lessah Btes'ali": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "Orchestral Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Khaled El-Amir for the acclaimed 2002 album 'Bahebak Ana', 'Lessah Btes'ali' ('You Still Ask') pairs poignant poetic reproach with graceful descending cadences in Maqam Nahawand."
  },
  "Garhy Ana": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Poignant 1990s Tarab Lament (أغنية طربية)",
    backstory: "Composed by Salah El-Sharnoubi in 1998 on lyrics by Bahaa El-Din Mohammed, 'Garhy Ana' ('My Own Wound') channels deep heartbreak through Maqam Saba's signature diminished-fourth tension."
  },
  "Ya Retni": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "1990s Egyptian Tarab Classic (أغنية طربية معاصرة)",
    backstory: "Composed by Salah El-Sharnoubi in 1999 on lyrics by Bahaa El-Din Mohammed, 'Ya Retni' ('If Only I Had...') stands as one of Hany Shaker's most beloved live-concert ballads, anchored in warm, soulful Maqam Bayati."
  },
  "El-Helm El-Gamil": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "Orchestral Pop-Tarab Title Track (أغنية عصرية طربية)",
    backstory: "Composed by Hussein Mahmoud in 1998 as the title track of Hany Shaker's landmark album, 'El-Helm El-Gamil' ('The Beautiful Dream') blends lush Cairo string writing with expressive Maqam Nahawand."
  },
  "Ghalta": {
    lyricist: "Salah El-Sharnoubi / Cairene Lyricist (صلاح الشرنوبي)",
    form: "Dramatic Orchestral Tarab (أغنية درامية)",
    backstory: "Composed by Salah El-Sharnoubi in 1995, 'Ghalta' ('A Mistake') builds dramatic emotional intensity around bold brass accents and the augmented second of Maqam Hijaz on D."
  },
  "Asaheb Meen": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "Philosophical Ballad on Friendship (أغنية اجتماعية وعاطفية)",
    backstory: "Composed by Sami El-Hefnawi in 1996 on lyrics by Mostafa Morsi, 'Asaheb Meen' ('Whom Should I Befriend?') reflects on trust and loyalty over conversational phrasing in Maqam Bayati."
  },
  "Bahebak Ya Ghaly": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "Uplifting Romantic Anthem (أغنية عاطفية)",
    backstory: "Composed by Walid Saad in 2003 on lyrics by Mostafa Morsi, 'Bahebak Ya Ghaly' ('I Love You, Dear One') radiates heartfelt affection and pure major-mode warmth in Maqam Ajam."
  },
  "Arabny Leek": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Modern Acoustic-Inflected Hit (أغنية عصرية)",
    backstory: "Composed by Riyad El-Hamshari in 2005 on lyrics by Bahaa El-Din Mohammed, 'Arabny Leek' ('Bring Me Closer to You') pairs contemporary acoustic guitar textures with smooth phrasing in Maqam Kurd."
  },
  "Shaware'": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Rhythmic Egyptian Tarab Classic (أغنية إيقاعية)",
    backstory: "Composed by Salah El-Sharnoubi in 1990 ('Shawer'), this spirited collaboration pairs lively Egyptian percussion with bright, agile intervals in Maqam Rast on C."
  },
  "Albi Malo": {
    lyricist: "Wael Hilal (وائل هلال)",
    form: "Mid-Tempo Tarab Favorite (أغنية طربية)",
    backstory: "Composed by Sami El-Hefnawi in 1991 on lyrics by Wael Hilal, 'Albi Malo' ('What Is Wrong with My Heart?') showcases Hany Shaker's gentle vocal ornaments and melodic poise in Maqam Bayati."
  },
  "Law Ya'ni": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Melancholic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Salah El-Sharnoubi in 1993 on lyrics by Bahaa El-Din Mohammed, 'Law Ya'ni' wraps quiet romantic vulnerability in rich, melancholic string arrangements in Maqam Nahawand."
  },
  "Hekayet Kol Asheq": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "Narrative Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Sami El-Hefnawi in 1994 on lyrics by Mostafa Morsi, 'Hekayet Kol Asheq' ('Every Lover's Story') unfolds with classical Cairene string elegance in Maqam Bayati."
  },
  "Mesh Ba'teb Aleik": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "Heartfelt Tarab Lament (أغنية طربية)",
    backstory: "Composed by Mohamed Diaa in 1997 on lyrics by Mostafa Morsi, 'Mesh Ba'teb Aleik' ('I Do Not Reproach You') channels dignified sorrow through the microtonal intervals of Maqam Saba."
  },
  "Eddeny Albi Tani": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Dramatic Romantic Plea (أغنية عاطفية)",
    backstory: "Composed by Salah El-Sharnoubi in 1996 on lyrics by Bahaa El-Din Mohammed, 'Eddeny Albi Tani' ('Give Me Back My Heart') builds emotional momentum across rising tetrachords in Maqam Kurd."
  },
  "Ma'ool": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Long-Form Classical Tarab (أغنية طويلة)",
    backstory: "Composed by maestro Ammar El-Sherei in 1992 on lyrics by Abdel Wahab Mohammed, 'Ma'ool' ('Is It Possible?') stands as an extended tarab showcase highlighting Hany Shaker's vocal agility in Maqam Rast."
  },
  "Esmak We Bas": {
    lyricist: "Wael Hilal (وائل هلال)",
    form: "Classical Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Farouk El-Sharnoubi in 1991 on lyrics by Wael Hilal, 'Esmak We Bas' ('Your Name Alone') centers directly on the quarter-tone Sikah tonic (Eqb4) for authentic Cairene tarab warmth."
  },
  "Ya Retak Ma'aya": {
    lyricist: "Hani Abdel Karim (هاني عبد الكريم)",
    form: "Modern Orchestral Ballad (أغنية عاطفية معاصرة)",
    backstory: "Composed by Walid Saad in 2016 on lyrics by Hani Abdel Karim, 'Ya Retak Ma'aya' ('I Wish You Were With Me') pairs sweeping contemporary string progressions with heartfelt phrasing in Maqam Nahawand."
  },
  "Esm Ala Waraq": {
    lyricist: "Nasser El-Gil (ناصر الجيل)",
    form: "Dramatic Contemporary Hit (أغنية درامية معاصرة)",
    backstory: "Composed by Essam Karika in 2016 on lyrics by Nasser El-Gil, 'Esm Ala Waraq' ('A Name on Paper') became a major late-2010s hit propelled by dramatic strings in Maqam Kurd."
  },
  "Baadak Malesh": {
    lyricist: "Nader Abdallah (نادر عبد الله)",
    form: "Contemporary Pop-Tarab Title Track (أغنية عصرية)",
    backstory: "Composed by Tamer Ashour in 2010 on lyrics by Nader Abdallah, 'Baadak Malesh' ('After You, I Have No One') bridges modern ballad pacing with classic minor-toned sensitivity in Maqam Nahawand."
  },
  "Habiby Hayaty": {
    lyricist: "Mohamed Rahim / Cairene Lyricist (محمد رحيم)",
    form: "Celebratory Romantic Song (أغنية احتفالية عاطفية)",
    backstory: "Composed by Mohamed Rahim in 2009, 'Habiby Hayaty' ('My Love, My Life') celebrates devotion with bright, uplifting melodic ascents in Maqam Ajam."
  },
  "Ahla Al-Layali": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "Festive Evening Pop-Tarab (أغنية احتفالية)",
    backstory: "Composed by Ashraf Salem in 2007 on lyrics by Mostafa Morsi, 'Ahla Al-Layali' ('Sweetest of Nights') unites lively Egyptian celebration rhythms with bright intervals in Maqam Rast."
  },
  "Tekhsari": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Dramatic Tarab Anthem (أغنية طربية)",
    backstory: "Composed by Salah El-Sharnoubi in 1999 on lyrics by Bahaa El-Din Mohammed, 'Tekhsari' ('You Lose') pairs resolute, assertive lyrics with bold brass and string accents in Maqam Hijaz."
  },
  "Katabetli El-Seneen": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "Nostalgic 1990s Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Sami El-Hefnawi in 1995 on lyrics by Mostafa Morsi, 'Katabetli El-Seneen' ('The Years Wrote for Me') reflects on passing time with classic Cairene tarab warmth in Maqam Bayati."
  },
  "Enta El-Sabab": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "1990s Dramatic Tarab Lament (أغنية طربية)",
    backstory: "Composed by Hussein Mahmoud in 1994 on lyrics by Mostafa Morsi, 'Enta El-Sabab' ('You Are the Reason') exemplifies Hany Shaker's deeply emotive 1990s delivery in Maqam Saba."
  },
  "Ana Hazartek Meno": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Narrative Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Salah El-Sharnoubi in 1993 on lyrics by Bahaa El-Din Mohammed, 'Ana Hazartek Meno' ('I Warned You About Him') unfolds through expressive upper-tetrachord phrases in Maqam Bayati."
  },
  "Berwaz Sourtek": {
    lyricist: "Ahmed Marzouk (أحمد مرزوق)",
   form: "Poetic Romantic Ballad (أغنية عاطفية)",
backstory: "Composed by Mohamed Yehia for the 2014 album 'Aghla Bashar', 'Berwaz Sourtek' ('The Frame of Your Picture') captures quiet nostalgia through lyrical phrasing in Maqam Nahawand."
},
"Aghla Bashar": {
lyricist: "Abdulaziz Ammar (عبد العزيز عمار)",
form: "Intimate Dedication Title Track (أغنية عاطفية)",
backstory: "Composed by Sameh Karim as the title track of his 2014 album, 'Aghla Bashar' ('Dearest Human Being') pairs tender, understated vocal delivery with smooth harmonies in Maqam Kurd."
},
"Ma'ak": {
lyricist: "Mohamed Refai (محمد رفاعي)",
form: "Mid-Tempo Romantic Pop-Tarab (أغنية عصرية)",
backstory: "Composed by Madyan in 2015 on lyrics by Mohamed Refai, 'Ma'ak' ('With You') radiates steady romantic warmth and bright melodic phrasing in Maqam Ajam."
},
"Law Betheb": {
lyricist: "Mostafa Morsi (مصطفى مرسي)",
form: "Acoustic-Orchestral Ballad (أغنية عاطفية)",
backstory: "Composed by Khaled Ezz in 1998 on lyrics by Mostafa Morsi, 'Law Betheb' ('If You Love') blends gentle acoustic guitar arpeggios with soft strings in Maqam Nahawand."
},
"Bahebak Ana": {
lyricist: "Mostafa Morsi (مصطفى مرسي)",
form: "Upbeat Tarab-Pop Anthem (أغنية إيقاعية)",
backstory: "Composed by Walid Saad in 2002 as the title track of 'Bahebak Ana', this joyful declaration of love sparkles with bright, upbeat intervals in Maqam Rast."
},
"Bekol El-Omr": {
lyricist: "Mostafa Morsi (مصطفى مرسي)",
form: "Soaring Romantic Ballad (أغنية عاطفية)",
backstory: "Composed by Amr Mostafa in 2002 on lyrics by Mostafa Morsi, 'Bekol El-Omr' ('With a Whole Lifetime') showcases Hany Shaker's ringing upper register across an uplifting chorus in Maqam Ajam."
},
"Sedeqeeni": {
lyricist: "Maamoun El Shennawi / Helmy Bakr (مأمون الشناوي)",
form: "Early 1980s Classical Tarab (أغنية طربية أصيلة)",
backstory: "Composed by Helmy Bakr in 1982, 'Sedeqeeni' ('Believe Me') bridges Hany Shaker's golden-era classical roots with his emerging 1980s solo identity in pure Maqam Bayati."
},
"Na'am Ya Habiby": {
lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
form: "Orchestral Tarab Classic (أغنية طربية)",
backstory: "Composed by Salah El-Sharnoubi in 1995 on lyrics by Bahaa El-Din Mohammed, 'Na'am Ya Habiby' opens with a lush symphonic Rast prelude that descends gracefully to the C tonic."
},
"El-Mafroud": {
lyricist: "Mostafa Morsi (مصطفى مرسي)",
form: "Introspective 1990s Ballad (أغنية عاطفية)",
backstory: "Composed by Riyad El-Hamshari in 1997 on lyrics by Mostafa Morsi, 'El-Mafroud' pairs subtle rhythmic syncopation with reflective, smooth phrasing in Maqam Kurd."
},
"Sebteni Leih": {
lyricist: "Mostafa Morsi (مصطفى مرسي)",
form: "1990s Tarab Lament (أغنية طربية)",
backstory: "Composed by Sami El-Hefnawi in 1996 on lyrics by Mostafa Morsi, 'Sebteni Leih' ('Why Did You Leave Me?') highlights the aching microtonal tension of Maqam Saba."
},
"Wa'd Menny": {
lyricist: "Hani Abdel Karim (هاني عبد الكريم)",
form: "Romantic Promise Ballad (أغنية عاطفية)",
backstory: "Composed by Walid Saad in 2005 on lyrics by Hani Abdel Karim, 'Wa'd Menny' ('A Promise from Me') delivers sincere emotional reassurance over warm harmonies in Maqam Nahawand."
},
"Mosh Hob We Bas": {
lyricist: "Khaled Tag El-Din (خالد تاج الدين)",
form: "Lyrical Romantic Ballad (أغنية عاطفية)",
backstory: "Composed by Mohamed Rahim in 2007 on lyrics by Khaled Tag El-Din, 'Mosh Hob We Bas' ('Not Just Love') pairs warm melodic phrasing with gentle orchestral accompaniment in Maqam Ajam."
},
"Hokm El-Hawa": {
lyricist: "Mostafa Morsi (مصطفى مرسي)",
form: "Traditional Egyptian Tarab Groove (أغنية طربية)",
backstory: "Composed by Farouk El-Sharnoubi in 1994 on lyrics by Mostafa Morsi, 'Hokm El-Hawa' ('The Rule of Passion') locks into an authentic, swaying Egyptian rhythmic groove in Maqam Bayati."
},
"Ensehaby": {
lyricist: "Nader Abdallah (نادر عبد الله)",
form: "Dignified Farewell Ballad (أغنية عاطفية)",
backstory: "Composed by Tamer Ashour in 2009 on lyrics by Nader Abdallah, 'Ensehaby' ('My Withdrawal') frames quiet, dignified heartbreak around smooth melodic contours in Maqam Kurd."
},
"Allah Hasbi Alaik": {
lyricist: "Nasser El-Gil (ناصر الجيل)",
form: "Dramatic Vocal Showpiece (أغنية درامية)",
backstory: "Composed by Hussein Mahmoud in 2010 on lyrics by Nasser El-Gil, 'Allah Hasbi Alaik' builds to a commanding vocal climax that spans the dramatic intervals of Maqam Hijaz on D."
},
"Bint Qalbi": {
lyricist: "Ayman Bahgat Kamar (أيمن بهجت قمر)",
form: "Affectionate Family Dedication (أغنية عاطفية وإنسانية)",
backstory: "Composed by Khaled Ezz in 2018 on tender lyrics by Ayman Bahgat Kamar, 'Bint Qalbi' ('Daughter of My Heart') radiates paternal warmth and pride in luminous Maqam Ajam."
},
"Kon Fayakon": {
lyricist: "Ahmed Shata (أحمد شتا)",
form: "Spiritual Devotional Invocation (ابتهال روحي)",
backstory: "Composed by Sherif Badr in 2021 on spiritual lyrics by Ahmed Shata, 'Kon Fayakon' ('Be, and It Is') channels solemn reverence and faith through resonant phrasing in Maqam Hijaz."
},
"Al-Hawiyya Arabi": {
lyricist: "Yasser Tawfiq / Pan-Arab Poet (ياسر توفيق)",
form: "Pan-Arab Patriotic Anthem (نشيد قومي عربي)",
backstory: "Composed by Amir Abdel Meguid in 2023, 'Al-Hawiyya Arabi' ('My Identity Is Arab') celebrates shared cultural heritage across the Arab world with majestic orchestral brass in Maqam Rast."
},
"El-Youm Gameel": {
lyricist: "Tamer Hussein (تامر حسين)",
form: "Optimistic Contemporary Single (أغنية عصرية)",
backstory: "Composed by Madyan in 2024 on uplifting lyrics by Tamer Hussein, 'El-Youm Gameel' ('Today Is Beautiful') brings bright, sunlit optimism to Hany Shaker's recent catalog in Maqam Ajam."
},
"Ensa Elli Khan": {
lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
form: "Modern Emotive Single (أغنية عاطفية معاصرة)",
backstory: "Composed by Ahmed Zaeem in 2024 on lyrics by longtime collaborator Bahaa El-Din Mohammed, 'Ensa Elli Khan' ('Forget the One Who Betrayed') pairs contemporary production with expressive phrasing in Maqam Kurd."
},
"Qamar El-Layali": {
lyricist: "Hani Abdel Karim (هاني عبد الكريم)",
form: "Contemporary Romantic Tarab (أغنية طربية معاصرة)",
backstory: "Composed by Walid Saad in 2026 on lyrics by Hani Abdel Karim, 'Qamar El-Layali' ('Moon of the Nights') blends Hany Shaker's timeless Cairene tarab elegance with lush modern harmonies in Maqam Nahawand."
},
    "Fog El Nakhal": {
      lyricist: "Traditional Iraqi Folk (تراث عراقي)",
      form: "Baghdadi Maqam & Pasta (مقام عراقي وبستة)",
      backstory: "Immortalized by Nathem Al-Ghazali, this beloved Iraqi folk song in Maqam Hijaz bridges classical Baghdadi vocal improvisation with an infectious communal refrain."
    },
  "Ana Ba'shaqak": {
    lyricist: "Baligh Hamdi (بليغ حمدي)",
    form: "Long-Form Orchestral Tarab (أغنية طويلة)",
    backstory: "Written and composed by Baligh Hamdi in 1984 specifically for Mayyada El Hennawy, 'Ana Ba'shaqak' ('I Adore You') became her signature pan-Arab masterpiece, uniting sweeping symphonic strings with her velvety, commanding delivery in Maqam Nahawand."
  },
  "El-Hob Elli Kan": {
    lyricist: "Baligh Hamdi (بليغ حمدي)",
    form: "Long-Form Concert Tarab Epic (أغنية طويلة)",
    backstory: "Written and composed by Baligh Hamdi in 1985, 'El-Hob Elli Kan' ('The Love That Was') stands as a towering milestone of 1980s classical tarab, unfolding across extended orchestral and vocal improvisations in Maqam Bayati on D."
  },
  "Kan Ya Makan": {
    lyricist: "Omar Batisha (عمر بطيشة)",
    form: "Nostalgic Orchestral Tarab (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1986 on poetic lyrics by Omar Batisha, 'Kan Ya Makan' ('Once Upon a Time') captures bittersweet memory through lush string countermelodies and smooth, expressive phrasing in Maqam Kurd on D."
  },
  "Ne'ma El-Nesyan": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Philosophical Tarab Classic (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1987 on lyrics by Abdel Wahab Mohammed, 'Ne'ma El-Nesyan' ('The Blessing of Forgetting') balances dignified reflection with crisp quarter-tone precision in noble Maqam Rast on C."
  },
  "Sidi Ana": {
    lyricist: "Baligh Hamdi / Abdel Rahim Mansour (بليغ حمدي)",
    form: "Dramatic Orchestral Tarab (أغنية درامية طربية)",
    backstory: "Released in 1988, 'Sidi Ana' showcases Mayyada El Hennawy's theatrical intensity and effortless breath control as she navigates dramatic orchestral climaxes in Maqam Nahawand on D."
  },
  "Alouli El-Nisyan": {
    lyricist: "Abdel Rahman el-Abnudi (عبد الرحمن الأبنودي)",
    form: "Poetic Tarab Lament (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1989 on verses by poet Abdel Rahman el-Abnudi, 'Alouli El-Nisyan' ('They Told Me Forgetting...') harnesses the deeply poignant microtonal intervals of Maqam Saba on D."
  },
  "Fouta W Ba'dak": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Classical Abdelwahab Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Mohammed Abdelwahab in 1982 ('Fatet Sana') on lyrics by Hussein Al-Sayed, this landmark collaboration introduced Mayyada El Hennawy's classical poise to Cairo's golden-era repertoire in luminous Maqam Rast on C."
  },
  "Fi Youm Wa Leila (Mechwari)": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Late-Sunbati Classical Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Riad Al Sunbati in 1981—one of the final works penned by the legendary maestro before his passing—'Mechwari' was entrusted to Mayyada El Hennawy on the luminous E half-flat scale of Maqam Huzam."
  },
  "Ashwaq": {
    lyricist: "Mustafa Abdel Rahman (مصطفى عبد الرحمن)",
    form: "Classical Qasida & Tarab (قصيدة وأغنية طربية)",
    backstory: "Also composed by Riad Al Sunbati in 1981, 'Ashwaq' ('Longings') highlights Mayyada El Hennawy's Aleppine classical training and resonant lower register in traditional Maqam Bayati on D."
  },
  "Ya Ghayeb La Teghib": {
    lyricist: "Morsi Gamil Aziz / Cairene Lyricist (مرسي جميل عزيز)",
    form: "Dramatic Egyptian Tarab (أغنية طربية)",
    backstory: "Composed by Mohammed El Mougi in 1983, 'Ya Ghayeb La Teghib' pairs bold Cairene orchestral phrasing with vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Ana A'mel Eih": {
    lyricist: "Samir El-Ta'er (سمير الطائر)",
    form: "Concert Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1990 on lyrics by Samir El-Ta'er, 'Ana A'mel Eih' ('What Can I Do?') demonstrates Mayyada El Hennawy's sustained legato mastery in smooth Maqam Kurd."
  },
  "Touba": {
    lyricist: "Walid Raziq (وليد رزيق)",
    form: "1990s Neo-Tarab Classic (أغنية طربية معاصرة)",
    backstory: "Composed by Salah El Sharnoubi in 1994 on lyrics by Walid Raziq, 'Touba' ('Repentance') revitalized Mayyada's repertoire for 1990s audiences with driving rhythms and expressive ornaments in Maqam Bayati."
  },
  "Baini W Bainak": {
    lyricist: "Mostafa Morsi (مصطفى مرسي)",
    form: "Romantic Orchestral Classic (أغنية عاطفية)",
    backstory: "Composed by Sami El-Hefnawi in 1992 on lyrics by Mostafa Morsi, 'Baini W Bainak' ('Between Me and You') radiates warmth and orchestral elegance in bright Maqam Ajam."
  },
  "Indi Kalam": {
    lyricist: "Abdulrahman Al-Abnudi (عبد الرحمن الأبنودي)",
    form: "Poetic Orchestral Tarab (أغنية طربية)",
    backstory: "Composed by Jamal Salameh in 1993 on lyrics by Abdel Rahman el-Abnudi, 'Indi Kalam' ('I Have Words to Say') showcases refined modal phrasing rooted in authentic Maqam Sikah."
  },
  "Ba'd El-Foraq": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Accordion-Inflected Tarab Song (أغنية طربية)",
    backstory: "Composed by Farouk Salama in 1991 ('Ghayyart Hayati') on lyrics by Mohamed Hamza, this expressive work pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Ummi (I Yearn for My Mother's Bread)": {
    lyricist: "Mahmoud Darwish (محمود درويش)",
    form: "Modern Committed Qasida (قصيدة ملتزمة)",
    backstory: "Composed and recorded in 1976 from his landmark album 'Promises of the Storm' ('Wu'ud Min Al-Asifa'), Marcel Khalife's setting of Mahmoud Darwish's poem 'Ahinnu Ila Khubzi Ummi' became an eternal anthem of maternal love and homeland across the Arab world in Maqam Nahawand."
  },
  "Rita Wal-Bunduqiyya": {
    lyricist: "Mahmoud Darwish (محمود درويش)",
    form: "Oud & Voice Poetic Ballad (قصيدة مغناة)",
    backstory: "Also introduced on his 1976 debut album, 'Rita Wal-Bunduqiyya' ('Rita and the Rifle') pairs Mahmoud Darwish's tender, conflicted verses with Marcel Khalife's expressive solo oud phrasing in Maqam Kurd on D."
  },
  "Muntasib Al-Qamati Amshi": {
    lyricist: "Samih al-Qasim (سميح القاسم)",
    form: "Anthem of Dignity & Resilience (نشيد الكرامة)",
    backstory: "Composed in 1982 on verses by Palestinian poet Samih al-Qasim, 'Muntasib Al-Qamati Amshi' ('Upright I Walk') became a stirring choral and concert anthem of steadfastness in resolute Maqam Hijaz on D."
  },
  "Ya Bahriyyeh": {
    lyricist: "Talal Haidar (طلال حيدر)",
    form: "Lebanese Maritime Choral Song (أغنية جماعية)",
    backstory: "Composed in 1979 on evocative verses by Lebanese poet Talal Haidar, 'Ya Bahriyyeh' celebrates coastal camaraderie and resilience through energetic choral call-and-response in Maqam Bayati."
  },
  "Jawaz Al-Safar": {
    lyricist: "Mahmoud Darwish (محمود درويش)",
    form: "Poetic Qasida on Exile (قصيدة فصحى)",
    backstory: "Set to Mahmoud Darwish's famous poem 'Passport' in 1979, 'Jawaz Al-Safar' weaves stark oud accompaniment with dramatic dynamic shifts in minor-toned Maqam Nahawand on D."
  },
  "Usfur Tall Min El-Shubbak": {
    lyricist: "Talal Haidar (طلال حيدر)",
    form: "Poetic Folk-Allegory Song (أغنية رمزية)",
    backstory: "Composed by Marcel Khalife in 1979 on lyrics by Talal Haidar and famously sung with Al-Mayadine Ensemble vocalist Oumeima El Khalil, 'Usfur Tall Min El-Shubbak' symbolizes hope and liberation in bright Maqam Ajam."
  },
  "Inni Akhtartuka Ya Watani": {
    lyricist: "Ezzedine Al-Manasra (عز الدين المناصرة)",
    form: "Patriotic Choral Ode (قصيدة وطنية)",
    backstory: "Composed in 1983 on verses by poet Ezzedine Al-Manasra, 'Inni Akhtartuka Ya Watani' ('I Have Chosen You, My Homeland') unites collective choral power with noble intervals in Maqam Rast on C."
  },
  "Shay'un An Al-Watan": {
    lyricist: "Mahmoud Darwish / Talal Haidar (محمود درويش)",
    form: "Oud & Ensemble Meditation (مقطوعة غنائية)",
    backstory: "Recorded in 1980 with Al-Mayadine Ensemble, 'Shay'un An Al-Watan' reflects on memory and belonging over warm, conversational phrasing in Maqam Bayati."
  },
  "Bitaqat Hawiyya (Sajjil Ana Arabi)": {
    lyricist: "Mahmoud Darwish (محمود درويش)",
    form: "Dramatic Declamatory Qasida (قصيدة فصحى)",
    backstory: "Composed in 1978 on Mahmoud Darwish's iconic 1964 poem 'Identity Card' ('Write Down: I Am an Arab'), Marcel Khalife frames its defiant cadence with bold, symmetrical intervals in Maqam Hijaz Kar."
  },
  "Takassim (Oud Solo)": {
    lyricist: "Instrumental Composition (معزوفة عود منفردة)",
    form: "Modern Oud Taqsim (تقاسيم عود)",
    backstory: "Recorded in 1985, this solo oud improvisation showcases Marcel Khalife's revolutionary conservatory technique, expanding traditional Arabic maqam phrasing with polyphonic arpeggios and rhythmic counterpoint in Maqam Rast."
  },
  "Ala Hudud Al-Bahr": {
    lyricist: "Talal Haidar (طلال حيدر)",
    form: "Chamber-Folk Poetic Ballad (أغنية حجرة)",
    backstory: "Composed in 1984, 'Ala Hudud Al-Bahr' ('At the Edge of the Sea') pairs intimate cello and oud dialogues with reflective phrasing in smooth Maqam Kurd on D."
  },
  "Nami Ya Saghira": {
    lyricist: "Talal Haidar / Lebanese Verse (طلال حيدر)",
    form: "Poetic Lullaby (تهويدة غنائية)",
    backstory: "Composed in 1981, 'Nami Ya Saghira' ('Sleep, Little One') offers a tender, protective lullaby during Lebanon's turbulent years over the luminous E half-flat scale of Maqam Huzam."
  },
  "Fi Al-Bal Ughniya": {
    lyricist: "Mahmoud Darwish (محمود درويش)",
    form: "Elegiac Poetic Qasida (قصيدة رثاء وحنين)",
  backstory: "Released in 1986, 'Fi Al-Bal Ughniya' ('A Song on the Mind') channels quiet grief and remembrance through the deeply moving microtonal intervals of Maqam Saba on D."
},
"Jafra": {
lyricist: "Traditional Levantine Folk Verse (تراث فلسطيني وشامي)",
form: "Reimagined Levantine Folk Ballad (أغنية فولكلورية)",
backstory: "Arranged by Marcel Khalife in 1981, 'Jafra' revitalizes one of the Levant's most cherished traditional folk ballads with crisp acoustic ensemble rhythms in Maqam Bayati."
},
"Al-Qasida Al-Janoubiyya": {
lyricist: "Habib Sadeq / Southern Lebanese Verse (حبيب صادق)",
form: "Regional Poetic Tribute (قصيدة للجنوب)",
backstory: "Composed in 1987 in tribute to Southern Lebanon, 'Al-Qasida Al-Janoubiyya' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
},
  "Ya Habibti Ya Masr": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Iconic Egyptian Patriotic Anthem (نشيد وطني خالد)",
    backstory: "Composed by Baligh Hamdi in 1970 on lyrics by Mohamed Hamza, 'Ya Habibti Ya Masr' ('O My Beloved Egypt') became one of the most cherished patriotic anthems in modern Egyptian history, uniting national pride with Shadia's heartfelt sincerity in Maqam Rast on C."
  },
  "In Rah Mennek Ya Ein": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Cinema Maternal Lullaby (أغنية سينمائية عاطفية)",
    backstory: "Composed by Mounir Mourad on lyrics by Fathi Qoura for the 1957 film 'Irham Hubbi', 'In Rah Mennek Ya Ein' stands as one of Arabic cinema's most moving maternal lullabies, delivered with tender restraint in Maqam Nahawand."
  },
  "Ya Dabla El-Khotouba": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Engagement & Wedding Celebration Classic (أغنية خطوبة وأفراح)",
    backstory: "Composed by Mounir Mourad in 1955 on lyrics by Fathi Qoura, 'Ya Dabla El-Khotouba' ('O Engagement Ring') remains the essential celebratory song at engagement parties across the Arab world, sparkling in bright Maqam Ajam."
  },
  "Qoulou Li Ein El-Shams": {
    lyricist: "Magdi El-Naggar (مجدي النجار)",
    form: "Classic Egyptian Tarab Song (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1966 on lyrics by Magdi El-Naggar, 'Qoulou Li Ein El-Shams' ('Tell the Eye of the Sun') highlights Shadia's warm, conversational phrasing and expressive ornamentations in Maqam Bayati on D."
  },
  "El-Qalb Ye'shaq (Khoudni Ma'ak)": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Romantic Cinema Ballad (أغنية عاطفية)",
    backstory: "Composed by Baligh Hamdi in 1972 on lyrics by Mohamed Hamza, 'Khoudni Ma'ak' ('Take Me With You') pairs lush orchestral strings with Shadia's effortless lyrical grace in smooth Maqam Kurd."
  },
  "Wahyat Eineik": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Playful Cinema Hit (طقطوقة سينمائية)",
    backstory: "Composed by Mounir Mourad in 1956, 'Wahyat Eineik' showcases the effervescent comedic charm and vocal sparkle that earned Shadia the title 'Dalou'at El-Cinema Al-Arabiya' in bright Maqam Ajam."
  },
  "Faris Ahlami": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Golden-Era Cinema Ballad (أغنية سينمائية)",
    backstory: "Composed by Mounir Mourad for the 1959 film 'El-Mar'a El-Maghoula', 'Faris Ahlami' ('Knight of My Dreams') captures youthful romantic daydreaming in minor-toned Maqam Nahawand on D."
  },
  "Sayyed El-Habayeb": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Upbeat Cairene Cinema Song (أغنية مصرية إيقاعية)",
    backstory: "Composed by Mounir Mourad in 1961 on lyrics by Fathi Qoura, 'Sayyed El-Habayeb' radiates Cairene warmth and rhythmic vitality in traditional Maqam Bayati."
  },
  "Ala Esh El-Hob": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Romantic Cinema Classic (أغنية سينمائية)",
    backstory: "Composed by Mounir Mourad for the 1959 musical 'Esh El-Gharam', 'Ala Esh El-Hob' ('To the Nest of Love') bubbles with optimism and crisp quarter-tone inflections in Maqam Rast on C."
  },
  "Leilet El-Eid (Shadia Tribute / Ya Asmarani)": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Cairene Tarab Gem (أغنية طربية)",
    backstory: "Composed by Sayed Makkawi in 1964 on lyrics by Morsi Gamil Aziz ('Ya Asmarani El-Loun'), this classic pairs Cairene folk wit with the sweet E half-flat scale of Maqam Huzam."
  },
  "Mawal El-Sabr": {
    lyricist: "Abdel Rahman el-Abnudi (عبد الرحمن الأبنودي)",
    form: "Dramatic Cinema Monologue (موال درامي)",
    backstory: "Composed by Baligh Hamdi in 1968 on poignant verses by Abdel Rahman el-Abnudi, 'Mawal El-Sabr' reveals Shadia's dramatic depth as an actress and vocalist in Maqam Saba on D."
  },
  "Bost El-Qamar": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Nocturnal Cinema Serenade (أغنية سينمائية)",
    backstory: "Composed by Mohammed El Mougi in 1960 on lyrics by Morsi Gamil Aziz, 'Bost El-Qamar' ('I Kissed the Moon') blends whimsical romantic imagery with vibrant intervals in Maqam Hijaz on D."
  },
  "Haga Ghariba (with Abdelhalim)": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Iconic Cinema Vocal Duet (دويتو سينمائي خالد)",
    backstory: "Composed by Mounir Mourad on lyrics by Hussein Al-Sayed for the 1959 film 'Ma'boudat El-Gamahir', 'Haga Ghariba' unites Shadia and Abdelhalim Hafez in one of Arabic cinema's most beloved duets in Maqam Ajam."
  },
  "Ma'boudat El-Gamahir (Ana Liya Meen)": {
  lyricist: "Mohamed Hamza (محمد حمزة)",
form: "Intimate Cinema Ballad (أغنية سينمائية)",
backstory: "Composed by Baligh Hamdi for the 1967 musical drama 'Ma'boudat El-Gamahir', 'Ana Liya Meen Gheirak' highlights Shadia's tender vulnerability over authentic quarter-tone intervals in Maqam Sikah."
},
"Khoudni Ma'ak (Bayati Shuri)": {
lyricist: "Mohamed Hamza (محمد حمزة)",
form: "Expressive Tarab Song (أغنية طربية)",
backstory: "Composed by Baligh Hamdi in 1973 ('Wallah Waheshtena'), this warm, conversational favorite pairs a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
},
  "Essiniya": {
    lyricist: "Larbi Batma / Boujemaâ Hgour (العربي باطما / بوجميع)",
    form: "Moroccan Ghiwani Folk-Poetic Anthem (أغنية غيوانية تراثية)",
    backstory: "Recorded in 1972 by Casablanca pioneers Nass El Ghiwane, 'Essiniya' ('The Tea Tray') transformed everyday Moroccan hospitality into a profound poetic metaphor for community, solitude, and cultural memory over hypnotic bendir percussion in Maqam Bayati."
  },
  "Fine Ghadi Biya Khouya": {
    lyricist: "Larbi Batma / Omar Sayed (العربي باطما / عمر السيد)",
    form: "Gnawa-Inflected Social Protest Classic (أغنية غيوانية)",
    backstory: "Released in 1973, 'Fine Ghadi Biya Khouya' ('Where Are You Taking Me, Brother?') fused deep Gnawa guembri basslines and banjo riffs with urgent social questioning, earning Nass El Ghiwane acclaim as the 'Rolling Stones of Africa' in Maqam Rast."
  },
  "Mahmouma": {
    lyricist: "Larbi Batma (العربي باطما)",
    form: "Plaintive Banjo & Percussion Ballad (أغنية غيوانية)",
    backstory: "Released in 1974, 'Mahmouma' ('Burdened with Care') pairs Allal Yaâla's piercing acoustic banjo arpeggios with poignant zajal verse in minor-toned Maqam Nahawand."
  },
  "Allah Ya Moulana": {
    lyricist: "Traditional Moroccan Sufi Heritage / Nass El Ghiwane (تراث صوفي مغربي)",
    form: "Sufi Dhikr & Trance Invocation (ذكر وإنشاد غيواني)",
    backstory: "Recorded in 1973, 'Allah Ya Moulana' draws directly on Moroccan Sufi brotherhood chants (Jilala and Aissawa), building from a meditative opening into an ecstatic communal crescendo in Maqam Bayati."
  },
  "Ghir Khoudouni": {
    lyricist: "Larbi Batma (العربي باطما)",
    form: "Poetic Zajal Lament (أغنية زجلية)",
    backstory: "Released in 1975, 'Ghir Khoudouni' showcases lead vocalist Larbi Batma's raw, theatrical emotional power over stark acoustic accompaniment in smooth Maqam Kurd."
  },
  "Sabra W Shatila": {
    lyricist: "Larbi Batma / Omar Sayed (العربي باطما)",
    form: "Pan-Arab Elegiac Anthem (مرثية قومية)",
    backstory: "Composed in 1983, 'Sabra W Shatila' channels collective grief and solidarity across the Arab world through the deeply sorrowful microtonal intervals of Maqam Saba on D."
  },
  "Ya Bani El-Insan": {
    lyricist: "Omar Sayed / Larbi Batma (عمر السيد / العربي باطما)",
    form: "Humanist Zajal Call (قصيدة زجلية إنسانية)",
    backstory: "Released in 1976, 'Ya Bani El-Insan' ('O Children of Humankind') delivers a universal call for peace and brotherhood over driving polyrhythms in noble Maqam Rast."
  },
  "Lebtana": {
    lyricist: "Larbi Batma / Boujemaâ Hgour (العربي باطما)",
    form: "Allegorical Moroccan Folk Piece (أغنية غيوانية رمزية)",
    backstory: "Recorded in 1974, 'Lebtana' ('The Sheepskin') uses rich Moroccan folk symbolism and call-and-response vocals to critique vanity and social division in Maqam Bayati."
  },
  "Nerjak Ana La Tmensach": {
    lyricist: "Larbi Batma (العربي باطما)",
    form: "Soulful Plea of Remembrance (أغنية غيوانية)",
    backstory: "Released in 1977, 'Nerjak Ana La Tmensach' ('I Beseech You Not to Forget') pairs heartfelt Moroccan colloquial verse with the luminous E half-flat intervals of Maqam Huzam."
  },
  "El-Harraz": {
    lyricist: "Traditional Moroccan Malhoun / Sheikh Al-Jilali Mtired (تراث الملحون المغربي)",
    form: "Classical Malhoun Adaptation (قصيدة ملحون)",
    backstory: "Recorded in 1975, Nass El Ghiwane's electrifying adaptation of the classic Moroccan Malhoun narrative 'El-Harraz' brought centuries-old artisanal poetry to a new generation in Maqam Rast."
  },
  "Wach Hna Houma Hna": {
    lyricist: "Larbi Batma (العربي باطما)",
    form: "Philosophical Social Commentary (أغنية غيوانية)",
    backstory: "Released in 1978, 'Wach Hna Houma Hna' ('Are We Still Ourselves?') questions cultural alienation in a rapidly changing world over vibrant intervals in Maqam Hijaz on D."
  },
  "Taghounja": {
    lyricist: "Traditional Amazigh-Moroccan Ritual Verse (تراث مغربي أمازيغي)",
    form: "Ancient Rain-Invocation Chant (أغنية تراثية جماعية)",
    backstory: "Recorded in 1976, 'Taghounja' revives Morocco's ancient rural rain-prayer ceremony ('Tislit n Anzar'), celebrating communal hope and agricultural heritage in bright Maqam Ajam."
  },
  "Soubhan Allah Siftou": {
    lyricist: "Traditional Moroccan Zajal / Nass El Ghiwane (زجل مغربي)",
    form: "Poetic Meditation (أغنية غيوانية)",
  backstory: "Released in 1974, 'Soubhan Allah Siftou' blends contemplative Moroccan spiritual verse with authentic quarter-tone phrasing in Maqam Sikah."
},
"Ahl El-Hal": {
lyricist: "Traditional Aissawa & Sufi Verse (تراث عيساوي وصوفي)",
form: "Mystical Sufi-Folk Chant (إنشاد صوفي)",
backstory: "Recorded in 1979, 'Ahl El-Hal' ('People of the Spiritual State') draws on Meknes Aissawa trance traditions, unfolding over steady, meditative grooves in Maqam Kurd."
},
"Ya Sah": {
lyricist: "Larbi Batma / Omar Sayed (العربي باطما)",
form: "Ghiwani Dialogue Song (أغنية غيوانية)",
backstory: "Released in 1973, 'Ya Sah' ('O Companion') pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri) to underscore its urgent poetic dialogue."
},
  "Didi": {
    lyricist: "Cheb Khaled (الشاب خالد)",
    form: "Global Pop-Raï Milestone (أغنية راي عالمية)",
    backstory: "Released in 1992 and produced by Don Was, 'Didi' became the first Arabic-language song to chart across France and Europe, catapulting Orani Raï onto the global stage with infectious percussion and brass hooks in Maqam Nahawand."
  },
  "Aïcha": {
    lyricist: "Jean-Jacques Goldman / Cheb Khaled (جان جاك غولدمان / الشاب خالد)",
    form: "Franco-Arabic Pop Ballad (أغنية فرانكو-عربية)",
    backstory: "Written by French singer-songwriter Jean-Jacques Goldman with Arabic verses by Khaled in 1996, 'Aïcha' topped charts across Europe and the Arab world, showcasing Khaled's soaring tenor in smooth Maqam Kurd."
  },
  "Abdel Kader (1, 2, 3 Soleils)": {
    lyricist: "Traditional Algerian Sufi & Raï Verse (تراث جزائري)",
    form: "Live Sufi-Raï Anthem (حفلة حية — راي وتراث صوفي)",
    backstory: "Immortalized at the historic 1998 '1, 2, 3 Soleils' concert in Paris alongside Rachid Taha and Faudel, 'Abdel Kader' invokes Sufi saints Sidi Abdelkader El-Jilani and Sidi Boumediene in deeply soulful Maqam Bayati."
  },
  "C'est La Vie": {
    lyricist: "RedOne / Bilal Hajji / Cheb Khaled (ريدوان / الشاب خالد)",
    form: "International Dance-Pop Anthem (أغنية بوب راي عالمية)",
    backstory: "Produced by Moroccan-Swedish hitmaker RedOne in 2012, 'C'est La Vie' became a massive international summer anthem across the Maghreb, Middle East, and Europe in bright, celebratory Maqam Ajam."
  },
  "Wahrane Wahrane": {
    lyricist: "Ahmed Wahby (أحمد وهبي)",
    form: "Orani Homage & Nostalgia Ballad (أغنية وطنية لوهران)",
    backstory: "Originally composed by Orani musical pioneer Ahmed Wahby, Cheb Khaled's 1996 rendition of 'Wahrane Wahrane' pays heartfelt tribute to his beloved port city of Oran in traditional Maqam Bayati."
  },
  "El-Harba Wayn": {
    lyricist: "Cheb Khaled (الشاب خالد)",
    form: "1980s Algerian Youth Anthem (أغنية راي)",
    backstory: "Released in 1988, 'El-Harba Wayn' ('Where to Flee?') captured the restless aspirations of Algerian youth through driving gasba flute rhythms and bright intervals in Maqam Rast on C."
  },
  "Chebba": {
    lyricist: "Cheb Khaled / Safy Boutella (الشاب خالد / صافي بوتلة)",
    form: "Jazz-Raï Fusion Milestone (راي وجاز)",
    backstory: "Arranged by Algerian jazz composer Safy Boutella for the groundbreaking 1988 album 'Kutché', 'Chebba' bridged traditional Orani Raï vocals with sophisticated brass and acoustic arrangements in Maqam Rast."
  },
  "Sahra": {
    lyricist: "Cheb Khaled (الشاب خالد)",
    form: "Desert-Inspired Raï Anthem (أغنية راي)",
    backstory: "Title track of his acclaimed 1996 album, 'Sahra' evokes the vastness of the Sahara through sweeping percussion and dramatic augmented-second intervals in Maqam Hijaz on D."
  },
  "Bakhta": {
    lyricist: "Traditional Orani Bedouin Verse (تراث وهراني بدوي)",
    form: "Traditional Orani Bedouin-Raï (راي وهراني أصيل)",
    backstory: "Recorded in 1993, 'Bakhta' honors the rural Bedouin roots of Western Algerian Raï, highlighting Khaled's raw, melismatic vocal power in authentic Maqam Bayati."
  },
  "N'ssi N'ssi": {
    lyricist: "Cheb Khaled / Safy Boutella (الشاب خالد)",
    form: "Orchestral Raï Classic (أغنية راي أوركسترالية)",
    backstory: "Arranged by Safy Boutella for the 1993 album 'N'ssi N'ssi', this dramatic ballad surrounds Khaled's impassioned vocal delivery with lush string countermelodies in Maqam Nahawand on D."
  },
  "Walou Walou": {
    lyricist: "Cheb Khaled (الشاب خالد)",
    form: "Melodic Raï Ballad (أغنية راي عاطفية)",
    backstory: "Featured on his 1996 album 'Sahra', 'Walou Walou' highlights Khaled's effortless breath control and expressive legato phrasing in smooth Maqam Kurd on D."
  },
  "Alech Taadi": {
    lyricist: "Cheb Khaled (الشاب خالد)",
    form: "Cinematic Raï Classic (أغنية راي)",
    backstory: "Originally released on 'N'ssi N'ssi' (1993) and famously featured in Luc Besson's sci-fi film 'The Fifth Element' (1997), 'Alech Taadi' channels urgent emotional tension through Maqam Saba."
  },
  "Ya Rayah (1, 2, 3 Soleils)": {
    lyricist: "Dahmane El Harrachi (دحمان الحراشي)",
    form: "Live Chaâbi-Raï Tribute (تحية للشعبي الجزائري)",
    backstory: "Performed live at Paris Bercy in 1998 in tribute to Algerian Chaâbi master Dahmane El Harrachi, this iconic anthem of migration and homecoming rests on the E half-flat scale of Maqam Huzam."
  },
  "Zine Zina": {
    lyricist: "Cheb Khaled (الشاب خالد)",
    form: "Celebratory Maghrebi Raï Hit (أغنية راي احتفالية)",
  backstory: "Released on his 2004 album 'Ya-Rayi', 'Zine Zina' radiates North African wedding-hall joy and upbeat rhythmic drive in bright Maqam Ajam."
},
"Trig El-Lycee": {
lyricist: "Cheb Khaled (الشاب خالد)",
form: "Early Oran Cassette-Era Classic (راي الثمانينات)",
backstory: "Recorded in Oran in 1985 during the golden era of cassette-era Raï, 'Trig El-Lycee' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
},
  "Ya Msafer W Nasi Hawak": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Breakthrough Cinema Tarab Classic (أغنية سينمائية)",
    backstory: "Composed by Mohammed Abdelwahab on lyrics by Ahmed Rami for Leila Mourad's 1938 film debut 'Yahya El Hob', 'Ya Msafer W Nasi Hawak' launched her to instant stardom across the Arab world in expressive Maqam Nahawand."
  },
  "Albi Dalili": {
    lyricist: "Abou El Seoud El Ebiary (أبو السعود الإبياري)",
    form: "Golden-Era Cinema Anthem (أغنية سينمائية خالدة)",
    backstory: "Composed by Mohammed El Qasabgi on lyrics by Abou El Seoud El Ebiary for the 1947 musical 'Albi Dalili', this joyous anthem became Leila Mourad's signature song, sparkling in bright Maqam Ajam."
  },
  "Ana Albi Dalili (El-Hob Gamil)": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Classical Sunbati Cinema Song (أغنية طربية سينمائية)",
    backstory: "Composed by Riad Al Sunbati on lyrics by Hussein Al-Sayed for the 1948 film 'Anbar', 'El-Hob Gamil' ('Love Is Beautiful') radiates luminous optimism and pure quarter-tone clarity in Maqam Rast on C."
  },
  "Is'al Alayya": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Cairene Cinema Tarab Classic (أغنية طربية)",
    backstory: "Composed by Riad Al Sunbati on lyrics by Maamoun El Shennawi for the 1951 film 'Habib El-Rouh', 'Is'al Alayya' highlights Leila Mourad's crystalline diction and warm emotional poise in Maqam Bayati."
  },
  "Sanatein Wana Ahayel Fik": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Playful Romantic Cinema Song (أغنية عاطفية)",
    backstory: "Composed by Raouf Zehni on lyrics by Maamoun El Shennawi for the 1951 film 'Adam wa Hawwa', 'Sanatein Wana Ahayel Fik' charms listeners with conversational wit in smooth Maqam Kurd."
  },
  "Eini Betref W Rassi Betlef": {
    lyricist: "Abou El Seoud El Ebiary (أبو السعود الإبياري)",
    form: "Iconic Comedic Cinema Duet (دويتو سينمائي)",
    backstory: "Composed by her brother Mounir Mourad for the 1949 classic 'Ghazal El Banat', this beloved duet with comedic legend Najib El-Rihani bubbles with wit and crisp intervals in Maqam Rast on C."
  },
  "Abgad Hawaz": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Whimsical Cinema Showpiece (أغنية استعراضية)",
    backstory: "Composed by Mounir Mourad on lyrics by Hussein Al-Sayed for 'Ghazal El Banat' (1949), 'Abgad Hawaz' turns an Arabic reading lesson into a playful, unforgettable melody in bright Maqam Ajam."
  },
  "Ra'id El-Habayeb": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Classical Sunbati Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Riad Al Sunbati on lyrics by poet Ahmed Rami for the 1945 film 'Leila Bint El-Fuqara', 'Ra'id El-Habayeb' showcases Leila Mourad's effortless classical phrasing in Maqam Bayati."
  },
  "Leih Khallitni Ahebbak": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Poignant Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Kamal Al Taweel in 1954 on lyrics by Maamoun El Shennawi, 'Leih Khallitni Ahebbak' ('Why Did You Make Me Love You?') pairs tender heartbreak with sweeping strings in Maqam Nahawand on D."
  },
  "Monaia Fi Qorbo": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Classical Zakariya Ahmad Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by tarab master Zakariya Ahmad on lyrics by Ahmed Rami for the 1942 film 'Leila', 'Monaia Fi Qorbo' highlights Leila Mourad's classical poise over the luminous E half-flat scale of Maqam Huzam."
  },
  "Ya Aaz Min Eini": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Lyrical Cinema Ballad (أغنية سينمائية)",
    backstory: "Composed by Mohammed Fawzi on lyrics by Maamoun El Shennawi for the 1950 film 'Ward El-Gharam', 'Ya Aaz Min Eini' blends delicate romantic warmth with smooth melodic lines in Maqam Kurd."
  },
  "Hakka Alayya": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Expressive Classical Tarab (أغنية طربية)",
    backstory: "Composed by Riad Al Sunbati on lyrics by Ahmed Rami for the 1946 film 'El-Madi El-Maghoul', 'Hakka Alayya' harnesses the delicate microtonal pathos of Maqam Saba on D."
  },
  "Itmakhtari Ya Kheil": {
    lyricist: "Hussein Al-Sayed (حسين السيد)",
    form: "Equestrian Wedding Procession Song (زفة أفراح سينمائية)",
  backstory: "Composed by Riad Al Sunbati for the grand finale of 'Ghazal El Banat' (1949), 'Itmakhtari Ya Kheil' became an iconic wedding procession song across Egypt and the Arab world in vibrant Maqam Hijaz on D."
},
"Malish Amal": {
lyricist: "Hussein Al-Sayed (حسين السيد)",
form: "Cinema Tarab Song (أغنية سينمائية)",
backstory: "Composed by Mohammed Abdelwahab on lyrics by Hussein Al-Sayed for 'Ghazal El Banat' (1949), 'Malish Amal' pairs graceful Cairene lyricism with authentic quarter-tone phrasing in Maqam Sikah."
},
"Ya Qalbi Malak": {
lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
form: "Expressive Cinema Song (أغنية سينمائية)",
backstory: "Composed by Mounir Mourad in 1952 on lyrics by Maamoun El Shennawi, 'Ya Qalbi Malak' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
},
  "Al-Harraz": {
    lyricist: "Sheikh Al-Jilali Mtired (الشيخ الجيلالي امتيرد)",
    form: "Classical Moroccan Malhoun Qasida (قصيدة ملحون مغربية)",
    backstory: "Performed and popularized across Morocco by Meknes Malhoun master El Houcine Toulali in 1972, 'Al-Harraz' narrates the dramatic story of a lover disguising himself to rescue his beloved from a jealous guardian, set to intricate rhythmic cycles in noble Maqam Rast on C."
  },
  "Fatma": {
    lyricist: "Sheikh Bouazza / Traditional Meknesi Malhoun (الشيخ بوعزة)",
    form: "Meknesi Malhoun Love Qasida (قصيدة ملحون مكناسية)",
    backstory: "Recorded in 1974 with his renowned Meknes ensemble, 'Fatma' showcases El Houcine Toulali's crystal-clear articulation of classical Moroccan zajal poetry over warm, conversational phrasing in Maqam Bayati on D."
  },
  "Cham'a": {
    lyricist: "Sheikh Mohamed Ben Ali Weld Rzine (الشيخ محمد بن علي ولد ارزين)",
    form: "Allegorical Malhoun Qasida (قصيدة الشمعة)",
    backstory: "Interpreted by El Houcine Toulali in 1975, 'Cham'a' ('The Candle') stages a famous philosophical dialogue between a sleepless poet and a weeping candle, unfolded with poignant dynamic restraint in Maqam Nahawand."
  },
  "Zineb": {
    lyricist: "Traditional Moroccan Malhoun Poet (تراث الملحون المغربي)",
    form: "Classical Malhoun Qasida (قصيدة ملحون)",
    backstory: "Recorded in 1971, 'Zineb' highlights the hallmark sound of the Meknesi Malhoun school—pairing Toulali's authoritative baritone-tenor with traditional suisdi, taârija, and violin accompaniment in Maqam Rast."
  },
  "Jafni": {
    lyricist: "Traditional Moroccan Malhoun Verse (تراث الملحون)",
    form: "Poetic Malhoun Ballad (قصيدة ملحون عاطفية)",
    backstory: "Recorded in 1976, 'Jafni' ('My Eyelid') explores nocturnal longing and memory through smooth, flowing melodic cadences in Maqam Kurd on D."
  },
  "Ghalia": {
    lyricist: "Sheikh Thami Mdaghri (الشيخ التهامي المدغري)",
    form: "19th-Century Masterwork Qasida (قصيدة ملحون)",
    backstory: "Setting the celebrated verses of 19th-century poet Sheikh Thami Mdaghri in 1973, El Houcine Toulali brings dignified grace and traditional 'Harba' refrain structure to Maqam Bayati."
  },
  "El-Kas": {
    lyricist: "Traditional Moroccan Malhoun Verse (تراث الملحون)",
    form: "Philosophical Malhoun Ode (قصيدة ملحون)",
    backstory: "Recorded in 1977, 'El-Kas' ('The Cup') draws on classical Maghrebi poetic symbolism over the luminous E half-flat scale of Maqam Huzam."
  },
  "Meknes Ya Dar El-Moulouk": {
    lyricist: "El Houcine Toulali / Meknesi Verse (الحسين التولالي)",
    form: "Homage to Meknes (قصيدة وطنية لمكناس)",
    backstory: "Composed and performed by El Houcine Toulali in 1978 in tribute to his beloved imperial city of Meknes ('O Meknes, Abode of Kings'), celebrating its historic ramparts and artistic guilds in bright Maqam Ajam."
  },
  "Lalla Ghita": {
    lyricist: "Traditional Moroccan Malhoun Poet (تراث الملحون المغربي)",
    form: "Festive Malhoun Serenade (قصيدة ملحون)",
    backstory: "Recorded in 1974, 'Lalla Ghita' sparkles with traditional Moroccan ceremonial elegance and crisp quarter-tone intervals in Maqam Rast on C."
  },
  "Bint Bladi (Malhoun)": {
    lyricist: "El Houcine Toulali / Moroccan Zajal (الحسين التولالي)",
    form: "Moroccan Heritage Ode (قصيدة تراثية)",
    backstory: "Performed in 1979, 'Bint Bladi' honors Moroccan artisanal and poetic traditions with warm, grounded phrasing in Maqam Bayati."
  },
  "Salli Ala Mohamed": {
    lyricist: "Traditional Moroccan Madih & Malhoun Verse (مديح نبوي)",
    form: "Devotional Malhoun Madih (قصيدة مديح نبوي)",
    backstory: "Recorded in 1975, 'Salli Ala Mohamed' preserves the spiritual repertoire of Morocco's Malhoun guilds, anchored on the expressive E half-flat tonic of Maqam Sikah."
  },
  "Dam'i Jara": {
    lyricist: "Sheikh Al-Jilali Mtired (الشيخ الجيلالي امتيرد)",
    form: "Elegiac Malhoun Qasida (قصيدة رثاء وحنين)",
    backstory: "Recorded in 1976, 'Dam'i Jara' ('My Tears Flowed') harnesses the deeply moving microtonal intervals of Maqam Saba on D to convey profound poetic sorrow."
  },
  "Malika": {
    lyricist: "Traditional Moroccan Malhoun Poet (تراث الملحون)",
    form: "Narrative Malhoun Qasida (قصيدة ملحون)",
    backstory: "Recorded in 1977, 'Malika' showcases El Houcine Toulali's dramatic storytelling power and vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "El-Rabi' (Nuzhat Al-Ashiqin)": {
    lyricist: "Sheikh Abdelaziz El-Maghraoui (الشيخ عبد العزيز المغراوي)",
    form: "Pastoral Spring Malhoun Ode (قصيدة الربيع)",
    backstory: "Recorded in 1980 on classic verses celebrating the arrival of spring and blooming gardens, 'El-Rabi'' radiates communal joy in bright Maqam Ajam."
  },
  "Ahebbak Ya Habibi (Malhoun)": {
    lyricist: "Traditional Moroccan Malhoun Verse (تراث الملحون)",
    form: "Expressive Malhoun Qasida (قصيدة ملحون)",
    backstory: "Recorded in 1981, 'Tal Ghiyabak Ya Ghazali' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri) to heighten its poetic longing."
  },
  "Ma Fi Noum": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Lebanese Dabke-Pop Anthem (دبكة لبنانية معاصرة)",
    backstory: "Composed by Wissam Al Amir in 2011 on lyrics by Nizar Francis, 'Ma Fi Noum' ('No Sleep') became an international concert and wedding phenomenon, uniting driving Lebanese mountain percussion with Najwa Karam's ringing vocal power in Maqam Bayati on D."
  },
  "Khallini Shoufak Bil-Leil": {
    lyricist: "Hussein Ismail (حسين إسماعيل)",
    form: "Lebanese Mountain-Pop Classic (أغنية لبنانية)",
    backstory: "Composed by George Marderosian in 2009 on lyrics by Hussein Ismail, 'Khallini Shoufak Bil-Leil' ('Let Me See You at Night') showcases Najwa Karam's commanding upper register over energetic melodic turns in Maqam Kurd."
  },
  "Law Ma Btekzob": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Dramatic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Wissam Al Amir in 2012 on lyrics by Nizar Francis, 'Law Ma Btekzob' ('If Only You Didn't Lie') pairs sweeping symphonic string swells with impassioned phrasing in Maqam Nahawand."
  },
  "Shou Hal-Leila": {
    lyricist: "Najwa Karam (نجوى كرم)",
    form: "Celebratory Wedding & Festival Anthem (أغنية احتفالية)",
    backstory: "Written by Najwa Karam herself and composed by George Marderosian in 2007, 'Shou Hal-Leila' ('What a Night!') became an essential celebration staple across the Levant, anchored in bright Maqam Rast on C."
  },
  "Saharni": {
    lyricist: "Imad Shamseddine (عماد شمس الدين)",
    form: "2000s Tarab-Dabke Hit (أغنية طربية إيقاعية)",
    backstory: "Written and composed by Imad Shamseddine in 2003, 'Saharni' ('He Kept Me Awake') blends infectious Lebanese rhythmic drive with warm, expressive ornamentations in Maqam Bayati."
  },
  "Oyoun Qalbi": {
    lyricist: "Imad Shamseddine (عماد شمس الدين)",
    form: "Signature Lebanese Tarab-Pop (أغنية لبنانية طربية)",
    backstory: "Composed by Wissam Al Amir in 2001 on lyrics by Imad Shamseddine, 'Oyoun Qalbi' ('Eyes of My Heart') epitomizes why Najwa Karam is celebrated as 'Shams El-Oughniya El-Lebnaniya', sparkling in radiant Maqam Rast."
  },
  "Naghmet Hob": {
    lyricist: "Imad Shamseddine (عماد شمس الدين)",
    form: "Breakthrough Pan-Arab Hit (أغنية لبنانية)",
    backstory: "Written and composed by Imad Shamseddine in 1994, 'Naghmet Hob' ('Melody of Love') catapulted Zahlé-born Najwa Karam to pan-Arab stardom while proving that singing exclusively in authentic Lebanese dialect could conquer the entire Arab world in Maqam Bayati."
  },
  "Maghroumeh": {
    lyricist: "Issam Zgheib (عصام زغيب)",
    form: "Joyous Romantic Anthem (أغنية عاطفية احتفالية)",
    backstory: "Composed by Imad Shamseddine in 1998 on lyrics by Issam Zgheib, 'Maghroumeh' ('In Love') radiates unstoppable optimism and soaring vocal sustain in bright Maqam Ajam."
  },
  "Hayda Haki": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Lebanese Dabke-Pop Classic (أغنية لبنانية إيقاعية)",
    backstory: "Composed by Imad Shamseddine in 2007 on lyrics by Nizar Francis, 'Hayda Haki' ('Now That's Talk!') pairs spirited Lebanese mountain groove with smooth, confident phrasing in Maqam Kurd."
  },
  "Mawal Ya Leil (Ataba & Mijana)": {
    lyricist: "Traditional Zahlé & Lebanese Zajal (موال عتابا وميجانا)",
    form: "Improvised Lebanese Mawwal (موال لبناني)",
    backstory: "Recorded in 1996, this signature concert showcase honors Najwa Karam's roots in the Bekaa Valley city of Zahlé, highlighting her formidable vocal projection across Maqam Bayati on D."
  },
  "Kberna Ya Bayyi (with Wadih El Safi)": {
    lyricist: "Issam Zgheib (عصام زغيب)",
    form: "Iconic Father-Daughter Duet (دويتو لبناني خالد)",
    backstory: "Released in 2003 on lyrics by Issam Zgheib, 'Kberna Ya Bayyi' ('We Have Grown Up, Father') unites Najwa Karam with Lebanese legend Wadih El Safi in an unforgettable dialogue of filial devotion in Maqam Nahawand on D."
  },
  "Lashhad Hobbak": {
    lyricist: "Nizar Francis (نزار فرنسيس)",
    form: "Dramatic Lebanese Ballad (أغنية عاطفية درامية)",
    backstory: "Composed by Wissam Al Amir in 2010 on lyrics by Nizar Francis, 'Lashhad Hobbak' ('I Will Beg for Your Love') channels bold emotional vulnerability across Maqam Hijaz on D."
  },
  "Yakhsara": {
    lyricist: "Georges Karam / Lebanese Lyricist (جورج كرم)",
    form: "Poetic Ballad of Disillusionment (أغنية طربية)",
    backstory: "Released in 2015, 'Yakhsara' ('What a Shame') showcases Najwa Karam's dramatic restraint and expressive depth across the microtonal intervals of Maqam Saba on D."
  },
  "Bawsit Qabl El-Noum": {
    lyricist: "Hussein Ismail (حسين إسماعيل)",
    form: "Lyrical Evening Ballad (أغنية عاطفية)",
    backstory: "Composed by George Marderosian in 2015 on lyrics by Hussein Ismail, 'Bawsit Qabl El-Noum' ('A Kiss Before Sleep') weaves tender acoustic warmth with luminous E half-flat phrasing in Maqam Huzam."
  },
  "Mal'oun Abou El-Ishq": {
    lyricist: "Amer Lawand (عامر لاوند)",
    form: "Pan-Arab Dabke Hit (دبكة عربية معاصرة)",
    backstory: "Composed by Wissam Al Amir in 2019 on lyrics by Amer Lawand, 'Mal'oun Abou El-Ishq' became a massive viral and concert hit across the Arab world, pairing a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Bent Bladi": {
    lyricist: "Traditional Tetouani Zajal / Abdessadek Cheqqara (تراث تطواني)",
    form: "Tetouani Andalusian-Folk Anthem (طقطوقة تطوانية أندلسية)",
    backstory: "Recorded in 1968 by Tetouan maestro Abdessadek Cheqqara, 'Bent Bladi' became an eternal anthem of northern Moroccan pride and hospitality, bridging classical Andalusian-Moroccan string phrasing with joyous folk rhythms in Maqam Rast on C."
  },
  "Ya Bent El-Madina": {
    lyricist: "Tetouani Poetic Circle / Abdessadek Cheqqara (عبد الصادق شقارة)",
    form: "Tetouani Urban Tarab Classic (أغنية تطوانية طربية)",
    backstory: "Composed and performed by Abdessadek Cheqqara in 1970, 'Ya Bent El-Madina' celebrates the refined cultural life of Tetouan's historic medina, highlighting his expressive oud and upright violin phrasing in Maqam Bayati on D."
  },
  "Chams El-Achiya": {
    lyricist: "Traditional Andalusian San'a (صنعة أندلسية من نوبة الاستهلال)",
    form: "Andalusian Nawba Al-Istihlal (نوبة الاستهلال)",
    backstory: "One of the most iconic twilight melodies of the Al-Ala Andalusian tradition ('Chams El-Achiya', 'Evening Sun'), Abdessadek Cheqqara's 1965 interpretation brought this classic san'a from Nawba Al-Istihlal into every Moroccan home in pure Maqam Rast."
  },
  "Lalla Fatima": {
    lyricist: "Traditional Northern Moroccan Folk Verse (تراث تطواني وشمالي)",
    form: "Northern Moroccan Wedding & Celebration Classic (أغنية أفراح شمالية)",
    backstory: "Recorded in 1969, 'Lalla Fatima' remains an indispensable staple at weddings and family celebrations across Tetouan, Tangier, and Chefchaouen, propelled by infectious percussion in Maqam Bayati."
  },
  "Ayn Zora": {
    lyricist: "Abdessadek Cheqqara / Northern Moroccan Verse (عبد الصادق شقارة)",
    form: "Poetic Northern Moroccan Ballad (أغنية عاطفية)",
    backstory: "Composed by Abdessadek Cheqqara in 1972, 'Ayn Zora' weaves romantic imagery from northern Morocco into a lyrical, minor-toned arrangement in Maqam Nahawand."
  },
  "Ya Qalbi Khalli El-Hal": {
    lyricist: "Tetouani Zajal Poet / Abdessadek Cheqqara (زجل تطواني)",
    form: "Philosophical Tarab Song (أغنية طربية)",
    backstory: "Recorded in 1974, 'Ya Qalbi Khalli El-Hal' counsels patience and emotional serenity over the luminous E half-flat intervals of Maqam Huzam."
  },
  "Al-Madi Fat": {
    lyricist: "Abdessadek Cheqqara (عبد الصادق شقارة)",
    form: "Reflective Andalusian-Tarab Ballad (أغنية عاطفية)",
    backstory: "Composed by Cheqqara in 1975, 'Al-Madi Fat' ('The Past Has Passed') pairs wistful reflection with smooth, flowing melodic lines in Maqam Kurd on D."
  },
  "Gharam": {
    lyricist: "Andalusian-Inspired Verse / Abdessadek Cheqqara (عبد الصادق شقارة)",
    form: "Andalusian-Tarab Suite (قطعة طربية أندلسية)",
    backstory: "Recorded in 1971, 'Gharam' showcases Abdessadek Cheqqara's gift for uniting classical Al-Ala ensemble discipline with intimate romantic expression in Maqam Nahawand on D."
  },
  "Ya Rassoul Allah Khoud Biyadi": {
    lyricist: "Traditional Moroccan Sufi Madih Verse (مديح وسماع صوفي)",
    form: "Andalusian Sufi Madih & Sama' (مديح وسماع أندلسي)",
    backstory: "Recorded in 1976, 'Ya Rassoul Allah Khoud Biyadi' reflects Abdessadek Cheqqara's deep devotion to Tetouan's Sufi brotherhood repertoire, anchored on the expressive E half-flat tonic of Maqam Sikah."
  },
  "Tetouan Ya Madinati": {
    lyricist: "Abdessadek Cheqqara / Tetouani Poet (عبد الصادق شقارة)",
    form: "Homage to Tetouan (قصيدة وطنية لتطوان)",
    backstory: "Composed in 1978 in tribute to his native city of Tetouan ('The White Dove'), this celebratory ode radiates civic pride and Andalusian splendor in bright Maqam Ajam."
  },
  "Mawal Andalusi (Ya Layl)": {
    lyricist: "Classical Andalusian Poetry (شعر أندلسي فصيح)",
    form: "Improvised Andalusian Mawwal (موال أندلسي)",
    backstory: "Recorded in 1973, this free-rhythm vocal improvisation bridges classical Andalusian Nawba Al-Ushshaq phrasing with expressive solo violin responses in Maqam Bayati on D."
  },
  "Bint El-Sultan (Taqtouqa Jabaliya)": {
    lyricist: "Traditional Jbala & Rif Folk Verse (تراث جبالة والريف)",
    form: "Taqtouqa Jabaliya Folk Dance (طقطوقة جبلية)",
    backstory: "Recorded in 1970, this spirited 'Taqtouqa Jabaliya' celebrates the mountain music of the Jbala region surrounding Tetouan and Chefchaouen, driven by lively rhythms in Maqam Rast."
  },
  "Hubbi Laka": {
    lyricist: "Abdessadek Cheqqara (عبد الصادق شقارة)",
    form: "Andalusian-Flamenco Crossover (أغنية أندلسية)",
    backstory: "Composed in 1977—anticipating Cheqqara's celebrated collaborations with Spanish flamenco artists—'Hubbi Laka' highlights vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Faraq El-Habib": {
    lyricist: "Abdessadek Cheqqara (عبد الصادق شقارة)",
    form: "Poetic Tarab Lament (أغنية طربية)",
    backstory: "Recorded in 1979, 'Faraq El-Habib' ('Separation from the Beloved') channels deep longing through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Qad Kafani Ilmu Rabbi": {
    lyricist: "Imam Abdallah ibn Alawi Al-Haddad (الإمام عبد الله بن علوي الحداد)",
    form: "Spiritual Sufi Sama' Qasida (قصيدة سماع صوفي)",
    backstory: "Recorded in 1982, Abdessadek Cheqqara's reverent setting of Imam Al-Haddad's timeless spiritual poem pairs a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Tadry Leish Az'al Aleik": {
    lyricist: "Sami Al-Jumaan (سامي الجمعان)",
    form: "Pan-Arab Khaliji Breakthrough Classic (أغنية خليجية طربية)",
    backstory: "Composed by Bahraini maestro Anwar Abdallah in 1996 on lyrics by Sami Al-Jumaan, 'Tadry Leish Az'al Aleik' ('Do You Know Why I Get Upset with You?') catapulted Emirati star Ahlam to pan-Arab superstardom, anchored in deeply soulful Maqam Bayati on D."
  },
  "Ahsan": {
    lyricist: "Mansour Al-Shadi (منصور الشادي)",
    form: "High-Energy Emirati-Khaliji Anthem (أغنية إماراتية إيقاعية)",
    backstory: "Composed by Emirati hitmaker Fayez Al-Saeed in 2003 on lyrics by Mansour Al-Shadi, 'Ahsan' ('Better') became an instant wedding and concert staple across the Gulf, driven by infectious percussion in Maqam Rast on C."
  },
  "Motheer": {
    lyricist: "Jamal Al-Kuwari (جمال الكواري)",
    form: "Debut Khaliji Tarab Classic (أغنية خليجية)",
    backstory: "Composed by Aref Al-Zayani in 1995 on lyrics by Jamal Al-Kuwari, 'Motheer' introduced Ahlam's commanding, resonant voice to audiences across the Gulf in expressive Maqam Nahawand."
  },
  "Al-Thiqil San'a": {
    lyricist: "Ali Al-Khuwar (علي الخوار)",
    form: "Modern Khaliji Tarab Hit (أغنية خليجية معاصرة)",
    backstory: "Composed by Badr Al-Thawadi in 2006 on witty, confident lyrics by Emirati poet Ali Al-Khuwar, 'Al-Thiqil San'a' ('Playing Hard to Get Is an Art') pairs poised vocal authority with smooth Maqam Kurd on D."
  },
  "Nawayt": {
    lyricist: "Mansour Al-Shadi (منصور الشادي)",
    form: "Samri-Inflected Khaliji Classic (سامري خليجي)",
    backstory: "Composed by Tarek Mohammed in 2001 on lyrics by Mansour Al-Shadi, 'Nawayt' blends traditional Samri rhythmic groove with Ahlam's soaring vocal ornaments in Maqam Bayati."
  },
  "Ma Yassih Illa El-Sahih": {
    lyricist: "Sami Al-Jumaan (سامي الجمعان)",
    form: "Celebratory Gulf Concert Staple (أغنية خليجية)",
    backstory: "Composed by Badr Al-Thawadi in 1999 on lyrics by Sami Al-Jumaan, 'Ma Yassih Illa El-Sahih' ('Only What Is Right Prevails') radiates Gulf concert energy in luminous Maqam Rast on C."
  },
  "Ahtajlak Ana": {
    lyricist: "Sami Al-Jumaan (سامي الجمعان)",
    form: "Orchestral Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Anwar Abdallah in 1998 on lyrics by Sami Al-Jumaan, 'Ahtajlak Ana' ('I Need You') highlights Ahlam's sustained vocal power and dramatic phrasing in Maqam Nahawand on D."
  },
  "Hatha Ana": {
    lyricist: "Mansour Al-Shadi (منصور الشادي)",
    form: "Dramatic Declaration Anthem (أغنية درامية)",
    backstory: "Composed by Walid Al-Shami in 2006 on lyrics by Mansour Al-Shadi, 'Hatha Ana' ('This Is Who I Am') pairs bold orchestral statements with vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Talqa": {
    lyricist: "Sultan Al-Mujalli (سلطان المجلي)",
    form: "Modern Emirati Celebration Hit (أغنية إماراتية احتفالية)",
    backstory: "Composed by Fayez Al-Saeed in 2016 on lyrics by Sultan Al-Mujalli, 'Talqa' ('A Shot') overflows with festive Emirati wedding-hall energy and bright brass fanfares in Maqam Ajam."
  },
  "Yelazemni Khayalak": {
    lyricist: "Wشم / Washm (وشم)",
    form: "Poetic Khaliji Ballad (قصيدة مغناة)",
    backstory: "Composed by Nasser Al-Saleh in 2016, 'Yelazemni Khayalak' ('Your Memory Follows Me') pairs introspective romantic poetry with sweeping string lines in smooth Maqam Kurd."
  },
  "Lawha Mo'aqqada": {
    lyricist: "Ali Al-Khuwar (علي الخوار)",
    form: "Emotional Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Suhail Al-Zarouni in 2009 on lyrics by Ali Al-Khuwar, 'Lawha Mo'aqqada' ('A Complex Painting') channels emotional vulnerability through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Mawal Ya Leil (Khaliji Live)": {
    lyricist: "Traditional Gulf & Nabati Verse (موال خليجي ونبطي)",
    form: "Live Concert Mawwal (موال حي)",
    backstory: "Performed live in 2004, this free-rhythm concert improvisation showcases Ahlam's formidable vocal stamina and traditional Khaliji ornamentations over the luminous E half-flat scale of Maqam Huzam."
  },
  "Bghaydhak": {
    lyricist: "Mansour Al-Shadi (منصور الشادي)",
    form: "Spirited Khaliji Song (أغنية خليجية إيقاعية)",
    backstory: "Composed by Tarek Mohammed in 2013 on lyrics by Mansour Al-Shadi, 'Bghaydhak' ('I Will Make You Jealous') pairs playful poetic banter with authentic quarter-tone intervals in Maqam Sikah."
  },
  "Fadwa Oyounak": {
    lyricist: "Prince Khaled Al-Faisal (الأمير خالد الفيصل)",
    form: "Modern Khaliji Tarab Masterpiece (أغنية خليجية طربية)",
    backstory: "Composed by Saham in 2021 on verses by Prince Khaled Al-Faisal, 'Fadwa Oyounak' earned widespread acclaim across the Arab world, pairing a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Emarat Al-Khair": {
    lyricist: "Ali Al-Khuwar (علي الخوار)",
    form: "Patriotic Emirati Anthem (نشيد وطني إماراتي)",
    backstory: "Composed by Fayez Al-Saeed in 2011 on lyrics by Ali Al-Khuwar, 'Emarat Al-Khair' celebrates the United Arab Emirates with majestic orchestral brass and proud phrasing in Maqam Rast."
  },
"Lamdina Laqdima": {
    lyricist: "Said El-Moutawakil (سعيد المتوكل)",
    form: "Moroccan Heritage & City Ode (أغنية تراثية عصرية)",
    backstory: "Composed and sung by Fez-born artist Nouaamane Lahlou in 1995 on lyrics by Said El-Moutawakil, 'Lamdina Laqdima' ('The Old Medina') became his signature masterpiece, evoking the timeless alleyways, fountains, and craftsmanship of Fez through expressive oud phrasing in Maqam Bayati on D."
  },
  "Jbal El-Atlas": {
    lyricist: "Said El-Moutawakil (سعيد المتوكل)",
    form: "Symphonic Mountain Ode (قصيدة مغناة)",
    backstory: "Composed by Nouaamane Lahlou in 1997 on lyrics by Said El-Moutawakil, 'Jbal El-Atlas' ('The Atlas Mountains') celebrates Morocco's majestic peaks and Amazigh hospitality with soaring orchestral strings in noble Maqam Rast on C."
  },
  "Ahebbak Ya Watani": {
    lyricist: "Nouaamane Lahlou / Moroccan Poet (نعمان لحلو)",
    form: "Moroccan Patriotic Anthem (نشيد وطني مغربي)",
    backstory: "Composed and performed by Nouaamane Lahlou in 1999, 'Ahebbak Ya Watani' ('I Love You, My Homeland') became a cherished national classic across Morocco, radiating sincerity and pride in bright Maqam Ajam."
  },
  "Bladi Ya Zin El-Bouldan": {
    lyricist: "Ahmed Taieb El-Alj / Said El-Moutawakil (سعيد المتوكل)",
    form: "Pan-Moroccan Cultural Ode (أغنية وطنية)",
    backstory: "Released in 2002, 'Bladi Ya Zin El-Bouldan' ('My Country, Fairest of Lands') takes listeners on a lyrical journey across Morocco's diverse cities and regions over buoyant intervals in Maqam Rast."
  },
  "Al-Qantara": {
    lyricist: "Nouaamane Lahlou (نعمان لحلو)",
    form: "Philosophical Orchestral Ballad (أغنية فكرية وعاطفية)",
    backstory: "Written and composed by Nouaamane Lahlou in 1993 following his international musical studies in Miami and Cairo, 'Al-Qantara' ('The Bridge') celebrates dialogue between cultures in minor-toned Maqam Nahawand."
  },
  "Chefchaouen Ya Nouara": {
    lyricist: "Said El-Moutawakil (سعيد المتوكل)",
    form: "City Tribute Ode (أغنية وطنية لشفشاون)",
    backstory: "Composed in 2005 as part of Nouaamane Lahlou's celebrated series of musical portraits of Moroccan cities, 'Chefchaouen Ya Nouara' captures the serene blue-washed beauty of the Rif town in warm Maqam Bayati."
  },
  "Tafilalet": {
    lyricist: "Said El-Moutawakil (سعيد المتوكل)",
    form: "Desert & Oasis Tribute (أغنية تراثية لتافيلالت)",
    backstory: "Composed in 2001 in homage to the historic palm oases of Tafilalet, this evocative piece blends Malhoun-inspired melodic turns with vibrant augmented-second intervals in Maqam Hijaz on D."
  },
  "Zayzafoun": {
    lyricist: "Nouaamane Lahlou / Poetic Verse (نعمان لحلو)",
    form: "Intimate Oud & Voice Ballad (أغنية عاطفية)",
    backstory: "Composed and performed by Nouaamane Lahlou in 2004, 'Zayzafoun' ('Linden Blossom') pairs delicate solo oud accompaniment with tender, understated phrasing in smooth Maqam Kurd on D."
  },
  "Al-Ma'": {
    lyricist: "Nouaamane Lahlou (نعمان لحلو)",
    form: "Humanitarian & Environmental Ode (قصيدة إنسانية)",
    backstory: "Written and composed by Nouaamane Lahlou in 2008, 'Al-Ma'' ('Water') reflects on nature, stewardship, and life's fragility through sweeping, lyrical string writing in Maqam Nahawand on D."
  },
  "Qalbi Ma'ak": {
    lyricist: "Said El-Moutawakil (سعيد المتوكل)",
    form: "Moroccan Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Nouaamane Lahlou in 1996, 'Qalbi Ma'ak' ('My Heart Is With You') showcases his refined classical training over the luminous E half-flat scale of Maqam Huzam."
  },
  "Mawal Fassi (Ya Ahl El-Hal)": {
    lyricist: "Traditional Fassi & Andalusian Verse (موال فاسي تراثي)",
    form: "Improvised Fassi Mawwal (موال فاسي)",
    backstory: "Recorded in 1998, this solo vocal and oud improvisation honors the spiritual and Andalusian musical heritage of Fez, anchored on the expressive E half-flat tonic of Maqam Sikah."
  },
  "Essouira": {
    lyricist: "Said El-Moutawakil (سعيد المتوكل)",
    form: "Coastal City Tribute (أغنية وطنية للصويرة)",
    backstory: "Composed in 2006 in tribute to the Atlantic port city of Essaouira (Mogador), 'Essouira' blends breezy coastal optimism with subtle Gnaoua rhythmic echoes in bright Maqam Ajam."
  },
  "Rhama": {
    lyricist: "Nouaamane Lahlou (نعمان لحلو)",
    form: "Social & Humanitarian Ballad (أغنية إنسانية)",
    backstory: "Written and composed by Nouaamane Lahlou in 2010, 'Rhama' ('Compassion') channels empathy and social conscience through the deeply moving microtonal intervals of Maqam Saba on D."
  },
  "Ghazal Al-Atlas (Ifrane & Azrou)": {
    lyricist: "Said El-Moutawakil (سعيد المتوكل)",
    form: "Middle Atlas Pastoral Serenade (أغنية للأطلس المتوسط)",
    backstory: "Composed in 2003 in celebration of the Middle Atlas cedar highlands of Ifrane and Azrou, 'Ghazal Al-Atlas' pairs serene mountain imagery with smooth, flowing lines in Maqam Kurd on D."
  },
  "Ya Bladi Ya Aghla": {
    lyricist: "Nouaamane Lahlou (نعمان لحلو)",
    form: "Modern Moroccan Patriotic Song (أغنية وطنية)",
    backstory: "Composed and performed by Nouaamane Lahlou in 2012, 'Ya Bladi Ya Aghla' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri) to underscore its heartfelt devotion to Morocco."
  },
  "Waheshni Moot": {
    lyricist: "Faiq Hassan (فائق حسن)",
    form: "Breakthrough Iraqi-Khaliji Ballad (أغنية عراقية خليجية)",
    backstory: "Composed and sung by Majid Al Mohandis in 2005 on deeply evocative lyrics by his longtime creative partner Faiq Hassan, 'Waheshni Moot' ('I Miss You to Death') propelled him to pan-Arab superstardom, uniting Baghdadi vocal warmth with sweeping orchestral strings in Maqam Nahawand."
  },
  "Bein Eideya": {
    lyricist: "Faiq Hassan (فائق حسن)",
    form: "Modern Romantic Ballad (أغنية رومانسية)",
    backstory: "Composed by Majid Al Mohandis in 2009 on lyrics by Faiq Hassan, 'Bein Eideya' ('In My Hands') became an iconic wedding and concert staple across the Arab world, showcasing his silky tenor legato in smooth Maqam Kurd on D."
  },
  "Tnadik": {
    lyricist: "Yasser Al-Tuwaijri (ياسر التويجري)",
    form: "Pan-Arab Khaliji Tarab Masterpiece (أغنية خليجية طربية)",
    backstory: "Composed by Ahmed Al-Harami in 2016 on verses by Saudi poet Yasser Al-Tuwaijri, 'Tnadik' ('She Calls Out to You') stands among the defining Khaliji tarab hits of the 2010s, anchored in deeply expressive Maqam Bayati on D."
  },
  "Odkourini": {
    lyricist: "Prince Badr bin Abdulmohsen (الأمير بدر بن عبد المحسن)",
    form: "Poetic Orchestral Qasida (قصيدة مغناة)",
    backstory: "Composed by Majid Al Mohandis in 2009 on poignant verses by Prince Badr bin Abdulmohsen, 'Odkourini' ('Remember Me') pairs delicate acoustic instrumentation with refined dramatic phrasing in Maqam Nahawand on D."
  },
  "Ala Modak": {
    lyricist: "Faiq Hassan (فائق حسن)",
    form: "Upbeat Iraqi-Khaliji Classic (أغنية عراقية إيقاعية)",
    backstory: "Composed by Majid Al Mohandis in 2008 on lyrics by Faiq Hassan, 'Ala Modak' ('For Your Sake') blends infectious Iraqi chobi percussion with bright, celebratory intervals in Maqam Rast on C."
  },
  "Ana Hanait": {
    lyricist: "Faiq Hassan (فائق حسن)",
    form: "Orchestral Ballad of Longing (أغنية عاطفية)",
    backstory: "Composed by Ahmed Al-Harami in 2012 as the title track of Majid Al Mohandis's acclaimed album, 'Ana Hanait' ('I Yearned') pairs lush symphonic string swells with tender vocal vulnerability in Maqam Kurd."
  },
  "Ya Hob Ya Hob": {
    lyricist: "Faiq Hassan (فائق حسن)",
    form: "Celebratory Romantic Anthem (أغنية احتفالية عاطفية)",
    backstory: "Composed by Ahmed Al-Harami in 2015 on lyrics by Faiq Hassan, 'Ya Hob Ya Hob' became a ubiquitous celebration anthem across weddings and festivals in bright, uplifting Maqam Ajam."
  },
  "Qoum Darajni": {
    lyricist: "Traditional Iraqi Folk Verse (تراث عراقي)",
    form: "Baghdadi Folk-Tarab Classic (أغنية بغدادية تراثية)",
    backstory: "Recorded in 2006, Majid Al Mohandis's rendition of 'Qoum Darajni' honors traditional Baghdadi folk singing, combining earthy Mesopotamian rhythmic drive with warm phrasing in Maqam Bayati."
  },
  "Saharni Halaha": {
    lyricist: "Prince Saud bin Abdullah (الأمير سعود بن عبد الله)",
    form: "Lively Khaliji Concert Favorite (أغنية خليجية إيقاعية)",
    backstory: "Composed by Ahmed Al-Harami in 2012 on lyrics by Prince Saud bin Abdullah, 'Saharni Halaha' sparkles with buoyant Khaliji percussion and crisp quarter-tone intervals in Maqam Rast."
  },
  "El-Atash": {
    lyricist: "Alia (عالية)",
    form: "Poetic Khaliji Tarab Ballad (أغنية خليجية طربية)",
    backstory: "Composed by Saham in 2018 on poetic lyrics by Alia, 'El-Atash' ('Thirst') harnesses the poignant microtonal intervals of Maqam Saba on D to convey deep emotional longing."
  },
  "Mawal Baghdadi (Jannat Jannat)": {
    lyricist: "Traditional Iraqi Verse (تراث عراقي وطني)",
    form: "Iraqi Patriotic Mawwal & Anthem (موال وأغنية وطنية عراقية)",
    backstory: "Performed in 2007, Majid Al Mohandis's deeply moving rendition of 'Jannat Jannat' pays tribute to Iraq's beauty and resilience over the luminous E half-flat scale of Maqam Huzam."
  },
  "Akh Qalbi": {
    lyricist: "Qusay Issa (قصي عيسى)",
    form: "Viral Iraqi-Arab Hit (أغنية عراقية معاصرة)",
    backstory: "Composed by Mahmoud Al-Turki in 2016 on lyrics by Qusay Issa, 'Akh Qalbi' became a massive pan-Arab streaming and concert phenomenon, driven by dramatic augmented-second transitions in Maqam Hijaz on D."
  },
  "Hat'attabni": {
    lyricist: "Tamer Hussein (تامر حسين)",
    form: "Egyptian-Iraqi Tarab Crossover (أغنية طربية معاصرة)",
    backstory: "Composed by Walid Saad in 2014 on lyrics by Tamer Hussein, 'Hat'attabni' bridges Cairene melodic warmth with Majid Al Mohandis's velvety vocal delivery in authentic Maqam Sikah."
  },
  "Bada't Atib": {
    lyricist: "Prince Saud bin Abdullah (الأمير سعود بن عبد الله)",
    form: "Modern Khaliji Ballad (أغنية خليجية معاصرة)",
    backstory: "Composed by Saham in 2022 on lyrics by Prince Saud bin Abdullah, 'Bada't Atib' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Oksijeen": {
    lyricist: "Faiq Hassan (فائق حسن)",
    form: "Contemporary Romantic Hit (أغنية رومانسية معاصرة)",
    backstory: "Composed by Ahmed Al-Harami in 2023 on lyrics by Faiq Hassan, 'Oksijeen' ('Oxygen') radiates modern romantic optimism and effortless vocal poise in bright Maqam Ajam."
  },
  "Ya Tayeb El-Qalb": {
    lyricist: "Abdel Aziz Al-Moqbil (عبد العزيز المقبل)",
    form: "Pan-Arab Khaliji Breakthrough Classic (أغنية خليجية طربية)",
    backstory: "Composed by Saleh Al-Shehri in 1996 on lyrics by Abdel Aziz Al-Moqbil, 'Ya Tayeb El-Qalb' ('O Kind-Hearted One') carried Abdul Majeed Abdullah across the entire Arab world, pairing effortless melodic warmth with soulful phrasing in Maqam Bayati on D."
  },
  "Rahib": {
    lyricist: "Sami Al-Jumaan (سامي الجمعان)",
    form: "1990s Khaliji Dance-Tarab Classic (أغنية خليجية إيقاعية)",
    backstory: "Composed by Saleh Al-Shehri in 1995 on lyrics by Sami Al-Jumaan, 'Rahib' ('Awesome') became a defining 1990s Gulf anthem, propelled by infectious percussion and bright quarter-tone intervals in Maqam Rast on C."
  },
  "Tanaffasak Dunyai": {
    lyricist: "Alia (عالية)",
    form: "Modern Khaliji Orchestral Ballad (أغنية خليجية معاصرة)",
    backstory: "Composed by Saham in 2015 on poetic lyrics by Alia, 'Tanaffasak Dunyai' ('My World Breathes You') showcases Abdul Majeed Abdullah's refined emotional restraint and soaring string arrangements in Maqam Nahawand."
  },
  "Ya Ba'dhom Kollohom": {
    lyricist: "Al-Nasser (الناصر)",
    form: "Lyrical Khaliji Romantic Classic (أغنية عاطفية)",
    backstory: "Composed by Saleh Al-Shehri in 2003 on lyrics by Al-Nasser, 'Ya Ba'dhom Kollohom' ('More Precious Than All of Them') remains a beloved wedding and concert favorite in smooth Maqam Kurd on D."
  },
  "Sayyid Ahli": {
    lyricist: "Ibrahim Khafaji (إبراهيم خفاجي)",
    form: "Early Hijazi Tarab Breakthrough (أغنية حجازية)",
    backstory: "Composed by Saudi pioneer Siraj Omar in 1984 on lyrics by Ibrahim Khafaji, 'Sayyid Ahli' marked Abdul Majeed Abdullah's major breakthrough, introducing his clear, expressive tenor in traditional Maqam Bayati."
  },
  "Eih Ahbak": {
    lyricist: "Prince Turki bin Abdulrahman (الأمير تركي بن عبد الرحمن)",
    form: "Poetic Khaliji Ballad (قصيدة مغناة)",
    backstory: "Composed by Mamdouh Saif in 2005 on verses by Prince Turki bin Abdulrahman, 'Eih Ahbak' ('Yes, I Love You') blends understated acoustic intimacy with lyrical phrasing in Maqam Nahawand on D."
  },
  "Mawtini (Ana A'shaqak)": {
    lyricist: "Al-Nasser (الناصر)",
    form: "Celebrated Khaliji Tarab Classic (أغنية خليجية طربية)",
    backstory: "Composed by Saleh Al-Shehri in 2000 ('A'azz Insan'), this enduring favorite radiates warmth, loyalty, and classic Khaliji tarab elegance in noble Maqam Rast on C."
  },
  "Al-Khata": {
    lyricist: "Prince Turki bin Abdulrahman (الأمير تركي بن عبد الرحمن)",
    form: "Modern Acoustic-Orchestral Ballad (أغنية عصرية)",
    backstory: "Composed by Saham in 2011 on lyrics by Prince Turki bin Abdulrahman, 'Al-Khata' ('The Mistake') highlights Abdul Majeed's subtle dynamic control over smooth melodic lines in Maqam Kurd."
  },
  "Qabl A'rafak": {
    lyricist: "Faiq Hassan / Al-Nasser (الناصر)",
    form: "Uplifting Romantic Hit (أغنية عاطفية احتفالية)",
    backstory: "Composed by Saham in 2017, 'Qabl A'rafak' ('Before I Knew You') became an instant radio and wedding favorite across the Gulf, brimming with optimism in bright Maqam Ajam."
  },
  "Ghalban (Ya Ibn El-Awadem)": {
    lyricist: "Sami Al-Jumaan (سامي الجمعان)",
    form: "Spirited Hijazi-Khaliji Classic (أغنية حجازية)",
    backstory: "Composed by Saleh Al-Shehri in 1998 on lyrics by Sami Al-Jumaan ('Ya Ibn El-Awadem'), this lively track showcases Abdul Majeed's playful charm across vibrant intervals in Maqam Hijaz on D."
  },
  "Mawal Hijazi (Takhayyal)": {
    lyricist: "Prince Khaled Al-Faisal / Sami Al-Jumaan (سامي الجمعان)",
    form: "1990s Khaliji Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Abdul Majeed Abdullah in 1992 ('Takhayyal'), this beloved early-90s classic highlights his crystalline upper register over the luminous E half-flat scale of Maqam Huzam."
  },
  "Halef El-Qamar (Mawal & Samri)": {
    lyricist: "Traditional Najdi Samri Verse (تراث سامري نجدي)",
    form: "Traditional Najdi Samri (سامري نجدي)",
    backstory: "Recorded in 2002, this spirited performance honors the traditional Najdi Samri percussion and call-and-response repertoire in warm, inviting Maqam Bayati."
  },
  "Martein": {
    lyricist: "Al-Nasser / Turki (تركي)",
    form: "Poetic Modern Tarab Ballad (أغنية طربية معاصرة)",
    backstory: "Composed by Yasser Bouali in 2018 on lyrics by Turki, 'Martein' ('Twice') channels quiet heartbreak and introspection through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Danah Hijaziya (Ya Sahibi)": {
    lyricist: "Traditional Meccan & Jeddawi Verse (تراث حجازي)",
    form: "Traditional Hijazi Danah (دانة حجازية)",
    backstory: "Recorded in 1990, Abdul Majeed Abdullah's rendition of 'Danah Hijaziya' celebrates his Jeddah upbringing and the classical Meccan Danah tradition in authentic Maqam Sikah."
  },
  "Aalam Mowazi": {
    lyricist: "Alia (عالية)",
    form: "Contemporary Khaliji Hit (أغنية خليجية معاصرة)",
    backstory: "Composed by Yasser Bouali in 2021 on poetic lyrics by Alia, 'Aalam Mowazi' ('Parallel World') pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
    "Albi Asheq'ha": {
    lyricist: "Rida Amin (رضا أمين)",
    form: "Epochal 1990s Pop-Tarab Breakthrough (أغنية الجيل)",
    backstory: "Released in 1991 and arranged by Tarek Akef, 'Albi Asheq'ha' ('My Heart Adores Her') became a defining pan-Arab cultural milestone—helping launch the modern Arabic music video era while uniting Lebanese vocal warmth with Cairene strings in Maqam Nahawand."
  },
  "Ya Rayt": {
    lyricist: "Tawfiq Barakat (توفيق بركات)",
    form: "Classic Lebanese Tarab Ballad (أغنية لبنانية طربية)",
    backstory: "Composed by Ihsan Al Mounzer in 1986 on lyrics by Tawfiq Barakat, 'Ya Rayt' ('If Only') established young Ragheb Alama following his breakthrough on 'Studio El Fan', highlighting his warm, heartfelt phrasing in Maqam Bayati on D."
  },
  "Asef Habibi": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "1990s Egyptian-Lebanese Romantic Hit (أغنية عاطفية)",
    backstory: "Composed by Salah El Sharnoubi in 1993 on lyrics by Bahaa El-Din Mohammed, 'Asef Habibi' ('I Am Sorry, My Love') became a staple of 1990s romantic pop-tarab across the Arab world in smooth Maqam Kurd on D."
  },
  "Taw'am Rouhi": {
    lyricist: "Rida Amin (رضا أمين)",
    form: "Self-Composed Romantic Classic (أغنية عاطفية احتفالية)",
    backstory: "Composed by Ragheb Alama himself in 1995 on lyrics by Rida Amin, 'Taw'am Rouhi' ('Soulmate') remains an enduring favorite at weddings and celebrations across the Arab world, anchored in bright Maqam Rast on C."
  },
  "Nasini El-Donia": {
    lyricist: "Mohamed Refai (محمد رفاعي)",
    form: "Mediterranean-Arabic Romantic Ballad (أغنية بوب متوسطية)",
    backstory: "Composed by Mahmoud Khayami in 2004 on lyrics by Mohamed Refai, 'Nasini El-Donia' ('Make Me Forget the World') pairs intimate Spanish guitar textures with sweeping orchestral strings in Maqam Nahawand on D."
  },
  "El-Hob El-Kebir": {
    lyricist: "Mustafa Kamel (مصطفى كامل)",
    form: "2000s Tarab-Pop Title Track (أغنية طربية معاصرة)",
    backstory: "Composed by Shaker El Mougi in 2004 on lyrics by Mustafa Kamel, 'El-Hob El-Kebir' ('The Great Love') blends classic Egyptian string orchestration with Ragheb Alama's energetic phrasing in Maqam Bayati."
  },
  "Saharony El-Leil": {
    lyricist: "Samir Nakhleh (سمير نخلة)",
    form: "Mediterranean Dance-Pop Anthem (أغنية إيقاعية)",
    backstory: "Released in 2001 on lyrics by Samir Nakhleh, 'Saharony El-Leil' ('They Kept Me Awake All Night') became an international dance-floor favorite across the Mediterranean and the Arab world in smooth Maqam Kurd."
  },
  "Maghroum Ya Leil": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "1980s Lebanese Tarab-Pop Classic (أغنية لبنانية)",
    backstory: "Composed by Ihsan Al Mounzer in 1988 on lyrics by Maroun Karam, 'Maghroum Ya Leil' showcases Ragheb Alama's crisp quarter-tone inflections and youthful Lebanese charm in Maqam Rast."
  },
  "Elli Ba'na Khisr Dal'na": {
    lyricist: "Mohamed El-Bougha (محمد البوغة)",
    form: "Upbeat Pan-Arab Summer Hit (أغنية إيقاعية عصرية)",
    backstory: "Composed by Mahmoud Khayami in 2018 on witty lyrics by Mohamed El-Bougha, 'Elli Ba'na Khisr Dal'na' sparked a viral pan-Arab phenomenon with its buoyant dance rhythm and bright phrasing in Maqam Ajam."
  },
  "Tab Leih": {
    lyricist: "Mohamed Refai (محمد رفاعي)",
    form: "Dramatic Pop-Tarab Classic (أغنية درامية معاصرة)",
    backstory: "Composed by Riyad El-Hamshari in 2002 on lyrics by Mohamed Refai, 'Tab Leih' ('Then Why?') pairs passionate vocal delivery with dramatic augmented-second transitions in Maqam Hijaz on D."
  },
  "Betghib Betrouh (with Elissa)": {
    lyricist: "Elias Nasser (إلياس ناصر)",
    form: "Iconic Pan-Arab Romantic Duet (دويتو رومانسي خالد)",
    backstory: "Composed by Nasser El-Mezdawy in 2001 on lyrics by Elias Nasser, 'Betghib Betrouh' united Ragheb Alama with Elissa—helping launch her career—in one of modern Arabic pop's most beloved duets in Maqam Nahawand."
  },
  "Ya Bint El-Sultan (Beirut Live)": {
    lyricist: "Hassan Abou El Seoud / Cairene Shaabi Verse (حسن أبو السعود)",
    form: "Live Concert Oud & Tarab Showpiece (حفلة حية)",
    backstory: "Performed live in Beirut in 1994, Ragheb Alama's spirited rendition of Ahmed Adaweya's classic highlights his conservatory oud training and command of traditional Maqam Bayati."
  },
  "Al-Foraq Sa'b": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "1990s Tarab Ballad of Separation (أغنية طربية)",
    backstory: "Composed by Salah El Sharnoubi in 1994 on lyrics by Bahaa El-Din Mohammed, 'Al-Foraq Sa'b' ('Separation Is Hard') channels emotional vulnerability through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Anni W Annek": {
    lyricist: "Tawfiq Barakat (توفيق بركات)",
    form: "Late-1980s Lebanese Tarab (أغنية لبنانية طربية)",
    backstory: "Composed by Ihsan Al Mounzer in 1989 on lyrics by Tawfiq Barakat, 'Anni W Annek' ('About Me and You') highlights Ragheb Alama's lyrical poise over the luminous E half-flat scale of Maqam Huzam."
  },
  "Ana Ismi Habibak": {
    lyricist: "Hani Abdel Karim (هاني عبد الكريم)",
    form: "Modern Romantic Hit (أغنية رومانسية معاصرة)",
    backstory: "Composed by Mohamed Yehia in 2014 on lyrics by Hani Abdel Karim, 'Ana Ismi Habibak' ('My Name Is Your Beloved') pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
    "A'tini Nay": {
    lyricist: "Gibran Khalil Gibran (جبران خليل جبران)",
    form: "Classical Arabic Qasida (قصيدة فصحى)",
    backstory: "Performed with Morocco's National Radio Orchestra in 1974, Fez-born soprano Ghita Benabdesselam's crystalline interpretation of Gibran Khalil Gibran's philosophical poem stands as a benchmark of Moroccan classical singing in Maqam Bayati on D."
  },
  "Ya Bent Bladi": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Moroccan Orchestral Classic (أغنية مغربية طربية)",
    backstory: "Composed by Abdelkader Rachdi in 1972 on lyrics by playwright Ahmed Taieb El-Alj, 'Ya Bent Bladi' showcases Ghita Benabdesselam's poised breath control and refined upper register in Maqam Rast on C."
  },
  "Qalbi Ma'ak": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Lyrical Moroccan Tarab Ballad (أغنية عاطفية)",
    backstory: "Composed by Abderrahim Sekkat in 1975 on lyrics by Hammadi Tounsi, 'Qalbi Ma'ak' pairs tender romantic verse with lush string writing in minor-toned Maqam Nahawand."
  },
  "Fes Ya Madinati": {
    lyricist: "Ahmed El Bidaoui / Fassi Poet (أحمد البيضاوي)",
    form: "City Tribute Ode (قصيدة وطنية لفاس)",
    backstory: "Composed by Dean of Moroccan Song Ahmed El Bidaoui in 1973 for Ghita Benabdesselam, 'Fes Ya Madinati' celebrates the scholarly and artistic heritage of her native Fez in bright Maqam Ajam."
  },
  "Mawal Andalusi (Ya Layl)": {
    lyricist: "Classical Andalusian Poetry (شعر أندلسي فصيح)",
    form: "Improvised Fassi-Andalusian Mawwal (موال فاسي أندلسي)",
    backstory: "Recorded in 1971, this free-rhythm vocal showcase reflects her early training in Fez's Andalusian Al-Ala tradition, highlighting pure quarter-tone precision in Maqam Rast."
  },
  "Sawt El-Rabi'": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Pastoral Spring Qasida (قصيدة الربيع)",
    backstory: "Composed by Abdelkader Rachdi in 1976, 'Sawt El-Rabi'' ('Voice of Spring') blends classical Arabic diction with smooth, flowing melodic lines in Maqam Kurd on D."
  },
  "Habibi Ta'ala": {
    lyricist: "Ahmed El Bidaoui / Classical Verse (أحمد البيضاوي)",
    form: "Classical Moroccan Qasida (قصيدة كلاسيكية)",
    backstory: "Recorded in 1974 with the Rabat Radio Orchestra under Ahmed El Bidaoui, 'Habibi Ta'ala' highlights Ghita Benabdesselam's formal elegance in traditional Maqam Bayati."
  },
  "Nida' El-Hob": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Dramatic Orchestral Tarab (أغنية طربية)",
    backstory: "Composed by Abdessalam Amer in 1977 on lyrics by Ali El-Haddani, 'Nida' El-Hob' ('Call of Love') surrounds her soaring soprano with sweeping symphonic swells in Maqam Nahawand on D."
  },
  "Al-Watan Al-Habib": {
    lyricist: "Ahmed Zaki Boukhriss (أحمد زكي بوخريص)",
    form: "Patriotic Moroccan Anthem (نشيد وطني مغربي)",
    backstory: "Composed by Abdelkader Rachdi in 1975, 'Al-Watan Al-Habib' channels national unity and pride with majestic orchestral brass in bright Maqam Ajam."
  },
  "Ya Nasim El-Saba": {
    lyricist: "Classical Andalusian Muwashshah Verse (موشح تراثي)",
    form: "Classical Muwashshah (موشح غنائي)",
    backstory: "Recorded in 1978, 'Ya Nasim El-Saba' preserves classical Levantine-Andalusian muwashshah phrasing over the luminous E half-flat scale of Maqam Huzam."
  },
  "Dam'at Shawq": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Poetic Tarab Lament (أغنية طربية)",
    backstory: "Composed by Abderrahim Sekkat in 1979, 'Dam'at Shawq' ('A Tear of Longing') harnesses the poignant microtonal intervals of Maqam Saba on D."
  },
  "Gharam El-Qalb": {
    lyricist: "Omar Touzani (عمر التوزاني)",
    form: "Romantic Moroccan Ballad (أغنية عاطفية)",
    backstory: "Composed by Brahim El Alami in 1976 on lyrics by Omar Touzani, 'Gharam El-Qalb' pairs delicate string countermelodies with smooth phrasing in Maqam Kurd."
  },
  "Ya Qamar El-Layali": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Nocturnal Classical Serenade (أغنية ليلية طربية)",
    backstory: "Composed by Abdelkader Rachdi in 1980, 'Ya Qamar El-Layali' showcases Ghita Benabdesselam's agile upper register across Maqam Hijaz on D."
  },
  "Salli Ala El-Mukhtar": {
    lyricist: "Traditional Fassi Madih Verse (مديح نبوي فاسي)",
    form: "Devotional Madih Nabawi (مديح نبوي)",
    backstory: "Recorded in 1981, 'Salli Ala El-Mukhtar' honors Fez's spiritual Madih heritage with serene, reverent phrasing in Maqam Sikah."
  },
  "Ahebbak Ya Maghreb": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Patriotic Tarab Song (أغنية وطنية)",
    backstory: "Composed by Abdelkader Rachdi in 1982, 'Ahebbak Ya Maghreb' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
    "Sa'a Sa'ida": {
    lyricist: "Mustafa Baghdad (مصطفى بغداد)",
    form: "Moroccan Celebration & Wedding Anthem (أغنية أفراح خالدة)",
    backstory: "Composed and sung by Mahmoud El Idrissi in 1978 on lyrics by Mustafa Baghdad, 'Sa'a Sa'ida' ('Happy Hour') became Morocco's ultimate celebration anthem—heard at virtually every wedding, graduation, and national festivity—driven by joyous rhythms in Maqam Rast on C."
  },
  "Isht Ya Watani": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Iconic Moroccan Patriotic Anthem (نشيد وطني مغربي)",
    backstory: "Composed by Mahmoud El Idrissi in 1976 on stirring verses by Ali El-Haddani, 'Isht Ya Watani' ('Long Live My Homeland') stands as one of Morocco's most revered national songs, propelled by majestic orchestral brass in bright Maqam Ajam."
  },
  "Mohal Yensak El-Bal": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Classic Moroccan Tarab Song (أغنية مغربية طربية)",
    backstory: "Composed by Abdelati Amanna in 1974 on lyrics by Fathallah Lamghari, 'Mohal Yensak El-Bal' ('Impossible for the Mind to Forget You') highlights Mahmoud El Idrissi's velvety tenor phrasing in Maqam Bayati on D."
  },
  "Ya Bladi Ya Aghla": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Moroccan Patriotic Classic (أغنية وطنية)",
    backstory: "Composed by Mahmoud El Idrissi in 1979 on lyrics by Ali El-Haddani, 'Ya Bladi' celebrates national pride and unity over noble, uplifting intervals in Maqam Rast on C."
  },
  "Bein El-Bareh W El-Youm": {
    lyricist: "Mustafa Baghdad (مصطفى بغداد)",
    form: "Reflective Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by El Idrissi in 1981 on lyrics by Mustafa Baghdad, 'Bein El-Bareh W El-Youm' ('Between Yesterday and Today') meditates on passing time with sweeping strings in Maqam Nahawand."
  },
  "Bghit Bladi": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Homeland Tribute Song (أغنية وطنية)",
    backstory: "Composed and performed by Mahmoud El Idrissi in 1983, 'Bghit Bladi' ('I Loved My Country') blends authentic Moroccan rhythmic pulse with heartfelt phrasing in Maqam Bayati."
  },
  "Qalbi Sbar": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Early Radio Orchestra Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Abdelkader Rachdi in 1973 during Mahmoud El Idrissi's rise with the National Radio Orchestra, 'Qalbi Sbar' showcases smooth, expressive phrasing in Maqam Kurd on D."
  },
  "El-Oud W El-Watar": {
    lyricist: "Mustafa Baghdad (مصطفى بغداد)",
    form: "Musical Heritage Tribute (أغنية طربية)",
    backstory: "Composed by Mahmoud El Idrissi in 1980, 'El-Oud W El-Watar' ('The Oud and the String') pays homage to classical Moroccan instrumentalists over the luminous E half-flat scale of Maqam Huzam."
  },
  "Law Kan El-Qalb": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Poetic Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by El Idrissi in 1984 on lyrics by Hammadi Tounsi, 'Law Kan El-Qalb' pairs tender romantic verse with sustained legato phrasing in Maqam Nahawand on D."
  },
  "Al-Watan Al-Akbar (Morocco Tribute)": {
    lyricist: "Mustafa Baghdad / Ali El-Haddani (مصطفى بغداد)",
    form: "1975 Green March Anthem (نشيد المسيرة الخضراء)",
    backstory: "Composed in 1975 during Morocco's Green March ('Nida' Al-Sahra'), this historic patriotic piece radiates collective resolve in bright Maqam Ajam."
  },
  "Dam'at Gharib": {
    lyricist: "Mustafa Baghdad (مصطفى بغداد)",
    form: "Exile & Nostalgia Lament (أغنية غربة وحنين)",
    backstory: "Composed by Mahmoud El Idrissi in 1982, 'Dam'at Gharib' ('Tear of a Stranger') channels homesickness through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Ya Habib El-Rouh": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Classical Moroccan Tarab (أغنية طربية)",
    backstory: "Composed by Abderrahim Sekkat in 1977 on lyrics by Hammadi Tounsi, 'Ya Habib El-Rouh' highlights El Idrissi's vocal power across Maqam Hijaz on D."
  },
  "Mawal Maghribi (Ya Layl)": {
    lyricist: "Traditional Moroccan Zajal Verse (موال مغربي تراثي)",
    form: "Improvised Moroccan Mawwal (موال مغربي)",
    backstory: "Recorded in 1979, this free-rhythm concert improvisation demonstrates Mahmoud El Idrissi's command of classical quarter-tone intervals in Maqam Sikah."
  },
  "Hada Qadari": {
    lyricist: "Mustafa Baghdad (مصطفى بغداد)",
    form: "Late-Career Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by El Idrissi in 1985, 'Hada Qadari' ('This Is My Destiny') pairs philosophical dignity with smooth melodic lines in Maqam Kurd on D."
  },
  "Farhat Bladi": {
    lyricist: "Ali El-Haddani (علي الحداني)",
    form: "Celebratory National Song (أغنية وطنية احتفالية)",
    backstory: "Composed by Mahmoud El Idrissi in 1986, 'Farhat Bladi' combines a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
    "Moughyara": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Epochal 1980s Moroccan Pop-Tarab Classic (أغنية مغربية خالدة)",
    backstory: "Composed by Abdelati Amanna in 1985 on witty, poetic lyrics by Fathallah Lamghari, 'Moughyara' ('Jealous') launched Kenitra-born Latifa Raafat to pan-Maghrebi superstardom, sparking a renaissance in modern Moroccan song in Maqam Rast on C."
  },
  "Khouyi": {
    lyricist: "Fathallah Lamghari / Abdelati Amanna (فتح الله المغاري)",
    form: "Moroccan Family & Fraternal Classic (أغنية إنسانية وعائلية)",
    backstory: "Composed by Abdelati Amanna in 1986, 'Khouyi' ('My Brother') became one of the most emotionally resonant songs in Moroccan music history, celebrating sibling loyalty in soulful Maqam Bayati on D."
  },
  "Ana Fi Arek Ya Yemma": {
    lyricist: "Ahmed Alawi / Moroccan Zajal Verse (أحمد العلوي)",
    form: "Maternal Tarab Lament (أغنية للأم)",
    backstory: "Composed by Ahmed Alawi in 1988, 'Ana Fi Arek Ya Yemma' ('I Beseech You, Mother') showcases Latifa Raafat's deeply moving vocal sincerity and dramatic control in Maqam Nahawand."
  },
  "Dounia": {
    lyricist: "Fathallah Lamghari (فتح الله المغاري)",
    form: "Philosophical Moroccan Tarab (أغنية طربية)",
    backstory: "Composed by Abdelati Amanna in 1987 on lyrics by Fathallah Lamghari, 'Dounia' ('Life / World') reflects on fate and perseverance through smooth, expressive lines in Maqam Kurd on D."
  },
  "Hamdo Lillah": {
    lyricist: "Abdelati Amanna / Moroccan Verse (عبد العاطي آمنا)",
    form: "Celebratory Gratitude Anthem (أغنية احتفالية)",
    backstory: "Composed by Abdelati Amanna in 1989, 'Hamdo Lillah' ('Praise Be to God') became a fixture of Moroccan family celebrations and festivals, anchored in bright Maqam Rast on C."
  },
  "Ya Ahl El-Hal": {
    lyricist: "Traditional Moroccan Zajal / Ahmed Alawi (زجل مغربي)",
    form: "Moroccan Zajal Tarab Classic (أغنية زجلية طربية)",
    backstory: "Composed by Ahmed Alawi in 1991, 'Ya Ahl El-Hal' blends traditional Moroccan poetic idioms with Latifa Raafat's commanding vocal ornaments in Maqam Bayati."
  },
  "Tawahachtek Bezzaf": {
    lyricist: "Mohamed Belkhayat / Moroccan Lyricist (محمد بلخياط)",
    form: "Romantic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Released in 1995, 'Tawahachtek Bezzaf' ('I Missed You So Much') wraps heartfelt Moroccan dialect verse in lush string arrangements in Maqam Nahawand on D."
  },
  "Mawal Maghribi (La Ilaha Illa Allah)": {
    lyricist: "Traditional Moroccan & Sufi Verse (موال مغربي تراثي)",
    form: "Improvised Concert Mawwal (موال حي)",
    backstory: "Performed live in 1990, this free-rhythm concert mawwal demonstrates Latifa Raafat's vocal power and quarter-tone precision over the E half-flat scale of Maqam Huzam."
  },
  "Bint Bladi (Maroc)": {
    lyricist: "Abdelati Amanna / Moroccan Poet (عبد العاطي آمنا)",
    form: "Tribute to Moroccan Heritage (أغنية وطنية)",
    backstory: "Composed by Abdelati Amanna in 1992, 'Bint Bladi' celebrates Moroccan women, culture, and hospitality in radiant, uplifting Maqam Ajam."
  },
  "Ach Dani Lik": {
    lyricist: "Ahmed Alawi (أحمد العلوي)",
    form: "Moroccan Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Ahmed Alawi in 1994, 'Ach Dani Lik' ('What Led Me to You?') pairs conversational Moroccan charm with smooth melodic contours in Maqam Kurd."
  },
  "Ghir Khoudouni": {
    lyricist: "Larbi Batma (العربي باطما)",
    form: "Ghiwani-Tarab Tribute (أغنية غيوانية طربية)",
    backstory: "Performed in 1996 in tribute to Nass El Ghiwane's Larbi Batma, Latifa Raafat's rendition of 'Ghir Khoudouni' channels raw emotional pathos through Maqam Saba on D."
  },
  "Lalla Laaroussa": {
    lyricist: "Traditional Moroccan Bridal Heritage (تراث الأعراس المغربية)",
    form: "Moroccan Bridal Procession Anthem (زفة العروس المغربية)",
    backstory: "Recorded in 1998, 'Lalla Laaroussa' honors Morocco's centuries-old bridal ceremonial music, propelling wedding celebrations in joyful Maqam Rast on C."
  },
  "Qalbi M'ak": {
    lyricist: "Moulay Ahmed Alawi (مولاي أحمد العلوي)",
    form: "Dramatic Moroccan Tarab (أغنية طربية)",
    backstory: "Composed by Moulay Ahmed Alawi in 2001, 'Qalbi M'ak' ('My Heart Is With You') highlights dramatic augmented-second transitions in Maqam Hijaz on D."
  },
  "Salli Ala Mohamed (Madih)": {
    lyricist: "Traditional Moroccan Madih Verse (مديح نبوي مغربي)",
    form: "Devotional Madih Nabawi (مديح نبوي)",
    backstory: "Recorded in 2004, 'Salli Ala Mohamed' showcases Latifa Raafat's spiritual devotion and authentic quarter-tone phrasing in Maqam Sikah."
  },
  "Bladi Ya Bladi": {
    lyricist: "Abdelati Amanna / Moroccan Verse (عبد العاطي آمنا)",
    form: "Patriotic Moroccan Anthem (أغنية وطنية)",
    backstory: "Composed by Abdelati Amanna in 2008, 'Bladi Ya Bladi' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Al-Gani Ba'd Youmein": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Epochal 1980s Egyptian Tarab Classic (أغنية طربية خالدة)",
    backstory: "Composed by Mohamed Sultan in 1982 on lyrics by Abdel Wahab Mohammed, 'Al-Gani Ba'd Youmein' ('He Returned to Me After Two Days') cemented Rabat-born Samira Said as a major star in Cairo, blending sweeping orchestral drama with soulful phrasing in Maqam Bayati on D."
  },
  "Youm Wara Youm (with Cheb Mami)": {
    lyricist: "Khaled Tag El-Din (خالد تاج الدين)",
    form: "Pan-Arab & Global Fusion Hit (دويتو مغاربي مصري)",
    backstory: "Composed by Amr Mostafa and arranged by Tarek Madkour in 2002 on lyrics by Khaled Tag El-Din, 'Youm Wara Youm' ('Day After Day') united Samira Said with Algerian Raï star Cheb Mami—winning a World Music Award and a BBC Radio 3 Award—in smooth Maqam Kurd."
  },
  "Aal Bal": {
    lyricist: "Mustafa Kamel (مصطفى كامل)",
    form: "1990s Pop-Tarab Milestone (أغنية طربية معاصرة)",
    backstory: "Composed by Salah El Sharnoubi in 1998 on lyrics by Mustafa Kamel, 'Aal Bal' ('On My Mind') revitalized 1990s pop-tarab across the Arab world, pairing infectious Cairene rhythm with expressive phrasing in Maqam Nahawand."
  },
  "Mosh Hatnazel Anak": {
    lyricist: "Omar Batisha (عمر بطيشة)",
    form: "1980s Dance-Tarab Classic (أغنية إيقاعية)",
    backstory: "Composed by Jamal Salameh in 1986 on lyrics by Omar Batisha, 'Mosh Hatnazel Anak' ('I Won't Give You Up') pioneered upbeat orchestral Arabic pop while preserving crisp quarter-tone intervals in Maqam Rast on C."
  },
  "Qal Eh Beyes'alouni": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Joyous 1980s Pop-Tarab Hit (أغنية عصرية)",
    backstory: "Composed by Jamal Salameh in 1985 on lyrics by Abdel Wahab Mohammed, 'Qal Eh Beyes'alouni' radiates youthful confidence and bright brass energy in Maqam Ajam."
  },
  "Eih Ghab El-Qamar": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Cairene Tarab Classic (أغنية طربية)",
    backstory: "Composed by Hilmi Bakr in 1984 ('Eih Gab Li Gab'), this spirited Cairene favorite showcases Samira Said's agile vocal ornaments and theatrical wit in Maqam Bayati."
  },
  "Hawa Hawa": {
    lyricist: "Shadi Nour (شادي نور)",
    form: "Modern Electro-Pop-Tarab Anthem (أغنية عصرية)",
    backstory: "Composed by Bilal Srour for the acclaimed 2015 album 'Ayza Aeesh', 'Hawa Hawa' became a massive pan-Arab concert and streaming hit built on high-energy grooves in Maqam Kurd."
  },
  "El-Hob Elli Ana Ayshah": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Early Baligh Hamdi Collaboration (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1979 shortly after Samira Said moved to Cairo, 'El-Hob Elli Ana Ayshah' ('The Love I Am Living') pairs Baligh's signature lyricism with expressive phrasing in Maqam Nahawand on D."
  },
  "Mazal": {
    lyricist: "Mohsen Tizaf (محسن تيزاف)",
    form: "Moroccan-Dialect Dance-Pop Hit (أغنية مغربية معاصرة)",
    backstory: "Written and composed by Mohsen Tizaf (of Fnaïre) in 2013, 'Mazal' marked Samira Said's triumphant return to Moroccan Darija, fusing Gnawa rhythmic drive with Maqam Bayati."
  },
  "Kifash Tlaqina": {
    lyricist: "Ahmed Taieb El-Alj (أحمد الطيب العلج)",
    form: "Early Moroccan Radio Classic (أغنية مغربية أصيلة)",
    backstory: "Composed by Abdelkader Rachdi in 1974 during Samira Said's formative years in Rabat, 'Kifash Tlaqina' ('How We Met') showcases her crystalline teenage voice in noble Maqam Rast."
  },
  "Khof Ala Albi": {
    lyricist: "Abdel Rahim Mansour (عبد الرحيم منصور)",
    form: "Poetic Baligh Hamdi Ballad (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1980 on lyrics by poet Abdel Rahim Mansour, 'Khof Ala Albi' channels emotional vulnerability through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Bitaqat Hob": {
    lyricist: "Mustafa Baghdad (مصطفى بغداد)",
    form: "Classic Moroccan Qasida (قصيدة مغربية)",
    backstory: "Composed by Abdessalam Amer in 1976 on lyrics by Mustafa Baghdad, 'Bitaqat Hob' ('Love Card') stands as a jewel of Samira Said's Moroccan repertoire on the luminous E half-flat scale of Maqam Huzam."
  },
  "Mahassalsh Haga": {
    lyricist: "Shadi Nour (شادي نور)",
    form: "Theatrical Balkan-Arabic Fusion Hit (أغنية استعراضية)",
    backstory: "Composed by Ihab Abdelwahed in 2015 on lyrics by Shadi Nour, 'Mahassalsh Haga' ('Nothing Happened') blends playful theatrical humor with Balkan brass and vibrant intervals in Maqam Hijaz on D."
  },
  "Qalbi Ma'ak (Rabat Live)": {
    lyricist: "Hammadi Tounsi (حمادي التونسي)",
    form: "Early Rabat Classical Performance (تسجيل إذاعة الرباط)",
    backstory: "Recorded in 1975 with composer Abderrahim Sekkat ('Wa'di Ya Wa'di'), this early Moroccan gem highlights Samira Said's classical poise in authentic Maqam Sikah."
  },
  "Ba'd El-Foraq (Lih)": {
    lyricist: "Bahaa El-Din Mohammed (بهاء الدين محمد)",
    form: "Contemporary Pop-Tarab Ballad (أغنية عاطفية معاصرة)",
    backstory: "Composed by Mohamed Yehia in 2004 on lyrics by Bahaa El-Din Mohammed ('Lih'), this expressive ballad pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
    "Ballah Tsubbou Hal-Qahwa": {
    lyricist: "Traditional Bedouin / Tawfiq Barakat (تراث بدوي / توفيق بركات)",
    form: "Bedouin Hospitality Anthem (أغنية بدوية تراثية)",
    backstory: "Recorded in 1968, 'Ballah Tsubbou Hal-Qahwa' ('By God, Pour This Coffee') became Samira Tewfik's signature pan-Arab anthem, celebrating traditional desert hospitality and coffee-pouring etiquette over resonant, earthy phrasing in Maqam Bayati on D."
  },
  "Basak Tiji Haretna": {
    lyricist: "Jamil Al-As / Jordanian-Levantine Verse (جميل العاص)",
    form: "Levantine-Jordanian Folk Classic (أغنية شعبية شامية)",
    backstory: "Composed by Jordanian musical pioneer Jamil Al-As in 1971, 'Basak Tiji Haretna' became an enduring favorite across Jordan, Lebanon, and Syria, sparkling with playful neighborhood banter and crisp intervals in Maqam Rast on C."
  },
  "Asmar Khafif El-Rouh": {
    lyricist: "Abdel Fattah Sukkar / Levantine Verse (عبد الفتاح سكر)",
    form: "Bedouin-Tarab Classic (أغنية بدوية طربية)",
    backstory: "Composed by Syrian maestro Abdel Fattah Sukkar in 1969, 'Asmar Khafif El-Rouh' showcases Samira Tewfik's signature vocal trills, glottal ornaments, and commanding projection in Maqam Bayati."
  },
  "Al-Ein Moulayyitein": {
    lyricist: "Traditional Levantine Folk Verse (تراث شامي)",
    form: "Levantine Dabke Anthem (دبكة شامية)",
    backstory: "Recorded in 1972, 'Al-Ein Moulayyitein' turns a classic Levantine bridge-crossing folk song into an irresistible dabke celebration propelled by bright, upbeat intervals in Maqam Rast."
  },
  "Ya Hala Bil-Deif": {
    lyricist: "Jamil Al-As (جميل العاص)",
    form: "Pan-Arab Welcome Anthem (نشيد الترحيب والضيافة)",
    backstory: "Composed by Jamil Al-As in 1974, 'Ya Hala Bil-Deif' ('Welcome to the Guest') became the universal musical greeting for honored guests and festive gatherings across the Arab world in radiant Maqam Ajam."
  },
  "Raff El-Hamam": {
    lyricist: "Suheil Arafa / Damascene Poet (سهيل عرفة)",
    form: "Poetic Damascene-Bedouin Ballad (أغنية عاطفية)",
    backstory: "Composed by Syrian composer Suheil Arafa in 1970, 'Raff El-Hamam' ('The Doves Fluttered') blends poetic pastoral imagery with sweeping orchestral lyricism in Maqam Nahawand."
  },
  "Byehlefouli Bil-Gharam": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Egyptian-Levantine Tarab Crossover (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1975 on lyrics by Mohamed Hamza, 'Byehlefouli Bil-Gharam' united Cairo's foremost melody maker with the Queen of Bedouin Song in smooth Maqam Kurd on D."
  },
  "Dour El-Kalam": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Lebanese Mountain-Bedouin Classic (أغنية لبنانية)",
    backstory: "Composed by Philemon Wehbe in 1973 on lyrics by Maroun Karam, 'Dour El-Kalam' pairs Lebanese mountain rhythmic vitality with Samira Tewfik's charismatic phrasing in Maqam Bayati."
  },
  "Ya Bou Rdayn": {
    lyricist: "Traditional Badia Desert Verse (تراث البادية)",
    form: "Traditional Badia Ballad (أغنية بدوية أصيلة)",
    backstory: "Recorded in 1967, 'Ya Bou Rdayn' preserves the authentic melodic contours of the Syrian and Jordanian Badia desert repertoire over the luminous E half-flat scale of Maqam Huzam."
  },
  "Mawal Badawi (Ataba & Shrouqi)": {
    lyricist: "Traditional Bedouin Shrouqi & Ataba (موال شروقي وعتابا)",
    form: "Improvised Bedouin Mawwal (موال بدوي)",
    backstory: "Recorded in 1970, this free-rhythm improvisation showcases Samira Tewfik's mastery of the traditional Bedouin 'Shrouqi' narrative style, channeling deep emotion through Maqam Saba."
  },
  "Ayyam El-Loulou": {
    lyricist: "Elias Rahbani (إلياس الرحباني)",
    form: "Nostalgic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Written and composed by Elias Rahbani in 1976, 'Ayyam El-Loulou' ('Days of Pearls') frames Samira Tewfik's warm timbre in lush, nostalgic string harmonies in Maqam Nahawand on D."
  },
  "Wein Ala Ramallah": {
    lyricist: "Traditional Levantine Folk Verse (تراث فلسطيني وشامي)",
    form: "Levantine Folk Anthem (أغنية فولكلورية)",
    backstory: "Recorded in 1972, Samira Tewfik's spirited rendition of 'Wein Ala Ramallah' became a beloved folk staple across the Levant, driven by vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Ya Nasim El-Rih": {
    lyricist: "Afif Radwan / Levantine Verse (عفيف رضوان)",
    form: "Levantine Tarab Song (أغنية طربية)",
    backstory: "Composed by Lebanese maestro Afif Radwan in 1974, 'Ya Nasim El-Rih' highlights authentic quarter-tone phrasing and refined vocal control in Maqam Sikah."
  },
  "La Tloumouni": {
    lyricist: "Nizar Francis / Melhem Barakat (ملحم بركات)",
    form: "Lebanese Tarab Collaboration (أغنية طربية لبنانية)",
    backstory: "Composed by Melhem Barakat in 1981, 'La Tloumouni' ('Do Not Blame Me') pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Bint El-Badia": {
    lyricist: "Jamil Al-As / Badia Verse (جميل العاص)",
    form: "Celebratory Badia Anthem (أغنية بدوية احتفالية)",
    backstory: "Composed by Jamil Al-As in 1975, 'Bint El-Badia' ('Daughter of the Desert') celebrates Bedouin heritage, dignity, and grace in bright, uplifting Maqam Ajam."
  },
    "Ghabet Shams El-Haq": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Breakthrough Patriotic Anthem (نشيد وطني ملتزم)",
    backstory: "Composed by her brother Ziad Boutros in 1985 on lyrics by Nabil Abou Abdo when Julia was just 17, 'Ghabet Shams El-Haq' ('The Sun of Truth Has Set') became a defining anthem of Lebanon and the Arab world in minor-toned Maqam Nahawand."
  },
  "Wein El-Malayin": {
    lyricist: "Ali El-Kilani (علي الكيلاني)",
    form: "Pan-Arab Solidarity Anthem (نشيد قومي عربي)",
    backstory: "Composed by Ziad Boutros in 1986 on stirring verses by Libyan poet Ali El-Kilani, 'Wein El-Malayin' ('Where Are the Millions?') became an iconic pan-Arab anthem of unity and conscience in bold Maqam Hijaz on D."
  },
  "Ya Qasas": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Poetic Romantic Ballad (أغنية رومانسية)",
    backstory: "Composed by Ziad Boutros in 1994 on lyrics by Nabil Abou Abdo, 'Ya Qasas' ('O Stories') revealed Julia Boutros's intimate, velvety romantic sensibility over lush orchestral strings in smooth Maqam Kurd."
  },
  "Yawman Ma": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Symphonic Romantic Ballad (أغنية أوركسترالية)",
    backstory: "Composed by Ziad Boutros and recorded with the Prague Philharmonic Orchestra in 2011, 'Yawman Ma' ('One Day') pairs sweeping cinematic harmonies with Julia's poised vocal restraint in Maqam Nahawand on D."
  },
  "Ahibba'i": {
    lyricist: "Ghassan Matar / Adapted Text (غسان مطر)",
    form: "Monumental Symphonic Ode (قصيدة سيمفونية)",
    backstory: "Composed by Ziad Boutros in 2006, 'Ahibba'i' ('My Beloved Ones') builds from a solemn orchestral opening into a towering choral climax in Maqam Nahawand."
  },
  "La Bi'ahlami": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Intimate Acoustic-Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Ziad Boutros in 2004 on lyrics by Nabil Abou Abdo, 'La Bi'ahlami' ('Not Even in My Dreams') highlights Julia Boutros's expressive nuance and warm lower register in Maqam Kurd on D."
  },
  "Hkayet Watan": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Lebanese Patriotic Classic (أغنية وطنية لبنانية)",
    backstory: "Composed by Ziad Boutros in 1991 on lyrics by Nabil Abou Abdo, 'Hkayet Watan' ('Story of a Homeland') channels love and resilience for Lebanon in warm Maqam Bayati on D."
  },
  "Shou Elly Sar": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Upbeat Lebanese Pop-Tarab (أغنية لبنانية)",
    backstory: "Composed by Ziad Boutros in 1996, 'Shou Elly Sar' ('What Happened?') blends lively Lebanese rhythmic pulse with crisp quarter-tone intervals in Maqam Rast on C."
  },
  "Ala Ma Yabdou": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Orchestral Waltz Ballad (أغنية أوركسترالية)",
    backstory: "Composed by Ziad Boutros in 2011 on lyrics by Nabil Abou Abdo, 'Ala Ma Yabdou' ('Apparently') pairs graceful European waltz elegance with warm vocal phrasing in Maqam Ajam."
  },
  "Muqawim": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Symphonic Choral Anthem (نشيد سيمفوني)",
    backstory: "Composed by Ziad Boutros in 2012, 'Muqawim' unites full symphonic brass and choir with Julia Boutros's commanding vocal authority across symmetrical Maqam Hijaz Kar intervals."
  },
  "Ana Mesh Elak": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Poetic Ballad of Resolve (أغنية عاطفية)",
    backstory: "Composed by Ziad Boutros in 1998, 'Ana Mesh Elak' ('I Am Not Yours') harnesses the poignant microtonal intervals of Maqam Saba on D to convey quiet emotional strength."
  },
  "Sawt El-Hurriyya (Taawwadna Aleik)": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Lyrical Tribute Ballad (أغنية وجدانية)",
    backstory: "Composed by Ziad Boutros in 2006 ('Taawwadna Aleik'), this moving tribute rests on the luminous E half-flat scale of Maqam Huzam."
  },
  "Bessaraha": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Conversational Lebanese Classic (أغنية لبنانية)",
    backstory: "Composed by Ziad Boutros in 2001, 'Bessaraha' ('Frankly') pairs witty, direct Lebanese lyricism with buoyant intervals in Maqam Rast on C."
  },
  "Nour El-Shams (Ya Thowwar El-Ard)": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Committed Choral Anthem (نشيد ملتزم)",
    backstory: "Composed by Ziad Boutros in 1989 ('Ya Thowwar El-Ard'), this stirring concert staple unites marching percussion and choral power in Maqam Bayati."
  },
  "Kull Ma Bte'la": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Contemporary Orchestral Showcase (أغنية أوركسترالية معاصرة)",
    backstory: "Composed by Ziad Boutros in 2016, 'Kull Ma Bte'la' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
    "Ma Wa'adtak Bi Njoum El-Leil": {
    lyricist: "Toufic Barakat / Wissam Al Amir (توفيق بركات)",
    form: "Breakthrough Lebanese Romantic Ballad (أغنية رومانسية)",
    backstory: "Composed by Wissam Al Amir in 1994 shortly after Wael Kfoury won gold on 'Studio El Fan', 'Ma Wa'adtak Bi Njoum El-Leil' ('I Didn't Promise You the Stars of the Night') catapulted him to pan-Arab fame in expressive Maqam Nahawand."
  },
  "Bhebbak Ana Ktir": {
    lyricist: "Nabil Abou Abdo (نبيل أبو عبدو)",
    form: "Pan-Arab Romantic Anthem (أغنية رومانسية خالدة)",
    backstory: "Composed by Ziad Boutros in 2004 on lyrics by Nabil Abou Abdo, 'Bhebbak Ana Ktir' ('I Love You So Much') became one of the most iconic romantic songs of the 2000s across the Arab world, showcasing Wael Kfoury's soaring tenor in smooth Maqam Kurd."
  },
  "Law Hobna Ghalta": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Dramatic Modern Ballad (أغنية عاطفية درامية)",
    backstory: "Composed by Hicham Boulos in 2010 on lyrics by Mounir Bou Assaf, 'Law Hobna Ghalta' ('If Our Love Is a Mistake') became a concert centerpiece renowned for Wael's thunderous upper-register climaxes in Maqam Kurd on D."
  },
  "Omri Kello": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "2000s Romantic Classic (أغنية عاطفية)",
    backstory: "Released in 2003 on lyrics by Mounir Bou Assaf, 'Omri Kello' ('My Whole Life') pairs heartfelt devotion with warm, expressive phrasing in Maqam Bayati on D."
  },
  "Leilet Hob": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Lebanese Tarab-Pop Classic (أغنية لبنانية)",
    backstory: "Composed by Wissam Al Amir in 1996, 'Leilet Hob' ('A Night of Love') blends lively Lebanese celebration energy with bright intervals in Maqam Rast on C."
  },
  "Mawal Ya Leil (Zahlé Ataba)": {
    lyricist: "Traditional Zahlé & Lebanese Zajal (موال عتابا زحلاوي)",
    form: "Improvised Lebanese Mountain Mawwal (موال لبناني)",
    backstory: "Recorded in 1997, this signature concert mawwal honors Wael Kfoury's native Bekaa Valley town of Zahlé, displaying his formidable breath control and ringing projection in Maqam Bayati."
  },
  "El-Bint El-Qawiyyeh": {
    lyricist: "Salim Assaf (سليم عساف)",
    form: "Viral Summer Pop Anthem (أغنية صيفية معاصرة)",
    backstory: "Written and composed by Salim Assaf in 2021, 'El-Bint El-Qawiyyeh' ('The Strong Girl') became an instant pan-Arab streaming and party sensation, radiating upbeat optimism in bright Maqam Ajam."
  },
  "Qorbak Liya": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Orchestral Romantic Ballad (أغنية رومانسية)",
    backstory: "Composed by Tarek Abou Jaoude in 2004 on lyrics by Mounir Bou Assaf, 'Qorbak Liya' ('Your Nearness to Me') wraps tender lyricism in lush string arrangements in Maqam Nahawand on D."
  },
  "Shu Ra'yak": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Upbeat Lebanese Pop Hit (أغنية لبنانية إيقاعية)",
    backstory: "Composed by Tarek Abou Jaoude in 2000 on lyrics by Mounir Bou Assaf, 'Shu Ra'yak' ('What Do You Think?') sparkles with playful charm and crisp quarter-tone intervals in Maqam Rast."
  },
  "Al-Gharam Al-Mustahil": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Dramatic Orchestral Ballad (أغنية درامية)",
    backstory: "Composed by Bilal El-Zein in 2014 on lyrics by Mounir Bou Assaf, 'Al-Gharam Al-Mustahil' ('The Impossible Passion') builds sweeping dramatic tension in minor-toned Maqam Nahawand."
  },
  "Ya Dalli Ya Rouhi": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Poetic Ballad of Longing (أغنية عاطفية)",
    backstory: "Composed by Bilal El-Zein in 2012 on lyrics by Mounir Bou Assaf, 'Ya Dalli Ya Rouhi' channels deep heartbreak through the microtonal intervals of Maqam Saba on D."
  },
  "Meen Habibi Ana (with Nawal El Zoghbi)": {
    lyricist: "Mounir Bou Assaf / Elias Nasser (إلياس ناصر)",
    form: "Iconic 1990s Pan-Arab Duet (دويتو رومانسي خالد)",
    backstory: "Composed by George Marderosian in 1996, 'Meen Habibi Ana' ('Who Is My Beloved?') united Wael Kfoury and Nawal El Zoghbi in one of the defining Arabic pop duets of the 1990s in Maqam Hijaz on D."
  },
  "Hekm El-Qalb": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Lebanese Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Tarek Abou Jaoude in 2007 on lyrics by Mounir Bou Assaf, 'Hekm El-Qalb' ('The Ruling of the Heart') highlights Wael Kfoury's expressive subtlety over the luminous E half-flat scale of Maqam Huzam."
  },
  "Kollona Mnenjar": {
    lyricist: "Ali Mawla (علي المولى)",
    form: "Modern Dramatic Ballad (أغنية عصرية)",
    backstory: "Composed by Rami Chalhoub in 2021 on lyrics by Ali Mawla, 'Kollona Mnenjar' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Kermal Oyounak": {
    lyricist: "Mounir Bou Assaf (منير بو عساف)",
    form: "Celebratory Romantic Hit (أغنية عاطفية احتفالية)",
    backstory: "Composed by Hicham Boulos in 2017 on lyrics by Mounir Bou Assaf, 'Kermal Oyounak' ('For the Sake of Your Eyes') celebrates devotion in bright, uplifting Maqam Ajam."
  },
    "Tamalli Fi Qalbi": {
    lyricist: "Mostafa El-Sayed (مصطفى السيد)",
    form: "Golden-Era Cinema Ballad (أغنية سينمائية خالدة)",
    backstory: "Composed and sung by Mohamed Fawzi for his 1948 film 'Sahl El-Ghabra' ('Hob wa Genoun'), 'Tamalli Fi Qalbi' ('Always in My Heart') became one of Arabic cinema's most enduring romantic ballads, blending Western-inspired string harmony with sweeping Maqam Nahawand."
  },
  "Habibi W Eineya": {
    lyricist: "Abdel Aziz Salam (عبد العزيز سلام)",
    form: "Upbeat Cinema Classic (أغنية سينمائية إيقاعية)",
    backstory: "Composed by Mohamed Fawzi for the 1951 film 'Habibi W Eineya', this effervescent classic epitomizes why Fawzi was celebrated as 'Fannan Al-Bahja' (The Artist of Joy), bubbling with energy in Maqam Rast on C."
  },
  "Mama Zamanha Gaya": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Iconic Children's Song (أغنية أطفال خالدة)",
    backstory: "Composed by Mohamed Fawzi in 1959 on lyrics by Hussein El-Sayed, 'Mama Zamanha Gaya' ('Mama Will Be Here Soon') revolutionized Arabic children's music with playful sound effects and unforgettable melodic simplicity in bright Maqam Ajam."
  },
  "Mal El-Qamar Malo": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Romantic Cinema Serenade (أغنية سينمائية)",
    backstory: "Composed by Mohamed Fawzi in 1953 on lyrics by Maamoun El Shennawi, 'Mal El-Qamar Malo' pairs moonlit poetic charm with warm Cairene phrasing in Maqam Bayati on D."
  },
  "Shahat El-Gharam (with Leila Mourad)": {
    lyricist: "Abou El Seoud El Ebiary (أبو السعود الإبياري)",
    form: "Comedic Cinema Duet (دويتو سينمائي)",
    backstory: "Composed by Mohamed Fawzi for the 1950 musical comedy 'Ward El-Gharam', 'Shahat El-Gharam' ('Beggar of Love') unites Fawzi and Leila Mourad in one of Egyptian cinema's wittiest duets in bright Maqam Ajam."
  },
  "Ta'ab El-Hawa Qalbi": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Lyrical Cinema Ballad (أغنية عاطفية)",
    backstory: "Composed by Mohamed Fawzi in 1952 on lyrics by Fathi Qoura, 'Ta'ab El-Hawa Qalbi' highlights his velvety baritone-tenor phrasing over smooth, flowing lines in Maqam Kurd."
  },
  "Ya Nour Gedid (Eid Song)": {
    lyricist: "Abdel Aziz Salam (عبد العزيز سلام)",
    form: "Festive Eid Anthem (أغنية العيد)",
    backstory: "Composed and recorded in 1954, 'Ya Nour Gedid' ('O New Light') became an essential Eid morning broadcast staple across Egypt and the Arab world in joyful Maqam Rast on C."
  },
  "Baladi Ahebbak Ya Baladi": {
    lyricist: "Mostafa El-Sayed (مصطفى السيد)",
    form: "Patriotic Egyptian Anthem (نشيد وطني)",
    backstory: "Composed by Mohamed Fawzi in 1956, 'Baladi Ahebbak Ya Baladi' channels post-revolution optimism and civic pride into an uplifting march in bright Maqam Ajam."
  },
  "Qalbi Beyes'alni": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Intimate Cinema Ballad (أغنية سينمائية)",
    backstory: "Composed by Fawzi in 1951 on lyrics by Maamoun El Shennawi, 'Qalbi Beyes'alni' ('My Heart Asks Me') pairs tender emotional reflection with lush string writing in Maqam Nahawand on D."
  },
  "Kallimni Tammenni": {
    lyricist: "Abdel Aziz Salam (عبد العزيز سلام)",
    form: "Conversational Cairene Classic (طقطوقة مصرية)",
    backstory: "Composed by Mohamed Fawzi in 1955 on lyrics by Abdel Aziz Salam, 'Kallimni Tammenni' ('Speak to Me, Reassure Me') charms listeners with direct Cairene warmth in Maqam Bayati."
  },
  "Ana Albi Khali": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Playful Cinema Showpiece (أغنية استعراضية)",
    backstory: "Composed by Fawzi in 1949 on lyrics by Fathi Qoura, 'Ana Albi Khali' ('My Heart Is Carefree') showcases his rhythmic agility over the luminous E half-flat scale of Maqam Huzam."
  },
  "Darit El-Ayyam (Warda Tribute / Ya Aaz Min Eini)": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Cinema Romantic Classic (أغنية سينمائية)",
    backstory: "Composed by Mohamed Fawzi for Leila Mourad in the 1950 film 'Ward El-Gharam', 'Ya Aaz Min Eini' ('Dearer Than My Own Eyes') exemplifies his gift for crafting graceful melodies in Maqam Kurd."
  },
  "Mawal El-Sabr (El-Hob Gamil)": {
    lyricist: "Abdel Aziz Salam (عبد العزيز سلام)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Composed by Mohamed Fawzi in 1957, 'Sabrak Alayya' reveals his late-career depth and emotional sincerity through the microtonal intervals of Maqam Saba on D."
  },
  "Thahab El-Leil": {
    lyricist: "Hussein El-Sayed (حسين السيد)",
    form: "Timeless Children's Morning Song (أغنية أطفال خالدة)",
    backstory: "Composed by Mohamed Fawzi in 1958 on lyrics by Hussein El-Sayed, 'Thahab El-Leil Tala' El-Fajr' ('Night Has Gone, Dawn Has Risen') remains one of the most cherished songs in the Arab world, sparkling in Maqam Rast."
  },
  "Qassaman (Algerian National Anthem)": {
    lyricist: "Moufdi Zakaria (مفدي زكريا)",
    form: "National Anthem of Algeria (النشيد الوطني الجزائري)",
    backstory: "Composed by Mohamed Fawzi in 1956 as a gift of solidarity to the Algerian Revolution on the prison-written verses of poet Moufdi Zakaria, 'Qassaman' became the official national anthem of independent Algeria in resolute Maqam Hijaz on D."
  },
    "Samra Ya Samra": {
    lyricist: "Ahmed Mansour (أحمد منصور)",
    form: "Signature Egyptian Tarab-Folk Classic (أغنية طربية شعبية)",
    backstory: "Composed and sung by Damanhour-born tenor Karem Mahmoud in 1952 on lyrics by Ahmed Mansour, 'Samra Ya Samra' became an immortal pan-Arab favorite, pairing infectious Egyptian rhythm with his ringing, crystal-clear phrasing in Maqam Bayati on D."
  },
  "Amana Aleik Ya Leil Tawwel": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Nocturnal Classical Tarab Masterpiece (أغنية طربية خالدة)",
    backstory: "Composed by Karem Mahmoud in 1954 on lyrics by Fathi Qoura, 'Amana Aleik Ya Leil Tawwel' ('I Beg You, O Night, Lengthen') stands as a towering concert showcase of his conservatory-trained breath control and soaring upper register in Maqam Rast on C."
  },
  "Ala Shatt Bahr El-Hawa": {
    lyricist: "Ali El-Sheikha / Mahmoud El-Sherif (علي الشيخة)",
    form: "Golden-Era Romantic Tarab (أغنية طربية)",
    backstory: "Composed by Mahmoud El-Sherif in 1951, 'Ala Shatt Bahr El-Hawa' ('On the Shore of the Sea of Love') became one of the defining romantic songs of Egypt's golden age in luminous Maqam Rast on C."
  },
  "Anabi": {
    lyricist: "Kamel El-Shennawi / Cairene Lyricist (كامل الشناوي)",
    form: "Upbeat Cairene Dance-Tarab Classic (أغنية إيقاعية)",
    backstory: "Composed and sung by Karem Mahmoud in 1956, 'Anabi' ('Crimson / Jujube-Hued') radiates Cairene street charm and festive energy in vibrant Maqam Bayati."
  },
  "Ya Helw Nadi": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Classical Sunbati Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Riad Al Sunbati in 1953 on lyrics by poet Ahmed Rami, 'Ya Helw Nadi' highlights Karem Mahmoud's classical Arabic diction and poised lyricism in Maqam Nahawand."
  },
  "Darit El-Ayyam (Ya Ein Ya Leil)": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Reflective Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed by Karem Mahmoud in 1958, 'Darit El-Ayyam Wa Marrat El-A'wam' blends wistful nostalgia with smooth, flowing melodic lines in Maqam Kurd on D."
  },
  "Amri Lillah (Qasida)": {
    lyricist: "Classical Arabic Verse / Karem Mahmoud (كارم محمود)",
    form: "Classical Tarab Piece (قصيدة وأغنية طربية)",
    backstory: "Composed by Karem Mahmoud in 1957, 'Amri Lillah' showcases his mastery of traditional Cairene modal modulation over the luminous E half-flat scale of Maqam Huzam."
  },
  "Ya Sahir El-Ein": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Golden-Era Cinema Serenade (أغنية سينمائية)",
    backstory: "Composed and performed by Karem Mahmoud in 1955, 'Ya Sahir El-Ein' ('O Enchanting-Eyed One') sparkles with upbeat orchestral elegance in bright Maqam Ajam."
  },
  "Koll Elly Shafi": {
    lyricist: "Maamoun El Shennawi (مأمون الشناوي)",
    form: "Orchestral Tarab Ballad (أغنية طربية)",
    backstory: "Composed by Karem Mahmoud in 1959 on lyrics by Maamoun El Shennawi, 'Koll Elly Shafi' frames his expressive tenor in lush string harmonies in Maqam Nahawand on D."
  },
  "Mawal Ya Leil (Damanhour Classic)": {
    lyricist: "Traditional Nile Delta Mawwal Verse (موال مصري تراثي)",
    form: "Improvised Egyptian Mawwal (موال مصري)",
    backstory: "Recorded in 1955, this traditional 'Ya Leil Ya Ein' vocal improvisation reflects Karem Mahmoud's roots in Damanhour and the Nile Delta, highlighting pure quarter-tone precision in Maqam Bayati."
  },
  "Wahyati Andak (Qalbi Ma'ak)": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Poetic Tarab Lament (أغنية طربية)",
    backstory: "Composed by Ahmed Sedki in 1954 on lyrics by Morsi Gamil Aziz ('Wallah Zaman Ya Habibi'), this expressive gem channels longing through Maqam Saba on D."
  },
  "Nour El-Huda (Madih)": {
    lyricist: "Classical Devotional Verse (مديح نبوي)",
    form: "Spiritual Madih & Invocation (إنشاد ديني)",
    backstory: "Composed and sung by Karem Mahmoud in 1962, 'Nour El-Huda' pairs reverent devotional poetry with majestic phrasing in Maqam Hijaz on D."
  },
  "Ya Rabba El-Husn": {
    lyricist: "Classical Arabic Poet (شعر فصيح)",
    form: "Classical Qasida (قصيدة فصحى)",
    backstory: "Composed by Karem Mahmoud in 1960, 'Ya Rabba El-Husn' exemplifies his conservatory training at Cairo's Higher Institute of Arabic Music in authentic Maqam Sikah."
  },
  "Idhak Ya Qalbi": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Optimistic Cinema Classic (أغنية سينمائية)",
    backstory: "Composed by Karem Mahmoud in 1953, 'Idhak Ya Qalbi' ('Laugh, O My Heart') radiates golden-era optimism in bright, buoyant Maqam Ajam."
  },
  "Bte'mel Eih Ya Hawa": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Expressive Tarab Song (أغنية طربية)",
    backstory: "Composed by Karem Mahmoud in 1961, 'Bte'mel Eih Ya Hawa' pairs a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
    "Remsh Eineh": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Epochal Cinema Breakthrough Classic (أغنية سينمائية خالدة)",
    backstory: "Composed by Baligh Hamdi on lyrics by Morsi Gamil Aziz for the 1959 film classic 'Hassan wa Naima' opposite Soad Hosny, 'Remsh Eineh' ('The Glance of His Eyes') launched both Muharram Fouad and Baligh Hamdi to pan-Arab superstardom in Maqam Bayati on D."
  },
  "Ya Wahishni": {
    lyricist: "Fathi Qoura (فتحي قورة)",
    form: "Sweeping Romantic Tarab Classic (أغنية طربية)",
    backstory: "Composed by Farid Al Atrash in 1964 on lyrics by Fathi Qoura, 'Ya Wahishni Redd Alayya' ('O You Whom I Miss, Answer Me') pairs Farid's dramatic orchestral lyricism with Muharram Fouad's resonant, impassioned voice in Maqam Nahawand."
  },
  "Kollo Aadi": {
    lyricist: "Abdel Wahab Mohammed (عبد الوهاب محمد)",
    form: "Philosophical Cairene Tarab (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1965 on lyrics by Abdel Wahab Mohammed, 'Kollo Aadi' ('Everything Passes Normally') reflects on life's ups and downs with warm, conversational poise in Maqam Rast on C."
  },
  "El-Ein Betes'al": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Golden-Era Cinema Hit (أغنية سينمائية)",
    backstory: "Composed by Mohammed El Mougi in 1961 on lyrics by Morsi Gamil Aziz ('El-Helwa Dayer Shebbakha'), this beloved cinema favorite sparkles with Cairene charm in Maqam Bayati."
  },
  "Ta'b El-Hawa": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Self-Composed Romantic Ballad (أغنية عاطفية)",
    backstory: "Composed and sung by Muharram Fouad in 1968 on lyrics by Mohamed Hamza, 'Ta'b El-Hawa' highlights his velvety baritone-tenor timbre and smooth legato phrasing in Maqam Kurd on D."
  },
  "Gharam Fi El-Karnak (Nubian Suite)": {
    lyricist: "Abdel Rahman el-Abnudi (عبد الرحمن الأبنودي)",
    form: "Folk-Theatrical Ensemble Classic (أغنية استعراضية)",
    backstory: "Arranged by Reda Troupe musical director Ali Ismail in 1967 ('Salamat Ya Habayeb'), this spirited celebration of Egyptian hospitality radiates joy in bright Maqam Ajam."
  },
  "Mawal Hassan Wa Naima": {
    lyricist: "Abdel Rahman el-Abnudi / Traditional Folk Verse (موال مصري تراثي)",
    form: "Narrative Rural Mawwal (موال قصصي مصري)",
    backstory: "Introduced in the landmark 1959 film 'Hassan wa Naima', this narrative Egyptian folk mawwal established Muharram Fouad as 'Sawt El-Nil' (The Voice of the Nile) in pure Maqam Bayati."
  },
  "Khamas Sinine": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Dramatic Orchestral Ballad (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1963 on lyrics by Mohamed Hamza, 'Khamas Sinine' ('Five Years') builds emotional intensity over sweeping string countermelodies in Maqam Nahawand on D."
  },
  "Qalbi Elly Kan": {
    lyricist: "Ahmed Rami (أحمد رامي)",
    form: "Classical Sunbati Tarab (أغنية طربية أصيلة)",
    backstory: "Composed by Riad Al Sunbati in 1966 on lyrics by poet Ahmed Rami, 'Qalbi Elly Kan' showcases Muharram Fouad's classical poise over the luminous E half-flat scale of Maqam Huzam."
  },
  "Darit El-Ayyam (Sabrak Alayya)": {
    lyricist: "Sayed Morsi (سيد مرسي)",
    form: "Cairene Tarab Lament (أغنية طربية)",
    backstory: "Composed by Sayed Makkawi in 1969 on lyrics by Sayed Morsi, 'Sabrak Alayya' channels heartfelt longing through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Ya Habibi Ya Khouya": {
    lyricist: "Salah Jahin (صلاح جاهين)",
    form: "Fraternal Egyptian Classic (أغنية إنسانية)",
    backstory: "Composed by Kamal Al Taweel in 1962 on lyrics by Salah Jahin, 'Ya Habibi Ya Khouya' celebrates brotherhood and solidarity in warm, resonant Maqam Rast on C."
  },
  "Nida' El-Nil": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Patriotic Nile Tribute (نشيد وطني)",
    backstory: "Composed and sung by Muharram Fouad in 1971, 'Nida' El-Nil' ('Call of the Nile') celebrates his lifelong bond with Egypt's river in bright, uplifting Maqam Ajam."
  },
  "Leih Ya Zaman": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "1970s Dramatic Tarab Ballad (أغنية درامية)",
    backstory: "Composed by Hilmi Bakr in 1974 on lyrics by Morsi Gamil Aziz, 'Leih Ya Zaman' pairs dramatic orchestral statements with vibrant intervals in Maqam Hijaz on D."
  },
  "Eini Fi Einek": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Self-Composed Tarab Song (أغنية طربية)",
    backstory: "Composed by Muharram Fouad in 1970 on lyrics by Mohamed Hamza, 'Eini Fi Einek' highlights authentic quarter-tone phrasing rooted in Maqam Sikah."
  },
  "Bte'mel Eih Ya Qalbi": {
    lyricist: "Mohamed Hamza (محمد حمزة)",
    form: "Expressive Baligh Hamdi Tarab (أغنية طربية)",
    backstory: "Composed by Baligh Hamdi in 1967, 'Bte'mel Eih Ya Qalbi' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
    "Boshret Kheir": {
    lyricist: "Ayman Bahgat Kamar (أيمن بهجت قمر)",
    form: "Pan-Arab Egyptian Dance-Pop Phenomenon (أغنية مصرية إيقاعية)",
    backstory: "Composed by Amr Mostafa on lyrics by Ayman Bahgat Kamar in 2014, 'Boshret Kheir' ('Good Omen') became one of the most viewed and celebrated Arabic songs of all time, uniting infectious Cairene street rhythm with Hussain Al Jassmi's radiant delivery in Maqam Ajam."
  },
  "Bawada'ak": {
    lyricist: "Sami Al-Jumaan (سامي الجمعان)",
    form: "Breakthrough Emirati-Khaliji Ballad (أغنية خليجية طربية)",
    backstory: "Composed and sung by Khor Fakkan-born Hussain Al Jassmi in 2002 on lyrics by Sami Al-Jumaan, 'Bawada'ak' ('I Bid You Farewell') launched him to pan-Arab stardom with its deeply expressive vocal ornaments in Maqam Bayati on D."
  },
  "Bel Bont El-Areed": {
    lyricist: "Ayman Bahgat Kamar (أيمن بهجت قمر)",
    form: "Modern Egyptian Pop-Tarab Hit (أغنية عصرية)",
    backstory: "Composed by Hussain Al Jassmi himself in 2020 on witty lyrics by Ayman Bahgat Kamar, 'Bel Bont El-Areed' ('In Bold Print') topped charts across the Arab world, pairing sunny acoustic guitar grooves with Maqam Nahawand."
  },
  "Sittah El-Sobh": {
    lyricist: "Ayman Bahgat Kamar (أيمن بهجت قمر)",
    form: "2000s Romantic Ballad Classic (أغنية رومانسية)",
    backstory: "Composed by Walid Saad in 2009 on lyrics by Ayman Bahgat Kamar, 'Sittah El-Sobh' ('Six in the Morning') became an enduring romantic staple across the Arab world in smooth Maqam Kurd on D."
  },
  "Wallah Ma Yeswa": {
    lyricist: "Ali Al-Khuwar (علي الخوار)",
    form: "Iconic Khaliji Tarab Classic (أغنية خليجية طربية)",
    backstory: "Composed by Fayez Al-Saeed in 2004 on lyrics by Emirati poet Ali Al-Khuwar, 'Wallah Ma Yeswa' ('By God, It's Not Worth It') showcases Hussain Al Jassmi's commanding vocal warmth in noble Maqam Rast on C."
  },
  "Bahebak Wahashtini": {
    lyricist: "Ayman Bahgat Kamar (أيمن بهجت قمر)",
    form: "Cinema Romantic Ballad (أغنية سينمائية)",
    backstory: "Composed by Walid Saad for the 2006 film 'El-Rahina', 'Bahebak Wahashtini' ('I Love You, I Missed You') highlights Hussain Al Jassmi's emotional sincerity and soaring string accompaniment in Maqam Nahawand on D."
  },
  "El-Jabal": {
    lyricist: "Ali Al-Khuwar (علي الخوار)",
    form: "Signature Poetic Ode (قصيدة مغناة)",
    backstory: "Composed by Hussain Al Jassmi in 2011 on verses by Ali Al-Khuwar, 'El-Jabal' ('The Mountain') earned him his beloved nickname across the Arab world, celebrating dignity and steadfastness in Maqam Bayati."
  },
  "Abashrek": {
    lyricist: "Ali Al-Khuwar (علي الخوار)",
    form: "Emirati Wedding & Celebration Anthem (أغنية إماراتية احتفالية)",
    backstory: "Composed by Hussain Al Jassmi in 2015 on lyrics by Ali Al-Khuwar, 'Abashrek' ('I Bring You Good News') became an indispensable celebration anthem at Gulf weddings in bright Maqam Rast on C."
  },
  "Qased": {
    lyricist: "Ali Al-Khuwar (علي الخوار)",
    form: "Poetic Khaliji Tarab Gem (أغنية خليجية طربية)",
    backstory: "Composed by Hussain Al Jassmi in 2003, 'Qased' ('Intending / Heading Toward') highlights his refined classical phrasing over the luminous E half-flat scale of Maqam Huzam."
  },
  "Ama Barawa": {
    lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
    form: "Live Concert Tarab Tribute (حفلة حية)",
    backstory: "Performed live in 2010 in tribute to Sayed Makkawi and Najat Al Saghira, Hussain Al Jassmi's spirited rendition of 'Ama Barawa' highlights his mastery of classical Cairene tarab in Maqam Hijaz on D."
  },
  "Faqedak": {
    lyricist: "Ahmed Al-Sanea (أحمد الصانع)",
    form: "Poetic Ballad of Absence (أغنية طربية)",
    backstory: "Composed by Hussain Al Jassmi in 2007 on lyrics by Kuwaiti poet Ahmed Al-Sanea, 'Faqedak' ('Missing You') channels quiet heartbreak through the poignant microtonal intervals of Maqam Saba on D."
  },
  "Hatta Qalbi": {
    lyricist: "Anwar Al-Mashiri (أنور المشيري)",
    form: "Modern Khaliji-Arabic Ballad (أغنية خليجية عصرية)",
    backstory: "Composed by Hussain Al Jassmi in 2018 on lyrics by Anwar Al-Mashiri, 'Hatta Qalbi' pairs intimate acoustic instrumentation with smooth melodic lines in Maqam Kurd."
  },
  "Mawal Emirati (Ya Dar Zayid)": {
    lyricist: "Traditional Emirati Patriotic Verse (موال إماراتي وطني)",
    form: "Improvised Emirati Mawwal (موال إماراتي)",
    backstory: "Performed in 2008 in tribute to the United Arab Emirates and Sheikh Zayed, this free-rhythm mawwal showcases Hussain Al Jassmi's vocal power and authentic quarter-tone control in Maqam Sikah."
  },
  "Al-Hasas": {
    lyricist: "Alia (عالية)",
    form: "Modern Khaliji Tarab Piece (أغنية خليجية طربية)",
    backstory: "Composed by Saham in 2019 on poetic lyrics by Alia, 'Al-Hasas' ('The Sensitive One') pairs a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Dala'et El-Hilween": {
    lyricist: "Tamer Hussein (تامر حسين)",
    form: "Contemporary Celebration Song (أغنية احتفالية عصرية)",
    backstory: "Composed by Hussain Al Jassmi in 2023 on lyrics by Tamer Hussein, 'Dala'et El-Hilween' radiates summer joy and playful Cairene rhythm in bright Maqam Ajam."
  },
  "Sikat Safar": {
    lyricist: "Abdel Latif Al-Bannai (عبد اللطيف البناي)",
    form: "Epochal Kuwaiti Breakthrough Classic (أغنية كويتية خالدة)",
    backstory: "Composed by Rashed Al-Khader in 1981 on poetic lyrics by Abdel Latif Al-Bannai, 'Sikat Safar' ('Road of Travel') launched 19-year-old Nabil Shuail to instant stardom across Kuwait and the Gulf, earning him the lifelong title 'Bulbul Al-Khaleej' in Maqam Bayati on D."
  },
  "Ma Arwa'ak": {
    lyricist: "Badr Bouresli / Mishaal Al-Arouj (مشعل العروج)",
    form: "Pan-Arab Romantic Masterpiece (أغنية رومانسية خالدة)",
    backstory: "Composed by Mishaal Al-Arouj in 1998, 'Ma Arwa'ak' ('How Magnificent You Are') became one of the most celebrated romantic songs across the Arab world, showcasing Nabil Shuail's soaring upper register over sweeping strings in Maqam Nahawand."
  },
  "Ya Shams": {
    lyricist: "Abdel Latif Al-Bannai (عبد اللطيف البناي)",
    form: "1980s Kuwaiti Tarab Classic (أغنية كويتية طربية)",
    backstory: "Composed by Rashed Al-Khader in 1987 on lyrics by Abdel Latif Al-Bannai, 'Ya Shams' ('O Sun') radiates warmth, optimism, and crisp quarter-tone precision in noble Maqam Rast on C."
  },
  "Men Yensak": {
    lyricist: "Saad Al-Musallam (سعد المسلم)",
    form: "2000s Khaliji Romantic Ballad (أغنية خليجية عاطفية)",
    backstory: "Composed by Mishaal Al-Arouj in 2002 on lyrics by Saad Al-Musallam, 'Men Yensak' ('Who Could Forget You?') highlights Nabil Shuail's velvety legato phrasing and emotional restraint in Maqam Kurd on D."
  },
  "Nadamah": {
    lyricist: "Saad Al-Musallam (سعد المسلم)",
    form: "Khaliji Tarab Hit (أغنية خليجية طربية)",
    backstory: "Composed by Mishaal Al-Arouj in 2000 on lyrics by Saad Al-Musallam, 'Nadman' ('Regretful') pairs heartfelt Gulf dialect lyricism with Nabil Shuail's unmistakable vocal ornaments in Maqam Bayati."
  },
  "Kollo Tamam": {
    lyricist: "Saad Al-Musallam (سعد المسلم)",
    form: "Upbeat Gulf Celebration Anthem (أغنية احتفالية)",
    backstory: "Composed by Fahad Al-Nasser in 2004 on lyrics by Saad Al-Musallam, 'Kollo Tamam' ('Everything Is Great') became a staple at Gulf weddings and celebrations in bright, uplifting Maqam Ajam."
  },
  "Allah Ya Khouya": {
    lyricist: "Abdel Latif Al-Bannai (عبد اللطيف البناي)",
    form: "Fraternal Kuwaiti Classic (أغنية إنسانية)",
    backstory: "Composed by Bahraini maestro Anwar Abdallah in 1995 on lyrics by Abdel Latif Al-Bannai, 'Allah Ya Khouya' celebrates brotherhood and loyalty over noble intervals in Maqam Rast on C."
  },
  "Jani": {
    lyricist: "Saad Al-Musallam (سعد المسلم)",
    form: "Modern Khaliji-Arabic Hit (أغنية خليجية معاصرة)",
    backstory: "Composed by Mishaal Al-Arouj in 2007 on lyrics by Saad Al-Musallam, 'Jani' ('He Came to Me') blends infectious contemporary Gulf rhythms with smooth melodic lines in Maqam Kurd."
  },
  "El-Leila Ghair": {
    lyricist: "Saad Al-Musallam (سعد المسلم)",
    form: "Romantic Orchestral Ballad (أغنية عاطفية)",
    backstory: "Composed by Mishaal Al-Arouj in 2005, 'El-Leila Ghair' ('Tonight Is Different') surrounds Nabil Shuail's expressive tenor with lush string countermelodies in Maqam Nahawand on D."
  },
  "Ahebbak": {
    lyricist: "Abdel Latif Al-Bannai (عبد اللطيف البناي)",
    form: "1980s Kuwaiti Tarab Gem (أغنية كويتية أصيلة)",
    backstory: "Composed by Rashed Al-Khader in 1985 on lyrics by Abdel Latif Al-Bannai, 'Ahebbak' showcases Nabil Shuail's early mastery of classical Gulf phrasing over the E half-flat scale of Maqam Huzam."
  },
  "Ba'd El-Foraq (Gharib)": {
    lyricist: "Abdel Latif Al-Bannai (عبد اللطيف البناي)",
    form: "Poetic Ballad of Alienation (أغنية طربية)",
    backstory: "Composed by Rashed Al-Khader in 1983 on lyrics by Abdel Latif Al-Bannai, 'Gharib' ('Stranger') channels quiet emotional pathos through the microtonal intervals of Maqam Saba on D."
  },
  "Ya Asmar": {
    lyricist: "Ayman Bahgat Kamar (أيمن بهجت قمر)",
    form: "Egyptian-Kuwaiti Crossover Hit (أغنية عربية معاصرة)",
    backstory: "Composed by Walid Saad in 2003 on lyrics by Ayman Bahgat Kamar, 'Ya Asmar' bridged Cairene and Gulf audiences with vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Sawt Kuwaiti (Mawal)": {
    lyricist: "Traditional Kuwaiti Sawt Heritage (تراث الصوت الكويتي)",
    form: "Traditional Kuwaiti Sawt & Mawwal (صوت وموال كويتي)",
    backstory: "Recorded in 1990, this acoustic performance honors Kuwait's classical pearl-diving and maritime Sawt tradition in authentic Maqam Sikah."
  },
  "Nadman (El-Mahabba)": {
    lyricist: "Saad Al-Musallam (سعد المسلم)",
    form: "Modern Khaliji Tarab Song (أغنية خليجية طربية)",
    backstory: "Composed by Fahad Al-Nasser in 2012 on lyrics by Saad Al-Musallam ('El-Mahabba Wala Shay'), this expressive song pairs a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
  "Ya Dar": {
    lyricist: "Abdel Latif Al-Bannai (عبد اللطيف البناي)",
    form: "Iconic Kuwaiti Patriotic Anthem (نشيد وطني كويتي)",
    backstory: "Composed by Anwar Abdallah in 1991 on stirring verses by Abdel Latif Al-Bannai following Kuwait's liberation, 'Ya Dar' ('O Homeland') became an enduring national anthem in bright Maqam Ajam."
  },
    "Ayshalak": {
    lyricist: "Elias Nasser (إلياس ناصر)",
    form: "Breakthrough Pan-Arab Pop Ballad (أغنية رومانسية معاصرة)",
    backstory: "Arranged by Jean-Marie Riachi in 2002 on lyrics by Elias Nasser, 'Ayshalak' ('I Live for You') propelled Elissa to pan-Arab superstardom, defining her signature 'Malikat Al-Ihsas' (Queen of Emotion) style in Maqam Nahawand."
  },
  "Baddi Doub": {
    lyricist: "Elias Nasser (إلياس ناصر)",
    form: "Mediterranean-Arabic Pop Fusion (أغنية بوب متوسطية)",
    backstory: "Released in 1998 as Elissa's debut solo single with flamenco-guitar accompaniment arranged by Jean-Marie Riachi, 'Baddi Doub' ('I Want to Melt') became an instant Mediterranean-Arabic hit in smooth Maqam Kurd on D."
  },
  "Bastanak": {
    lyricist: "Mohamed Refai (محمد رفاعي)",
    form: "Orchestral Romantic Ballad (أغنية رومانسية أوركسترالية)",
    backstory: "Composed by Tamer Ali in 2006 on lyrics by Mohamed Refai, 'Bastanak' ('I Wait for You') anchored Elissa's second World Music Award-winning album with lush string writing in Maqam Nahawand on D."
  },
  "Betmoun": {
    lyricist: "Marwan Khoury (مارون خوري)",
    form: "Poetic Lebanese Romantic Classic (أغنية لبنانية عاطفية)",
    backstory: "Written and composed by Marwan Khoury in 2007, 'Betmoun' ('You Command My Heart') became one of modern Lebanese pop's most beloved ballads, showcasing Elissa's intimate phrasing in Maqam Kurd."
  },
  "Ajmal Ihssas": {
    lyricist: "Mohamed Refai (محمد رفاعي)",
    form: "Uplifting Romantic Anthem (أغنية رومانسية)",
    backstory: "Composed by Mohamed Rahim in 2002 on lyrics by Mohamed Refai, 'Ajmal Ihssas' ('Most Beautiful Feeling') radiates tender romantic optimism in bright Maqam Ajam."
  },
  "Awakher El-Shita": {
    lyricist: "Nader Abdallah (نادر عبد الله)",
    form: "Atmospheric Piano & String Ballad (أغنية عاطفية)",
    backstory: "Composed by Tamer Ali in 2007 on lyrics by Nader Abdallah, 'Awakher El-Shita' ('Late Winter') pairs delicate piano motifs with sweeping strings in minor-toned Maqam Nahawand."
  },
  "As'ad Wahda": {
    lyricist: "Salama Ali (سلامة علي)",
    form: "Celebratory Pop-Tarab Hit (أغنية إيقاعية عصرية)",
    backstory: "Composed by Mohamed Yehia in 2012 on lyrics by Salama Ali, 'As'ad Wahda' ('Happiest Woman') became a wedding and radio staple across the Arab world, infused with warm Cairene phrasing in Maqam Bayati."
  },
  "Halet Hob": {
    lyricist: "Nader Abdallah (نادر عبد الله)",
    form: "Sweeping Romantic Anthem (أغنية رومانسية)",
    backstory: "Released in 2014 on Arabic lyrics by Nader Abdallah, 'Halet Hob' ('A State of Love') became one of the defining Arabic romantic songs of the 2010s in smooth Maqam Kurd on D."
  },
  "Hob Kol Hayati": {
    lyricist: "Ahmad Madi (أحمد ماضي)",
    form: "Joyous Lebanese Romantic Hit (أغنية لبنانية)",
    backstory: "Composed by Ziad Bourji in 2014 on lyrics by Ahmad Madi, 'Hob Kol Hayati' ('Love of My Whole Life') sparkles with Lebanese melodic charm in bright Maqam Rast on C."
  },
  "Ila Kol Elli Bihebbouni": {
    lyricist: "Shadi Nour (شادي نور)",
    form: "Triumphant Personal Anthem (أغنية وجدانية معاصرة)",
    backstory: "Composed by Mohamed Yehia in 2018 on lyrics by Shadi Nour, 'Ila Kol Elli Bihebbouni' ('To Everyone Who Loves Me') served as Elissa's deeply personal message of gratitude and resilience in bright Maqam Ajam."
  },
  "Law Ta'rafoh": {
    lyricist: "Nader Abdallah (نادر عبد الله)",
    form: "Poetic Ballad of Longing (أغنية طربية)",
    backstory: "Composed by Tamer Ali in 2006 on lyrics by Nader Abdallah, 'Law Ta'rafoh' ('If You Knew Him') channels quiet heartbreak through the microtonal intervals of Maqam Saba on D."
  },
  "Kermalak": {
    lyricist: "Marwan Khoury (مارون خوري)",
    form: "Dramatic Lebanese Ballad (أغنية درامية)",
    backstory: "Written and composed by Marwan Khoury in 2004, 'Kermalak' ('For Your Sake') pairs passionate poetic devotion with vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Aaks Elli Shayfenha": {
    lyricist: "Amir Teima (أمير طعيمة)",
    form: "Dramatic Biographical Ballad (أغنية درامية)",
    backstory: "Composed by Walid Saad in 2016 on lyrics by Amir Teima, 'Aaks Elli Shayfenha' ('The Opposite of What They See') explores the private vulnerability behind public fame in Maqam Nahawand."
  },
  "Ya Mrayti": {
    lyricist: "Ahmad Madi (أحمد ماضي)",
    form: "Introspective Ballad (أغنية وجدانية)",
    backstory: "Composed by Salah El Kurdi in 2014 on lyrics by Ahmad Madi, 'Ya Mrayti' ('O My Mirror') highlights Elissa's subtle emotional delivery over the luminous E half-flat scale of Maqam Huzam."
  },
  "Min Awal Dekika (with Saad Lamjarred)": {
    lyricist: "Amir Teima (أمير طعيمة)",
    form: "Record-Breaking Pan-Arab Duet (دويتو عربي معاصر)",
    backstory: "Composed by Rami Gamal in 2022 on lyrics by Amir Teima, 'Min Awal Dekika' ('From the First Minute') united Elissa and Moroccan star Saad Lamjarred in a historic streaming phenomenon pairing lower Bayati on D with Hijaz on G (Bayati Shuri)."
  },
    "Ya Mareq Al-Tawahin": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Rahbani Theatrical Folk Anthem (أغنية مسرحية رحبانية)",
    backstory: "Written and composed by the Rahbani Brothers in 1966, 'Ya Mareq Al-Tawahin' ('O Passerby at the Watermills') became Nasri Shamseddine's signature song across the Arab world, showcasing his commanding Chouf mountain baritone in vibrant Maqam Bayati on D."
  },
  "Mahboubeti Libnan": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Lebanese Patriotic Anthem (نشيد وطني لبناني)",
    backstory: "Composed by the Rahbani Brothers in 1970, 'Mahboubeti Libnan' ('My Beloved Lebanon') unites majestic orchestral brass with Nasri Shamseddine's noble, resonant vocal delivery in Maqam Rast on C."
  },
  "Dabket Libnan (La'younak Ya Libnan)": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Baalbek Festival Dabke Anthem (دبكة مهرجانات بعلبك)",
    backstory: "Performed at the Baalbek International Festival in 1968, 'Dabket Libnan' exemplifies Nasri Shamseddine's legendary stage presence as the towering pillar of Rahbani musical theater in Maqam Bayati."
  },
  "Badi'a (Ya Bint El-Jiran)": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Lebanese Village Folk Classic (أغنية فولكلورية لبنانية)",
    backstory: "Composed by Philemon Wehbe in 1972 on witty lyrics by Maroun Karam, 'Badi'a' captures the humor and warmth of Lebanese village life in bright, buoyant Maqam Rast."
  },
  "Tla'i Ya Arousa": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Lebanese Mountain Wedding Anthem (زفة عروس لبنانية)",
    backstory: "Composed by the Rahbani Brothers in 1967, 'Tla'i Ya Arousa' ('Step Forth, O Bride') remains an indispensable wedding procession anthem across Lebanon and the Levant in bright Maqam Ajam."
  },
  "Nihna Wel Qamar Jiran (Duet with Fairuz)": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Rahbani Theatrical Classic (أغنية مسرحية)",
    backstory: "Composed by the Rahbani Brothers in 1965, this poetic dialogue pairs pastoral moonlit imagery with sweeping orchestral strings in minor-toned Maqam Nahawand."
  },
  "Ya Teir El-Werwar": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Pastoral Rahbani Ballad (أغنية رحبانية)",
    backstory: "Composed by the Rahbani Brothers in 1971, 'Ya Teir El-Werwar' ('O Bee-Eater Bird') highlights the lyrical tenderness beneath Nasri Shamseddine's powerful baritone in smooth Maqam Kurd."
  },
  "Mawal Ataba & Mijana (Jabal Libnan)": {
    lyricist: "Traditional Mount Lebanon Zajal (موال عتابا وميجانا جبلي)",
    form: "Improvised Mount Lebanon Mawwal (موال جبلي)",
    backstory: "Recorded in 1969, this free-rhythm Ataba and Mijana showcase honors Nasri Shamseddine's roots in Joun (Chouf), displaying breathtaking vocal projection in Maqam Bayati on D."
  },
  "Hallaqitlak B'il-Mandi": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Rahbani Musical Theater Piece (أغنية مسرحية)",
    backstory: "Composed by the Rahbani Brothers in 1973, this theatrical ensemble number blends dramatic storytelling with expressive phrasing in Maqam Nahawand on D."
  },
  "Ya Dar Douri Fina": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Festive Village Circle Dance (أغنية فولكلورية)",
    backstory: "Composed by the Rahbani Brothers in 1974, 'Ya Dar Douri Fina' celebrates communal homecoming over the luminous E half-flat scale of Maqam Huzam."
  },
  "Khatem El-Sabr": {
    lyricist: "Zaki Nassif (زكي ناصيف)",
    form: "Classical Lebanese Tarab Song (أغنية طربية لبنانية)",
    backstory: "Written and composed by Lebanese folkloric master Zaki Nassif in 1975, 'Khatem El-Sabr' channels quiet dignity and endurance through the poignant intervals of Maqam Saba on D."
  },
  "Bayya' El-Khawatem (El-Mukhtar)": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Theatrical Character Aria (أغنية من مسرحية بياع الخواتم)",
    backstory: "Created for the iconic 1964 Rahbani musical 'Bayya' El-Khawatem' ('The Ring Seller'), Nasri Shamseddine's portrayal of the village Mukhtar became legendary in Arabic theater, driven by bold Maqam Hijaz on D."
  },
  "Shams El-Shamousa": {
    lyricist: "Zaki Nassif (زكي ناصيف)",
    form: "Lebanese Harvest & Dawn Anthem (أغنية فولكلورية)",
    backstory: "Composed by Zaki Nassif in 1972, 'Shams El-Shamousa' radiates morning optimism and Lebanese mountain camaraderie in bright Maqam Ajam."
  },
  "Al-Quds El-Atiqa (Tribute)": {
    lyricist: "Rahbani Brothers (الأخوين رحباني)",
    form: "Rahbani Village Travel Song (أغنية رحبانية)",
    backstory: "Composed by the Rahbani Brothers in 1969 ('Ya Rayhin A Kfar Hala'), this beloved ensemble piece sparkles with authentic quarter-tone intervals in Maqam Sikah."
  },
  "A'tini El-Ghena'": {
    lyricist: "Maroun Karam (مارون كرم)",
    form: "Lebanese Tarab Masterpiece (أغنية طربية)",
    backstory: "Composed by Philemon Wehbe in 1977 on lyrics by Maroun Karam, 'A'tini El-Ghena'' pairs a warm lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  },
    "Khodni Ma'ak": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Iconic Lebanese Musical Theater Ballad (أغنية مسرحية خالدة)",
    backstory: "Written and directed by Romeo Lahoud in 1978, 'Khodni Ma'ak' ('Take Me With You') became Salwa Al Katrib's immortal signature masterpiece—celebrated across generations (including by her daughter Aline Lahoud)—in sweeping Maqam Nahawand."
  },
  "Alouly El-Eid": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Lebanese Festive Classic (أغنية العيد والفرح)",
    backstory: "Created for Romeo Lahoud's musical theater stage in 1976, 'Alouly El-Eid' ('They Told Me It's Eid') radiates warmth, nostalgia, and festive Lebanese joy in bright Maqam Ajam."
  },
  "Ya Habibi": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Theatrical Romantic Ballad (أغنية من مسرحية بنت الجبل)",
    backstory: "Introduced in the landmark 1977 musical 'Bint El-Jabal' at the Casino du Liban, 'Ya Habibi' showcases Salwa Al Katrib's crystalline soprano phrasing in smooth Maqam Kurd on D."
  },
  "Aatini El-Nay (Bint El-Jabal Suite)": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Musical Theater Centerpiece (أغنية مسرحية لبنانية)",
    backstory: "Written for the 1977 hit musical 'Bint El-Jabal', this signature number celebrates Lebanese mountain pride and poetic wit over lively rhythms in Maqam Bayati on D."
  },
  "Tal El-Sahar": {
    lyricist: "Elias Rahbani (إلياس الرحباني)",
    form: "1970s Lebanese Pop-Theater Classic (أغنية لبنانية)",
    backstory: "Written and composed by Elias Rahbani in 1975, 'Tal El-Sahar' ('The Evening Grew Long') pairs sparkling orchestral arrangements with crisp quarter-tone intervals in Maqam Rast on C."
  },
  "La Tinsani": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Theatrical Romantic Aria (أغنية مسرحية)",
    backstory: "Composed for Romeo Lahoud's stage repertoire in 1979, 'La Tinsani' ('Do Not Forget Me') surrounds Salwa Al Katrib's tender vocal delivery with lush strings in Maqam Nahawand on D."
  },
  "Shou Fi Khalf El-Bahr": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Lyrical Stage Ballad (أغنية من مسرحية ياسمين)",
    backstory: "Performed in the 1980 musical 'Yasmine', 'Shou Fi Khalf El-Bahr' ('What Lies Beyond the Sea?') highlights Salwa's effortless legato control in smooth Maqam Kurd."
  },
  "Ya Qamar": {
    lyricist: "Zaki Nassif (زكي ناصيف)",
    form: "Folk-Theatrical Song (أغنية فولكلورية)",
    backstory: "Composed by Zaki Nassif in 1974, 'Ya Qamar' ('O Moon') blends traditional Mount Lebanon melodic warmth with Salwa Al Katrib's poised diction in Maqam Bayati."
  },
  "Singari": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Breakthrough Musical Theater Aria (أغنية من مسرحية سنجاري)",
    backstory: "Written for the 1974 musical 'Singari', this breakout showpiece introduced Salwa Al Katrib as the leading lady of Lebanese musical theater in bright Maqam Rast on C."
  },
  "Wada'an Ya Habibi": {
    lyricist: "Elias Rahbani (إلياس الرحباني)",
    form: "Theatrical Farewell Aria (أغنية درامية)",
    backstory: "Composed by Elias Rahbani in 1981, 'Wada'an Ya Habibi' ('Farewell, My Love') channels poignant dramatic emotion through the microtonal intervals of Maqam Saba on D."
  },
  "Mawal Libnani (Ya Leil)": {
    lyricist: "Traditional Mount Lebanon Verse (موال لبناني تراثي)",
    form: "Improvised Stage Mawwal (موال مسرحي)",
    backstory: "Performed live on stage in 1978, this free-rhythm mawwal demonstrates Salwa Al Katrib's conservatory-trained vocal agility over the E half-flat scale of Maqam Huzam."
  },
  "Ya Marhaba": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Theatrical Welcome Chorus (أغنية ترحيب مسرحية)",
    backstory: "Composed for Romeo Lahoud's stage production in 1982, 'Ya Marhaba' radiates Lebanese hospitality and ensemble energy in bright Maqam Ajam."
  },
  "Fi Al-Layl": {
    lyricist: "Elias Rahbani (إلياس الرحباني)",
    form: "Dramatic Nocturnal Piece (أغنية ليلية)",
    backstory: "Composed by Elias Rahbani in 1976, 'Fi Al-Layl' ('In the Night') pairs dramatic orchestral swells with vibrant augmented-second transitions in Maqam Hijaz on D."
  },
  "Hakaya El-Qamar": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Theatrical Romance (أغنية مسرحية)",
    backstory: "Composed in 1984, 'Hakaya El-Qamar' ('Tales of the Moon') showcases Salwa Al Katrib's refined phrasing and authentic quarter-tone control in Maqam Sikah."
  },
  "Libnan Ya Qit'at Sama": {
    lyricist: "Romeo Lahoud (روميو لحود)",
    form: "Patriotic Stage Finale (نشيد وطني مسرحي)",
    backstory: "Composed in 1985 as a stirring theatrical tribute to Lebanon, 'Libnan Ya Qit'at Sama' pairs a lower Bayati tetrachord on D with dramatic Hijaz on G (Bayati Shuri)."
  }
  };

  function getArtistName() {
    const h1 = document.querySelector("header h1");
    if (!h1) return "";
    return (h1.textContent || "").split("—")[0].trim();
  }

  function detectMaqamProfile(maqamStr) {
    const lower = (maqamStr || "").toLowerCase();
    for (const key of Object.keys(MAQAM_PROFILES)) {
      if (lower.includes(key.replace("_", " ")) || lower.includes(key)) {
        return MAQAM_PROFILES[key];
      }
    }
    return {
      family: `${maqamStr || "Classical"} Modal Tradition`,
      ethos: "Expressive modal framework balancing characteristic tetrachord intervals with lyrical ornamentation.",
      sayr: "Establishes the lower tetrachord around the tonic before pivoting through the 4th/5th Ghammaz into upper modal colors.",
      rhythmHint: "Adaptable across classical Arabic Iqa'at depending on tempo and lyrical phrasing."
    };
  }

  function detectEraContext(yearVal) {
    const y = parseInt(yearVal, 10);
    if (!y || isNaN(y)) return "Classic Arabic & Regional Repertoire";
    if (y < 1940) return `Nahda & Early Recording Era (${y}) — Acoustic takht intimacy, modal improvisation, and poetic clarity.`;
    if (y < 1960) return `Mid-Century Cinema & Radio Era (${y}) — Golden age of orchestral introductions, film musicals, and lyrical tarab.`;
    if (y < 1980) return `High Golden Age of Tarab & Modern Song (${y}) — Lush string sections, rich modal modulations, and landmark poetic collaborations.`;
    if (y < 2000) return `Late 20th-Century Synthesis (${y}) — Blending classic maqam phrasing with synthesizers, electric bass, and contemporary arrangements.`;
    return `Modern Pan-Arab & Mediterranean Era (${y}) — Studio-crafted arrangements pairing traditional maqam melodies with contemporary global rhythms.`;
  }

  function detectFormAndLyricist(song, curated) {
    if (curated) {
      return { lyricist: curated.lyricist, form: curated.form };
    }
    const notes = song.notes || "";
    let form = "Lyrical Arabic Song (أغنية طربية)";
    if (/qasida|poem|fusha|ode/i.test(notes)) form = "Classical Arabic Qasida (قصيدة فصحى)";
    else if (/muwashshah/i.test(notes)) form = "Muwashshah (موشح أندلسي / مشرقي)";
    else if (/mawal|mawwal|ataba|mijana/i.test(notes)) form = "Vocal Improvisation & Folk Air (موال / عتابا)";
    else if (/dawr|adwar/i.test(notes)) form = "Classical Dawr (دور غنائي)";
    else if (/folk|traditional|shaabi|wedding/i.test(notes)) form = "Folk & Traditional Repertoire (تراث شعبي)";
    else if (/patriot|anthem|national|beirut|lebanon|baghdad|morocco|egypt/i.test(notes)) form = "Patriotic & Cultural Anthem (نشيد وطني)";

    // Try extracting lyricist hints like "Lyrics by X" or "Poem by X"
    const match = notes.match(/(?:lyrics|poem|words|written)\s+by\s+([^.,;]+)/i);
    const lyricist = match ? match[1].trim() : "See liner notes / archive lookup below";
    return { lyricist, form };
  }

  function injectSongDossier() {
    const detailsEl = document.getElementById("songDetails");
    if (!detailsEl || typeof currentSong === "undefined" || !currentSong) return;
    if (detailsEl.querySelector(".maqam-dossier-wrap")) return;

    const artist = getArtistName();
    const curated = CURATED_STORIES[currentSong.title] || null;
    const profile = detectMaqamProfile(currentSong.maqam);
    const eraText = detectEraContext(currentSong.year);
    const meta = detectFormAndLyricist(currentSong, curated);

    const noteStorageKey = `maqam_liner_note_${artist}_${currentSong.title}`;
    const savedLinerNote = localStorage.getItem(noteStorageKey) || "";

    const arQueryPart = currentSong.ar ? ` ${currentSong.ar}` : "";
    const lyricsQuery = encodeURIComponent(`كلمات اغنية ${currentSong.ar || currentSong.title} ${artist}`);
    const meaningQuery = encodeURIComponent(`${artist} ${currentSong.title}${arQueryPart} lyrics english translation meaning`);
    const wikiQuery = encodeURIComponent(`${artist} ${currentSong.title} song wikipedia`);

    const wrap = document.createElement("div");
    wrap.className = "maqam-dossier-wrap";
    wrap.style.cssText =
      "margin-top:12px;padding-top:12px;border-top:1px solid #2a2f3d;display:flex;flex-direction:column;gap:10px;";

    // Header bar with toggle & quick reference links
    const headerBar = document.createElement("div");
    headerBar.style.cssText = "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    const isExpandedDefault = localStorage.getItem("maqam_dossier_open") !== "false";
    toggleBtn.textContent = isExpandedDefault
      ? "📖 Hide Song Story, Lyrics & Maqam Context"
      : "📖 Show Song Story, Lyrics & Maqam Context";
    toggleBtn.style.cssText =
      "background:#232836;color:#f3d576;border:1px solid #2a2f3d;padding:6px 12px;border-radius:6px;font-size:0.83rem;font-weight:600;cursor:pointer;";

    const linkGroup = document.createElement("div");
    linkGroup.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";

    const refLinks = [
      { label: "📜 Arabic Lyrics (كلمات)", url: `https://www.google.com/search?q=${lyricsQuery}` },
      { label: "🌐 Translation & Meaning", url: `https://www.google.com/search?q=${meaningQuery}` },
      { label: "🏛️ Song History", url: `https://www.google.com/search?q=${wikiQuery}` }
    ];

    refLinks.forEach((item) => {
      const a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.label;
      a.style.cssText =
        "background:#12151e;color:#e6e8f0;border:1px solid #2a2f3d;text-decoration:none;font-size:0.78rem;padding:5px 10px;border-radius:6px;transition:0.15s;";
      a.onmouseover = () => (a.style.borderColor = "#d4af37");
      a.onmouseout = () => (a.style.borderColor = "#2a2f3d");
      linkGroup.appendChild(a);
    });

    headerBar.appendChild(toggleBtn);
    headerBar.appendChild(linkGroup);

    // Collapsible Drawer Body
    const body = document.createElement("div");
    body.style.cssText = `display:${isExpandedDefault ? "grid" : "none"};grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;background:#12151e;border:1px solid #2a2f3d;border-radius:8px;padding:14px;font-size:0.84rem;line-height:1.55;`;

    // Left Column: Historical & Poetic Background
    const leftCol = document.createElement("div");
    leftCol.style.cssText = "display:flex;flex-direction:column;gap:6px;";
    leftCol.innerHTML = `
      <div style="color:#f3d576;font-weight:700;font-size:0.86rem;">🏛️ Song Background & Poetic Form</div>
      <div><span style="color:#8b92a5;">Form:</span> <strong style="color:#e6e8f0;">${meta.form}</strong></div>
      <div><span style="color:#8b92a5;">Poet / Lyricist:</span> <span style="color:#e6e8f0;">${meta.lyricist}</span></div>
      <div><span style="color:#8b92a5;">Era Context:</span> <span style="color:#cbd5e1;">${eraText}</span></div>
      ${
        curated
          ? `<div style="margin-top:4px;padding:8px 10px;background:rgba(212,175,55,0.08);border-left:3px solid #d4af37;border-radius:4px;color:#e6e8f0;">${curated.backstory}</div>`
          : currentSong.notes
          ? `<div style="margin-top:4px;padding:8px 10px;background:#181b24;border-left:3px solid #3b82f6;border-radius:4px;color:#cbd5e1;">${currentSong.notes}</div>`
          : ""
      }
    `;

    // Right Column: Maqam Ethos & Melodic Path (Sayr)
    const rightCol = document.createElement("div");
    rightCol.style.cssText = "display:flex;flex-direction:column;gap:6px;";
    rightCol.innerHTML = `
      <div style="color:#6ee7b7;font-weight:700;font-size:0.86rem;">🎼 Maqam Character & Sayr (${currentSong.maqam})</div>
      <div><span style="color:#8b92a5;">Modal Family:</span> <strong style="color:#e6e8f0;">${profile.family}</strong></div>
      <div><span style="color:#8b92a5;">Emotional Ethos:</span> <span style="color:#cbd5e1;">${profile.ethos}</span></div>
      <div><span style="color:#8b92a5;">Melodic Path (Sayr):</span> <span style="color:#cbd5e1;">${profile.sayr}</span></div>
      <div><span style="color:#8b92a5;">Typical Iqa'at:</span> <span style="color:#93c5fd;">${profile.rhythmHint}</span></div>
    `;

    // Full-width Bottom Section: Custom Liner Notes / Lyrics Pad
    const notesBox = document.createElement("div");
    notesBox.style.cssText =
      "grid-column:1 / -1;border-top:1px solid #2a2f3d;padding-top:10px;display:flex;flex-direction:column;gap:6px;";

    const notesHeader = document.createElement("div");
    notesHeader.style.cssText = "display:flex;justify-content:space-between;align-items:center;";
    notesHeader.innerHTML = `<span style="color:#8b92a5;font-size:0.8rem;font-weight:600;">✍️ Personal Liner Notes / Favorite Lyric Stanza (Auto-Saved)</span>`;

    const savedBadge = document.createElement("span");
    savedBadge.style.cssText = "font-size:0.75rem;color:#10b981;opacity:0;transition:opacity 0.25s;";
    savedBadge.textContent = "✓ Saved";
    notesHeader.appendChild(savedBadge);

    const textarea = document.createElement("textarea");
    textarea.rows = 2;
    textarea.placeholder =
      "Add Arabic verses, translation, modulation timestamps (e.g., 'Shifts to Hijaz at 02:40'), or personal performance notes...";
    textarea.value = savedLinerNote;
    textarea.style.cssText =
      "width:100%;background:#181b24;color:#e6e8f0;border:1px solid #2a2f3d;border-radius:6px;padding:8px 10px;font-family:inherit;font-size:0.82rem;resize:vertical;";

    textarea.addEventListener("input", function () {
      const val = this.value;
      if (val.trim()) {
        localStorage.setItem(noteStorageKey, val);
      } else {
        localStorage.removeItem(noteStorageKey);
      }
      savedBadge.style.opacity = "1";
      clearTimeout(textarea._saveTimeout);
      textarea._saveTimeout = setTimeout(() => {
        savedBadge.style.opacity = "0";
      }, 1200);
    });

    notesBox.appendChild(notesHeader);
    notesBox.appendChild(textarea);

    body.appendChild(leftCol);
    body.appendChild(rightCol);
    body.appendChild(notesBox);

    toggleBtn.onclick = function () {
      const currentlyOpen = body.style.display !== "none";
      if (currentlyOpen) {
        body.style.display = "none";
        toggleBtn.textContent = "📖 Show Song Story, Lyrics & Maqam Context";
        localStorage.setItem("maqam_dossier_open", "false");
      } else {
        body.style.display = "grid";
        toggleBtn.textContent = "📖 Hide Song Story, Lyrics & Maqam Context";
        localStorage.setItem("maqam_dossier_open", "true");
      }
    };

    wrap.appendChild(headerBar);
    wrap.appendChild(body);
    detailsEl.appendChild(wrap);
  }

  function installDossierHook() {
    if (typeof window.renderDetails === "function") {
      const origRenderDetails = window.renderDetails;
      window.renderDetails = function () {
        origRenderDetails.apply(this, arguments);
        injectSongDossier();
      };
    }
    injectSongDossier();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installDossierHook);
  } else {
    installDossierHook();
  }
})();
