import type { ClassConfig } from '../types/curriculum';

export const kelas6Data: ClassConfig = {
  id: 'kelas6',
  token: 'zaidbintsabit',
  name: 'Kelas 6',
  badge: 'SAS 2026 • Kelas 6',
  description:
    'Jalur belajar interaktif Akidah Akhlak (Hadits 1–8), Sirah Ulama (Abu Hanifah & Malik), Fiqih, dan Bahasa Arab (Sekolahku, Bilangan 11–20 & Laisa).',
  subjects: [
    {
      id: 'akidah-akhlak-6',
      title: 'Akidah Akhlak',
      subtitle: 'Hadits 1 sampai 8',
      icon: 'heart',
      color: 'emerald',
      units: [
        {
          id: 'k6-aa-u1',
          title: 'Unit 1: Iman, Halawah, Shalat & Dzikir',
          subtitle: 'Hadits 1 sampai 4',
          color: 'emerald',
          lessons: [
            {
              id: 'k6-l1-halawah',
              title: 'Level 1: Iman, Istiqamah & Manisnya Iman',
              subtitle: 'Hadits 1 & Hadits 2 (Halawah)',
              xpReward: 45,
              icon: 'star',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Hadits 1 • Perawi: Sufyan bin Abdillah ats-Tsaqafi',
                  title: 'Iman kepada Allah & Istiqamah',
                  shortText:
                    'Landasan utama kehidupan seorang muslim adalah menggabungkan keimanan kepada Allah dengan istiqamah di atas ketaatan, sebagaimana diajarkan Rasulullah kepada Sufyan bin Abdillah ats-Tsaqafi. Dengarkan lafaz hadits dan ketuk kata Arabnya:',
                  perKataSentences: [
                    {
                      id: 'k6-h1',
                      label: 'Hadits ke-1 • Iman dan Istiqamah',
                      arabic:
                        'عَنْ سُفْيَانَ بْنِ عَبْدِ اللهِ رَضِيَ اللهُ عَنْهُ قَالَ: قُلْتُ: يَا رَسُولَ اللهِ، قُلْ لِي فِي الإِسْلَامِ قَوْلًا لَا أَسْأَلُ أَحَدًا بَعْدَكَ. قَالَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: «قُلْ آمَنْتُ بِاللهِ ثُمَّ اسْتَقِمْ»',
                      audioText:
                        'عَنْ سُفْيَانَ بْنِ عَبْدِ اللهِ رَضِيَ اللهُ عَنْهُ قَالَ قُلْتُ يَا رَسُولَ اللهِ قُلْ لِي فِي الإِسْلَامِ قَوْلًا لَا أَسْأَلُ أَحَدًا بَعْدَكَ قَالَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قُلْ آمَنْتُ بِاللهِ ثُمَّ اسْتَقِمْ',
                      translation:
                        'Dari Sufyan bin Abdillah radhiyallahu ‘anhu berkata, Aku berkata, "Wahai Rasulullah, katakanlah kepadaku tentang Islam, sebuah ucapan yang aku tidak akan bertanya kepada seorang pun setelahmu." Rasulullah shallallahu ‘alaihi wa sallam menjawab, "Katakanlah, \'Aku beriman kepada Allah kemudian istiqamahlah!\'"',
                      footnote:
                        'HR. Muslim pada kitab al-Iman, bab: "Mengumpulkan sifat-sifat Islam" nomor 38; Ibnu Hibban pada kitab ar-Raqaaiq, bab: "Wajibnya atas seseorang meminta kepada Allah kekokohan dan keistiqamahan" nomor 942 dan lafaz hadits seperti dalam riwayat Ibnu Hibban.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'سُفْيَانَ بْنِ عَبْدِ اللهِ', tr: 'Sufyâna bni ‘Abdillâhi', id: 'Sufyan bin Abdillah', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُ', tr: 'radhiyallâhu ‘anhu', id: 'semoga Allah meridhainya', type: 'Doa Sahabat' },
                        { ar: 'قَالَ', punct: ':', tr: 'qâla', id: 'berkata', type: 'Fi’il Madhi' },
                        { ar: 'قُلْتُ', punct: ':', tr: 'qultu', id: 'aku berkata', type: 'Fi’il Madhi' },
                        { ar: 'يَا', tr: 'yâ', id: 'wahai', type: 'Harf Nida’' },
                        { ar: 'رَسُولَ اللهِ', punct: '،', tr: 'Rasûlallâhi', id: 'Rasulullah', type: 'Munada' },
                        { ar: 'قُلْ لِي', tr: 'qul lî', id: 'katakanlah kepadaku', type: 'Fi’il Amr' },
                        { ar: 'فِي', tr: 'fî', id: 'tentang / dalam', type: 'Harf Jar' },
                        { ar: 'الإِسْلَامِ', tr: 'al-islâmi', id: 'Islam', type: 'Isim Majrur' },
                        { ar: 'قَوْلًا', tr: 'qawlan', id: 'sebuah ucapan', type: 'Isim' },
                        { ar: 'لَا', tr: 'lâ', id: 'tidak', type: 'Harf Nafi' },
                        { ar: 'أَسْأَلُ', tr: 'as’alu', id: 'aku bertanya (lagi)', type: 'Fi’il Mudhari’' },
                        { ar: 'أَحَدًا', tr: 'ahadan', id: 'kepada seorang pun', type: 'Isim' },
                        { ar: 'بَعْدَكَ', punct: '.', tr: 'ba‘daka', id: 'setelahmu', type: 'Zharaf Zaman' },
                        { ar: 'قَالَ', tr: 'qâla', id: 'beliau menjawab', type: 'Fi’il Madhi' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', punct: ': «', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'قُلْ', tr: 'qul', id: 'katakanlah', type: 'Fi’il Amr' },
                        { ar: 'آمَنْتُ', tr: 'âmantu', id: 'aku beriman', type: 'Fi’il Madhi' },
                        { ar: 'بِاللهِ', tr: 'billâhi', id: 'kepada Allah', type: 'Jar wa Majrur' },
                        { ar: 'ثُمَّ', tr: 'tsumma', id: 'kemudian', type: 'Harf ‘Athaf' },
                        { ar: 'اسْتَقِمْ', punct: '»', tr: 'istaqim', id: 'istiqamahlah (tegak di atas ketaatan)', type: 'Fi’il Amr' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Belajar di Atas Ilmu',
                      text: 'Pentingnya antusias bertanya dan mempelajari ilmu agama agar dapat beribadah di atas ilmu.'
                    },
                    {
                      label: 'Kewajiban Istiqamah',
                      text: 'Istiqamah di atas ketaatan dengan melaksanakan perintah Allah dan menjauhi larangan-Nya.'
                    },
                    {
                      label: 'Syarat Diterimanya Amal',
                      text: 'Amalan tidak diterima tanpa iman, mengikuti sunnah Rasul, dan istiqamah.'
                    },
                    {
                      label: 'Iman & Amal Saleh',
                      text: 'Kewajiban menggabungkan keimanan di hati dengan amal saleh dalam perbuatan.'
                    }
                  ],
                  highlight: 'قُلْ آمَنْتُ بِاللَّهِ ثُمَّ اسْتَقِمْ — Berimanlah kepada Allah, kemudian beristiqamahlah!',
                  visual: 'heart-garden',
                  mascotTip: 'Amalan hanya diterima jika disertai iman, mengikuti sunnah Rasul, dan istiqamah!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Hadits 2 • Manisnya Iman (Halawah)',
                  title: '3 Perkara yang Mendatangkan Manisnya Iman',
                  shortText:
                    'Keimanan yang jujur akan melahirkan manisnya iman (halawah), yaitu ketenangan hati, kelapangan jiwa, dan kecintaan mengerjakan ketaatan. Wujud cinta kepada Allah dan Rasul-Nya adalah ketaatan terhadap perintah dan menjauhi larangan. Dengarkan haditsnya:',
                  perKataSentences: [
                    {
                      id: 'k6-h2',
                      label: 'Hadits ke-2 • Manisnya Iman',
                      arabic:
                        'عَنْ أَنَسٍ رَضِيَ اللهُ عَنْهُ عَنِ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: «ثَلَاثٌ مَنْ كُنَّ فِيهِ وَجَدَ بِهِنَّ حَلَاوَةَ الإِيمَانِ، مَنْ كَانَ اللهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا، وَأَنْ يُحِبَّ الْمَرْءَ لَا يُحِبُّهُ إِلَّا لِلَّهِ، وَأَنْ يَكْرَهَ أَنْ يَعُودَ فِي الْكُفْرِ بَعْدَ أَنْ أَنْقَذَهُ اللهُ مِنْهُ كَمَا يَكْرَهُ أَنْ يُقْذَفَ فِي النَّارِ»',
                      audioText:
                        'عَنْ أَنَسٍ رَضِيَ اللهُ عَنْهُ عَنِ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ ثَلَاثٌ مَنْ كُنَّ فِيهِ وَجَدَ بِهِنَّ حَلَاوَةَ الإِيمَانِ مَنْ كَانَ اللهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا وَأَنْ يُحِبَّ الْمَرْءَ لَا يُحِبُّهُ إِلَّا لِلَّهِ وَأَنْ يَكْرَهَ أَنْ يَعُودَ فِي الْكُفْرِ بَعْدَ أَنْ أَنْقَذَهُ اللهُ مِنْهُ كَمَا يَكْرَهُ أَنْ يُقْذَفَ فِي النَّارِ',
                      translation:
                        'Dari Anas radhiyallahu ‘anhu dari Nabi shallallahu ‘alaihi wa sallam bersabda, "Tiga perkara yang barang siapa ada pada diri seseorang, niscaya dia akan merasakan manisnya iman. (Tiga perkara tersebut adalah) barang siapa yang Allah dan Rasul-Nya lebih ia cintai dari selain keduanya; jika ia mencintai seseorang, tidaklah dia mencintainya kecuali karena Allah; ia benci untuk kembali kepada kekafiran setelah Allah menyelamatkannya darinya sebagaimana ia benci untuk dilempar ke dalam api."',
                      footnote:
                        'Dikeluarkan oleh al-Bukhari dalam kitab al-Iman, bab: "Manisnya iman", nomor 16; dan Muslim dalam kitab al-Iman, bab: "Penjelasan sifat-sifat yang barang siapa seseorang berperangai dengannya, ia akan merasakan manisnya iman", nomor 43. Lafadz hadits dari riwayat Muslim.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'أَنَسٍ', tr: 'Anasin', id: 'Anas bin Malik', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُ', tr: 'radhiyallâhu ‘anhu', id: 'semoga Allah meridhainya', type: 'Doa Sahabat' },
                        { ar: 'عَنِ النَّبِيِّ', tr: '‘anin-Nabiyyi', id: 'dari Nabi', type: 'Sanad Hadits' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'قَالَ', punct: ': «', tr: 'qâla', id: 'bersabda', type: 'Fi’il Madhi' },
                        { ar: 'ثَلَاثٌ', tr: 'tsalâtsun', id: 'tiga perkara', type: 'Isim ‘Adad' },
                        { ar: 'مَنْ كُنَّ فِيهِ', tr: 'man kunna fîhi', id: 'barang siapa terdapat pada dirinya', type: 'Frasa Hadits' },
                        { ar: 'وَجَدَ', tr: 'wajada', id: 'niscaya ia merasakan', type: 'Fi’il Madhi' },
                        { ar: 'بِهِنَّ', tr: 'bihinna', id: 'dengan ketiganya', type: 'Jar wa Majrur' },
                        { ar: 'حَلَاوَةَ الإِيمَانِ', punct: '،', tr: 'halâwatal-îmâni', id: 'manisnya iman', type: 'Kosakata Hadits' },
                        { ar: 'مَنْ كَانَ', tr: 'man kâna', id: 'yaitu barang siapa yang', type: 'Frasa Hadits' },
                        { ar: 'اللهُ وَرَسُولُهُ', tr: 'Allâhu wa Rasûluhu', id: 'Allah dan Rasul-Nya', type: 'Lafzhul Jalalah' },
                        { ar: 'أَحَبَّ إِلَيْهِ', tr: 'ahabba ilayhi', id: 'lebih dicintai baginya', type: 'Isim Tafdhil' },
                        { ar: 'مِمَّا سِوَاهُمَا', punct: '،', tr: 'mimmâ siwâhumâ', id: 'daripada selain keduanya', type: 'Frasa Hadits' },
                        { ar: 'وَأَنْ يُحِبَّ', tr: 'wa an yuhibba', id: 'dan mencintai', type: 'Fi’il Mudhari’' },
                        { ar: 'الْمَرْءَ', tr: 'al-mar’a', id: 'seseorang', type: 'Isim' },
                        { ar: 'لَا يُحِبُّهُ إِلَّا لِلَّهِ', punct: '،', tr: 'lâ yuhibbuhu illâ lillâhi', id: 'tidak mencintainya kecuali karena Allah', type: 'Frasa Hadits' },
                        { ar: 'وَأَنْ يَكْرَهَ', tr: 'wa an yakraha', id: 'dan membenci', type: 'Fi’il Mudhari’' },
                        { ar: 'أَنْ يَعُودَ فِي الْكُفْرِ', tr: 'an ya‘ûda fil-kufri', id: 'untuk kembali ke dalam kekafiran', type: 'Frasa Hadits' },
                        { ar: 'بَعْدَ أَنْ أَنْقَذَهُ اللهُ مِنْهُ', tr: 'ba‘da an anqadzahullâhu minhu', id: 'setelah Allah menyelamatkannya darinya', type: 'Frasa Hadits' },
                        { ar: 'كَمَا يَكْرَهُ', tr: 'kamâ yakrahu', id: 'sebagaimana ia benci', type: 'Frasa Hadits' },
                        { ar: 'أَنْ يُقْذَفَ', tr: 'an yuqdzafa', id: 'untuk dilempar', type: 'Fi’il Mudhari’' },
                        { ar: 'فِي النَّارِ', punct: '»', tr: 'fin-nâri', id: 'ke dalam api neraka', type: 'Jar wa Majrur' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: '1. Cinta Allah & Rasul di Atas Segalanya',
                      text: 'Menempatkan kecintaan kepada Allah dan Rasul-Nya di atas segala sesuatu selain keduanya.'
                    },
                    {
                      label: '2. Cinta Sesama Karena Allah',
                      text: 'Mencintai seseorang semata-mata karena Allah Ta’ala.'
                    },
                    {
                      label: '3. Benci Kembali ke Kekafiran',
                      text: 'Membenci kembali kepada kekafiran sebagaimana ia benci dilempar ke dalam api.'
                    },
                    {
                      label: 'Adab Muamalah Halal',
                      text: 'Kebencian terhadap kekufuran tidak membolehkan berbuat zalim terhadap orang kafir yang memiliki perjanjian keamanan, dan tidak mengharamkan muamalah yang halal seperti jual beli.'
                    }
                  ],
                  highlight: 'Halawah = ketenangan hati, kelapangan jiwa, & cinta mengerjakan ketaatan',
                  visual: 'heart-garden',
                  mascotTip: 'Benci kekufuran BUKAN berarti boleh berbuat zalim—jual beli yang halal tetap boleh!'
                },
                {
                  id: 's3',
                  kind: 'arrange',
                  prompt: 'Pilih 3 perkara yang mendatangkan manisnya iman (halawah)!',
                  correctTokens: [
                    'Cinta Allah & Rasul di atas segalanya',
                    'Cinta sesama karena Allah',
                    'Benci kembali kafir seperti dilempar ke api'
                  ],
                  ignoreOrder: true,
                  extraTokens: ['Benci menuntut ilmu'],
                  explanation: 'Tiga perkara itu adalah syarat merasakan manisnya iman (halawah).'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Bolehkah seorang muslim melakukan jual beli yang halal dengan orang kafir yang memiliki perjanjian keamanan?',
                  options: [
                    'Tidak boleh sama sekali',
                    'Boleh, karena benci kekufuran tidak membolehkan berbuat zalim atau melarang muamalah halal',
                    'Hanya boleh saat hari raya',
                    'Wajib merampas hartanya'
                  ],
                  correctIndex: 1,
                  explanation: 'Kebencian pada kekufuran tidak menghalalkan kezaliman dan tidak mengharamkan jual beli yang halal.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan ajaran Hadits 1 & Hadits 2 dengan penjelasannya!',
                  pairs: [
                    { id: 'aa1', left: 'Perawi Hadits 1', right: 'Sufyan bin Abdillah ats-Tsaqafi' },
                    { id: 'aa2', left: 'Istiqamah', right: 'Taat perintah Allah & jauhi larangan-Nya' },
                    { id: 'aa3', left: 'Syarat amal diterima', right: 'Iman, ikut sunnah Rasul & istiqamah' },
                    { id: 'aa4', left: 'Halawah (Manisnya Iman)', right: 'Ketenangan hati & cinta ketaatan' }
                  ],
                  explanation: 'Mantap! Kamu menguasai pokok penting Hadits 1 dan Hadits 2.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Mengapa seorang muslim diwajibkan antusias bertanya dan mempelajari ilmu agama menurut kandungan Hadits ke-1?',
                  options: [
                    'Agar bisa mengalahkan teman saat berdebat',
                    'Agar dapat beribadah di atas ilmu',
                    'Agar mendapat pujian dari orang lain',
                    'Agar tidak perlu mengerjakan amal saleh'
                  ],
                  correctIndex: 1,
                  explanation: 'Dalam Hadits ke-1 ditekankan pentingnya antusias bertanya dan mempelajari ilmu agama agar dapat beribadah di atas ilmu.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Apakah wujud nyata dari rasa cinta kepada Allah dan Rasul-Nya menurut materi Hadits ke-2?',
                  options: [
                    'Menaati perintah dan menjauhi larangan-Nya',
                    'Mengucapkan cinta di lisan saja tanpa beramal',
                    'Menghindari pergaulan dengan seluruh manusia',
                    'Melarang muamalah jual beli yang halal'
                  ],
                  correctIndex: 0,
                  explanation: 'Wujud cinta kepada Allah dan Rasul-Nya adalah ketaatan terhadap perintah dan menjauhi larangan.'
                }
              ]
            },
            {
              id: 'k6-l2-shalat-dzikir',
              title: 'Level 2: Tiang Agama & Hidupnya Hati',
              subtitle: 'Hadits 3 (Shalat) & Hadits 4 (Dzikrullah)',
              xpReward: 50,
              icon: 'shield',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Hadits 3 • Perawi: Jabir bin Abdillah',
                  title: 'Kedudukan Shalat sebagai Tiang Agama',
                  shortText:
                    'Kualitas iman diwujudkan secara nyata melalui ibadah paling agung, yaitu shalat. Dalam hadits riwayat Jabir bin Abdillah, pembeda antara seseorang dengan kesyirikan dan kekufuran adalah meninggalkan shalat. Dengarkan haditsnya:',
                  perKataSentences: [
                    {
                      id: 'k6-h3',
                      label: 'Hadits ke-3 • Hukum Meninggalkan Shalat',
                      arabic:
                        'عَنْ جَابِرِ بْنِ عَبْدِ اللهِ رَضِيَ اللهُ عَنْهُمَا قَالَ: سَمِعْتُ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: «إِنَّ بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكَ الصَّلَاةِ»',
                      audioText:
                        'عَنْ جَابِرِ بْنِ عَبْدِ اللهِ رَضِيَ اللهُ عَنْهُمَا قَالَ سَمِعْتُ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يَقُولُ إِنَّ بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكَ الصَّلَاةِ',
                      translation:
                        'Dari Jabir bin Abdillah radhiyallahu ‘anhuma berkata, "Aku mendengar Rasulullah shallallahu ‘alaihi wa sallam bersabda, \'Sesungguhnya (pembeda) antara seseorang dengan kesyirikan dan kekufuran adalah meninggalkan shalat\'."',
                      footnote:
                        'Dikeluarkan oleh Muslim dalam kitab al-Iman, Bab: Penyematan nama kafir secara mutlak bagi orang yang meninggalkan shalat, no: 82.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'جَابِرِ بْنِ عَبْدِ اللهِ', tr: 'Jâbiri bni ‘Abdillâhi', id: 'Jabir bin Abdillah', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُمَا', tr: 'radhiyallâhu ‘anhumâ', id: 'semoga Allah meridhai keduanya', type: 'Doa Sahabat' },
                        { ar: 'قَالَ', punct: ':', tr: 'qâla', id: 'berkata', type: 'Fi’il Madhi' },
                        { ar: 'سَمِعْتُ', tr: 'sami‘tu', id: 'aku mendengar', type: 'Fi’il Madhi' },
                        { ar: 'رَسُولَ اللهِ', tr: 'Rasûlallâhi', id: 'Rasulullah', type: 'Idhafah' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'يَقُولُ', punct: ': «', tr: 'yaqûlu', id: 'bersabda', type: 'Fi’il Mudhari’' },
                        { ar: 'إِنَّ', tr: 'inna', id: 'sesungguhnya', type: 'Harf Taukid' },
                        { ar: 'بَيْنَ', tr: 'bayna', id: 'di antara (pembatas/pembeda)', type: 'Zharaf Makan' },
                        { ar: 'الرَّجُلِ', tr: 'ar-rajuli', id: 'seseorang', type: 'Isim' },
                        { ar: 'وَبَيْنَ', tr: 'wa bayna', id: 'dan antara', type: 'Zharaf' },
                        { ar: 'الشِّرْكِ', tr: 'asy-syirki', id: 'kesyirikan', type: 'Isim' },
                        { ar: 'وَالْكُفْرِ', tr: 'wal-kufri', id: 'dan kekufuran', type: 'Isim' },
                        { ar: 'تَرْكَ الصَّلَاةِ', punct: '»', tr: 'tarkash-shalâti', id: 'meninggalkan shalat', type: 'Kosakata Hadits' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Tiang Agama & Pembeda',
                      text: 'Shalat adalah tiang agama Islam dan pembeda antara Islam dengan kekafiran.'
                    },
                    {
                      label: 'Amal Pertama Ditanyakan',
                      text: 'Shalat adalah amal yang pertama kali ditanyakan pada hari kiamat.'
                    },
                    {
                      label: 'Wajib Disegerakan',
                      text: 'Wajib menyegerakan shalat dan tidak mendahulukan amalan lain darinya; shalat membawa banyak manfaat di dunia dan pahala besar di akhirat.'
                    }
                  ],
                  highlight: 'إِنَّ بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكَ الصَّلَاةِ — Pembeda Islam dan kekufuran = meninggalkan shalat',
                  visual: 'shalat-pillar',
                  mascotTip: 'Segera tunaikan shalat saat waktunya tiba karena itu amal pertama yang ditanyakan di hari kiamat!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Hadits 4 • Perawi: Abu Musa al-Asy’ari',
                  title: 'Keutamaan Dzikrullah: Hidupnya Hati',
                  shortText:
                    'Dalam hadits riwayat Abu Musa al-Asy’ari, permisalan orang yang mengingat Rabbnya dengan yang tidak mengingat Rabbnya adalah seperti orang yang hidup dengan orang yang mati. Dengarkan haditsnya dan ketuk setiap kata:',
                  perKataSentences: [
                    {
                      id: 'k6-h4',
                      label: 'Hadits ke-4 • Keutamaan Dzikrullah',
                      arabic:
                        'عَنْ أَبِي مُوسَى الأَشْعَرِيِّ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ النَّبِيُّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: «مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ، وَالَّذِي لَا يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ»',
                      audioText:
                        'عَنْ أَبِي مُوسَى الأَشْعَرِيِّ رَضِيَ اللهُ عَنْهُ قَالَ قَالَ النَّبِيُّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ',
                      translation:
                        'Dari Abu Musa al-Asy’ari radhiyallahu ‘anhu berkata, "Nabi shallallahu ‘alaihi wa sallam bersabda, \'Permisalan seseorang yang mengingat Rabbnya dengan yang tidak mengingat Rabbnya seperti orang yang hidup dengan yang mati\'."',
                      footnote:
                        'Dikeluarkan oleh Bukhari dalam kitab ad-Da’awat, Bab: Keutamaan Zikrullah, no: 6407.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'أَبِي مُوسَى الأَشْعَرِيِّ', tr: 'Abî Mûsâ al-Asy‘ariyyi', id: 'Abu Musa al-Asy’ari', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُ', tr: 'radhiyallâhu ‘anhu', id: 'semoga Allah meridhainya', type: 'Doa Sahabat' },
                        { ar: 'قَالَ', punct: ':', tr: 'qâla', id: 'berkata', type: 'Fi’il Madhi' },
                        { ar: 'قَالَ النَّبِيُّ', tr: 'qâlan-Nabiyyu', id: 'Nabi bersabda', type: 'Sanad Hadits' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', punct: ': «', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'مَثَلُ', tr: 'matsalu', id: 'permisalan / perumpamaan', type: 'Isim' },
                        { ar: 'الَّذِي', tr: 'alladzî', id: 'orang yang', type: 'Isim Maushul' },
                        { ar: 'يَذْكُرُ', tr: 'yadzkuru', id: 'mengingat (berdzikir kepada)', type: 'Fi’il Mudhari’' },
                        { ar: 'رَبَّهُ', punct: '،', tr: 'rabbahu', id: 'Rabbnya (Allah)', type: 'Isim' },
                        { ar: 'وَالَّذِي', tr: 'walladzî', id: 'dan orang yang', type: 'Isim Maushul' },
                        { ar: 'لَا يَذْكُرُ رَبَّهُ', tr: 'lâ yadzkuru rabbahu', id: 'tidak mengingat Rabbnya', type: 'Frasa Hadits' },
                        { ar: 'مَثَلُ', tr: 'matsalu', id: 'adalah seperti', type: 'Isim' },
                        { ar: 'الْحَيِّ', tr: 'al-hayyi', id: 'orang yang hidup', type: 'Kosakata Hadits' },
                        { ar: 'وَالْمَيِّتِ', punct: '»', tr: 'wal-mayyiti', id: 'dan orang yang mati', type: 'Kosakata Hadits' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Bentuk-Bentuk Zikir',
                      text: 'Meliputi tahlil, tasbih, tahmid, membaca al-Qur’an, dan zikir syar’i lainnya.'
                    },
                    {
                      label: 'Manfaat Zikir bagi Hati',
                      text: 'Menghidupkan hati dengan menumbuhkan ketergantungan kepada Allah, ketenteraman hati, serta penjagaan dari gangguan setan manusia maupun jin.'
                    },
                    {
                      label: 'Berpaling dari Zikir',
                      text: 'Orang yang berpaling dari zikir kepada Allah menyerupai orang yang mati.'
                    }
                  ],
                  highlight: 'مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ (Orang berzikir = hidup • Berpaling = mati)',
                  visual: 'shalat-pillar',
                  mascotTip: 'Hafalkan perawi haditsnya: Hadits 1 (Sufyan bin Abdillah), Hadits 3 (Jabir), Hadits 4 (Abu Musa al-Asy’ari)!'
                },
                {
                  id: 's3',
                  kind: 'match',
                  prompt: 'Cocokkan hadits 1–4 dengan perawi atau maknanya!',
                  pairs: [
                    { id: 'p1', left: 'Hadits 1 (Istiqamah)', right: 'Sufyan bin Abdillah ats-Tsaqafi' },
                    { id: 'p2', left: 'Halawah (Hadits 2)', right: 'Ketenangan hati & cinta ketaatan' },
                    { id: 'p3', left: 'Hadits 3 (Shalat)', right: 'Amal pertama ditanyakan di kiamat' },
                    { id: 'p4', left: 'Hadits 4 (Dzikrullah)', right: 'Abu Musa al-Asy’ari (hidup vs mati)' }
                  ],
                  explanation: 'Keren! Semua perawi dan pokok hadits 1–4 sudah nyantol di ingatanmu.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Menurut Hadits ke-3, apakah pembeda antara seseorang dengan kesyirikan dan kekufuran?',
                  options: ['Meninggalkan shalat', 'Tidak memakai serban', 'Tidak berdagang', 'Tidur siang'],
                  correctIndex: 0,
                  explanation: 'Pembeda antara seorang muslim dengan kesyirikan dan kekufuran adalah meninggalkan shalat.'
                },
                {
                  id: 's5',
                  kind: 'arrange',
                  prompt: 'Pilih 3 bentuk zikir syar’i yang disebutkan dalam materi Hadits ke-4!',
                  correctTokens: ['Tahlil dan tasbih', 'Tahmid', 'Membaca al-Qur’an'],
                  ignoreOrder: true,
                  extraTokens: ['Melamun di kelas'],
                  explanation: 'Bentuk zikir meliputi tahlil, tasbih, tahmid, membaca al-Qur’an, dan zikir syar’i lainnya.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Bagaimanakah permisalan orang yang mengingat Rabbnya dengan yang tidak mengingat Rabbnya dalam Hadits ke-4?',
                  options: [
                    'Seperti orang kaya dengan orang miskin',
                    'Seperti orang yang hidup dengan orang yang mati',
                    'Seperti siang dengan malam',
                    'Seperti gunung dengan lautan'
                  ],
                  correctIndex: 1,
                  explanation: 'Dalam Hadits ke-4 riwayat Abu Musa al-Asy’ari, permisalannya adalah seperti orang yang hidup dengan orang yang mati.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Apa manfaat dzikrullah bagi hati seorang muslim menurut Hadits ke-4?',
                  options: [
                    'Menjadikan hati mudah gelisah',
                    'Menumbuhkan ketergantungan kepada Allah, ketenteraman hati, dan penjagaan dari gangguan setan',
                    'Membuat orang meninggalkan shalat',
                    'Menggantikan kewajiban mencari ilmu'
                  ],
                  correctIndex: 1,
                  explanation: 'Zikir menghidupkan hati dengan menumbuhkan ketergantungan kepada Allah, ketenteraman hati, serta penjagaan dari gangguan setan manusia maupun jin.'
                }
              ]
            }
          ]
        },
        {
          id: 'k6-aa-u2',
          title: 'Unit 2: Cinta Rasul, Saudara, Akhlak & Malu',
          subtitle: 'Hadits 5 sampai 8',
          color: 'sky',
          lessons: [
            {
              id: 'k6-l3-cinta',
              title: 'Level 3: Cinta Rasulullah & Saudara Muslim',
              subtitle: 'Hadits 5 (Anas bin Malik) & Hadits 6',
              xpReward: 50,
              icon: 'book',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Hadits 5 • Perawi: Anas bin Malik',
                  title: 'Mencintai Rasulullah Melebihi Segalanya',
                  shortText:
                    'Melalui riwayat Anas bin Malik, Rasulullah menegaskan bahwa tidak beriman seseorang hingga Rasulullah lebih ia cintai daripada orang tuanya, anaknya, diri sendiri, dan seluruh manusia. Dengarkan lafaz haditsnya:',
                  perKataSentences: [
                    {
                      id: 'k6-h5',
                      label: 'Hadits ke-5 • Mencintai Rasulullah',
                      arabic:
                        'عَنْ أَنَسٍ رَضِيَ اللهُ عَنْهُ أَنَّ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ»',
                      audioText:
                        'عَنْ أَنَسٍ رَضِيَ اللهُ عَنْهُ أَنَّ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ',
                      translation:
                        'Dari Anas radhiyallahu ‘anhu, Rasulullah shallallahu ‘alaihi wa sallam bersabda, "Tidak beriman salah seorang di antara kalian sampai aku lebih ia cintai daripada orang tuanya, anaknya, dan manusia seluruhnya."',
                      footnote:
                        'Dikeluarkan oleh Bukhari dalam kitab al-Iman, bab: Kecintaan terhadap Rasulullah صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ termasuk iman, nomor 15 dan Muslim dalam kitab al-Iman, bab: Wajibnya mencintai Rasulullah صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ di atas kecintaannya terhadap keluarga, anak, orang tua, dan manusia seluruhnya, nomor 44.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'أَنَسٍ', tr: 'Anasin', id: 'Anas bin Malik', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُ', tr: 'radhiyallâhu ‘anhu', id: 'semoga Allah meridhainya', type: 'Doa Sahabat' },
                        { ar: 'أَنَّ رَسُولَ اللهِ', tr: 'anna Rasûlallâhi', id: 'sesungguhnya Rasulullah', type: 'Sanad Hadits' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'قَالَ', punct: ': «', tr: 'qâla', id: 'bersabda', type: 'Fi’il Madhi' },
                        { ar: 'لَا يُؤْمِنُ', tr: 'lâ yu’minu', id: 'tidak beriman (sempurna)', type: 'Fi’il Mudhari’' },
                        { ar: 'أَحَدُكُمْ', tr: 'ahadukum', id: 'salah seorang di antara kalian', type: 'Isim' },
                        { ar: 'حَتَّى', tr: 'hattâ', id: 'hingga / sampai', type: 'Harf Ghayah' },
                        { ar: 'أَكُونَ', tr: 'akûna', id: 'aku (Rasulullah) menjadi', type: 'Fi’il Mudhari’' },
                        { ar: 'أَحَبَّ إِلَيْهِ', tr: 'ahabba ilayhi', id: 'lebih ia cintai', type: 'Isim Tafdhil' },
                        { ar: 'مِنْ وَالِدِهِ', tr: 'min wâlidihi', id: 'daripada orang tuanya', type: 'Jar wa Majrur' },
                        { ar: 'وَوَلَدِهِ', tr: 'wa waladihi', id: 'dan anaknya', type: 'Isim Ma’thuf' },
                        { ar: 'وَالنَّاسِ', tr: 'wan-nâsi', id: 'dan manusia', type: 'Isim Ma’thuf' },
                        { ar: 'أَجْمَعِينَ', punct: '»', tr: 'ajma‘îna', id: 'seluruhnya', type: 'Taukid' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Kewajiban Cinta Nabi',
                      text: 'Mencintai Rasulullah termasuk bagian dari iman dan wajib didahulukan di atas seluruh makhluk, termasuk diri sendiri.'
                    },
                    {
                      label: 'Tanda Kecintaan kepada Nabi',
                      text: 'Menaati perintah beliau, menjauhi larangan beliau, membenarkan berita beliau, serta meneladani ucapan dan perbuatan beliau.'
                    },
                    {
                      label: 'Adab Bershalawat & Menulisnya',
                      text: 'Memperbanyak shalawat (ketika nama beliau disebut, selesai azan, dan saat berdoa) serta menulis kalimat shalawat secara sempurna tanpa menyingkatnya dengan SAW.'
                    }
                  ],
                  highlight: 'حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ • Tulis shalawat sempurna tanpa disingkat SAW!',
                  visual: 'cinta-rasul',
                  mascotTip: 'Tanda cinta sejati pada Nabi: taat perintahnya, jauhi larangannya, dan tulis shalawat secara lengkap!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Hadits 6 • Mencintai Kebaikan untuk Saudara',
                  title: 'Cinta Saudara Muslim & Sikap atas Kemaksiatan',
                  shortText:
                    'Tidak beriman seseorang hingga ia mencintai kebaikan (dan membenci keburukan) untuk saudaranya sebagaimana ia mencintai untuk dirinya sendiri. Dengarkan haditsnya dan ketuk setiap kata:',
                  perKataSentences: [
                    {
                      id: 'k6-h6',
                      label: 'Hadits ke-6 • Cinta Saudara Muslim',
                      arabic:
                        'عَنْ أَنَسٍ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ»',
                      audioText:
                        'عَنْ أَنَسٍ رَضِيَ اللهُ عَنْهُ قَالَ قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
                      translation:
                        'Dari Anas radhiyallahu ‘anhu berkata, Rasulullah shallallahu ‘alaihi wa sallam bersabda, "Tidak beriman salah seorang dari kalian sampai dia mencintai (kebaikan) untuk saudaranya apa yang ia cintai untuk dirinya."',
                      footnote:
                        'Dikeluarkan oleh Bukhari dalam kitab al-Iman, bab: Termasuk keimanan, seseorang mencintai untuk saudaranya apa yang ia cintai untuk dirinya, nomor 13, dan Muslim dalam kitab al-Iman, bab: Dalil yang menunjukkan bahwa di antara sifat keimanan yaitu seorang muslim mencintai kebaikan untuk saudaranya sebagaimana dia mencintai untuk dirinya nomor 45.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'أَنَسٍ', tr: 'Anasin', id: 'Anas bin Malik', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُ', tr: 'radhiyallâhu ‘anhu', id: 'semoga Allah meridhainya', type: 'Doa Sahabat' },
                        { ar: 'قَالَ', punct: ':', tr: 'qâla', id: 'berkata', type: 'Fi’il Madhi' },
                        { ar: 'قَالَ رَسُولُ اللهِ', tr: 'qâla Rasûlullâhi', id: 'Rasulullah bersabda', type: 'Sanad Hadits' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', punct: ': «', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'لَا يُؤْمِنُ', tr: 'lâ yu’minu', id: 'tidak beriman (sempurna)', type: 'Fi’il Mudhari’' },
                        { ar: 'أَحَدُكُمْ', tr: 'ahadukum', id: 'salah seorang dari kalian', type: 'Isim' },
                        { ar: 'حَتَّى', tr: 'hattâ', id: 'sampai / hingga', type: 'Harf Ghayah' },
                        { ar: 'يُحِبَّ', tr: 'yuhibba', id: 'dia mencintai (kebaikan)', type: 'Fi’il Mudhari’' },
                        { ar: 'لِأَخِيهِ', tr: 'li-akhîhi', id: 'untuk saudaranya', type: 'Jar wa Majrur' },
                        { ar: 'مَا', tr: 'mâ', id: 'apa yang', type: 'Isim Maushul' },
                        { ar: 'يُحِبُّ', tr: 'yuhibbu', id: 'ia cintai', type: 'Fi’il Mudhari’' },
                        { ar: 'لِنَفْسِهِ', punct: '»', tr: 'linafsihi', id: 'untuk dirinya sendiri', type: 'Jar wa Majrur' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Penghalang Kesempurnaan Iman',
                      text: 'Sifat kedengkian, dendam, permusuhan, dan sifat egois mengurangi kesempurnaan iman serta mencederai rasa cinta kepada saudara.'
                    },
                    {
                      label: 'Wujud Cinta kepada Saudara',
                      text: 'Memperbaiki kesalahannya, membimbingnya kepada kebaikan, dan mencegahnya dari perbuatan zalim.'
                    },
                    {
                      label: 'Terhadap Pelaku Maksiat',
                      text: 'Apabila seorang muslim terlanjur berbuat maksiat, ia tetap dicintai karena keimanannya, dibenci karena kemaksiatannya, dan dibimbing ke jalan kebaikan.'
                    }
                  ],
                  highlight: 'حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ • Cintai karena imannya, benci kemaksiatannya',
                  visual: 'cinta-rasul',
                  mascotTip: 'Jangan memusuhi saudara muslim yang berbuat salah—bimbing ia kembali kepada kebaikan!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Manakah kebiasaan menulis shalawat yang dianjurkan menurut materi Hadits ke-5?',
                  options: [
                    'Menyingkatnya dengan "SAW" saja',
                    'Menulis kalimat shalawat secara sempurna tanpa menyingkatnya',
                    'Menggantinya dengan tanda bintang',
                    'Tidak perlu menulisnya sama sekali'
                  ],
                  correctIndex: 1,
                  explanation: 'Tanda kecintaan kepada Nabi termasuk menulis shalawat secara sempurna tanpa menyingkatnya dengan SAW.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Bagaimana sikap kita terhadap seorang muslim yang terlanjur berbuat maksiat menurut Hadits ke-6?',
                  options: [
                    'Dimusuhi selamanya',
                    'Dicintai karena keimanannya, dibenci karena kemaksiatannya, dan dibimbing',
                    'Didukung agar terus bermaksiat',
                    'Dibiarkan karena bukan urusan kita'
                  ],
                  correctIndex: 1,
                  explanation: 'Muslim pelaku maksiat tetap dicintai karena keimanannya, dibenci kemaksiatannya, dan dicegah dari kezaliman.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan pokok ajaran Hadits ke-5 & ke-6 dengan keterangannya!',
                  pairs: [
                    { id: 'cn1', left: 'Perawi Hadits 5', right: 'Anas bin Malik' },
                    { id: 'cn2', left: 'Waktu bershalawat', right: 'Saat nama Nabi disebut, selesai azan & berdoa' },
                    { id: 'cn3', left: 'Penghalang iman (Hadits 6)', right: 'Dengki, dendam, permusuhan & egois' },
                    { id: 'cn4', left: 'Wujud cinta saudara', right: 'Perbaiki kesalahannya & cegah dari zalim' }
                  ],
                  explanation: 'Hebat! Semua ajaran cinta kepada Rasulullah dan saudara muslim sudah kamu pahami.'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Pilih 3 tanda kecintaan sejati kepada Rasulullah menurut Hadits ke-5!',
                  correctTokens: [
                    'Menaati perintah beliau',
                    'Menjauhi larangan beliau',
                    'Membenarkan berita beliau'
                  ],
                  ignoreOrder: true,
                  extraTokens: ['Menyingkat tulisan shalawat'],
                  explanation: 'Tanda cinta kepada Nabi adalah menaati perintah beliau, menjauhi larangan beliau, membenarkan berita beliau, serta meneladani ucapan dan perbuatan beliau.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Dalam Hadits ke-5, kecintaan kepada Rasulullah wajib didahulukan melebihi siapa saja?',
                  options: [
                    'Hanya melebihi teman sebaya',
                    'Orang tua, anak, diri sendiri, dan seluruh manusia',
                    'Tetangga sekitar saja',
                    'Hanya saat berada di masjid'
                  ],
                  correctIndex: 1,
                  explanation: 'Tidak beriman seseorang hingga Rasulullah lebih ia cintai daripada orang tuanya, anaknya, diri sendiri, dan seluruh manusia.'
                }
              ]
            },
            {
              id: 'k6-l4-akhlak-malu',
              title: 'Level 4: Akhlak Terbaik & Sifat Malu',
              subtitle: 'Hadits 7 & Hadits 8 (Bos Tantangan)',
              xpReward: 60,
              icon: 'crown',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Hadits 7 • Perawi: Abdullah bin ‘Amr bin al-‘Ash',
                  title: 'Keutamaan Akhlak yang Mulia',
                  shortText:
                    'Abdullah bin ‘Amr bin al-‘Ash meriwayatkan bahwa Rasulullah bukanlah orang yang berbuat buruk maupun yang sengaja berbuat buruk, dan orang yang paling baik adalah yang paling baik akhlaknya. Dengarkan haditsnya:',
                  perKataSentences: [
                    {
                      id: 'k6-h7',
                      label: 'Hadits ke-7 • Akhlak Mulia',
                      arabic:
                        'عَنْ عَبْدِ اللهِ بْنِ عَمْرٍو رَضِيَ اللهُ عَنْهُمَا قَالَ: «لَمْ يَكُنِ النَّبِيُّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ فَاحِشًا وَلَا مُتَفَحِّشًا وَكَانَ يَقُولُ: إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا»',
                      audioText:
                        'عَنْ عَبْدِ اللهِ بْنِ عَمْرٍو رَضِيَ اللهُ عَنْهُمَا قَالَ لَمْ يَكُنِ النَّبِيُّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ فَاحِشًا وَلَا مُتَفَحِّشًا وَكَانَ يَقُولُ إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا',
                      translation:
                        'Dari Abdullah bin ‘Amr radhiyallahu ‘anhuma, ia bertutur, "Bukanlah Nabi shallallahu ‘alaihi wa sallam itu seorang yang berbuat buruk dan bukan pula yang sengaja berbuat buruk." Dahulu beliau pernah bersabda, "Sesungguhnya orang yang paling baik di antara kalian adalah yang paling baik akhlaknya."',
                      footnote:
                        'Dikeluarkan oleh Bukhari dalam kitab al-Manaqib bab: Sifat Nabi no. 3559, Muslim dalam kitab al-Fadhail bab: Sangat pemalunya beliau no. 2321.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'عَبْدِ اللهِ بْنِ عَمْرٍو', tr: '‘Abdillâhi bni ‘Amrin', id: 'Abdullah bin ‘Amr bin al-‘Ash', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُمَا', tr: 'radhiyallâhu ‘anhumâ', id: 'semoga Allah meridhai keduanya', type: 'Doa Sahabat' },
                        { ar: 'قَالَ', punct: ': «', tr: 'qâla', id: 'bertutur / berkata', type: 'Fi’il Madhi' },
                        { ar: 'لَمْ يَكُنِ', tr: 'lam yakuni', id: 'bukanlah', type: 'Fi’il Naqish' },
                        { ar: 'النَّبِيُّ', tr: 'an-Nabiyyu', id: 'Nabi', type: 'Isim' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'فَاحِشًا', tr: 'fâhisyan', id: 'orang yang berbuat buruk (keji)', type: 'Kosakata Hadits' },
                        { ar: 'وَلَا', tr: 'wa lâ', id: 'dan bukan pula', type: 'Harf Nafi' },
                        { ar: 'مُتَفَحِّشًا', tr: 'mutafahhisyan', id: 'orang yang sengaja berbuat buruk', type: 'Kosakata Hadits' },
                        { ar: 'وَكَانَ يَقُولُ', punct: ':', tr: 'wa kâna yaqûlu', id: 'dan dahulu beliau bersabda', type: 'Fi’il Mudhari’' },
                        { ar: 'إِنَّ', tr: 'inna', id: 'sesungguhnya', type: 'Harf Taukid' },
                        { ar: 'مِنْ خِيَارِكُمْ', tr: 'min khiyârikum', id: 'di antara orang terbaik kalian adalah', type: 'Frasa Hadits' },
                        { ar: 'أَحْسَنَكُمْ', tr: 'ahsanakum', id: 'yang paling baik', type: 'Isim Tafdhil' },
                        { ar: 'أَخْلَاقًا', punct: '»', tr: 'akhlâqan', id: 'akhlaknya', type: 'Tamyiz' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Al-Fahisy',
                      text: 'Orang yang berbuat buruk (keji).'
                    },
                    {
                      label: 'Al-Mutafahhisy',
                      text: 'Orang yang sengaja berbuat buruk.'
                    },
                    {
                      label: 'Dekat dengan Nabi di Hari Kiamat',
                      text: 'Wajib meneladani akhlak Rasulullah dalam setiap aspek kehidupan karena akhlak mulia bagian dari iman. Orang yang paling dekat kedudukannya dengan Nabi pada hari kiamat adalah orang yang paling baik akhlaknya.'
                    },
                    {
                      label: 'Akibat Akhlak Buruk',
                      text: 'Orang yang berakhlak buruk akan dijauhkan dari kebaikan dan dari orang-orang baik.'
                    }
                  ],
                  highlight: 'إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا — Terdekat dengan Nabi di hari kiamat = yang paling baik akhlaknya',
                  visual: 'malu-mirror',
                  mascotTip: 'Bedakan: Al-Fahisy (berbuat buruk) dan Al-Mutafahhisy (sengaja berbuat buruk)!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Hadits 8 • Perawi: Imran bin Hushain',
                  title: 'Keutamaan Sifat Malu (Al-Haya’)',
                  shortText:
                    'Dalam riwayat Imran bin Hushain, sifat malu (al-haya’) tidaklah mendatangkan kecuali kebaikan. Malu adalah kunci kebaikan yang menjauhkan seseorang dari akhlak tercela dan ucapan jelek. Dengarkan lafaz haditsnya:',
                  perKataSentences: [
                    {
                      id: 'k6-h8',
                      label: 'Hadits ke-8 • Keutamaan Sifat Malu',
                      arabic:
                        'عَنْ عِمْرَانَ بْنِ حُصَيْنٍ رَضِيَ اللهُ عَنْهُمَا قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: «الْحَيَاءُ لَا يَأْتِي إِلَّا بِخَيْرٍ»',
                      audioText:
                        'عَنْ عِمْرَانَ بْنِ حُصَيْنٍ رَضِيَ اللهُ عَنْهُمَا قَالَ قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ الْحَيَاءُ لَا يَأْتِي إِلَّا بِخَيْرٍ',
                      translation:
                        'Dari Imran bin Hushain radhiyallahu ‘anhuma beliau berkata, Rasulullah shallallahu ‘alaihi wa sallam bersabda, "Malu tidaklah mendatangkan kecuali kebaikan."',
                      footnote:
                        'Dikeluarkan oleh Bukhari dalam kitab al-Adab, bab: Malu nomor 6117, Muslim dalam kitab al-Iman, bab: "Jumlah cabang keimanan, yang tertinggi dari cabang tersebut, yang paling rendahnya dan keutamaan malu, serta keberadaan malu sebagai bagian dari keimanan" nomor 37.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'عِمْرَانَ بْنِ حُصَيْنٍ', tr: '‘Imrâna bni Hushaynin', id: 'Imran bin Hushain', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُمَا', tr: 'radhiyallâhu ‘anhumâ', id: 'semoga Allah meridhai keduanya', type: 'Doa Sahabat' },
                        { ar: 'قَالَ', punct: ':', tr: 'qâla', id: 'beliau berkata', type: 'Fi’il Madhi' },
                        { ar: 'قَالَ رَسُولُ اللهِ', tr: 'qâla Rasûlullâhi', id: 'Rasulullah bersabda', type: 'Sanad Hadits' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', punct: ': «', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'الْحَيَاءُ', tr: 'al-hayâ’u', id: 'sifat malu', type: 'Kosakata Hadits' },
                        { ar: 'لَا', tr: 'lâ', id: 'tidaklah', type: 'Harf Nafi' },
                        { ar: 'يَأْتِي', tr: 'ya’tî', id: 'mendatangkan', type: 'Fi’il Mudhari’' },
                        { ar: 'إِلَّا', tr: 'illâ', id: 'kecuali', type: 'Adat Istitsna’' },
                        { ar: 'بِخَيْرٍ', punct: '»', tr: 'bikhayrin', id: 'dengan kebaikan', type: 'Jar wa Majrur' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Makna Al-Haya’',
                      text: 'Perangai yang mendorong seseorang meninggalkan perbuatan jelek dan mengerjakan perbuatan bagus.'
                    },
                    {
                      label: 'Malu Terpuji',
                      text: 'Perangai malu yang mendorong mengerjakan kebaikan dan meninggalkan keburukan.'
                    },
                    {
                      label: 'Malu Tercela',
                      text: 'Rasa malu yang justru mendorong mengerjakan keburukan atau menghalangi seseorang dari amal saleh (seperti malu beribadah/pergi ke masjid karena takut diejek orang lain).'
                    }
                  ],
                  highlight: 'الْحَيَاءُ لَا يَأْتِي إِلَّا بِخَيْرٍ • Malu Terpuji (dorong kebaikan) vs Malu Tercela (halangi amal saleh)',
                  visual: 'malu-mirror',
                  mascotTip: 'Malu pergi ke masjid atau malu bertanya ilmu karena takut diejek adalah contoh malu tercela!'
                },
                {
                  id: 's3',
                  kind: 'match',
                  prompt: 'Pasangkan istilah akhlak di Hadits 7 & 8 dengan artinya!',
                  pairs: [
                    { id: 'ak1', left: 'Al-Fahisy', right: 'Orang yang berbuat buruk' },
                    { id: 'ak2', left: 'Al-Mutafahhisy', right: 'Orang yang sengaja berbuat buruk' },
                    { id: 'ak3', left: 'Malu Terpuji', right: 'Mendorong kebaikan & jauhi keburukan' },
                    { id: 'ak4', left: 'Malu Tercela', right: 'Menghalangi amal saleh karena manusia' }
                  ],
                  explanation: 'Hebat! Kamu bisa membedakan semua istilah akhlak dengan tepat.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Siapakah yang paling dekat kedudukannya dengan Nabi pada hari kiamat menurut Hadits ke-7?',
                  options: [
                    'Orang yang paling kaya',
                    'Orang yang paling baik akhlaknya',
                    'Orang yang paling terkenal',
                    'Orang yang paling tinggi jabatannya'
                  ],
                  correctIndex: 1,
                  explanation: 'Orang yang paling baik dan paling dekat dengan Nabi pada hari kiamat adalah yang paling baik akhlaknya.'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Siapakah perawi Hadits ke-7 (akhlak mulia) dan Hadits ke-8 (sifat malu) secara berurutan?',
                  options: [
                    'Abu Hurairah dan Anas bin Malik',
                    'Abdullah bin ‘Amr bin al-‘Ash dan Imran bin Hushain',
                    'Jabir bin Abdillah dan Abu Musa al-Asy’ari',
                    'Sufyan ats-Tsaqafi dan Abdullah bin Umar'
                  ],
                  correctIndex: 1,
                  explanation: 'Hadits ke-7 diriwayatkan oleh Abdullah bin ‘Amr bin al-‘Ash, sedangkan Hadits ke-8 diriwayatkan oleh Imran bin Hushain.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Manakah contoh "Malu Tercela" yang harus dihindari?',
                  options: [
                    'Malu berkata kasar kepada orang tua',
                    'Malu pergi ke masjid atau beribadah karena takut diejek orang lain',
                    'Malu mengambil barang yang bukan miliknya',
                    'Malu menyontek saat ujian'
                  ],
                  correctIndex: 1,
                  explanation: 'Malu tercela adalah rasa malu yang justru mendorong keburukan atau menghalangi amal saleh seperti malu ke masjid karena takut diejek.'
                },
                {
                  id: 's7',
                  kind: 'arrange',
                  prompt: 'Susun makna "Al-Haya’" (sifat malu) menurut materi Hadits ke-8!',
                  correctTokens: ['Meninggalkan', 'perbuatan jelek', 'dan mengerjakan', 'perbuatan bagus'],
                  extraTokens: ['takut beribadah'],
                  explanation: 'Al-Haya’ adalah perangai yang mendorong seseorang meninggalkan perbuatan jelek dan mengerjakan perbuatan bagus.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'sirah-6',
      title: 'Sirah Ulama',
      subtitle: 'Imam Abu Hanifah & Imam Malik',
      icon: 'scroll',
      color: 'amber',
      units: [
        {
          id: 'k6-sirah-u1',
          title: 'Unit 1: Imam Abu Hanifah (Kufah 80 H – Baghdad 150 H)',
          subtitle: 'Ketekunan 18 tahun belajar & teguh memegang sunnah',
          color: 'amber',
          lessons: [
            {
              id: 'k6-s-l1',
              title: 'Level 1: Kisah Muda & Ketekunan Abu Hanifah',
              subtitle: 'Lahir 80 H, belajar 18 tahun & kisah mimpi',
              xpReward: 45,
              icon: 'star',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Bab I • Kamus Kecil, Nasab & Keluarga',
                  title: 'Mengenal An-Nu’man bin Tsabit al-Kufi',
                  shortText:
                    'Imam / al-Imam adalah julukan dari bahasa Arab yang artinya panutan, diberikan kepada orang yang menjadi panutan banyak orang yang mengikutinya. Ilmu agama mengangkat derajat seseorang meskipun bukan dari nasab yang mulia (QS. al-Mujadilah ayat 11).',
                  points: [
                    {
                      label: 'Nama & Kelahiran',
                      text: 'An-Nu’man bin Tsabit bin Zutha al-Kufi, keturunan bangsa Persia. Lahir di Kota Kufah, Irak pada tahun 80 H pada masa pemerintahan Abdul Malik bin Marwan (Khilafah Bani Umayyah).'
                    },
                    {
                      label: 'Sahabat yang Masih Hidup',
                      text: 'Pada tahun kelahirannya masih ada beberapa sahabat Rasulullah yang hidup, seperti Anas bin Malik (pernah dilihat Abu Hanifah namun tidak pernah mengambil hadits darinya).'
                    },
                    {
                      label: 'Keluarga',
                      text: 'Ayahnya bernama Tsabit, pernah bertemu Amirul Mukminin ‘Ali bin Abi Thalib saat masih kecil dan didoakan keberkahan. Kakeknya bernama Zutha dari Kota Kabul, Afganistan, dahulunya budak milik Bani Taimullah bin Tsa’labah lalu dibebaskan dan dinisbahkan menjadi at-Taimi.'
                    }
                  ],
                  highlight: 'Lahir di Kufah, Irak tahun 80 H • Ayah: Tsabit • Kakek: Zutha dari Kabul',
                  visual: 'abu-hanifah',
                  mascotTip: 'Ilmu agama menghiasi pembawanya dan mengangkat derajat meski bukan dari nasab mulia (QS. al-Mujadilah: 11)!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Bab I • Belajar Fikih 18 Tahun & Ilmu Hadits',
                  title: 'Ketekunan Belajar Fikih, Hadits & Kisah Mimpi',
                  shortText:
                    'Fikih secara bahasa berarti pemahaman (khususnya pemahaman agama), yaitu bidang ilmu yang membahas amalan-amalan lahiriyah dalam Islam (seperti adab makan, tata cara shalat, dan hukum seputar jual beli).',
                  points: [
                    {
                      label: 'Belajar Fikih 18 Tahun',
                      text: 'Imam Abu Hanifah awalnya banyak menyimpulkan hukum berdasarkan ra’yu atau qiyas (timbangan akal) karena di zamannya belum banyak hadits tersebar di kotanya. Setelah tidak mampu menjawab pertanyaan penduduk Bashrah, beliau bertekad belajar kepada Hammad bin Sulaiman hingga wafat, yaitu selama 18 tahun.'
                    },
                    {
                      label: 'Mencari Hadits (100 H)',
                      text: 'Perawi Hadits adalah orang yang menukilkan hadits dengan jalan penukilan. Abu Hanifah mulai mencari hadits sejak tahun 100 H saat berusia 20 tahun, dikenal tepercaya, dan tidak meriwayatkan kecuali yang telah dihafalnya.'
                    },
                    {
                      label: 'Kisah Mimpi',
                      text: 'Saat bermimpi menggali kuburan Rasulullah, Muhammad bin Sirin (ahli tafsir mimpi di Bashrah) menafsirkan bahwa beliau akan menggali berita-berita (hadits) dari Rasulullah (HR. at-Tirmidzi, disahihkan al-Albani).'
                    }
                  ],
                  highlight: 'Lahir 80 H → Belajar fikih 18 tahun ke Hammad bin Sulaiman → Cari hadits 100 H',
                  visual: 'abu-hanifah',
                  mascotTip: 'Setiap orang berilmu pasti punya celah yang belum dikuasai—jadi tidak boleh malu dan berhenti belajar!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Berapa tahun Imam Abu Hanifah belajar fikih kepada gurunya, Hammad bin Sulaiman?',
                  options: ['7 tahun', '10 tahun', '18 tahun', '20 tahun'],
                  correctIndex: 2,
                  explanation: 'Beliau belajar kepada Hammad bin Sulaiman selama 18 tahun hingga gurunya wafat.'
                },
                {
                  id: 's4',
                  kind: 'arrange',
                  prompt: 'Susun perjalanan awal Imam Abu Hanifah secara urut!',
                  correctTokens: ['Lahir di Kufah (80 H)', 'Belajar Fikih 18 Tahun', 'Cari Hadits (100 H)'],
                  extraTokens: ['Lahir di Madinah'],
                  explanation: 'Lahir di Kufah 80 H, belajar fikih 18 tahun ke Hammad, dan mencari hadits sejak 100 H (usia 20 tahun).'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan profil awal Imam Abu Hanifah dengan faktanya!',
                  pairs: [
                    { id: 'ahp1', left: 'Nama lengkap', right: 'An-Nu’man bin Tsabit bin Zutha al-Kufi' },
                    { id: 'ahp2', left: 'Tempat & tahun lahir', right: 'Kufah, Irak tahun 80 H' },
                    { id: 'ahp3', left: 'Kakek (Zutha)', right: 'Berasal dari Kota Kabul, Afganistan' },
                    { id: 'ahp4', left: 'Makna al-Imam', right: 'Panutan yang diikuti banyak orang' }
                  ],
                  explanation: 'Mantap! Profil dasar Imam Abu Hanifah sudah kamu hafal dengan tepat.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Apa tafsir Muhammad bin Sirin terhadap mimpi Imam Abu Hanifah menggali kuburan Rasulullah?',
                  options: [
                    'Ia akan pindah menetap ke kota Madinah',
                    'Ia akan menggali berita-berita (hadits) dari Rasulullah',
                    'Ia akan diangkat menjadi gubernur Bashrah',
                    'Ia akan berhenti mempelajari ilmu fikih'
                  ],
                  correctIndex: 1,
                  explanation: 'Muhammad bin Sirin menafsirkan mimpi tersebut bahwa Imam Abu Hanifah akan menggali berita-berita (hadits) dari Rasulullah.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Mengapa pada awalnya Imam Abu Hanifah banyak menyimpulkan hukum berdasarkan ra’yu atau qiyas (timbangan akal)?',
                  options: [
                    'Karena beliau tidak suka menghafal hadits',
                    'Karena di zamannya belum banyak hadits tersebar di kotanya',
                    'Karena dilarang belajar kepada Hammad bin Sulaiman',
                    'Karena beliau hidup pada masa sahabat di Madinah'
                  ],
                  correctIndex: 1,
                  explanation: 'Pada awalnya di zamannya belum banyak hadits tersebar di kotanya (Kufah), lalu setelah tidak mampu menjawab pertanyaan penduduk Bashrah beliau belajar fikih dan mencari hadits.'
                }
              ]
            },
            {
              id: 'k6-s-l2',
              title: 'Level 2: Sifat Takwa, Sunnah & Penjara Baghdad',
              subtitle: 'Kisah 5 dinar, Abu Yusuf & kaffarah sumpah',
              xpReward: 55,
              icon: 'shield',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Keteladanan Imam Abu Hanifah',
                  title: 'Sifat Mulia, Kisah 5 Dinar & Takut Kepada Allah',
                  shortText:
                    'Abu Hanifah berwajah tampan, berkulit kecokelatan, berperawakan sedang, sangat lembut, senang berbagi, berpakaian bagus, selalu memakai wewangian, berwibawa, dan menjaga penampilan.',
                  points: [
                    {
                      label: 'Kisah Bersama an-Nadhr bin Muhammad',
                      text: 'Abu Hanifah menukarkan pakaiannya yang bernilai lima dinar (5 keping uang emas) dengan pakaian an-Nadhr yang berbahan kasar saat an-Nadhr membutuhkan. Kita hendaknya menampakkan nikmat Allah dengan pakaian baik sesuai kemampuan agar tidak disangka kesusahan.'
                    },
                    {
                      label: 'Rajin Beribadah',
                      text: 'Beliau shalat Tahajud dan membaca al-Qur’an sepanjang malam hingga wafat. Ibadah adalah buah ilmu; Allah mencela orang berilmu yang tidak mengamalkannya seperti keledai membawa kitab tebal (QS. al-Jumu’ah: 5).'
                    },
                    {
                      label: 'Rasa Takut kepada Allah',
                      text: 'Ketika diingatkan “Bertakwalah pada Allah!”, tubuhnya bergemetar, kulitnya pucat, kepalanya menunduk, lalu beliau mengucapkan Jazakallah khairan dan merasa butuh diingatkan.'
                    }
                  ],
                  highlight: 'Ibadah adalah buah ilmu • Selalu bersyukur dan lapang dada saat dinasihati',
                  visual: 'abu-hanifah',
                  mascotTip: 'Saat diingatkan untuk bertakwa, Imam Abu Hanifah langsung gemetar dan berucap Jazakallah khairan!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Keteguhan Sunnah, Penjara & Wafat (150 H)',
                  title: 'Teguh Memegang Sunnah & Menolak Jabatan Hakim',
                  shortText:
                    'Imam Abu Hanifah menjadikan sunnah sebagai pedoman hidup dan pedoman memahami al-Qur’an, serta menjadikan ajaran Rasulullah sebagai satu-satunya pedoman mengikuti al-Qur’an dan pemahaman para sahabat sebagai pedoman mengikuti sunnah.',
                  points: [
                    {
                      label: 'Menegur Muridnya Ya’qub (Abu Yusuf)',
                      text: 'Tidak memaksa orang mengikuti pendapatnya terutama jika menyelisihi sunnah, melarang mengikuti pendapat beliau tanpa dalil, dan menegur Ya’qub (Abu Yusuf) agar tidak menulis semua pendapatnya karena pendapat hari ini bisa ditinggalkan esok hari.'
                    },
                    {
                      label: 'Menolak Jabatan & Kaffarah Sumpah',
                      text: 'Karena sifat zuhud (tidak tamak dunia), beliau menolak keras permintaan Khalifah al-Manshur menjadi hakim kerajaan hingga bersumpah tidak akan menerima, bahkan menyatakan Amirul Mukminin lebih mampu membayar kaffarah sumpah (memerdekakan 1 budak, memberi makan 10 orang miskin, atau berpuasa 3 hari).'
                    },
                    {
                      label: 'Wafat di Baghdad (150 H)',
                      text: 'Akibat penolakan tersebut, beliau dihukum, dicambuk, dipenjara, dan wafat pada tahun 150 H di penjara di Kota Baghdad.'
                    }
                  ],
                  highlight: 'Kaffarah sumpah: merdekakan 1 budak / makan 10 orang miskin / puasa 3 hari',
                  visual: 'abu-hanifah',
                  mascotTip: 'Ingat tokohnya: Hammad (guru 18 thn), Muhammad bin Sirin (tafsir mimpi), Abu Yusuf (murid), Khalifah al-Manshur (penguasa)!'
                },
                {
                  id: 's3',
                  kind: 'match',
                  prompt: 'Pasangkan tokoh/istilah dalam kisah Imam Abu Hanifah!',
                  pairs: [
                    { id: 'ah1', left: 'Hammad bin Sulaiman', right: 'Guru fikih selama 18 tahun' },
                    { id: 'ah2', left: 'Muhammad bin Sirin', right: 'Ahli tafsir mimpi di Bashrah' },
                    { id: 'ah3', left: 'Ya’qub (Abu Yusuf)', right: 'Murid yang ditegur soal menulis pendapat' },
                    { id: 'ah4', left: 'Khalifah al-Manshur', right: 'Meminta beliau jadi hakim kerajaan' }
                  ],
                  explanation: 'Mantap! Kamu menguasai seluruh tokoh penting dalam kisah Imam Abu Hanifah.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Manakah yang BUKAN termasuk pilihan kaffarah (tebusan) melanggar sumpah?',
                  options: [
                    'Memerdekakan 1 budak',
                    'Memberi makan 10 orang miskin',
                    'Berpuasa 3 hari',
                    'Menghafal 100 bait syair'
                  ],
                  correctIndex: 3,
                  explanation: 'Kaffarah sumpah adalah memerdekakan 1 budak, memberi makan 10 orang miskin, atau berpuasa 3 hari.'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Bagaimana sikap mulia Imam Abu Hanifah saat berjumpa an-Nadhr bin Muhammad yang sedang membutuhkan pakaian?',
                  options: [
                    'Menukar pakaiannya yang bernilai 5 dinar dengan pakaian kasar milik an-Nadhr',
                    'Meminta an-Nadhr menunggu hingga tahun depan',
                    'Menasihatinya agar meminjam uang kepada tetangga',
                    'Menjual pakaiannya di pasar terlebih dahulu'
                  ],
                  correctIndex: 0,
                  explanation: 'Imam Abu Hanifah menukarkan pakaiannya yang bernilai 5 dinar dengan pakaian an-Nadhr yang berbahan kasar saat an-Nadhr membutuhkan.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Bagaimana reaksi Imam Abu Hanifah ketika ada orang yang mengingatkannya, “Bertakwalah pada Allah!”?',
                  options: [
                    'Marah karena merasa lebih berilmu',
                    'Tubuhnya bergemetar, kulitnya pucat, kepalanya menunduk, lalu mengucapkan Jazakallah khairan',
                    'Mengabaikannya dan pergi begitu saja',
                    'Memerintahkan muridnya mencatat nasihat itu sebagai hukuman'
                  ],
                  correctIndex: 1,
                  explanation: 'Ketika diingatkan untuk bertakwa, tubuhnya gemetar, kulitnya pucat, kepalanya menunduk, dan ia berucap Jazakallah khairan.'
                },
                {
                  id: 's7',
                  kind: 'arrange',
                  prompt: 'Pilih 3 pedoman beragama yang dipegang teguh Imam Abu Hanifah menurut materi!',
                  correctTokens: [
                    'Sunnah sebagai pedoman memahami al-Qur’an',
                    'Pemahaman sahabat untuk mengikuti sunnah',
                    'Melarang mengikuti pendapatnya tanpa dalil'
                  ],
                  ignoreOrder: true,
                  extraTokens: ['Mewajibkan ikut pendapat tanpa dalil'],
                  explanation: 'Imam Abu Hanifah berpegang pada sunnah untuk memahami al-Qur’an, pemahaman sahabat dalam mengikuti sunnah, dan melarang mengikuti pendapatnya tanpa dalil.'
                }
              ]
            }
          ]
        },
        {
          id: 'k6-sirah-u2',
          title: 'Unit 2: Imam Malik bin Anas (Madinah 93 H – 179 H)',
          subtitle: 'Imam Daril Hijrah, adab pemilik ilmu & Al-Muwathta’',
          color: 'amber',
          lessons: [
            {
              id: 'k6-s-l3',
              title: 'Level 3: Adab Kecil & Kecerdasan Imam Malik',
              subtitle: 'Pesan ibu, hafal Qur’an usia 8 thn & 40 hadits az-Zuhri',
              xpReward: 50,
              icon: 'book',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Bab II • Julukan, Nasab & Adab Sejak Kecil',
                  title: 'Imam Daril Hijrah & Pesan Ibunda',
                  shortText:
                    'Imam Malik dijuluki Imam Daril Hijrah, artinya ulama panutan negeri hijrah, yaitu Kota Madinah (pusat ilmu dan hadits). Karya monumentalnya bernama Al-Muwathta’ (المُوَطَّأُ) yang berisi ribuan riwayat.',
                  points: [
                    {
                      label: 'Nasab & Kelahiran',
                      text: 'Abu Abdillah al-Madani Malik bin Anas bin ‘Amir, tersambung ke Dzu Ashbuh dari suku Himyar di Jazirah Arab. Lahir di Madinah tahun 93 H dalam keluarga berilmu dan berkecukupan harta (kakek, ayah, dan paman-pamannya periwayat hadits).'
                    },
                    {
                      label: 'Pesan Ibu & Hafal Al-Qur’an',
                      text: 'Ibunya merapikan pakaian Malik kecil (menggulung baju kebesaran, memasangkan peci tinggi dan serban) serta berpesan mendatangi Rabi’ah untuk mempelajari adabnya sebelum ilmunya. Beliau menghafal al-Qur’an pada usia 8 tahun.'
                    },
                    {
                      label: 'Semangat Belajar',
                      text: 'Setelah ditegur ayahnya karena bermain merpati hingga salah menjawab pertanyaan (sementara kakaknya benar), beliau menyesal dan belajar kepada Abdurrahman bin Hurmuz hingga 7 tahun. Bermain boleh, tetapi belajar tidak boleh ditinggalkan.'
                    }
                  ],
                  highlight: 'Ilmu pertama yang harus dikuasai: Al-Qur’an dan adab-adab (pesan ibu: pelajari adab Rabi’ah)',
                  visual: 'imam-malik',
                  mascotTip: 'Kemudahan harta tidak menghalangi Imam Malik menjaga agama—harta adalah sarana beribadah!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Bab II • Mencari Hadits, Kecerdasan & Garis Waktu',
                  title: 'Menghafal >40 Hadits az-Zuhri & Garis Waktu Hidup',
                  shortText:
                    'Mulai usia belasan tahun, Imam Malik mendatangi para ulama Madinah (murid para sahabat), salah satunya Nafi’ maula Ibnu Umar, setiap pagi setelah shalat Subuh meski hanya ditemani budak kecil.',
                  points: [
                    {
                      label: 'Ketekunan Mencari Hadits',
                      text: 'Ilmu tidak diraih dengan malas atau waktu singkat, seperti Nuaim al-Mujmir yang belajar kepada Abu Hurairah selama 20 tahun.'
                    },
                    {
                      label: 'Kecerdasan Luar Biasa',
                      text: 'Saat Imam az-Zuhri (Muhammad bin Muslim bin Syihab az-Zuhri) menyampaikan lebih dari 40 hadits di Madinah dan keesokan harinya mengira tak ada yang mencatat atau menghafal, Imam Malik mampu membacakan seluruh 40 hadits itu dengan benar (QS. an-Nisa’: 66–67).'
                    },
                    {
                      label: 'Garis Waktu Kehidupan Imam Malik',
                      text: 'Lahir di Madinah (93 H) → Hafal Al-Qur’an (usia 8 tahun) → Menjadi Mufti (usia 21 tahun) → Wafat usia 89 tahun (bulan Rabi’ul Awwal 179 H).'
                    }
                  ],
                  highlight: '93 H (Lahir di Madinah) → 8 thn (Hafal Qur’an) → 21 thn (Mufti) → 179 H (Wafat usia 89 thn)',
                  visual: 'imam-malik',
                  mascotTip: 'Ketekunan dan kesabaran belajar mengundang karunia kecerdasan dan kemudahan ilmu!'
                },
                {
                  id: 's3',
                  kind: 'arrange',
                  prompt: 'Urutkan garis waktu kehidupan Imam Malik bin Anas!',
                  correctTokens: [
                    'Lahir di Madinah (93 H)',
                    'Hafal Al-Qur’an (Usia 8 thn)',
                    'Menjadi Mufti (Usia 21 thn)',
                    'Wafat usia 89 thn (179 H)'
                  ],
                  extraTokens: ['Pindah ke Kufah'],
                  explanation: 'Tepat! Lahir 93 H, hafal Qur’an usia 8 tahun, mufti usia 21 tahun, dan wafat 179 H usia 89 tahun.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Siapakah guru yang dipesankan oleh ibu Imam Malik agar dipelajari adabnya sebelum ilmunya?',
                  options: ['Rabi’ah', 'Imam az-Zuhri', 'Habib ibnu Abi Habib', 'Abu Yusuf'],
                  correctIndex: 0,
                  explanation: 'Ibunya berpesan agar Malik kecil mendatangi Rabi’ah untuk mempelajari adabnya sebelum ilmunya.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan fakta kehidupan awal Imam Malik bin Anas dengan jawabannya!',
                  pairs: [
                    { id: 'mki1', left: 'Julukan Imam Malik', right: 'Imam Daril Hijrah (panutan Madinah)' },
                    { id: 'mki2', left: 'Kitab karya monumentalnya', right: 'Al-Muwathta’ (المُوَطَّأُ)' },
                    { id: 'mki3', left: 'Guru fikih selama 7 tahun', right: 'Abdurrahman bin Hurmuz' },
                    { id: 'mki4', left: 'Ulama yang rutin didatangi', right: 'Nafi’ maula Ibnu Umar' }
                  ],
                  explanation: 'Hebat! Kamu mengenal dengan baik julukan, karya, dan guru-guru Imam Malik.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Berapa banyak hadits yang dibacakan kembali dengan benar oleh Imam Malik di hadapan Imam az-Zuhri tanpa mencatatnya?',
                  options: ['10 hadits', '20 hadits', 'Lebih dari 40 hadits', '100 hadits'],
                  correctIndex: 2,
                  explanation: 'Saat Imam az-Zuhri menyampaikan lebih dari 40 hadits di Madinah, Imam Malik mampu membacakan seluruhnya dengan benar keesokan harinya.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Apa pelajaran penting setelah Imam Malik kecil ditegur ayahnya karena bermain merpati hingga salah menjawab pertanyaan?',
                  options: [
                    'Bermain dilarang keras bagi penuntut ilmu',
                    'Bermain boleh, tetapi belajar tidak boleh ditinggalkan',
                    'Belajar hanya dilakukan saat usia dewasa',
                    'Hafalan hanya untuk anak sulung'
                  ],
                  correctIndex: 1,
                  explanation: 'Pelajaran dari kisah teguran ayahnya adalah bermain boleh, tetapi belajar tidak boleh ditinggalkan.'
                }
              ]
            },
            {
              id: 'k6-s-l4',
              title: 'Level 4: Wibawa Ilmu & Ketegaran Imam Malik',
              subtitle: '"Aku Tidak Tahu", Suci Berwudhu & Sabar Diuji',
              xpReward: 60,
              icon: 'crown',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Adab Pemilik Ilmu & Kejujuran Ulama',
                  title: 'Mufti Usia 21 Tahun & Ucapan "Aku Tidak Tahu"',
                  shortText:
                    'Imam Malik menjadi mufti (ahli fatwa) sejak usia 21 tahun setelah bertanya kepada para ulama dan menyatakan tidak berfatwa hingga 70 ulama bersaksi beliau menguasainya. Keilmuannya diakui Khalifah Abu Ja’far al-Manshur.',
                  points: [
                    {
                      label: 'Adab Pemilik Ilmu',
                      text: 'Ketika dua putra Khalifah al-Mahdi memanggilnya belajar hadits, beliau tidak mau datang karena pemilik ilmulah yang seharusnya didatangi. Saat keduanya datang ke rumahnya, beliau meminta mereka membacakan hadits di hadapannya sebagaimana ulama Madinah menguji muridnya agar jika salah dapat dibenarkan.'
                    },
                    {
                      label: 'Ucapan “Aku Tidak Tahu”',
                      text: 'Beliau terbiasa menjawab “aku tidak tahu” jika tidak mengetahui jawaban, termasuk kepada utusan dari Kota Maghrib (Maroko), karena ilmu sangat luas sedangkan pemahaman terbatas dan dilarang berkata tanpa ilmu.'
                    }
                  ],
                  highlight: 'Ilmu lebih mulia daripada harta & jabatan • Jangan berfatwa tanpa ilmu',
                  visual: 'imam-malik',
                  mascotTip: 'Tujuh puluh ulama bersaksi Imam Malik layak menjadi mufti pada usia 21 tahun!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Sifat, Majelis Ilmu, Ujian & Wafat (179 H)',
                  title: 'Menjaga Wudhu, Juru Tulis Majelis & Tegar Diuji',
                  shortText:
                    'Imam Malik berbadan cukup tinggi dan besar, berkulit putih kemerahan, berkepala besar, berambut dan berjenggot putih lebat, sering memakai baju putih bersih dan serban dengan ujung di antara dua pundak, serta selalu memakai wewangian.',
                  points: [
                    {
                      label: 'Memuliakan Hadits & Majelisnya',
                      text: 'Menjaga wudhu dan tidak menyampaikan hadits kecuali dalam keadaan suci demi memuliakan hadits Nabi. Majelisnya penuh wibawa dan kelembutan tanpa perdebatan/kegaduhan, dibantu juru tulis bernama Habib ibnu Abi Habib.'
                    },
                    {
                      label: 'Tegar Menghadapi Fitnah',
                      text: 'Difitnah orang yang hasad kepada Khalifah al-Manshur seolah menentang khalifah, sehingga dihukum, dicambuk, dan tangannya ditarik hingga terlepas dari sendi pundak. Beliau bersabar tanpa dendam/benci (HR. al-Bukhari: siapa yang dikehendaki kebaikan oleh Allah akan diberi cobaan).'
                    },
                    {
                      label: 'Wafat (179 H)',
                      text: 'Sakit selama 22 hari di akhir hayatnya dan wafat pada usia 89 tahun pada bulan Rabi’ul Awwal tahun 179 H.'
                    }
                  ],
                  highlight: 'Juru tulis majelis: Habib ibnu Abi Habib • Tidak menyampaikan hadits kecuali suci berwudhu',
                  visual: 'imam-malik',
                  mascotTip: 'Majelis Imam Malik penuh wibawa tanpa kegaduhan, dibantu juru tulis Habib ibnu Abi Habib!'
                },
                {
                  id: 's3',
                  kind: 'match',
                  prompt: 'Pasangkan tokoh dalam kisah Imam Malik bin Anas!',
                  pairs: [
                    { id: 'im1', left: 'Al-Muwathta’', right: 'Kitab hadits karya Imam Malik' },
                    { id: 'im2', left: 'Imam az-Zuhri', right: 'Sampaikan >40 hadits yang dihafal Malik' },
                    { id: 'im3', left: '70 Ulama', right: 'Bersaksi Malik layak jadi mufti (21 thn)' },
                    { id: 'im4', left: 'Habib ibnu Abi Habib', right: 'Juru tulis majelis Imam Malik' }
                  ],
                  explanation: 'Sempurna! Semua materi Sirah Kelas 6 sudah tuntas kamu kuasai.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Mengapa Imam Malik terbiasa menjawab "aku tidak tahu" kepada utusan dari Maghrib (Maroko)?',
                  options: [
                    'Karena beliau sedang mengantuk',
                    'Karena ilmu sangat luas sedangkan pemahaman terbatas dan dilarang berkata tanpa ilmu',
                    'Karena tidak mengerti bahasa Arab',
                    'Karena sedang terburu-buru'
                  ],
                  correctIndex: 1,
                  explanation: 'Imam Malik tidak malu berkata "aku tidak tahu" karena dilarang berfatwa tanpa ilmu.'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Mengapa Imam Malik menolak datang ke istana saat dipanggil oleh dua putra Khalifah al-Mahdi untuk belajar hadits?',
                  options: [
                    'Karena beliau sedang sakit selama 22 hari',
                    'Karena pemilik ilmulah yang seharusnya didatangi, bukan mendatangi',
                    'Karena beliau sedang berdagang ke Maghrib',
                    'Karena tidak mempunyai juru tulis majelis'
                  ],
                  correctIndex: 1,
                  explanation: 'Imam Malik menjaga kehormatan ilmu: pemilik ilmulah yang seharusnya didatangi, dan ilmu lebih mulia daripada harta maupun jabatan.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Bagaimana adab Imam Malik sebelum menyampaikan hadits Nabi di majelisnya?',
                  options: [
                    'Menjaga wudhu dan hanya menyampaikan hadits dalam keadaan suci',
                    'Mengadakan debat terbuka dengan suara keras',
                    'Menyampaikan hadits sambil berjalan',
                    'Meminta hadiah terlebih dahulu'
                  ],
                  correctIndex: 0,
                  explanation: 'Imam Malik selalu menjaga wudhu dan tidak menyampaikan hadits kecuali dalam keadaan suci demi memuliakan hadits Nabi.'
                },
                {
                  id: 's7',
                  kind: 'arrange',
                  prompt: 'Pilih 3 ciri wibawa dan ketegaran Imam Malik bin Anas!',
                  correctTokens: [
                    'Majelis tenang tanpa kegaduhan',
                    'Berfatwa setelah 70 ulama bersaksi',
                    'Bersabar tanpa dendam saat difitnah'
                  ],
                  ignoreOrder: true,
                  extraTokens: ['Gemar berdebat dengan keras'],
                  explanation: 'Majelis Imam Malik penuh wibawa tanpa kegaduhan, beliau berfatwa setelah 70 ulama bersaksi, dan tegar bersabar tanpa dendam saat difitnah.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'fiqih-6',
      title: 'Fiqih',
      subtitle: 'Hadats, Shalat Sunnah, Qashar, Jamak & Sujud Sahwi',
      icon: 'book',
      color: 'sky',
      units: [
        {
          id: 'k6-fiqih-u1',
          title: 'Unit 1: Hadats, Syarat Wajib & Shalat Sunnah',
          subtitle: 'Larangan hadats besar vs kecil, syarat wajib, 5 shalat berjamaah & rawatib 17 rakaat',
          color: 'sky',
          lessons: [
            {
              id: 'k6-f-l1',
              title: 'Level 1: Hadats Besar vs Kecil & Syarat Wajib Shalat',
              subtitle: '5 larangan hadats besar, 3 larangan hadats kecil & Islam/Baligh/Berakal',
              xpReward: 45,
              icon: 'star',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Hadats Besar & Hadats Kecil',
                  title: 'Perbuatan yang Dilarang Saat Berhadats',
                  shortText:
                    'Ada perbedaan penting antara larangan bagi orang yang berhadats besar dan yang berhadats kecil:',
                  points: [
                    {
                      label: 'Hadats Besar (5 Larangan)',
                      text: '(1) Shalat, (2) Membaca Al-Qur’an, (3) Menyentuh Mushaf, (4) Thawaf, dan (5) Berdiam diri di masjid.'
                    },
                    {
                      label: 'Hadats Kecil (3 Larangan)',
                      text: '(1) Shalat, (2) Thawaf, dan (3) Menyentuh Mushaf.'
                    },
                    {
                      label: 'Perbedaan Penting',
                      text: 'Membaca Al-Qur’an (tanpa menyentuh mushaf) dan berdiam diri di masjid dilarang bagi hadats besar, namun TIDAK termasuk larangan bagi hadats kecil.'
                    }
                  ],
                  highlight: 'Hadats Besar: 5 larangan • Hadats Kecil: 3 larangan (Shalat, Thawaf, Menyentuh Mushaf)',
                  visual: 'fiqih-suci',
                  mascotTip: 'Orang yang berhadats kecil masih boleh berdiam diri di masjid atau berdzikir dan membaca Al-Qur’an tanpa menyentuh mushaf!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Syarat-Syarat Wajibnya Shalat',
                  title: '3 Syarat Wajib Shalat: Islam, Baligh & Berakal',
                  shortText:
                    'Shalat diwajibkan atas seorang muslim apabila memenuhi tiga syarat wajib berikut:',
                  points: [
                    {
                      label: '1. Islam',
                      text: 'Adapun orang kafir, selama tidak beriman dan melewati waktu shalat maka dosanya berlipat ganda (karena kekafirannya dan tidak shalat). Meski melaksanakan shalat, shalatnya TIDAK sah dan tidak diterima karena Allah hanya menerima shalat dari orang Islam.'
                    },
                    {
                      label: '2. Baligh (Usia 7 & 10 Tahun)',
                      text: 'Shalat belum diwajibkan bagi anak kecil, namun diperintahkan shalat jika sudah tamyiz dan usianya 7 tahun, serta dipukul (mendidik) apabila meninggalkan shalat pada usia 10 tahun.'
                    },
                    {
                      label: '3. Berakal',
                      text: 'Shalat tidak diwajibkan bagi orang yang hilang akalnya atau gila.'
                    }
                  ],
                  highlight: 'Syarat Wajib Shalat = Islam • Baligh • Berakal',
                  visual: 'fiqih-shalat',
                  mascotTip: 'Shalat orang kafir tidak sah dan tidak diterima karena Allah hanya menerima amal dari orang Islam!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Perbuatan manakah yang dilarang bagi orang berhadats besar, namun TIDAK termasuk larangan bagi orang berhadats kecil?',
                  options: [
                    'Melaksanakan shalat',
                    'Menyentuh mushaf',
                    'Melakukan thawaf',
                    'Berdiam diri di masjid'
                  ],
                  correctIndex: 3,
                  explanation: 'Berdiam diri di masjid dan membaca Al-Qur’an dilarang bagi hadats besar, sedangkan hadats kecil hanya dilarang shalat, thawaf, dan menyentuh mushaf.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Bagaimana hukum shalat yang dikerjakan oleh orang kafir menurut syarat wajib shalat?',
                  options: [
                    'Sah tetapi pahalanya dikurangi',
                    'Tidak sah dan tidak diterima oleh Allah',
                    'Diterima jika ikhlas',
                    'Sah jika dikerjakan berjamaah'
                  ],
                  correctIndex: 1,
                  explanation: 'Shalat orang kafir tidak sah dan tidak diterima karena Allah hanya menerima shalat dari orang Islam.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan ketentuan hadats dan syarat wajib shalat dengan penjelasannya!',
                  pairs: [
                    { id: 'fq1', left: 'Hadats Besar', right: '5 larangan (termasuk baca Qur’an & diam di masjid)' },
                    { id: 'fq2', left: 'Hadats Kecil', right: '3 larangan (shalat, thawaf, sentuh mushaf)' },
                    { id: 'fq3', left: 'Baligh (7 & 10 tahun)', right: 'Diperintah shalat usia 7 thn, dipukul usia 10 thn' },
                    { id: 'fq4', left: 'Berakal', right: 'Tidak diwajibkan atas orang gila / hilang akal' }
                  ],
                  explanation: 'Mantap! Perbedaan hadats dan syarat wajib shalat sudah kamu kuasai.'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Pilih 3 perbuatan yang dilarang bagi orang yang berhadats KECIL!',
                  correctTokens: ['Shalat', 'Thawaf', 'Menyentuh Mushaf'],
                  ignoreOrder: true,
                  extraTokens: ['Berdiam diri di masjid'],
                  explanation: 'Tiga larangan bagi orang berhadats kecil adalah shalat, thawaf, dan menyentuh mushaf.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Apa sajakah 3 syarat wajibnya shalat yang diajarkan pada Level 1?',
                  options: [
                    'Islam, Baligh, dan Berakal',
                    'Islam, Kaya, dan Berakal',
                    'Wudhu, Menutup Aurat, dan Kiblat',
                    'Baligh, Suci, dan Musafir'
                  ],
                  correctIndex: 0,
                  explanation: 'Tiga syarat wajib shalat adalah Islam, Baligh, dan Berakal.'
                }
              ]
            },
            {
              id: 'k6-f-l2',
              title: 'Level 2: Shalat Sunnah Berjamaah & Shalat Rawatib',
              subtitle: '5 shalat sunnah berjamaah, rawatib 17 rakaat, witir & muakkadah',
              xpReward: 50,
              icon: 'shield',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Shalat-Shalat Sunnah Berjamaah',
                  title: '5 Shalat Sunnah Berjamaah (+ Khutbah Setelahnya)',
                  shortText:
                    'Ada lima shalat sunnah yang dilaksanakan secara berjamaah dan terdapat khutbah setelah pelaksanaannya:',
                  points: [
                    {
                      label: '1. Shalat ‘Idul Fithri',
                      text: 'Dilaksanakan pada tanggal 1 Syawwal setelah puasa Ramadhan.'
                    },
                    {
                      label: '2. Shalat ‘Idul Adha',
                      text: 'Dilaksanakan pada tanggal 10 Dzulhijjah.'
                    },
                    {
                      label: '3. Shalat Gerhana Bulan & 4. Gerhana Matahari',
                      text: 'Shalat gerhana bulan disebut juga Shalat Khusuf; shalat gerhana matahari disebut juga Shalat Kusuf.'
                    },
                    {
                      label: '5. Shalat Istisqa',
                      text: 'Yaitu shalat sunnah berjamaah untuk meminta hujan.'
                    }
                  ],
                  highlight: 'Khusuf = Gerhana Bulan • Kusuf = Gerhana Matahari • Istisqa = Meminta Hujan',
                  visual: 'fiqih-shalat',
                  mascotTip: 'Kelima shalat sunnah ini dilaksanakan secara berjamaah dan ada khutbah setelah pelaksanaannya!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Shalat Sunnah Rawatib & Witir',
                  title: '17 Rakaat Rawatib, Shalat Witir & 5 Rawatib Muakkadah',
                  shortText:
                    'Shalat sunnah rawatib (shalat sunnah yang beriringan dengan shalat fardhu) jumlah keseluruhannya ada 17 rakaat dalam sehari semalam.',
                  points: [
                    {
                      label: 'Rincian 17 Rakaat Rawatib',
                      text: '(1) 2 rakaat sebelum Subuh, (2) 4 rakaat sebelum Zhuhur, (3) 2 rakaat setelah Zhuhur, (4) 4 rakaat sebelum Ashar, (5) 2 rakaat setelah Maghrib, dan (6) 3 rakaat setelah Isya (1 rakaat terakhirnya adalah shalat Witir).'
                    },
                    {
                      label: 'Ketentuan Shalat Witir',
                      text: 'Minimal 1 rakaat dan maksimal 11 rakaat. Waktunya antara setelah shalat Isya sampai terbitnya fajar (jika dikerjakan sebelum Isya maka witirnya tidak dihitung/dianggap).'
                    },
                    {
                      label: '5 Rawatib Muakkadah (Ditekankan)',
                      text: '2 sebelum Subuh • 2 sebelum Zhuhur • 2 setelah Zhuhur • 2 setelah Maghrib • 2 setelah Isya.'
                    }
                  ],
                  highlight: 'Total Rawatib: 17 rakaat • Witir: 1–11 rakaat (setelah Isya s.d. terbit fajar)',
                  visual: 'fiqih-shalat',
                  mascotTip: 'Hafalkan 5 Rawatib Muakkadah: sebelum Subuh (2), sebelum & sesudah Zhuhur (2 & 2), sesudah Maghrib (2), sesudah Isya (2)!'
                },
                {
                  id: 's3',
                  kind: 'match',
                  prompt: 'Pasangkan 5 shalat sunnah berjamaah dengan waktu atau istilahnya!',
                  pairs: [
                    { id: 'sb1', left: '‘Idul Fithri', right: '1 Syawwal setelah Ramadhan' },
                    { id: 'sb2', left: '‘Idul Adha', right: '10 Dzulhijjah' },
                    { id: 'sb3', left: 'Shalat Khusuf', right: 'Shalat Gerhana Bulan' },
                    { id: 'sb4', left: 'Shalat Kusuf & Istisqa', right: 'Gerhana Matahari & Meminta Hujan' }
                  ],
                  explanation: 'Keren! Kamu menguasai seluruh istilah dan waktu shalat sunnah berjamaah.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Berapakah jumlah keseluruhan rakaat shalat sunnah rawatib sehari semalam dan batas rakaat shalat witir?',
                  options: [
                    '12 rakaat rawatib; witir 1–3 rakaat',
                    '17 rakaat rawatib; witir 1–11 rakaat',
                    '10 rakaat rawatib; witir 2–10 rakaat',
                    '20 rakaat rawatib; witir 3–11 rakaat'
                  ],
                  correctIndex: 1,
                  explanation: 'Total shalat rawatib sesuai materi adalah 17 rakaat sehari semalam, dan shalat witir minimal 1 rakaat hingga maksimal 11 rakaat.'
                },
                {
                  id: 's5',
                  kind: 'arrange',
                  prompt: 'Pilih 3 shalat yang termasuk 5 Shalat Rawatib Muakkadah (yang ditekankan)!',
                  correctTokens: [
                    '2 rakaat sebelum Subuh',
                    '2 rakaat sebelum Zhuhur',
                    '2 rakaat setelah Maghrib'
                  ],
                  ignoreOrder: true,
                  extraTokens: ['4 rakaat sebelum Ashar'],
                  explanation: 'Lima Rawatib Muakkadah adalah 2 sebelum Subuh, 2 sebelum Zhuhur, 2 setelah Zhuhur, 2 setelah Maghrib, dan 2 setelah Isya.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Kapankah waktu pelaksanaan Shalat Witir yang sah?',
                  options: [
                    'Sebelum shalat Maghrib',
                    'Setelah shalat Isya sampai terbitnya fajar',
                    'Setelah shalat Ashar sebelum terbenam matahari',
                    'Antara waktu Zhuhur dan Ashar'
                  ],
                  correctIndex: 1,
                  explanation: 'Waktu Shalat Witir adalah antara setelah shalat Isya sampai terbitnya fajar (jika sebelum Isya tidak dihitung).'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Bagaimana ketentuan pelaksanaan 5 shalat sunnah berjamaah (‘Idul Fithri, ‘Idul Adha, Khusuf, Kusuf, Istisqa)?',
                  options: [
                    'Dikerjakan sendiri-sendiri tanpa khutbah',
                    'Dilaksanakan berjamaah dan terdapat khutbah setelah pelaksanaannya',
                    'Khutbahnya dibaca sebelum takbiratul ihram',
                    'Hanya dilakukan saat perjalanan jauh'
                  ],
                  correctIndex: 1,
                  explanation: 'Kelima shalat sunnah tersebut dilaksanakan secara berjamaah dan terdapat khutbah setelah pelaksanaannya.'
                }
              ]
            }
          ]
        },
        {
          id: 'k6-fiqih-u2',
          title: 'Unit 2: Shalat Qashar, Jamak & Sujud Sahwi',
          subtitle: 'Keringanan musafir/darurat dan tata cara menutupi lupa dalam shalat',
          color: 'sky',
          lessons: [
            {
              id: 'k6-f-l3',
              title: 'Level 3: Shalat Qashar & Shalat Jamak',
              subtitle: 'Meringkas 4 jadi 2 rakaat & menggabungkan shalat',
              xpReward: 50,
              icon: 'book',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Shalat Qashar (Meringkas Shalat)',
                  title: 'Mengembalikan 4 Rakaat Menjadi 2 Rakaat Bagi Musafir',
                  shortText:
                    'Hakikat qashar (meringkas shalat) adalah mengembalikan shalat yang empat rakaat (Zhuhur, Ashar, Isya) menjadi dua rakaat. Ini adalah kekhususan yang hanya berlaku saat melakukan perjalanan (bagi musafir).',
                  points: [
                    {
                      label: 'Shalat yang Bisa Diqashar',
                      text: 'Hanya shalat 4 rakaat: Zhuhur, Ashar, dan Isya (menjadi 2 rakaat). Subuh (2 rakaat) dan Maghrib (3 rakaat) tidak diqashar.'
                    },
                    {
                      label: 'Dalil Al-Qur’an (QS. An-Nisa: 101)',
                      text: 'وَإِذَا ضَرَبْتُمْ فِي الْأَرْضِ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَنْ تَقْصُرُوا مِنَ الصَّلَاةِ (“Apabila kamu bepergian di bumi, maka tidak dosa bagimu untuk mengqashar shalat...”)'
                    },
                    {
                      label: 'Hadits Sedekah Allah (HR. Muslim no. 686)',
                      text: 'صَدَقَةٌ تَصَدَّقَ اللَّهُ بِهَا عَلَيْكُمْ فَاقْبَلُوا صَدَقَتَهُ (“Itu adalah sedekah yang Allah berikan kepada kalian, maka terimalah sedekah-Nya.”)'
                    }
                  ],
                  highlight: 'Qashar hanya untuk musafir pada shalat Zhuhur, Ashar, dan Isya (4 → 2 rakaat)',
                  visual: 'fiqih-shalat',
                  mascotTip: 'Qashar adalah sedekah keringanan dari Allah khusus bagi musafir!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Shalat Jamak (Menggabungkan Shalat)',
                  title: 'Boleh Jamak Karena Safar, Hujan, Sakit & Darurat',
                  shortText:
                    'Berbeda dengan Qashar yang khusus untuk musafir, Jamak memiliki sebab yang lebih luas: safar, hujan lebat, sakit parah, atau kondisi darurat yang menyulitkan (Masyaqqah).',
                  points: [
                    {
                      label: 'Hadits Ibnu Abbas (HR. Muslim no. 705)',
                      text: 'Rasulullah menjamak Zhuhur dan Ashar, serta Maghrib dan Isya di Madinah bukan karena keadaan takut dan bukan pula karena hujan. Ketika ditanya alasannya, Ibnu Abbas menjawab: “Agar beliau tidak memberatkan umatnya.”'
                    },
                    {
                      label: 'Alasan Utama Dibolehkannya Jamak',
                      text: 'Untuk menghilangkan kesulitan agar tidak memberatkan umat.'
                    }
                  ],
                  highlight: 'Qashar = khusus musafir • Jamak = lebih luas (safar, hujan lebat, sakit parah, masyaqqah)',
                  visual: 'fiqih-shalat',
                  mascotTip: 'Alasan utama dibolehkannya menjamak shalat adalah menghilangkan kesulitan agar tidak memberatkan umat!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Shalat fardhu mana sajakah yang diperbolehkan untuk diringkas (diqashar) menjadi dua rakaat saat safar?',
                  options: [
                    'Subuh, Zhuhur, dan Ashar',
                    'Zhuhur, Ashar, dan Isya',
                    'Maghrib, Isya, dan Subuh',
                    'Zhuhur, Maghrib, dan Isya'
                  ],
                  correctIndex: 1,
                  explanation: 'Hanya shalat yang berjumlah empat rakaat—yaitu Zhuhur, Ashar, dan Isya—yang boleh diqashar menjadi dua rakaat.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Berdasarkan hadits riwayat Ibnu Abbas, apakah alasan utama dibolehkannya menjamak shalat?',
                  options: [
                    'Agar shalat cepat selesai',
                    'Untuk menghilangkan kesulitan agar tidak memberatkan umat',
                    'Khusus bagi orang yang bepergian jauh saja',
                    'Agar bisa tidur lebih awal'
                  ],
                  correctIndex: 1,
                  explanation: 'Ibnu Abbas menjelaskan bahwa Nabi melakukannya agar tidak memberatkan umatnya (menghilangkan kesulitan).'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan ketentuan Shalat Qashar & Shalat Jamak dengan keterangannya!',
                  pairs: [
                    { id: 'qj1', left: 'Hakikat Qashar', right: 'Meringkas shalat 4 rakaat jadi 2 rakaat' },
                    { id: 'qj2', left: 'Kekhususan Qashar', right: 'Hanya berlaku saat safar (bagi musafir)' },
                    { id: 'qj3', left: 'Sebab Shalat Jamak', right: 'Safar, hujan lebat, sakit parah, darurat' },
                    { id: 'qj4', left: 'HR. Muslim no. 686', right: 'Qashar adalah sedekah dari Allah Ta’ala' }
                  ],
                  explanation: 'Bagus! Kamu menguasai perbedaan antara Qashar dan Jamak dengan tepat.'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Pilih 3 shalat fardhu yang BOLEH diqashar menjadi 2 rakaat saat safar!',
                  correctTokens: ['Zhuhur', 'Ashar', 'Isya'],
                  ignoreOrder: true,
                  extraTokens: ['Maghrib'],
                  explanation: 'Hanya shalat 4 rakaat (Zhuhur, Ashar, dan Isya) yang bisa diqashar; Subuh dan Maghrib tidak diqashar.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Manakah perbandingan sebab Qashar dan Jamak yang BENAR?',
                  options: [
                    'Qashar khusus bagi musafir, sedangkan Jamak memiliki sebab lebih luas (safar, hujan lebat, sakit parah, darurat)',
                    'Jamak hanya untuk musafir, sedangkan Qashar boleh saat hujan lebat di rumah',
                    'Keduanya tidak berlaku saat melakukan perjalanan',
                    'Subuh dan Maghrib termasuk shalat yang dapat diqashar'
                  ],
                  correctIndex: 0,
                  explanation: 'Qashar khusus berlaku bagi musafir, sedangkan Jamak memiliki sebab lebih luas seperti safar, hujan lebat, sakit parah, atau kondisi darurat (masyaqqah).'
                }
              ]
            },
            {
              id: 'k6-f-l4',
              title: 'Level 4: Sujud Sahwi (Sebab & Waktu Pelaksanaannya)',
              subtitle: 'Az-Ziyadah, An-Naqsh & Asy-Syakk (Sebelum vs Setelah Salam)',
              xpReward: 60,
              icon: 'crown',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Sujud Sahwi • Pengertian, Hukum & Sebab 1–2',
                  title: 'Az-Ziyadah (Penambahan) & An-Naqsh (Pengurangan)',
                  shortText:
                    'Sujud Sahwi adalah dua sujud yang dilakukan pada akhir shalat untuk menutupi kecacatan yang terjadi di dalam shalat akibat lupa. Hukumnya Wajib jika sebabnya meninggalkan kewajiban shalat, menambah rukun fi’liyyah, atau karena ragu.',
                  points: [
                    {
                      label: '1. Az-Ziyadah (Penambahan)',
                      text: 'Menambah gerakan ruku’, sujud, qiyam (berdiri), atau qu’ud (duduk) karena lupa → wajib sujud sahwi SETELAH salam (ba’da as-salam).'
                    },
                    {
                      label: '2. An-Naqsh (Pengurangan)',
                      text: 'Meninggalkan salah satu Wajib Shalat (seperti Tasyahhud Awal) karena lupa dan sudah terlanjur berdiri tegak untuk rakaat berikutnya → DILARANG kembali duduk, lanjutkan shalat, dan wajib sujud sahwi SEBELUM salam (qabla as-salam).'
                    }
                  ],
                  highlight: 'Az-Ziyadah (tambah gerakan) → Setelah salam • An-Naqsh (kurang/lupa Tasyahhud Awal) → Sebelum salam',
                  visual: 'fiqih-sahwi',
                  mascotTip: 'Jika lupa Tasyahhud Awal dan sudah berdiri tegak, JANGAN duduk lagi—teruskan shalat dan sujud sahwi sebelum salam!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Sujud Sahwi • Sebab 3: Asy-Syakk (Keraguan)',
                  title: 'Dua Kondisi Ragu (Asy-Syakk) Saat Shalat',
                  shortText:
                    'Jika muncul keraguan tentang jumlah rakaat (Asy-Syakk), perhatikan dua kondisi berikut:',
                  points: [
                    {
                      label: 'Kondisi 1: Ragu tapi Bisa Menentukan Mana yang Lebih Kuat',
                      text: 'Misalnya ragu “3 atau 4 rakaat”, lalu yakin “ini sudah 4 rakaat” → tetapkan sesuai keyakinan yang kuat, sempurnakan shalat, lalu sujud sahwi SETELAH salam.'
                    },
                    {
                      label: 'Kondisi 2: Ragu & Sama Sekali Tidak Bisa Menentukan (Sama Kuat)',
                      text: 'Jika bingung dan tidak ada yang lebih kuat antara 3 atau 4 rakaat → buang keraguan, ambil jumlah yang PALING SEDIKIT (karena itu yang pasti/yaqin), lalu sujud sahwi SEBELUM salam.'
                    }
                  ],
                  highlight: 'Yakin mana yang kuat → Setelah salam • Ragu sama kuat (ambil paling sedikit) → Sebelum salam',
                  visual: 'fiqih-sahwi',
                  mascotTip: 'Ringkasnya: punya keyakinan kuat (atau kelebihan gerakan) = setelah salam; kurang wajib shalat (atau ragu sama kuat) = sebelum salam!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Istilah sebab sujud sahwi karena adanya penambahan gerakan seperti menambah ruku’, sujud, berdiri, atau duduk akibat lupa disebut ...',
                  options: ['An-Naqsh', 'Asy-Syakk', 'Az-Ziyadah', 'Al-Masyaqqah'],
                  correctIndex: 2,
                  explanation: 'Az-Ziyadah artinya adanya penambahan gerakan karena lupa, dan sujud sahwinya dilakukan setelah salam.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Jika seseorang ragu antara rakaat ke-3 atau ke-4 dan sama sekali tidak bisa menentukan mana yang lebih kuat (sama kuat), apa yang wajib dilakukannya?',
                  options: [
                    'Mengambil jumlah yang terbanyak (4) lalu sujud sahwi setelah salam',
                    'Mengambil jumlah yang paling sedikit (3) lalu sujud sahwi sebelum salam',
                    'Membatalkan shalatnya dan mengulang dari awal',
                    'Langsung salam tanpa sujud sahwi'
                  ],
                  correctIndex: 1,
                  explanation: 'Jika ragu sama kuat, ambil jumlah yang paling sedikit karena itu yang pasti (yaqin), lalu lakukan sujud sahwi sebelum salam.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan sebab sujud sahwi dengan waktu pelaksanaannya!',
                  pairs: [
                    { id: 'ss1', left: 'Az-Ziyadah (Penambahan)', right: 'Setelah salam (ba’da as-salam)' },
                    { id: 'ss2', left: 'An-Naqsh (Lupa Tasyahhud Awal)', right: 'Sebelum salam (qabla as-salam)' },
                    { id: 'ss3', left: 'Ragu tapi ada yang lebih kuat', right: 'Ikuti keyakinan kuat → setelah salam' },
                    { id: 'ss4', left: 'Ragu sama kuat (bingung)', right: 'Ambil paling sedikit → sebelum salam' }
                  ],
                  explanation: 'Sempurna! Kamu sudah menguasai seluruh materi Fiqih Kelas 6.'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Pilih 2 kondisi yang mengharuskan Sujud Sahwi dilakukan SETELAH salam (ba’da as-salam)!',
                  correctTokens: [
                    'Az-Ziyadah (menambah gerakan karena lupa)',
                    'Ragu rakaat tapi ada keyakinan lebih kuat'
                  ],
                  ignoreOrder: true,
                  extraTokens: ['An-Naqsh (lupa Tasyahhud Awal)'],
                  explanation: 'Sujud sahwi dilakukan setelah salam pada kondisi Az-Ziyadah atau saat ragu namun ada keyakinan yang lebih kuat.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'bahasa-arab-6',
      title: 'Bahasa Arab',
      subtitle: 'Sekolahku, Bilangan 11–20, Laisa & Latihan SAS',
      icon: 'languages',
      color: 'violet',
      units: [
        {
          id: 'k6-ba-u1',
          title: 'Unit 1: Pelajaran 1 — Sekolahku (مَدْرَسَتِيْ)',
          subtitle: 'Lingkungan sekolah, fasilitas kelas, bentuk jamak & kata tanya',
          color: 'violet',
          lessons: [
            {
              id: 'k6-ba-l1',
              title: 'Level 1: Naskah & Kosakata Sekolahku',
              subtitle: 'Naskah cerita مَدْرَسَتِيْ, bentuk jamak & latihan kalimat',
              xpReward: 50,
              icon: 'star',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Pelajaran 1 • Naskah Cerita مَدْرَسَتِيْ (Sekolahku)',
                  title: 'Baca & Dengarkan Cerita Tentang Sekolahku',
                  shortText:
                    'Ketuk kata Arab mana saja untuk melihat arti perkata & mendengar suaranya, atau tekan Dengarkan untuk satu kalimat penuh.',
                  perKataSentences: [
                    {
                      id: 'b1-s1',
                      arabic: 'هَذِهِ مَدْرَسَتِي، مَدْرَسَتِي فِي الْقَرْيَةِ.',
                      translation: 'Ini sekolahku, sekolahku berada di desa.',
                      audioText: 'هَذِهِ مَدْرَسَتِي، مَدْرَسَتِي فِي الْقَرْيَةِ.',
                      words: [
                        { ar: 'هَذِهِ', tr: 'hâdzihi', id: 'ini (kata tunjuk muannats)', type: 'Isim Isyarah' },
                        { ar: 'مَدْرَسَتِي', punct: '،', tr: 'madrasatî', id: 'sekolahku', type: 'Isim + Ya Mutakallim' },
                        { ar: 'مَدْرَسَتِي', tr: 'madrasatî', id: 'sekolahku', type: 'Isim + Ya Mutakallim' },
                        { ar: 'فِي', tr: 'fî', id: 'di / di dalam', type: 'Harf Jar' },
                        { ar: 'الْقَرْيَةِ', punct: '.', tr: 'al-qaryati', id: 'desa', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'b1-s2',
                      arabic: 'مَدْرَسَتِي كَبِيرَةٌ وَوَاسِعَةٌ، فِيْهَا تَلَامِيْذُ كَثِيْرُوْنَ.',
                      translation: 'Sekolahku besar dan luas, di dalamnya terdapat banyak murid.',
                      audioText: 'مَدْرَسَتِي كَبِيرَةٌ وَوَاسِعَةٌ، فِيْهَا تَلَامِيْذُ كَثِيْرُوْنَ.',
                      words: [
                        { ar: 'مَدْرَسَتِي', tr: 'madrasatî', id: 'sekolahku', type: 'Isim' },
                        { ar: 'كَبِيرَةٌ', tr: 'kabîratun', id: 'besar', type: 'Kata Sifat (Na’at)' },
                        { ar: 'وَوَاسِعَةٌ', punct: '،', tr: 'wa-wâsi‘atun', id: 'dan luas', type: 'Wawu Athaf + Sifat' },
                        { ar: 'فِيْهَا', tr: 'fîhâ', id: 'di dalamnya (sekolah)', type: 'Jar wa Majrur' },
                        { ar: 'تَلَامِيْذُ', tr: 'talâmîdzu', id: 'murid-murid', type: 'Isim Jama’ Taksir' },
                        { ar: 'كَثِيْرُوْنَ', punct: '.', tr: 'katsîrûna', id: 'banyak', type: 'Kata Sifat Jama’' }
                      ]
                    },
                    {
                      id: 'b1-s3',
                      arabic: 'فِي مَدْرَسَتِي سِتَّةُ فُصُوْلٍ، فِي كُلِّ فَصْلٍ سَبُّوْرَةٌ وَخِزَانَةٌ وَمَكَاتِبُ وَ كَرَاسِيُّ.',
                      translation:
                        'Di sekolahku ada enam kelas, di setiap kelas ada papan tulis, lemari, meja-meja, dan kursi-kursi.',
                      audioText: 'فِي مَدْرَسَتِي سِتَّةُ فُصُوْلٍ، فِي كُلِّ فَصْلٍ سَبُّوْرَةٌ وَخِزَانَةٌ وَمَكَاتِبُ وَ كَرَاسِيُّ.',
                      words: [
                        { ar: 'فِي', tr: 'fî', id: 'di / pada', type: 'Harf Jar' },
                        { ar: 'مَدْرَسَتِي', tr: 'madrasatî', id: 'sekolahku', type: 'Isim' },
                        { ar: 'سِتَّةُ', tr: 'sittatu', id: 'enam', type: "Bilangan (‘Adad)" },
                        { ar: 'فُصُوْلٍ', punct: '،', tr: 'fushûlin', id: 'kelas-kelas', type: "Ma’dud" },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'كُلِّ', tr: 'kulli', id: 'setiap / masing-masing', type: 'Isim' },
                        { ar: 'فَصْلٍ', tr: 'fashlin', id: 'kelas', type: 'Mudhaf Ilaih' },
                        { ar: 'سَبُّوْرَةٌ', tr: 'sabbûratun', id: 'papan tulis', type: 'Isim' },
                        { ar: 'وَخِزَانَةٌ', tr: 'wa-khizânatun', id: 'dan lemari', type: 'Isim' },
                        { ar: 'وَمَكَاتِبُ', tr: 'wa-makâtibu', id: 'dan meja-meja', type: 'Jama’ maktab' },
                        { ar: 'وَكَرَاسِيُّ', punct: '.', tr: 'wa-karâsiyyu', id: 'dan kursi-kursi', type: 'Jama’ kursiy' }
                      ]
                    },
                    {
                      id: 'b1-s4',
                      arabic:
                        'فِي فَصْلِي عَشَرَةُ مَكَاتِبَ وَعِشْرُوْنَ كُرْسِيًّا، فِيْهِ عَشَرَةُ أَوْلَادٍ وَ عَشْرُ بَنَاتٍ، عَلَى كُلِّ كُرْسِيٍّ وَلَدٌ وَاحِدٌ أَوْ بِنْتٌ وَاحِدَةٌ.',
                      translation:
                        'Di kelasku ada sepuluh meja dan dua puluh kursi, di dalamnya ada sepuluh anak laki-laki dan sepuluh anak perempuan, di setiap kursi ada satu anak laki-laki atau satu anak perempuan.',
                      audioText:
                        'فِي فَصْلِي عَشَرَةُ مَكَاتِبَ وَعِشْرُوْنَ كُرْسِيًّا، فِيْهِ عَشَرَةُ أَوْلَادٍ وَ عَشْرُ بَنَاتٍ، عَلَى كُلِّ كُرْسِيٍّ وَلَدٌ وَاحِدٌ أَوْ بِنْتٌ وَاحِدَةٌ.',
                      words: [
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'فَصْلِي', tr: 'fashlî', id: 'kelasku', type: 'Isim' },
                        { ar: 'عَشَرَةُ', tr: '‘asyaratu', id: 'sepuluh', type: "Bilangan (‘Adad)" },
                        { ar: 'مَكَاتِبَ', tr: 'makâtiba', id: 'meja-meja', type: "Ma’dud Jama’" },
                        { ar: 'وَعِشْرُوْنَ', tr: 'wa-‘isyrûna', id: 'dan dua puluh', type: 'Bilangan puluhan' },
                        { ar: 'كُرْسِيًّا', punct: '،', tr: 'kursiyyan', id: 'kursi', type: 'Tamyiz manshub' },
                        { ar: 'فِيْهِ', tr: 'fîhi', id: 'di dalam kelas itu', type: 'Jar wa Majrur' },
                        { ar: 'عَشَرَةُ', tr: '‘asyaratu', id: 'sepuluh', type: "Bilangan (‘Adad)" },
                        { ar: 'أَوْلَادٍ', tr: 'awlâdin', id: 'anak-anak laki-laki', type: "Ma’dud" },
                        { ar: 'وَعَشْرُ', tr: 'wa-‘asyru', id: 'dan sepuluh', type: "Bilangan (‘Adad)" },
                        { ar: 'بَنَاتٍ', punct: '،', tr: 'banâtin', id: 'anak perempuan', type: "Ma’dud" },
                        { ar: 'عَلَى', tr: '‘alâ', id: 'di atas', type: 'Harf Jar' },
                        { ar: 'كُلِّ', tr: 'kulli', id: 'setiap', type: 'Isim' },
                        { ar: 'كُرْسِيٍّ', tr: 'kursiyyin', id: 'kursi', type: 'Mudhaf Ilaih' },
                        { ar: 'وَلَدٌ', tr: 'waladun', id: 'satu anak laki-laki', type: 'Mubtada' },
                        { ar: 'وَاحِدٌ', tr: 'wâhidun', id: 'satu', type: 'Na’at / Sifat' },
                        { ar: 'أَوْ', tr: 'aw', id: 'atau', type: 'Harf Athaf' },
                        { ar: 'بِنْتٌ', tr: 'bintun', id: 'anak perempuan', type: 'Ma’thuf' },
                        { ar: 'وَاحِدَةٌ', punct: '.', tr: 'wâhidatun', id: 'satu', type: 'Na’at / Sifat' }
                      ]
                    }
                  ],
                  highlight: 'Sekolah di desa (فِي الْقَرْيَةِ) • 6 kelas (سِتَّةُ فُصُوْلٍ) • 20 kursi (عِشْرُوْنَ كُرْسِيًّا)',
                  visual: 'arabic6-sekolah',
                  mascotTip: 'Ketuk kartu kosakata maupun kalimat cerita untuk mendengarkan pelafalannya!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Pelajaran 1 • Kosakata Jamak & Kata Tanya',
                  title: 'Bentuk Tunggal → Jamak & Kata Tanya (أَيْنَ, كَمْ, هَلْ)',
                  shortText:
                    'Perhatikan perubahan kata benda tunggal (mufrad) menjadi jamak serta cara menjawab pertanyaan dalam bahasa Arab:',
                  points: [
                    {
                      label: 'Tunggal (Mufrad) → Jamak',
                      lines: [
                        { arabic: 'فَصْلٌ ← فُصُولٌ', latin: 'fashlun → fushûlun', text: 'Ruang kelas → kelas-kelas' },
                        { arabic: 'مَكْتَبٌ ← مَكَاتِبُ', latin: 'maktabun → makâtibu', text: 'Meja → meja-meja' },
                        { arabic: 'كُرْسِيٌّ ← كَرَاسِيُّ', latin: 'kursiyyun → karâsiyyu', text: 'Kursi → kursi-kursi' },
                        { arabic: 'وَلَدٌ ← أَوْلَادٌ', latin: 'waladun → awlâdun', text: 'Anak lk → anak-anak lk' },
                        { arabic: 'بِنْتٌ ← بَنَاتٌ', latin: 'bintun → banâtun', text: 'Anak pr → anak-anak pr' }
                      ]
                    },
                    {
                      label: 'Pola Kalimat & Kosakata Kunci Ujian',
                      lines: [
                        { arabic: 'أَيْنَ مَدْرَسَتُكَ؟', latin: 'Aina madrasatuka?', text: 'Di mana sekolahmu? → Jawab: مَدْرَسَتِي فِي الْقَرْيَةِ (di desa)' },
                        { arabic: 'كَمْ فَصْلًا فِي مَدْرَسَتِكَ؟', latin: 'Kam fashlan fî madrasatika?', text: 'Berapa kelas di sekolahmu? → Jawab: فِي مَدْرَسَتِي سِتَّةُ فُصُوْلٍ (6 kelas)' },
                        { arabic: 'مَدْرَسَتِي كَبِيْرَةٌ وَوَاسِعَةٌ', latin: 'madrasatî kabîratun wa wâsi‘atun', text: 'Sekolahku besar dan luas (memakai akhiran muannats ـةٌ)' },
                        { arabic: 'فِي فَصْلِي عَشَرَةُ مَكَاتِبَ وَعِشْرُوْنَ كُرْسِيًّا', latin: 'fî fashlî ‘asyaratu makâtiba wa ‘isyrûna kursiyyan', text: 'Di kelasku ada 10 meja dan 20 kursi (عَشَرَةُ كُرْسِيًّا = sepuluh kursi)' },
                        { arabic: 'فِي الْمَدِيْنَةِ', latin: 'fil-madînati', text: 'Di kota (lawan dari فِي الْقَرْيَةِ = di desa)' },
                        { arabic: 'فِي الْمَيْدَانِ', latin: 'fil-maydâni', text: 'Di lapangan' },
                        { arabic: 'هَلْ أَنْتَ تِلْمِيْذٌ فِي الْمَدْرَسَةِ؟', latin: 'Hal anta tilmîdzun...', text: 'Apakah kamu murid? → Jawaban diawali نَعَمْ (Ya)' }
                      ]
                    }
                  ],
                  highlight: 'أَيْنَ = di mana • كَمْ = berapa • كَبِيْرَةٌ وَوَاسِعَةٌ = besar dan luas',
                  visual: 'arabic6-sekolah',
                  mascotTip: 'Perhatikan sifat untuk مَدْرَسَتِي wajib berakhiran ta marbuthah (ـةٌ): كَبِيْرَةٌ وَوَاسِعَةٌ, BUKAN طَوِيْلٌ وَوَاسِعٌ!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Pertanyaan أَيْنَ مَدْرَسَتُكَ؟ artinya adalah ...',
                  options: [
                    'Di mana sekolahmu?',
                    'Berapa kelas di sekolahmu?',
                    'Apa nama sekolahmu?',
                    'Siapa gurumu?'
                  ],
                  correctIndex: 0,
                  explanation: 'Kata tanya أَيْنَ berarti "di mana", dan مَدْرَسَتُكَ berarti "sekolahmu". Jadi أَيْنَ مَدْرَسَتُكَ؟ = Di mana sekolahmu?'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Jawaban yang tepat untuk pertanyaan أَيْنَ مَدْرَسَتُكَ؟ berdasarkan naskah adalah ...',
                  options: [
                    'مَدْرَسَتِي فِي الْمَدِيْنَةِ',
                    'مَدْرَسَتِي فِي الْمَيْدَانِ',
                    'مَدْرَسَتِي فِي الْقَرْيَةِ',
                    'مَدْرَسَتِي طَوِيْلٌ وَوَاسِعٌ'
                  ],
                  correctIndex: 2,
                  explanation: 'Dalam naskah disebutkan: هَذِهِ مَدْرَسَتِي، مَدْرَسَتِي فِي الْقَرْيَةِ (Sekolahku di desa).'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Berdasarkan bacaan Sekolahku, jawaban untuk كَمْ فَصْلًا فِي مَدْرَسَتِكَ؟ adalah ...',
                  options: [
                    'خَمْسَةُ فُصُوْلٍ',
                    'سِتَّةُ فُصُوْلٍ',
                    'عَشَرَةُ فُصُوْلٍ',
                    'عِشْرُوْنَ فَصْلًا'
                  ],
                  correctIndex: 1,
                  explanation: 'Dalam naskah disebutkan: فِي مَدْرَسَتِي سِتَّةُ فُصُوْلٍ (Di sekolahku ada enam kelas).'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Kalimat bahasa Arab yang tepat untuk “Sekolahku besar dan luas” adalah ...',
                  options: [
                    'مَدْرَسَتِي كَبِيْرَةٌ وَوَاسِعَةٌ',
                    'مَدْرَسَتِي طَوِيْلٌ وَوَاسِعٌ',
                    'مَدْرَسَتِي صَغِيْرَةٌ وَضَيِّقَةٌ',
                    'مَدْرَسَتِي فِي الْقَرْيَةِ'
                  ],
                  correctIndex: 0,
                  explanation: 'مَدْرَسَتِي (sekolahku) berakhiran ta marbuthah (muannats), sehingga sifatnya juga memakai ـةٌ: كَبِيْرَةٌ وَوَاسِعَةٌ.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Susunlah makna berikut dalam bahasa Arab: “Di kelasku ada sepuluh kursi.”',
                  options: [
                    'فِي فَصْلِي عَشَرَةُ كُرْسِيًّا',
                    'فِي فَصْلِي عَشَرَةُ مَكَاتِبَ',
                    'فِي مَدْرَسَتِي سِتَّةُ فُصُوْلٍ',
                    'فِي فَصْلِي عِشْرُوْنَ مَكَاتِبَ'
                  ],
                  correctIndex: 0,
                  explanation: 'فِي فَصْلِي = di kelasku, عَشَرَةُ = sepuluh, كُرْسِيًّا = kursi. (Sedangkan مَكَاتِبَ = meja-meja, فُصُوْلٍ = kelas-kelas).'
                },
                {
                  id: 's8',
                  kind: 'arrange',
                  prompt: 'Urutan yang benar dari kata هَذِهِ – مَدْرَسَتِي – فِي – الْقَرْيَةِ adalah ...',
                  correctTokens: ['هَذِهِ', 'مَدْرَسَتِي', 'فِي', 'الْقَرْيَةِ'],
                  explanation: 'Susunan yang tepat adalah: هَذِهِ مَدْرَسَتِي فِي الْقَرْيَةِ (Ini sekolahku di desa).'
                },
                {
                  id: 's9',
                  kind: 'match',
                  prompt: 'Pasangkan kosakata sekolah & bentuk jamaknya dengan tepat!',
                  pairs: [
                    { id: 'ba6-1', left: 'فَصْلٌ (ruang kelas)', right: 'فُصُوْلٌ (kelas-kelas)' },
                    { id: 'ba6-2', left: 'مَكْتَبٌ (meja)', right: 'مَكَاتِبُ (meja-meja)' },
                    { id: 'ba6-3', left: 'سَبُّوْرَةٌ', right: 'Papan tulis' },
                    { id: 'ba6-4', left: 'خِزَانَةٌ', right: 'Lemari' }
                  ],
                  explanation: 'Mantap! Kosakata Pelajaran 1 dan bentuk jamaknya sudah kamu kuasai.'
                }
              ]
            }
          ]
        },
        {
          id: 'k6-ba-u2',
          title: 'Unit 2: Pelajaran 2 — Bilangan 11–20 & Benda (اَلْأَعْدَادُ ١١-٢٠)',
          subtitle: 'Kaidah bilangan 11–20 mudzakkar, jam dinding, penggaris & HP',
          color: 'violet',
          lessons: [
            {
              id: 'k6-ba-l2',
              title: 'Level 2: Kaidah Bilangan 11–20 & Benda Berangka',
              subtitle: 'Ma’dud mufrad fathatain (-an) & bacaan benda sekitar',
              xpReward: 55,
              icon: 'shield',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Pelajaran 2 • Kaidah Bilangan 11–20 (Mudzakkar)',
                  title: 'Bilangan 11–20 + Benda Tunggal Fathatain (-an)',
                  shortText:
                    'Untuk bilangan 11 sampai 20 dengan kata benda mudzakkar (laki-laki), bendanya berbentuk tunggal (mufrad) dan berharakat fathatain (-an / manshub), contoh: قَلَمًا, كُرْسِيًّا, رَقْمًا, صَحْنًا.',
                  points: [
                    {
                      label: 'Bilangan 11–15',
                      lines: [
                        { arabic: 'أَحَدَ عَشَرَ قَلَمًا', latin: 'ahada ‘asyara qalaman', text: '11 pena' },
                        { arabic: 'اِثْنَا عَشَرَ قَلَمًا', latin: 'itsnâ ‘asyara qalaman', text: '12 pena' },
                        { arabic: 'ثَلَاثَةَ عَشَرَ قَلَمًا', latin: 'tsalâtsata ‘asyara qalaman', text: '13 pena' },
                        { arabic: 'أَرْبَعَةَ عَشَرَ قَلَمًا', latin: 'arba‘ata ‘asyara qalaman', text: '14 pena' },
                        { arabic: 'خَمْسَةَ عَشَرَ قَلَمًا', latin: 'khamsata ‘asyara qalaman', text: '15 pena' }
                      ]
                    },
                    {
                      label: 'Bilangan 16–20',
                      lines: [
                        { arabic: 'سِتَّةَ عَشَرَ قَلَمًا', latin: 'sittata ‘asyara qalaman', text: '16 pena' },
                        { arabic: 'سَبْعَةَ عَشَرَ قَلَمًا', latin: 'sab‘ata ‘asyara qalaman', text: '17 pena' },
                        { arabic: 'ثَمَانِيَةَ عَشَرَ قَلَمًا', latin: 'tsamâniyata ‘asyara qalaman', text: '18 pena' },
                        { arabic: 'تِسْعَةَ عَشَرَ قَلَمًا', latin: 'tis‘ata ‘asyara qalaman', text: '19 pena' },
                        { arabic: 'عِشْرُوْنَ قَلَمًا', latin: '‘isyrûna qalaman', text: '20 pena' }
                      ]
                    },
                    {
                      label: 'Bandingkan: Angka 3–10 (Jamak -in) vs 11–19 (Tunggal -an)',
                      lines: [
                        { arabic: 'عَشَرَةُ كُتُبٍ', latin: '‘asyaratu kutubin', text: '10 buku — angka 3–10 berakhiran dhammah (-tu) + benda JAMAK kasrotain (-in)' },
                        { arabic: 'اِثْنَا عَشَرَ كِتَابًا', latin: 'itsnâ ‘asyara kitâban', text: '12 buku — angka 11–19 + benda TUNGGAL fathatain (-an)' },
                        { arabic: 'خَمْسَةَ عَشَرَ قَلَمًا', latin: 'khamsata ‘asyara qalaman', text: '15 pulpen — dua kata bilangan berfathah (-ta ‘asyara) + benda tunggal (-an), BUKAN أَقْلَامٍ / خَمْسَةُ' }
                      ]
                    }
                  ],
                  highlight: '10 buku = عَشَرَةُ كُتُبٍ • 15 pulpen = خَمْسَةَ عَشَرَ قَلَمًا • Terbesar→terkecil Arab dimulai dari kanan',
                  visual: 'arabic6-adad',
                  mascotTip: 'Jangan ketukar di ujian: 10 memakai jamak (عَشَرَةُ كُتُبٍ), sedangkan 11–19 memakai tunggal fathatain (خَمْسَةَ عَشَرَ قَلَمًا / اِثْنَا عَشَرَ كِتَابًا)!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Pelajaran 2 • Bacaan Benda-Benda & Angka',
                  title: 'Jam Dinding (سَاعَةٌ), Penggaris (مِسْطَرَةٌ) & HP (جَوَّالٌ)',
                  shortText:
                    'Perhatikan juga kata tunjuknya: هَذِهِ untuk benda muannats (سَاعَةٌ, مِسْطَرَةٌ) dan هَذَا untuk benda mudzakkar (جَوَّالٌ). Ketuk tiap kata di bawah untuk melihat arti perkata!',
                  perKataSentences: [
                    {
                      id: 'b2-s1',
                      arabic: 'مَا هَذِهِ؟ هَذِهِ سَاعَةٌ. مَاذَا لِلسَّاعَةِ؟ لِلسَّاعَةِ رَقْمٌ. كَمْ رَقْمًا لِلسَّاعَةِ؟ لَهَا اثْنَا عَشَرَ رَقْمًا.',
                      translation:
                        'Apa ini? Ini jam dinding. Apa yang ada pada jam dinding? Jam dinding memiliki angka. Berapa angka pada jam dinding? Jam dinding memiliki 12 angka.',
                      audioText: 'مَا هَذِهِ؟ هَذِهِ سَاعَةٌ. مَاذَا لِلسَّاعَةِ؟ لِلسَّاعَةِ رَقْمٌ. كَمْ رَقْمًا لِلسَّاعَةِ؟ لَهَا اثْنَا عَشَرَ رَقْمًا.',
                      words: [
                        { ar: 'مَا', tr: 'mâ', id: 'apa', type: 'Kata Tanya' },
                        { ar: 'هَذِهِ', punct: '؟', tr: 'hâdzihi', id: 'ini (kata tunjuk perempuan)', type: 'Isim Isyarah' },
                        { ar: 'هَذِهِ', tr: 'hâdzihi', id: 'ini (kata tunjuk perempuan)', type: 'Isim Isyarah' },
                        { ar: 'سَاعَةٌ', punct: '.', tr: 'sâ‘atun', id: 'jam dinding', type: 'Isim Muannats' },
                        { ar: 'مَاذَا', tr: 'mâdzâ', id: 'apa yang / apakah', type: 'Kata Tanya' },
                        { ar: 'لِلسَّاعَةِ', punct: '؟', tr: 'lis-sâ‘ati', id: 'bagi jam / pada jam', type: 'Jar wa Majrur' },
                        { ar: 'لِلسَّاعَةِ', tr: 'lis-sâ‘ati', id: 'bagi jam / pada jam', type: 'Jar wa Majrur' },
                        { ar: 'رَقْمٌ', punct: '.', tr: 'raqmun', id: 'angka / nomor', type: 'Isim' },
                        { ar: 'كَمْ', tr: 'kam', id: 'berapa', type: 'Kata Tanya' },
                        { ar: 'رَقْمًا', tr: 'raqman', id: 'angka', type: "Tamyiz (Ma’dud)" },
                        { ar: 'لِلسَّاعَةِ', punct: '؟', tr: 'lis-sâ‘ati', id: 'bagi jam / pada jam', type: 'Jar wa Majrur' },
                        { ar: 'لَهَا', tr: 'lahâ', id: 'ia memiliki', type: 'Jar wa Majrur' },
                        { ar: 'اثْنَا عَشَرَ', tr: 'itsnâ ‘asyara', id: 'dua belas (12)', type: 'Bilangan / Adad' },
                        { ar: 'رَقْمًا', punct: '.', tr: 'raqman', id: 'angka', type: "Tamyiz (Ma’dud)" }
                      ]
                    },
                    {
                      id: 'b2-s2',
                      arabic: 'مَا هَذِهِ؟ هَذِهِ مِسْطَرَةٌ. هَلْ لِلْمِسْطَرَةِ رَقْمٌ كَذَلِكَ؟ نَعَمْ، لَهَا رَقْمٌ كَذَلِكَ. كَمْ رَقْمًا لِلْمِسْطَرَةِ؟ لَهَا أَرْقَامٌ كَثِيْرَةٌ.',
                      translation:
                        'Apa ini? Ini penggaris. Apakah penggaris memiliki angka juga? Ya, ia memiliki angka juga. Berapa angka pada penggaris? Penggaris memiliki banyak angka.',
                      audioText:
                        'مَا هَذِهِ؟ هَذِهِ مِسْطَرَةٌ. هَلْ لِلْمِسْطَرَةِ رَقْمٌ كَذَلِكَ؟ نَعَمْ، لَهَا رَقْمٌ كَذَلِكَ. كَمْ رَقْمًا لِلْمِسْطَرَةِ؟ لَهَا أَرْقَامٌ كَثِيْرَةٌ.',
                      words: [
                        { ar: 'مَا', tr: 'mâ', id: 'apa', type: 'Kata Tanya' },
                        { ar: 'هَذِهِ', punct: '؟', tr: 'hâdzihi', id: 'ini (kata tunjuk perempuan)', type: 'Isim Isyarah' },
                        { ar: 'هَذِهِ', tr: 'hâdzihi', id: 'ini (kata tunjuk perempuan)', type: 'Isim Isyarah' },
                        { ar: 'مِسْطَرَةٌ', punct: '.', tr: 'mistharatun', id: 'penggaris', type: 'Isim Muannats' },
                        { ar: 'هَلْ', tr: 'hal', id: 'apakah', type: 'Huruf Istifham' },
                        { ar: 'لِلْمِسْطَرَةِ', tr: 'lil-mistharati', id: 'bagi penggaris', type: 'Jar wa Majrur' },
                        { ar: 'رَقْمٌ', tr: 'raqmun', id: 'angka', type: 'Isim' },
                        { ar: 'كَذَلِكَ', punct: '؟', tr: 'kadzâlika', id: 'demikian pula / juga', type: 'Keterangan' },
                        { ar: 'نَعَمْ', punct: '،', tr: 'na‘am', id: 'ya', type: 'Huruf Jawab' },
                        { ar: 'لَهَا', tr: 'lahâ', id: 'ia memiliki', type: 'Jar wa Majrur' },
                        { ar: 'رَقْمٌ', tr: 'raqmun', id: 'angka', type: 'Isim' },
                        { ar: 'كَذَلِكَ', punct: '.', tr: 'kadzâlika', id: 'demikian pula / juga', type: 'Keterangan' },
                        { ar: 'كَمْ', tr: 'kam', id: 'berapa', type: 'Kata Tanya' },
                        { ar: 'رَقْمًا', tr: 'raqman', id: 'angka', type: "Tamyiz (Ma’dud)" },
                        { ar: 'لِلْمِسْطَرَةِ', punct: '؟', tr: 'lil-mistharati', id: 'bagi penggaris', type: 'Jar wa Majrur' },
                        { ar: 'لَهَا', tr: 'lahâ', id: 'ia memiliki', type: 'Jar wa Majrur' },
                        { ar: 'أَرْقَامٌ', tr: 'arqâmun', id: 'angka-angka', type: 'Jama’ Taksir' },
                        { ar: 'كَثِيْرَةٌ', punct: '.', tr: 'katsîratun', id: 'banyak', type: 'Kata Sifat (Na’at)' }
                      ]
                    },
                    {
                      id: 'b2-s3',
                      arabic: 'مَا هَذَا؟ هَذَا جَوَّالٌ. هَلْ لِلْجَوَّالِ رَقْمٌ؟ نَعَمْ، لَهُ رَقْمٌ. كَمْ رَقْمًا لِلْجَوَّالِ؟ لَهُ عَشَرَةُ أَرْقَامٍ.',
                      translation:
                        'Apa ini? Ini handphone. Apakah handphone memiliki angka? Ya, ia memiliki angka. Berapa angka pada handphone? Handphone memiliki 10 angka.',
                      audioText: 'مَا هَذَا؟ هَذَا جَوَّالٌ. هَلْ لِلْجَوَّالِ رَقْمٌ؟ نَعَمْ، لَهُ رَقْمٌ. كَمْ رَقْمًا لِلْجَوَّالِ؟ لَهُ عَشَرَةُ أَرْقَامٍ.',
                      words: [
                        { ar: 'مَا', tr: 'mâ', id: 'apa', type: 'Kata Tanya' },
                        { ar: 'هَذَا', punct: '؟', tr: 'hâdzâ', id: 'ini (kata tunjuk laki-laki)', type: 'Isim Isyarah Mudzakkar' },
                        { ar: 'هَذَا', tr: 'hâdzâ', id: 'ini (kata tunjuk laki-laki)', type: 'Isim Isyarah Mudzakkar' },
                        { ar: 'جَوَّالٌ', punct: '.', tr: 'jawwâlun', id: 'handphone / HP', type: 'Isim Mudzakkar' },
                        { ar: 'هَلْ', tr: 'hal', id: 'apakah', type: 'Huruf Istifham' },
                        { ar: 'لِلْجَوَّالِ', tr: 'lil-jawwâli', id: 'bagi handphone', type: 'Jar wa Majrur' },
                        { ar: 'رَقْمٌ', punct: '؟', tr: 'raqmun', id: 'angka / nomor', type: 'Isim' },
                        { ar: 'نَعَمْ', punct: '،', tr: 'na‘am', id: 'ya', type: 'Huruf Jawab' },
                        { ar: 'لَهُ', tr: 'lahu', id: 'ia memiliki', type: 'Jar wa Majrur' },
                        { ar: 'رَقْمٌ', punct: '.', tr: 'raqmun', id: 'angka / nomor', type: 'Isim' },
                        { ar: 'كَمْ', tr: 'kam', id: 'berapa', type: 'Kata Tanya' },
                        { ar: 'رَقْمًا', tr: 'raqman', id: 'angka', type: "Tamyiz (Ma’dud)" },
                        { ar: 'لِلْجَوَّالِ', punct: '؟', tr: 'lil-jawwâli', id: 'bagi handphone', type: 'Jar wa Majrur' },
                        { ar: 'لَهُ', tr: 'lahu', id: 'ia memiliki', type: 'Jar wa Majrur' },
                        { ar: 'عَشَرَةُ', tr: '‘asyaratu', id: 'sepuluh (10)', type: 'Bilangan / Adad' },
                        { ar: 'أَرْقَامٍ', punct: '.', tr: 'arqâmin', id: 'angka-angka', type: 'Ma’dud Jamak Majrur' }
                      ]
                    }
                  ],
                  highlight: 'هَذِهِ سَاعَةٌ / مِسْطَرَةٌ (muannats → لَهَا) • هَذَا جَوَّالٌ (mudzakkar → لَهُ)',
                  visual: 'arabic6-adad',
                  mascotTip: 'Jam memiliki 12 angka (اثْنَا عَشَرَ رَقْمًا), penggaris banyak angka (أَرْقَامٌ كَثِيْرَةٌ), HP 10 angka (عَشَرَةُ أَرْقَامٍ)!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'مَا هَذِهِ؟ هَذِهِ سَاعَةٌ. Kata سَاعَةٌ berarti ...',
                  options: ['Penggaris', 'Jam', 'Telepon seluler', 'Buku'],
                  correctIndex: 1,
                  explanation: 'سَاعَةٌ berarti jam (jam dinding/arloji). Penggaris = مِسْطَرَةٌ, telepon seluler = جَوَّالٌ, buku = كِتَابٌ.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Bentuk bahasa Arab yang benar untuk “15 pulpen” adalah ...',
                  options: [
                    'خَمْسَةَ عَشَرَ قَلَمًا',
                    'خَمْسَةَ عَشَرَ أَقْلَامٍ',
                    'خَمْسَةُ عَشَرَ قَلَمٌ',
                    'عَشَرَةُ خَمْسَةً قَلَمًا'
                  ],
                  correctIndex: 0,
                  explanation: 'Bilangan 15 adalah خَمْسَةَ عَشَرَ (keduanya berharakat fathah) diikuti kata benda tunggal berfathatain: قَلَمًا.'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Bentuk bahasa Arab yang benar untuk “10 buku” adalah ...',
                  options: [
                    'اِثْنَا عَشَرَ كِتَابًا',
                    'اِثْنَتَا عَشَرَ كِتَابًا',
                    'اِثْنَا عَشَرَ كُتُبٍ',
                    'عَشَرَةُ كُتُبٍ'
                  ],
                  correctIndex: 3,
                  explanation: '10 = عَشَرَةُ dan untuk bilangan 3–10 bendanya berbentuk jamak kasrotain: كُتُبٍ. Jadi 10 buku = عَشَرَةُ كُتُبٍ (sedangkan اِثْنَا عَشَرَ كِتَابًا = 12 buku).'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Lengkapi bilangan 11–12 (mudzakkar): لِلسَّاعَةِ ..... رَقْمًا (12 angka) & ..... كُرْسِيًّا (11 kursi)',
                  options: [
                    'اِثْنَا عَشَرَ dan أَحَدَ عَشَرَ',
                    'اِثْنَتَا عَشْرَةَ dan إِحْدَى عَشْرَةَ',
                    'عَشَرَةُ dan سِتَّةَ عَشَرَ',
                    'ثَلَاثَةَ عَشَرَ dan خَمْسَةَ عَشَرَ'
                  ],
                  correctIndex: 0,
                  explanation: 'Untuk benda mudzakkar (رَقْمًا / كُرْسِيًّا), 12 = اِثْنَا عَشَرَ dan 11 = أَحَدَ عَشَرَ (keduanya tanpa ة).'
                },
                {
                  id: 's7',
                  kind: 'arrange',
                  prompt: 'Urutkan bilangan berikut dari yang TERBESAR hingga TERKECIL (mulai urutan ke-1 dari yang terbesar):',
                  correctTokens: [
                    'تِسْعَةَ عَشَرَ',
                    'سَبْعَةَ عَشَرَ',
                    'سِتَّةَ عَشَرَ',
                    'خَمْسَةَ عَشَرَ',
                    'ثَلَاثَةَ عَشَرَ'
                  ],
                  explanation: 'Urutan terbesar ke terkecil (ditulis dari kanan ke kiri): تِسْعَةَ عَشَرَ (19) ← سَبْعَةَ عَشَرَ (17) ← سِتَّةَ عَشَرَ (16) ← خَمْسَةَ عَشَرَ (15) ← ثَلَاثَةَ عَشَرَ (13).'
                },
                {
                  id: 's8',
                  kind: 'arrange',
                  prompt: 'Susun kata berikut menjadi kalimat: “Di atas rak terdapat tiga belas piring.”',
                  correctTokens: ['عَلَى', 'الرَّفِّ', 'ثَلَاثَةَ عَشَرَ', 'صَحْنًا'],
                  explanation: 'Kalimat yang benar: عَلَى الرَّفِّ ثَلَاثَةَ عَشَرَ صَحْنًا.'
                },
                {
                  id: 's9',
                  kind: 'match',
                  prompt: 'Pasangkan benda pada Pelajaran 2 dengan jumlah angka atau artinya!',
                  pairs: [
                    { id: 'ad1', left: 'سَاعَةٌ (Jam dinding)', right: 'اثْنَا عَشَرَ رَقْمًا (12 angka)' },
                    { id: 'ad2', left: 'مِسْطَرَةٌ (Penggaris)', right: 'أَرْقَامٌ كَثِيْرَةٌ (banyak angka)' },
                    { id: 'ad3', left: 'جَوَّالٌ (Handphone)', right: 'عَشَرَةُ أَرْقَامٍ (10 angka)' },
                    { id: 'ad4', left: 'عَشَرَةُ كُتُبٍ', right: '10 buku' }
                  ],
                  explanation: 'Hebat! Kamu hafal benda-benda berangka dan bilangan mudzakkar Pelajaran 2.'
                }
              ]
            }
          ]
        },
        {
          id: 'k6-ba-u3',
          title: 'Unit 3: Pelajaran 3 — Keluargaku & Kaidah Laisa (لَيْسَ)',
          subtitle: 'Anggota keluarga, profesi, tashrif 6 dhomir لَيْسَ & khabar manshub',
          color: 'violet',
          lessons: [
            {
              id: 'k6-ba-l3',
              title: 'Level 3: Keluargaku (أُسْرَتِيْ) & Kaidah Negasi لَيْسَ',
              subtitle: 'Tashrif لَيْسَ sampai لَسْنَا, khabar fathatain & pengecualian لِيْ',
              xpReward: 60,
              icon: 'crown',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Pelajaran 3 • Naskah Cerita أُسْرَتِيْ (Keluargaku)',
                  title: 'Mengenal Anggota Keluarga & Profesi',
                  shortText:
                    'Cerita “Keluargaku” mengenalkan kata benda keluarga sekaligus penerapan langsung kata negasi (bukan/tidak): لَيْسَ, لَيْسَتْ, dan لَسْتُ. Ketuk kata apa saja untuk arti perkata!',
                  perKataSentences: [
                    {
                      id: 'b3-s1',
                      arabic: 'هَذِهِ صُوْرَةُ أُسْرَتِي، هَذَا أَبِي وَ بِجَانِبِهِ أُمِّي.',
                      translation: 'Ini foto keluargaku, ini ayahku dan di sampingnya adalah ibuku.',
                      audioText: 'هَذِهِ صُوْرَةُ أُسْرَتِي، هَذَا أَبِي وَ بِجَانِبِهِ أُمِّي.',
                      words: [
                        { ar: 'هَذِهِ', tr: 'hâdzihi', id: 'ini (kata tunjuk perempuan)', type: 'Isim Isyarah' },
                        { ar: 'صُوْرَةُ', tr: 'shûratu', id: 'foto / gambar', type: 'Isim' },
                        { ar: 'أُسْرَتِي', punct: '،', tr: 'usratî', id: 'keluargaku', type: 'Mudhaf Ilaih' },
                        { ar: 'هَذَا', tr: 'hâdzâ', id: 'ini (kata tunjuk laki-laki)', type: 'Isim Isyarah' },
                        { ar: 'أَبِي', tr: 'abî', id: 'ayahku', type: 'Isim' },
                        { ar: 'وَبِجَانِبِهِ', tr: 'wa-bijânibihi', id: 'dan di sampingnya', type: 'Zharaf Makan' },
                        { ar: 'أُمِّي', punct: '.', tr: 'ummî', id: 'ibuku', type: 'Isim' }
                      ]
                    },
                    {
                      id: 'b3-s2',
                      arabic: 'أَنَا وَ أُخْتِي الصَّغِيْرَةُ أَمَامَ وَالِدَيْنَا.',
                      translation: 'Saya dan adik perempuanku yang kecil berada di depan kedua orang tua kami.',
                      audioText: 'أَنَا وَ أُخْتِي الصَّغِيْرَةُ أَمَامَ وَالِدَيْنَا.',
                      words: [
                        { ar: 'أَنَا', tr: 'anâ', id: 'saya', type: 'Dhomir Munfashil' },
                        { ar: 'وَأُخْتِي', tr: 'wa-ukhtî', id: 'dan saudara/adik perempuanku', type: 'Isim' },
                        { ar: 'الصَّغِيْرَةُ', tr: 'ash-shaghîratu', id: 'yang kecil (adik)', type: 'Na’at / Sifat' },
                        { ar: 'أَمَامَ', tr: 'amâma', id: 'di depan', type: 'Zharaf Makan' },
                        { ar: 'وَالِدَيْنَا', punct: '.', tr: 'wâlidaynâ', id: 'kedua orang tua kami', type: 'Mudhaf Ilaih' }
                      ]
                    },
                    {
                      id: 'b3-s3',
                      arabic: 'أَبِي مُدَرِّسٌ فِي الْمَدْرَسَةِ، وَلَيْسَ خَادِمًا.',
                      translation: 'Ayahku seorang guru di sekolah, dan bukan seorang pelayan.',
                      audioText: 'أَبِي مُدَرِّسٌ فِي الْمَدْرَسَةِ، وَلَيْسَ خَادِمًا.',
                      words: [
                        { ar: 'أَبِي', tr: 'abî', id: 'ayahku', type: 'Mubtada' },
                        { ar: 'مُدَرِّسٌ', tr: 'mudarrisun', id: 'seorang guru (lk)', type: 'Khabar' },
                        { ar: 'فِي', tr: 'fî', id: 'di / pada', type: 'Harf Jar' },
                        { ar: 'الْمَدْرَسَةِ', punct: '،', tr: 'al-madrasati', id: 'sekolah', type: 'Isim Majrur' },
                        { ar: 'وَلَيْسَ', tr: 'wa-laysa', id: 'dan dia bukan', type: 'Fi’il Madhi Naqis' },
                        { ar: 'خَادِمًا', punct: '.', tr: 'khâdiman', id: 'seorang pelayan (manshub)', type: 'Khabar Laisa' }
                      ]
                    },
                    {
                      id: 'b3-s4',
                      arabic: 'وَأُمِّي رَبَّةُ الْبَيْتِ وَلَيْسَتْ خَادِمَةً.',
                      translation: 'Dan ibuku seorang ibu rumah tangga dan bukan seorang pembantu.',
                      audioText: 'وَأُمِّي رَبَّةُ الْبَيْتِ وَلَيْسَتْ خَادِمَةً.',
                      words: [
                        { ar: 'وَأُمِّي', tr: 'wa-ummî', id: 'dan ibuku', type: 'Mubtada' },
                        { ar: 'رَبَّةُ', tr: 'rabbatu', id: 'pengurus / nyonya', type: 'Mudhaf' },
                        { ar: 'الْبَيْتِ', tr: 'al-bayti', id: 'rumah', type: 'Mudhaf Ilaih' },
                        { ar: 'وَلَيْسَتْ', tr: 'wa-laysat', id: 'dan dia (pr) bukan', type: 'Laisa Muannats' },
                        { ar: 'خَادِمَةً', punct: '.', tr: 'khâdimatan', id: 'seorang pembantu (manshub)', type: 'Khabar Laisa' }
                      ]
                    },
                    {
                      id: 'b3-s5',
                      arabic: 'أَنَا تِلْمِيْذٌ فِي الْمَدْرَسَةِ الْإِبْتِدَائِيَّةِ، وَلَسْتُ تِلْمِيْذًا فِي الْمَدْرَسَةِ الثَّانَوِيَّةِ.',
                      translation: 'Saya seorang murid di MI / SD dan saya bukan seorang murid di SMP / MTs.',
                      audioText: 'أَنَا تِلْمِيْذٌ فِي الْمَدْرَسَةِ الْإِبْتِدَائِيَّةِ، وَلَسْتُ تِلْمِيْذًا فِي الْمَدْرَسَةِ الثَّانَوِيَّةِ.',
                      words: [
                        { ar: 'أَنَا', tr: 'anâ', id: 'saya', type: 'Dhomir Munfashil' },
                        { ar: 'تِلْمِيْذٌ', tr: 'tilmîdzun', id: 'seorang murid', type: 'Khabar' },
                        { ar: 'فِي', tr: 'fî', id: 'di / pada', type: 'Harf Jar' },
                        { ar: 'الْمَدْرَسَةِ', tr: 'al-madrasati', id: 'sekolah', type: 'Isim Majrur' },
                        { ar: 'الْإِبْتِدَائِيَّةِ', punct: '،', tr: 'al-ibtidâ’iyyah', id: 'tingkat dasar (MI/SD)', type: 'Sifat / Na’at' },
                        { ar: 'وَلَسْتُ', tr: 'wa-lastu', id: 'dan saya bukan', type: 'Laisa + Dhomir Ana' },
                        { ar: 'تِلْمِيْذًا', tr: 'tilmîdzan', id: 'murid (manshub fathatain)', type: 'Khabar Laisa' },
                        { ar: 'فِي', tr: 'fî', id: 'di / pada', type: 'Harf Jar' },
                        { ar: 'الْمَدْرَسَةِ', tr: 'al-madrasati', id: 'sekolah', type: 'Isim Majrur' },
                        { ar: 'الثَّانَوِيَّةِ', punct: '.', tr: 'ats-tsânawiyyah', id: 'tingkat menengah (SMP/MTs)', type: 'Sifat / Na’at' }
                      ]
                    },
                    {
                      id: 'b3-s6',
                      arabic: 'وَأُخْتِي الصَّغِيْرَةُ لَيْسَتْ تِلْمِيْذَةً، هِيَ صَغِيْرَةٌ، عُمْرُهَا ثَلَاثُ سَنَوَاتٍ.',
                      translation: 'Dan adik perempuanku bukan seorang murid, dia masih kecil, umurnya baru tiga tahun.',
                      audioText: 'وَأُخْتِي الصَّغِيْرَةُ لَيْسَتْ تِلْمِيْذَةً، هِيَ صَغِيْرَةٌ، عُمْرُهَا ثَلَاثُ سَنَوَاتٍ.',
                      words: [
                        { ar: 'وَأُخْتِي', tr: 'wa-ukhtî', id: 'dan adik/saudari perempuanku', type: 'Mubtada' },
                        { ar: 'الصَّغِيْرَةُ', tr: 'ash-shaghîratu', id: 'yang kecil (adik)', type: 'Na’at / Sifat' },
                        { ar: 'لَيْسَتْ', tr: 'laysat', id: 'dia (pr) bukan', type: 'Laisa Muannats' },
                        { ar: 'تِلْمِيْذَةً', punct: '،', tr: 'tilmîdzatan', id: 'seorang murid pr (manshub)', type: 'Khabar Laisa' },
                        { ar: 'هِيَ', tr: 'hiya', id: 'dia (pr)', type: 'Dhomir Munfashil' },
                        { ar: 'صَغِيْرَةٌ', punct: '،', tr: 'shaghîratun', id: 'masih kecil', type: 'Khabar' },
                        { ar: 'عُمْرُهَا', tr: '‘umruhâ', id: 'umurnya', type: 'Mubtada' },
                        { ar: 'ثَلَاثُ', tr: 'tsalâtsu', id: 'tiga', type: 'Adad' },
                        { ar: 'سَنَوَاتٍ', punct: '.', tr: 'sanawâtin', id: 'tahun', type: 'Ma’dud Jamak Majrur' }
                      ]
                    }
                  ],
                  highlight: 'مُدَرِّسٌ (guru) • رَبَّةُ الْبَيْتِ (ibu rumah tangga) • خَادِمٌ (pelayan) • طَبِيبٌ (dokter)',
                  visual: 'arabic6-laisa',
                  mascotTip: 'Ketuk tiap kalimat untuk mendengar rekaman suara aslinya!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Pelajaran 3 • Kaidah Tashrif لَيْسَ & Aturan Khusus',
                  title: '6 Bentuk لَيْسَ Sesuai Dhomir & Kaidah Khabar Manshub',
                  shortText:
                    'Kata لَيْسَ berubah mengikuti dhomir (kata ganti) subjeknya, dan kata benda/khabar setelahnya dibaca manshub (berharakat fathah / fathatain). Ketuk kata Arab di bawah untuk melihat arti perkata dan mendengar suaranya!',
                  perKataSentences: [
                    {
                      id: 'b3-laisa-1',
                      arabic: 'مُحَمَّدٌ فِي الْفَصْلِ وَلَيْسَ فِي السُّوْقِ.',
                      translation: 'Muhammad di kelas dan bukan di pasar.',
                      audioText: 'مُحَمَّدٌ فِي الْفَصْلِ وَلَيْسَ فِي السُّوْقِ',
                      words: [
                        { ar: 'مُحَمَّدٌ', tr: 'muhammadun', id: 'Muhammad', type: 'Mubtada (Dhomir Huwa)' },
                        { ar: 'فِي', tr: 'fî', id: 'di / di dalam', type: 'Harf Jar' },
                        { ar: 'الْفَصْلِ', tr: 'al-fashli', id: 'kelas', type: 'Isim Majrur' },
                        { ar: 'وَلَيْسَ', tr: 'wa-laysa', id: 'dan dia (lk) bukan', type: 'Laisa + Huwa' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'السُّوْقِ', punct: '.', tr: 'as-sûqi', id: 'pasar', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'b3-laisa-2',
                      arabic: 'فَاطِمَةُ فِي الْمَدْرَسَةِ وَلَيْسَتْ فِي الْمَطْبَخِ.',
                      translation: 'Fatimah di sekolah dan bukan di dapur.',
                      audioText: 'فَاطِمَةُ فِي الْمَدْرَسَةِ وَلَيْسَتْ فِي الْمَطْبَخِ',
                      words: [
                        { ar: 'فَاطِمَةُ', tr: 'fâthimatu', id: 'Fatimah', type: 'Mubtada (Dhomir Hiya)' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'الْمَدْرَسَةِ', tr: 'al-madrasati', id: 'sekolah', type: 'Isim Majrur' },
                        { ar: 'وَلَيْسَتْ', tr: 'wa-laysat', id: 'dan dia (pr) bukan', type: 'Laisa + Hiya' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'الْمَطْبَخِ', punct: '.', tr: 'al-mathbakhi', id: 'dapur', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'b3-laisa-3',
                      arabic: 'أَنْتَ فِي الْمَصْنَعِ وَلَسْتَ فِي الْمَدْرَسَةِ.',
                      translation: 'Kamu (lk) di pabrik dan bukan di sekolah.',
                      audioText: 'أَنْتَ فِي الْمَصْنَعِ وَلَسْتَ فِي الْمَدْرَسَةِ',
                      words: [
                        { ar: 'أَنْتَ', tr: 'anta', id: 'kamu (laki-laki)', type: 'Dhomir Munfashil' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'الْمَصْنَعِ', tr: 'al-mashna‘i', id: 'pabrik', type: 'Isim Majrur' },
                        { ar: 'وَلَسْتَ', tr: 'wa-lasta', id: 'dan kamu (lk) bukan', type: 'Laisa + Anta' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'الْمَدْرَسَةِ', punct: '.', tr: 'al-madrasati', id: 'sekolah', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'b3-laisa-4',
                      arabic: 'أَنْتِ فِي الْمَطْبَخِ وَلَسْتِ فِي الْمَدْرَسَةِ.',
                      translation: 'Kamu (pr) di dapur dan bukan di sekolah.',
                      audioText: 'أَنْتِ فِي الْمَطْبَخِ وَلَسْتِ فِي الْمَدْرَسَةِ',
                      words: [
                        { ar: 'أَنْتِ', tr: 'anti', id: 'kamu (perempuan)', type: 'Dhomir Munfashil' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'الْمَطْبَخِ', tr: 'al-mathbakhi', id: 'dapur', type: 'Isim Majrur' },
                        { ar: 'وَلَسْتِ', tr: 'wa-lasti', id: 'dan kamu (pr) bukan', type: 'Laisa + Anti' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'الْمَدْرَسَةِ', punct: '.', tr: 'al-madrasati', id: 'sekolah', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'b3-laisa-5',
                      arabic: 'أَنَا أَمَامَ الْفَصْلِ وَلَسْتُ فِي الْمَسْجِدِ.',
                      translation: 'Saya di depan kelas dan bukan di masjid.',
                      audioText: 'أَنَا أَمَامَ الْفَصْلِ وَلَسْتُ فِي الْمَسْجِدِ',
                      words: [
                        { ar: 'أَنَا', tr: 'anâ', id: 'saya', type: 'Dhomir Munfashil' },
                        { ar: 'أَمَامَ', tr: 'amâma', id: 'di depan', type: 'Zharaf Makan' },
                        { ar: 'الْفَصْلِ', tr: 'al-fashli', id: 'kelas', type: 'Mudhaf Ilaih' },
                        { ar: 'وَلَسْتُ', tr: 'wa-lastu', id: 'dan saya bukan', type: 'Laisa + Ana' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'الْمَسْجِدِ', punct: '.', tr: 'al-masjidi', id: 'masjid', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'b3-laisa-6',
                      arabic: 'نَحْنُ فِي الْمَدْرَسَةِ وَلَسْنَا فِي الْمَيْدَانِ.',
                      translation: 'Kita di sekolah dan bukan di lapangan.',
                      audioText: 'نَحْنُ فِي الْمَدْرَسَةِ وَلَسْنَا فِي الْمَيْدَانِ',
                      words: [
                        { ar: 'نَحْنُ', tr: 'nahnu', id: 'kita / kami', type: 'Dhomir Munfashil' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'الْمَدْرَسَةِ', tr: 'al-madrasati', id: 'sekolah', type: 'Isim Majrur' },
                        { ar: 'وَلَسْنَا', tr: 'wa-lasnâ', id: 'dan kita bukan', type: 'Laisa + Nahnu' },
                        { ar: 'فِي', tr: 'fî', id: 'di', type: 'Harf Jar' },
                        { ar: 'الْمَيْدَانِ', punct: '.', tr: 'al-maydâni', id: 'lapangan', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'b3-laisa-7',
                      arabic: 'لَيْسَ لِيْ قَلَمٌ.',
                      translation: 'Saya tidak mempunyai pena.',
                      audioText: 'لَيْسَ لِيْ قَلَمٌ',
                      words: [
                        { ar: 'لَيْسَ', tr: 'laysa', id: 'tidak / bukan (tetap لَيْسَ untuk kepunyaan)', type: 'Fi’il Madhi Naqis' },
                        { ar: 'لِيْ', tr: 'lî', id: 'milikku / saya punya', type: 'Jar wa Majrur' },
                        { ar: 'قَلَمٌ', punct: '.', tr: 'qalamun', id: 'pena / pulpen', type: 'Isim Laisa' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Tashrif 6 Dhomir لَيْسَ',
                      lines: [
                        { arabic: 'مُحَمَّدٌ فِي الْفَصْلِ وَلَيْسَ فِي السُّوْقِ', text: 'هُوَ (Dia lk) → لَيْسَ (Muhammad di kelas dan bukan di pasar)' },
                        { arabic: 'فَاطِمَةُ فِي الْمَدْرَسَةِ وَلَيْسَتْ فِي الْمَطْبَخِ', text: 'هِيَ (Dia pr) → لَيْسَتْ (Fatimah di sekolah dan bukan di dapur)' },
                        { arabic: 'أَنْتَ فِي الْمَصْنَعِ وَلَسْتَ فِي الْمَدْرَسَةِ', text: 'أَنْتَ (Kamu lk) → لَسْتَ (Kamu di pabrik dan bukan di sekolah)' },
                        { arabic: 'أَنْتِ فِي الْمَطْبَخِ وَلَسْتِ فِي الْمَدْرَسَةِ', text: 'أَنْتِ (Kamu pr) → لَسْتِ (Kamu di dapur dan bukan di sekolah)' },
                        { arabic: 'أَنَا أَمَامَ الْفَصْلِ وَلَسْتُ فِي الْمَسْجِدِ', text: 'أَنَا (Saya) → لَسْتُ (Saya di depan kelas dan bukan di masjid)' },
                        { arabic: 'نَحْنُ فِي الْمَدْرَسَةِ وَلَسْنَا فِي الْمَيْدَانِ', text: 'نَحْنُ (Kita) → لَسْنَا (Kita di sekolah dan bukan di lapangan)' }
                      ]
                    },
                    {
                      label: 'Contoh Nama Orang & Kata Sifat (Sering Keluar di Ujian)',
                      lines: [
                        { arabic: 'حَسَنٌ لَيْسَ بِمَرِيْضٍ', latin: 'Hasanun laysa bimarîdhin', text: 'Hasan (nama laki-laki → هُوَ) memakai لَيْسَ • بِمَرِيْضٍ = sakit' },
                        { arabic: 'هِنْدٌ لَيْسَتْ فِي الْفَصْلِ', latin: 'Hindun laysat fil-fashli', text: 'Hindun (nama perempuan → هِيَ) memakai لَيْسَتْ' },
                        { arabic: 'أَنْتَ لَسْتَ بِكَسْلَانَ', latin: 'Anta lasta bikaslâna', text: 'أَنْتَ (Kamu lk) memakai لَسْتَ • كَسْلَانُ = malas' },
                        { arabic: 'نَحْنُ لَسْنَا بِمُتَأَخِّرِيْنَ', latin: 'Nahnu lasnâ bimuta’akhkhirîna', text: 'نَحْنُ (Kami) memakai لَسْنَا • مُتَأَخِّرِيْنَ = terlambat' },
                        { arabic: 'فَلَّاحٌ', latin: 'fallâhun', text: 'Petani (beda dengan مُدَرِّسٌ = guru dan خَادِمٌ = pelayan)' }
                      ]
                    },
                    {
                      label: '2 Aturan Penting Khabar & Kepemilikan',
                      lines: [
                        {
                          status: 'correct',
                          arabic: 'وَلَيْسَ خَادِمًا',
                          latin: 'wa laysa khâdiman',
                          text: 'Khabar setelah لَيْسَ wajib fathatain (-an / manshub), BUKAN خَادِمٌ'
                        },
                        {
                          status: 'correct',
                          arabic: 'لَيْسَ لِيْ قَلَمٌ',
                          latin: 'laysa lî qalamun',
                          text: 'Untuk kepunyaan/tempat selalu tetap لَيْسَ (Saya tidak punya pena)'
                        },
                        {
                          status: 'wrong',
                          arabic: 'لَسْتُ لِيْ قَلَمٌ',
                          latin: 'lastu lî qalamun',
                          text: 'Salah! Jangan pakai لَسْتُ di depan لِيْ'
                        }
                      ]
                    }
                  ],
                  highlight: 'Nama lk (حَسَنٌ) → لَيْسَ • Nama pr (هِنْدٌ) → لَيْسَتْ • Kepunyaan selalu لَيْسَ لِيْ قَلَمٌ',
                  visual: 'arabic6-laisa',
                  mascotTip: 'Ingat baik-baik: حَسَنٌ memakai لَيْسَ, هِنْدٌ memakai لَيْسَتْ, dan “Saya tidak punya pena” selalu لَيْسَ لِيْ قَلَمٌ!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Kalimat “Ini foto keluargaku” dalam bahasa Arab yang tepat adalah ...',
                  options: [
                    'هَذَا صُوْرَةُ أُسْرَتِي',
                    'هَذِهِ صُوْرَةُ أُسْرَتِي',
                    'هَذِهِ أَبِي وَأُمِّي',
                    'هَذَا أُسْرَةُ أَبِي'
                  ],
                  correctIndex: 1,
                  explanation: 'Kata صُوْرَةٌ berakhiran ta marbuthah (muannats), jadi kata tunjuknya memakai هَذِهِ: هَذِهِ صُوْرَةُ أُسْرَتِي.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Kata صُوْرَةٌ berarti ...',
                  options: ['Keluarga', 'Foto/gambar', 'Ibu', 'Nenek'],
                  correctIndex: 1,
                  explanation: 'صُوْرَةٌ = foto/gambar (keluarga = أُسْرَةٌ, ibu = أُمٌّ, nenek = جَدَّةٌ).'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Kalimat yang benar untuk “Ayahku seorang guru dan bukan pelayan” adalah ...',
                  options: [
                    'أَبِي مُدَرِّسٌ وَلَيْسَ خَادِمًا',
                    'أَبِي مُدَرِّسًا وَلَسْنَا خَادِمٌ',
                    'أَبِي مُدَرِّسٌ وَلَيْسَتْ خَادِمًا',
                    'أَبِي خَادِمٌ وَلَيْسَتْ مُدَرِّسًا'
                  ],
                  correctIndex: 0,
                  explanation: 'أَبِي (ayahku) = mudzakkar/هُوَ sehingga memakai وَلَيْسَ, khabar pertama marfu’ (مُدَرِّسٌ), dan khabar setelah لَيْسَ manshub fathatain (خَادِمًا).'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Bentuk لَيْسَ yang tepat untuk هِنْدٌ (Hindun) adalah ...',
                  options: ['لَيْسَ', 'لَيْسَتْ', 'لَسْتُ', 'لَسْتَ'],
                  correctIndex: 1,
                  explanation: 'هِنْدٌ adalah nama perempuan (dhomir هِيَ), sehingga bentuk yang tepat adalah لَيْسَتْ.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'حَسَنٌ ..... بِمَرِيْضٍ. Kata yang tepat untuk melengkapi kalimat adalah ...',
                  options: ['لَيْسَ', 'لَيْسَتْ', 'لَسْنَا', 'لَسْتُمْ'],
                  correctIndex: 0,
                  explanation: 'حَسَنٌ adalah nama laki-laki (dhomir هُوَ), sehingga memakai لَيْسَ.'
                },
                {
                  id: 's8',
                  kind: 'choice',
                  prompt: 'نَحْنُ ..... بِمُتَأَخِّرِيْنَ. Bentuk لَيْسَ yang tepat adalah ...',
                  options: ['لَيْسَ', 'لَسْتَ', 'لَسْتُ', 'لَسْنَا'],
                  correctIndex: 3,
                  explanation: 'Dhomir نَحْنُ (kami/kita) selalu berpasangan dengan لَسْنَا.'
                },
                {
                  id: 's9',
                  kind: 'choice',
                  prompt: 'أَنْتَ ..... بِكَسْلَانَ. Kata yang tepat adalah ...',
                  options: ['لَيْسَ', 'لَسْتَ', 'لَسْتِ', 'لَسْتُمْ'],
                  correctIndex: 1,
                  explanation: 'Dhomir أَنْتَ (kamu laki-laki) berpasangan dengan لَسْتَ (fathah di akhir).'
                },
                {
                  id: 's10',
                  kind: 'choice',
                  prompt: 'Kalimat “Saya seorang guru dan saya bukan murid” dalam bahasa Arab adalah ...',
                  options: [
                    'أَنَا تِلْمِيْذٌ وَلَسْتُ مُدَرِّسًا',
                    'أَنَا تِلْمِيْذًا وَلَيْسَ مُدَرِّسٌ',
                    'أَنَا مُدَرِّسٌ وَلَسْتُ تِلْمِيْذًا',
                    'أَنَا تِلْمِيْذٌ وَلَسْتَ مُدَرِّسًا'
                  ],
                  correctIndex: 2,
                  explanation: '“Saya seorang guru” = أَنَا مُدَرِّسٌ, “dan saya bukan murid” = وَلَسْتُ تِلْمِيْذًا (fathatain setelah لَسْتُ).'
                },
                {
                  id: 's11',
                  kind: 'choice',
                  prompt: 'Arti kalimat نَحْنُ فِي الْمَدْرَسَةِ وَلَسْنَا فِي الْمَيْدَانِ adalah ...',
                  options: [
                    'Kami di sekolah dan kami bukan di lapangan.',
                    'Kami di sekolah dan kami bukan di kelas.',
                    'Kami di sekolah dan kami bukan di rumah.',
                    'Kami di kelas dan kami bukan di rumah.'
                  ],
                  correctIndex: 0,
                  explanation: 'الْمَدْرَسَةِ = sekolah dan الْمَيْدَانِ = lapangan, sedangkan وَلَسْنَا = dan kami bukan.'
                },
                {
                  id: 's12',
                  kind: 'choice',
                  prompt: 'Pernyataan kepemilikan “Saya tidak memiliki pena”, bentuk yang sesuai kaidah adalah ...',
                  options: [
                    'لَيْسَ لِيْ قَلَمٌ',
                    'لَسْتُ لِيْ قَلَمًا',
                    'لَيْسَتْ لِيْ قَلَمٌ',
                    'لَسْنَا لِيْ قَلَمًا'
                  ],
                  correctIndex: 0,
                  explanation: 'Untuk menyatakan kepemilikan (لِيْ), bentuknya selalu tetap لَيْسَ (bukan لَسْتُ): لَيْسَ لِيْ قَلَمٌ.'
                },
                {
                  id: 's13',
                  kind: 'match',
                  prompt: 'Pasangkan Dhomir (kata ganti) dengan bentuk لَيْسَ yang tepat!',
                  pairs: [
                    { id: 'ls1', left: 'هِيَ (Dia Pr)', right: 'لَيْسَتْ' },
                    { id: 'ls2', left: 'أَنْتَ (Kamu Lk)', right: 'لَسْتَ' },
                    { id: 'ls3', left: 'أَنَا (Saya)', right: 'لَسْتُ' },
                    { id: 'ls4', left: 'نَحْنُ (Kita)', right: 'لَسْنَا' }
                  ],
                  explanation: 'Luar biasa! Kamu sudah hafal tashrif لَيْسَ.'
                }
              ]
            },
            {
              id: 'k6-ba-l4',
              title: 'Level 4: Latihan Paragraf & Pemantapan SAS (Bagian B & C)',
              subtitle: 'Melengkapi paragraf أُسْرَتِيْ, harakat kalimat, menyusun kata & 6 rumus لَيْسَ',
              xpReward: 70,
              icon: 'crown',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Persiapan Bagian B & C • Paragraf Rumpang & Uraian SAS',
                  title: 'Menguasai Paragraf أُسْرَتِيْ, Harakat & 6 Rumus لَيْسَ',
                  shortText:
                    'Di ujian nanti ada soal melengkapi paragraf foto keluarga serta soal uraian memberi harakat, menerjemahkan, menyusun kata, dan melengkapi tabel 6 dhomir لَيْسَ. Pelajari ringkasan pastinya di bawah!',
                  points: [
                    {
                      label: 'Kunci Paragraf Lengkap أُسْرَتِيْ (Bagian B)',
                      lines: [
                        { text: 'أَبِي مُدَرِّسٌ فِي الْمَدْرَسَةِ، وَلَيْسَ خَادِمًا → Ayahku seorang guru di sekolah, dan bukan pelayan' },
                        { text: 'وَأُمِّي رَبَّةُ الْبَيْتِ وَلَيْسَتْ خَادِمَةً → Dan ibuku ibu rumah tangga dan bukan pembantu' },
                        { text: 'وَأُخْتِي الصَّغِيْرَةُ لَيْسَتْ تِلْمِيْذَةً → Dan adik perempuanku bukan seorang murid perempuan (umurnya 3 tahun)' }
                      ]
                    },
                    {
                      label: 'Kunci Uraian Harakat, Susun Kata & Rumus 6 Dhomir (Bagian C)',
                      lines: [
                        { text: 'Harakat lengkap: أَنَا أَمَامَ الْفَصْلِ وَلَسْتُ فِي الْمَسْجِدِ (Saya di depan kelas dan bukan di masjid)' },
                        { text: 'Terjemah: هَذِهِ صُوْرَةُ أُسْرَتِي، هَذَا أَبِي وَبِجَانِبِهِ أُمِّي = Ini foto keluargaku, ini ayahku dan di sampingnya ibuku' },
                        { text: 'Susunan kata sempurna: أُخْتِي الصَّغِيْرَةُ لَيْسَتْ تِلْمِيْذَةً' },
                        { text: '6 Rumus Laisa: هُوَ لَيْسَ • هِيَ لَيْسَتْ • أَنْتَ لَسْتَ • أَنْتِ لَسْتِ • أَنَا لَسْتُ • نَحْنُ لَسْنَا' }
                      ]
                    }
                  ],
                  highlight: 'مُدَرِّسٌ • خَادِمًا • رَبَّةُ الْبَيْتِ • خَادِمَةً • تِلْمِيْذَةً',
                  visual: 'arabic6-laisa',
                  mascotTip: 'Perhatikan tanda baca harakat akhir: خَادِمًا / خَادِمَةً / تِلْمِيْذَةً berakhiran fathatain (-an) karena jatuh setelah لَيْسَ / لَيْسَتْ!'
                },
                {
                  id: 's2',
                  kind: 'choice',
                  prompt: 'Pilih kalimat yang tepat untuk “Dan Ayahku dan bukan pembantu.” dengan memakai dhomir هُوَ:',
                  options: [
                    'وَأَبِي فَلَّاحٌ وَلَيْسَ خَادِمَةً',
                    'وَأُمِّي رَبَّةُ الْبَيْتِ وَلَيْسَ خَادِمًا',
                    'وَأَبِي مُدَرِّسٌ وَلَيْسَ خَادِمًا',
                    'وَأَبِي خَادِمَةٌ وَلَيْسَتْ رَبَّةَ الْبَيْتِ'
                  ],
                  correctIndex: 2,
                  explanation: 'وَأَبِي menggunakan dhomir هُوَ → وَلَيْسَ, dan kata pelayan/pembantu untuk laki-laki setelah لَيْسَ adalah خَادِمًا: وَأَبِي مُدَرِّسٌ وَلَيْسَ خَادِمًا.'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Lengkapi paragraf: أَبِي ......... فِي الْمَدْرَسَةِ، وَلَيْسَ ......... .',
                  options: [
                    'مُدَرِّسٌ — خَادِمًا',
                    'رَبَّةُ الْبَيْتِ — خَادِمَةً',
                    'خَادِمًا — مُدَرِّسٌ',
                    'تِلْمِيْذَةً — خَادِمًا'
                  ],
                  correctIndex: 0,
                  explanation: 'Bagian pertama diisi profesi ayah di sekolah (مُدَرِّسٌ), dan setelah وَلَيْسَ memakai bentuk manshub: خَادِمًا.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Lengkapi paragraf: وَأُمِّي ......... وَلَيْسَتْ ......... .',
                  options: [
                    'مُدَرِّسٌ — خَادِمًا',
                    'رَبَّةُ الْبَيْتِ — خَادِمَةً',
                    'تِلْمِيْذَةً — رَبَّةُ الْبَيْتِ',
                    'خَادِمَةً — رَبَّةُ الْبَيْتِ'
                  ],
                  correctIndex: 1,
                  explanation: 'Ibu adalah ibu rumah tangga (رَبَّةُ الْبَيْتِ) dan bukan seorang pembantu (وَلَيْسَتْ خَادِمَةً).'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Lengkapi paragraf: وَأُخْتِي الصَّغِيْرَةُ لَيْسَتْ .........، هِيَ صَغِيْرَةٌ عُمْرُهَا ثَلَاثُ سَنَوَاتٍ.',
                  options: ['خَادِمَةً', 'مُدَرِّسٌ', 'تِلْمِيْذَةً', 'رَبَّةُ الْبَيْتِ'],
                  correctIndex: 2,
                  explanation: 'Adik perempuanku yang masih berusia 3 tahun bukan seorang murid perempuan: لَيْسَتْ تِلْمِيْذَةً.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Penulisan harakat yang benar untuk kalimat “أنا أمام الفصل ولست في المسجد” adalah ...',
                  options: [
                    'أَنَا أَمَامَ الْفَصْلِ وَلَسْتُ فِي الْمَسْجِدِ',
                    'أَنَا أَمَامُ الْفَصْلَ وَلَسْتَ فِي الْمَسْجِدَ',
                    'أَنَا أَمَامِ الْفَصْلُ وَلَيْسَ فِي الْمَسْجِدُ',
                    'أَنَا أَمَامَ الْفَصْلُ وَلَسْتِ فِي الْمَسْجِدِ'
                  ],
                  correctIndex: 0,
                  explanation: 'Zharaf أَمَامَ berfathah + الْفَصْلِ berkasrah (mudhaf ilaih), untuk أَنَا memakai وَلَسْتُ, dan setelah فِي berkasrah: فِي الْمَسْجِدِ.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Terjemahan yang benar untuk kalimat هَذِهِ صُوْرَةُ أُسْرَتِي، هَذَا أَبِي وَبِجَانِبِهِ أُمِّي adalah ...',
                  options: [
                    'Ini foto keluargaku, ini ayahku dan di sampingnya ibuku.',
                    'Ini rumah keluargaku, ini ibuku dan di depannya ayahku.',
                    'Ini foto sekolahku, ini guruku dan di sampingnya muridku.',
                    'Ini keluargaku, ayahku seorang guru dan ibuku ibu rumah tangga.'
                  ],
                  correctIndex: 0,
                  explanation: 'هَذِهِ صُوْرَةُ أُسْرَتِي = Ini foto keluargaku; هَذَا أَبِي وَبِجَانِبِهِ أُمِّي = ini ayahku dan di sampingnya ibuku.'
                },
                {
                  id: 's8',
                  kind: 'arrange',
                  prompt: 'Susunlah kata-kata berikut menjadi kalimat sempurna: لَيْسَتْ - تِلْمِيْذَةً - الصَّغِيْرَةُ - أُخْتِي',
                  correctTokens: ['أُخْتِي', 'الصَّغِيْرَةُ', 'لَيْسَتْ', 'تِلْمِيْذَةً'],
                  explanation: 'Susunan yang tepat adalah: أُخْتِي الصَّغِيْرَةُ لَيْسَتْ تِلْمِيْذَةً (Adik perempuanku yang kecil bukan murid perempuan).'
                },
                {
                  id: 's9',
                  kind: 'match',
                  prompt: 'Lengkapi kaidah/rumus لَيْسَ sesuai dengan keempat dhomir berikut!',
                  pairs: [
                    { id: 'c5-1', left: 'أَنْتَ (Kamu Lk)', right: 'لَسْتَ' },
                    { id: 'c5-2', left: 'أَنْتِ (Kamu Pr)', right: 'لَسْتِ' },
                    { id: 'c5-3', left: 'أَنَا (Saya)', right: 'لَسْتُ' },
                    { id: 'c5-4', left: 'نَحْنُ (Kami/Kita)', right: 'لَسْنَا' }
                  ],
                  explanation: 'Sempurna! Kamu siap mengerjakan seluruh soal Pilihan Ganda, Isian, dan Uraian Bahasa Arab Kelas 6.'
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
