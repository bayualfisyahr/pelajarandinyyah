import type { ClassConfig } from '../types/curriculum';

export const kelas5Data: ClassConfig = {
  id: 'kelas5',
  token: 'bilalbinrabah',
  name: 'Kelas 5',
  badge: 'SAS 2026 • Kelas 5',
  description:
    'Jalur belajar interaktif Akidah Akhlak, Sirah (Khulafa’ ar-Rasyidun), Fiqih (Syarat & Rukun Shalat), dan Bahasa Arab.',
  subjects: [
    {
      id: 'akidah-akhlak-5',
      title: 'Akidah Akhlak',
      subtitle: 'Hadits 1, 2, 3, 5, dan 7',
      icon: 'heart',
      color: 'emerald',
      units: [
        {
          id: 'k5-u1-niat-rukun',
          title: 'Unit 1: Pondasi Amal & Rukun Islam',
          subtitle: 'Hadits 1 (Niat Ikhlas) & Hadits 2 (5 Rukun Islam)',
          color: 'emerald',
          lessons: [
            {
              id: 'k5-l1-niat',
              title: 'Level 1: Rahasia Niat Ikhlas',
              subtitle: 'Hadits 1 — Umar bin al-Khaththab',
              xpReward: 40,
              icon: 'star',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Hadits ke-1 • Perawi: Umar bin al-Khaththab',
                  title: 'Niat Ikhlas Syarat Diterimanya Amalan',
                  shortText:
                    'Pondasi setiap amal dalam Islam bermula dari niat yang ikhlas. Sebagaimana diriwayatkan oleh Umar bin al-Khaththab, setiap amalan bergantung pada niatnya dan setiap orang akan mendapatkan balasan/pahala sesuai dengan apa yang ia niatkan. Ketuk "Dengarkan" atau ketuk kata Arab hadits di bawah:',
                  perKataSentences: [
                    {
                      id: 'k5-h1',
                      label: 'Hadits ke-1 • Niat Ikhlas',
                      arabic:
                        'عَنْ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.',
                      audioText:
                        'عَنْ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللهُ عَنْهُ قَالَ سَمِعْتُ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يَقُولُ إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ',
                      translation:
                        'Dari Umar bin al-Khaththab radhiyallahu ‘anhu berkata, "Aku mendengar Rasulullah shallallahu ‘alaihi wa sallam bersabda, \'Setiap amalan itu pasti dilakukan dengan niat, dan setiap orang akan mendapat pahala sesuai dengan apa yang dia niatkan. Barang siapa yang berhijrah kepada Allah dan Rasul-Nya, hijrahnya akan sampai kepada Allah dan Rasul-Nya. Barang siapa yang berhijrah karena dunia yang ingin diraihnya, atau karena wanita yang ingin dinikahinya, hijrahnya akan sampai pada apa yang dia niatkan\'."',
                      footnote: 'HR. al-Bukhari no: 1 dan Abu Daud no: 2201, dan lafadz hadits ini darinya.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'عُمَرَ بْنِ الْخَطَّابِ', tr: '‘Umara bnil-Khaththâbi', id: 'Umar bin al-Khaththab', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُ', tr: 'radhiyallâhu ‘anhu', id: 'semoga Allah meridhainya', type: 'Doa Sahabat' },
                        { ar: 'قَالَ', punct: ':', tr: 'qâla', id: 'berkata', type: 'Fi’il Madhi' },
                        { ar: 'سَمِعْتُ', tr: 'sami‘tu', id: 'aku mendengar', type: 'Fi’il Madhi' },
                        { ar: 'رَسُولَ اللهِ', tr: 'Rasûlallâhi', id: 'Rasulullah (Utusan Allah)', type: 'Idhafah' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'يَقُولُ', punct: ':', tr: 'yaqûlu', id: 'bersabda', type: 'Fi’il Mudhari’' },
                        { ar: 'إِنَّمَا', tr: 'innamâ', id: 'sesungguhnya hanyalah', type: 'Adat Hashr' },
                        { ar: 'الأَعْمَالُ', tr: 'al-a‘mâlu', id: 'segala amalan (ucapan maupun perbuatan)', type: 'Kosakata Hadits' },
                        { ar: 'بِالنِّيَّاتِ', punct: '،', tr: 'bin-niyyâti', id: 'bergantung pada niatnya (maksud hati)', type: 'Kosakata Hadits' },
                        { ar: 'وَإِنَّمَا', tr: 'wa innamâ', id: 'dan sesungguhnya hanyalah', type: 'Adat Hashr' },
                        { ar: 'لِكُلِّ', tr: 'likulli', id: 'bagi setiap', type: 'Jar wa Majrur' },
                        { ar: 'امْرِئٍ', tr: 'imri’in', id: 'seseorang', type: 'Isim' },
                        { ar: 'مَا', tr: 'mâ', id: 'apa yang', type: 'Isim Maushul' },
                        { ar: 'نَوَى', punct: '،', tr: 'nawâ', id: 'dia niatkan', type: 'Fi’il Madhi' },
                        { ar: 'فَمَنْ', tr: 'faman', id: 'maka barang siapa', type: 'Isim Syarth' },
                        { ar: 'كَانَتْ', tr: 'kânat', id: 'adalah', type: 'Fi’il Naqish' },
                        { ar: 'هِجْرَتُهُ', tr: 'hijratuhu', id: 'hijrahnya (pindah dari negeri syirik ke negeri Islam)', type: 'Kosakata Hadits' },
                        { ar: 'إِلَى اللهِ وَرَسُولِهِ', tr: 'ilallâhi wa rasûlihi', id: 'kepada Allah dan Rasul-Nya', type: 'Frasa Hadits' },
                        { ar: 'فَهِجْرَتُهُ', tr: 'fahijratuhu', id: 'maka hijrahnya (sampai)', type: 'Isim' },
                        { ar: 'إِلَى اللهِ وَرَسُولِهِ', punct: '،', tr: 'ilallâhi wa rasûlihi', id: 'kepada Allah dan Rasul-Nya', type: 'Frasa Hadits' },
                        { ar: 'وَمَنْ', tr: 'wa man', id: 'dan barang siapa', type: 'Isim Syarth' },
                        { ar: 'كَانَتْ هِجْرَتُهُ', tr: 'kânat hijratuhu', id: 'hijrahnya adalah', type: 'Frasa Hadits' },
                        { ar: 'لِدُنْيَا', tr: 'lidunyâ', id: 'karena dunia', type: 'Jar wa Majrur' },
                        { ar: 'يُصِيبُهَا', tr: 'yushîbuhâ', id: 'yang ingin diraihnya', type: 'Fi’il Mudhari’' },
                        { ar: 'أَوِ', tr: 'awi', id: 'atau', type: 'Harf ‘Athaf' },
                        { ar: 'امْرَأَةٍ', tr: 'imra’atin', id: 'seorang wanita', type: 'Isim' },
                        { ar: 'يَنْكِحُهَا', tr: 'yankihuhâ', id: 'yang ingin dinikahinya', type: 'Fi’il Mudhari’' },
                        { ar: 'فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ', punct: '.', tr: 'fahijratuhu ilâ mâ hâjara ilayhi', id: 'maka hijrahnya hanya sampai pada apa yang dia niatkan', type: 'Frasa Hadits' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Al-A’mal (الأَعْمَالُ)',
                      text: 'Segala sesuatu yang bersumber dari seseorang, baik berupa ucapan maupun perbuatan.'
                    },
                    {
                      label: 'An-Niyyat',
                      text: 'Maksud atau tujuan hati. Niat ikhlas adalah syarat diterimanya amalan di sisi Allah dan dilakukan sebelum mengerjakan suatu perbuatan.'
                    },
                    {
                      label: 'Benar & Rusaknya Amal',
                      text: 'Apabila niatnya benar (ikhlas karena Allah), maka amalannya akan benar. Apabila niatnya rusak, maka amalannya pun akan rusak.'
                    }
                  ],
                  highlight: 'Lafal: إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ • Niat selalu diletakkan di hati sebelum beramal!',
                  visual: 'niat-house',
                  mascotTip: 'Ingat perawi Hadits ke-1 adalah Umar bin al-Khaththab, dan niat dilakukan sebelum berbuat!'
                },
                {
                  id: 's2',
                  kind: 'choice',
                  prompt: 'Siapakah sahabat yang meriwayatkan Hadits ke-1 tentang niat?',
                  options: [
                    'Abu Hurairah',
                    'Umar bin al-Khaththab',
                    'Abdullah bin Umar',
                    'Anas bin Malik'
                  ],
                  correctIndex: 1,
                  explanation: 'Betul! Hadits tentang niat diriwayatkan oleh Umar bin al-Khaththab.'
                },
                {
                  id: 's3',
                  kind: 'arrange',
                  prompt: 'Susun arti istilah "Al-A’mal" (الأَعْمَالُ) dengan menyusun kepingan kata ini:',
                  correctTokens: ['Segala', 'ucapan', 'maupun', 'perbuatan'],
                  acceptedOrders: [
                    ['Segala', 'ucapan', 'maupun', 'perbuatan'],
                    ['Segala', 'perbuatan', 'maupun', 'ucapan']
                  ],
                  extraTokens: ['mimpi', 'harta'],
                  explanation: 'Al-A’mal bermakna segala sesuatu yang bersumber dari seseorang, baik ucapan maupun perbuatan.'
                },
                {
                  id: 's4',
                  kind: 'teach',
                  badge: 'Hadits ke-1 • Makna Al-Hijrah',
                  title: 'Apa Itu Al-Hijrah & Balasan Sesuai Niat?',
                  shortText:
                    'Dalam hadits ke-1 juga dibahas tentang hijrah. Berhijrah karena Allah termasuk amalan yang paling utama, sedangkan hijrah karena tujuan dunia hanya mendapatkan dunia itu saja.',
                  points: [
                    {
                      label: 'Makna Al-Hijrah',
                      text: 'Berpindah dari negeri kesyirikan menuju negeri Islam.'
                    },
                    {
                      label: 'Hijrah Karena Allah & Rasul-Nya',
                      text: 'Termasuk amalan yang paling utama dan mendapat pahala di sisi Allah Ta’ala.'
                    },
                    {
                      label: 'Hijrah Karena Dunia',
                      text: 'Barang siapa yang berhijrah hanya karena dunia atau wanita yang ingin dinikahinya, maka ia hanya mendapatkan apa yang ia niatkan.'
                    }
                  ],
                  highlight: 'Hijrah karena dunia → hanya dapat dunia yang diniatkan',
                  visual: 'niat-house',
                  mascotTip: 'Amal apa pun—termasuk belajar dan kerja bakti—harus diniatkan ikhlas karena Allah!'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Seseorang ikut kerja bakti hanya supaya dipuji teman-temannya, bukan karena Allah. Bagaimana status amalannya?',
                  options: [
                    'Tetap mendapat pahala penuh di sisi Allah',
                    'Amalannya rusak karena niatnya tidak ikhlas',
                    'Otomatis berubah menjadi sedekah',
                    'Tidak perlu niat saat bekerja bakti'
                  ],
                  correctIndex: 1,
                  explanation: 'Benar atau rusaknya amalan bergantung pada benar atau rusaknya niat.'
                },
                {
                  id: 's6',
                  kind: 'match',
                  prompt: 'Pasangkan istilah dalam Hadits ke-1 tentang niat dengan maknanya!',
                  pairs: [
                    { id: 'nt1', left: 'Al-A’mal (الأَعْمَالُ)', right: 'Segala ucapan maupun perbuatan' },
                    { id: 'nt2', left: 'An-Niyyat', right: 'Maksud atau tujuan hati sebelum beramal' },
                    { id: 'nt3', left: 'Al-Hijrah', right: 'Berpindah dari negeri kesyirikan ke negeri Islam' },
                    { id: 'nt4', left: 'Niat rusak', right: 'Membuat amalan ikut rusak' }
                  ],
                  explanation: 'Hebat! Kamu sudah menguasai seluruh istilah penting pada Hadits ke-1.'
                }
              ]
            },
            {
              id: 'k5-l2-rukun',
              title: 'Level 2: Bangun 5 Tiang Islam',
              subtitle: 'Hadits 2 — Abdullah bin Umar',
              xpReward: 50,
              icon: 'shield',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Hadits ke-2 • Perawi: Abdullah bin Umar',
                  title: 'Islam Dibangun di Atas Lima Rukun',
                  shortText:
                    'Keimanan dan niat ditegakkan di atas lima rukun Islam yang diriwayatkan oleh Abdullah bin Umar. Lima rukun Islam diumpamakan seperti pondasi dan tiang penyangga sebuah rumah. Dengarkan lafaz hadits dan ketuk kata Arabnya untuk melihat arti:',
                  perKataSentences: [
                    {
                      id: 'k5-h2',
                      label: 'Hadits ke-2 • 5 Rukun Islam',
                      arabic:
                        'عَنْ عَبْدِ اللهِ بْنِ عُمَرَ رَضِيَ اللهُ عَنْهُمَا قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَصَوْمِ رَمَضَانَ، وَحَجِّ الْبَيْتِ.',
                      audioText:
                        'عَنْ عَبْدِ اللهِ بْنِ عُمَرَ رَضِيَ اللهُ عَنْهُمَا قَالَ قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللهِ وَإِقَامِ الصَّلَاةِ وَإِيتَاءِ الزَّكَاةِ وَصَوْمِ رَمَضَانَ وَحَجِّ الْبَيْتِ',
                      translation:
                        'Dari Abdullah bin Umar radhiyallahu ‘anhuma, "Rasulullah shallallahu ‘alaihi wa sallam bersabda, \'Islam dibangun di atas 5 rukun, yaitu persaksian bahwa tidak ada Ilah yang berhak diibadahi kecuali Allah dan Muhammad adalah hamba dan utusan-Nya, mendirikan shalat, menunaikan zakat, puasa di bulan Ramadhan, dan haji ke Baitullah (Mekah)\'."',
                      footnote:
                        'HR. al-Bukhari no. 8, Muslim no. 21, at-Tirmidzi no. 2609 dan lafadz hadits ini darinya.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'عَبْدِ اللهِ بْنِ عُمَرَ', tr: '‘Abdillâhi bni ‘Umara', id: 'Abdullah bin Umar', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُمَا', tr: 'radhiyallâhu ‘anhumâ', id: 'semoga Allah meridhai keduanya', type: 'Doa Sahabat' },
                        { ar: 'قَالَ', punct: ':', tr: 'qâla', id: 'berkata', type: 'Fi’il Madhi' },
                        { ar: 'قَالَ رَسُولُ اللهِ', tr: 'qâla Rasûlullâhi', id: 'Rasulullah bersabda', type: 'Sanad Hadits' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', punct: ':', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'بُنِيَ', tr: 'buniya', id: 'dibangun', type: 'Fi’il Majhul' },
                        { ar: 'الإِسْلَامُ', tr: 'al-islâmu', id: 'Islam', type: 'Isim' },
                        { ar: 'عَلَى', tr: '‘alâ', id: 'di atas', type: 'Harf Jar' },
                        { ar: 'خَمْسٍ', punct: ':', tr: 'khamsin', id: 'lima (rukun)', type: 'Kosakata Hadits' },
                        { ar: 'شَهَادَةِ', tr: 'syahâdati', id: 'persaksian (syahadat)', type: 'Mashdar' },
                        { ar: 'أَنْ لَا إِلَهَ إِلَّا اللهُ', tr: 'an lâ ilâha illallâhu', id: 'bahwa tidak ada Ilah yang berhak diibadahi kecuali Allah', type: 'Kalimat Tauhid' },
                        { ar: 'وَأَنَّ مُحَمَّدًا رَسُولُ اللهِ', punct: '،', tr: 'wa anna Muhammadan Rasûlullâhi', id: 'dan bahwa Muhammad adalah utusan Allah', type: 'Kalimat Syahadat' },
                        { ar: 'وَإِقَامِ', tr: 'wa iqâmi', id: 'dan mendirikan (dengan tata cara yang benar)', type: 'Kosakata Hadits' },
                        { ar: 'الصَّلَاةِ', punct: '،', tr: 'ash-shalâti', id: 'shalat', type: 'Isim' },
                        { ar: 'وَإِيتَاءِ', tr: 'wa îtâ’i', id: 'dan menunaikan / memberikan', type: 'Kosakata Hadits' },
                        { ar: 'الزَّكَاةِ', punct: '،', tr: 'az-zakâti', id: 'zakat (kepada yang berhak menerimanya)', type: 'Isim' },
                        { ar: 'وَصَوْمِ', tr: 'wa shawmi', id: 'dan puasa di bulan', type: 'Mashdar' },
                        { ar: 'رَمَضَانَ', punct: '،', tr: 'Ramadhâna', id: 'Ramadhan', type: 'Isim' },
                        { ar: 'وَحَجِّ', tr: 'wa hajji', id: 'dan haji ke', type: 'Mashdar' },
                        { ar: 'الْبَيْتِ', punct: '.', tr: 'al-bayti', id: 'Baitullah (Mekah)', type: 'Isim' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Urutan 5 Rukun Islam',
                      text: '(1) Bersyahadat, (2) Mendirikan shalat, (3) Menunaikan zakat, (4) Berpuasa di bulan Ramadhan, (5) Berhaji ke Baitullah bagi yang mampu.'
                    },
                    {
                      label: '1. Syahadat',
                      text: 'Rukun paling asas yang menandakan keislaman seseorang serta menuntut pengamalan tauhid.'
                    }
                  ],
                  highlight: 'Urutan: Syahadat → Shalat → Zakat → Puasa Ramadhan → Haji',
                  visual: 'rukun-pillars',
                  mascotTip: 'Tanpa pondasi Syahadat dan tiang penyangganya, rumah keislaman tidak akan berdiri kokoh!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Hadits ke-2 • Rincian Tiap Rukun Islam',
                  title: 'Fungsi & Syarat Shalat, Zakat, Puasa, Haji',
                  shortText:
                    'Setiap rukun Islam memiliki peran penting dalam menjaga jiwa, harta, dan ketaatan seorang muslim kepada Allah Ta’ala.',
                  points: [
                    {
                      label: '2. Shalat',
                      text: 'Ibadah amaliyah terpenting yang berfungsi menyucikan jiwa dan wajib dikerjakan sesuai rukun dan kewajibannya.'
                    },
                    {
                      label: '3. Zakat (8 Golongan)',
                      text: 'Berfungsi menyucikan harta serta membantu 8 golongan penerima zakat (QS. at-Taubah: 60): fakir, miskin, pengurus zakat (amil), mualaf, membebaskan budak, orang berhutang, fi sabilillah, dan ibnu sabil.'
                    },
                    {
                      label: '4. Puasa Ramadhan',
                      text: 'Wajib dikerjakan oleh setiap muslim yang sudah baligh, berakal, dan mampu.'
                    },
                    {
                      label: '5. Haji ke Baitullah',
                      text: 'Wajib dilaksanakan sekali seumur hidup bagi muslim yang mampu.'
                    }
                  ],
                  highlight: 'Zakat untuk 8 golongan (QS. at-Taubah: 60) • Haji wajib sekali seumur hidup',
                  visual: 'rukun-pillars',
                  mascotTip: 'Pahami fungsi dan syarat masing-masing rukun sebelum mengerjakan tantangan!'
                },
                {
                  id: 's3',
                  kind: 'arrange',
                  prompt: 'Susun urutan 5 Rukun Islam dari yang pertama hingga kelima!',
                  correctTokens: ['Syahadat', 'Shalat', 'Zakat', 'Puasa Ramadhan', 'Haji'],
                  extraTokens: ['Sedekah'],
                  explanation: 'Urutan Rukun Islam: Syahadat, Shalat, Zakat, Puasa Ramadhan, dan Haji bagi yang mampu.'
                },
                {
                  id: 's4',
                  kind: 'match',
                  prompt: 'Pasangkan Rukun Islam dengan fungsi dan syaratnya!',
                  pairs: [
                    { id: 'm1', left: 'Syahadat', right: 'Rukun paling asas (tauhid)' },
                    { id: 'm2', left: 'Shalat', right: 'Menyucikan jiwa' },
                    { id: 'm3', left: 'Zakat', right: 'Menyucikan harta (8 golongan)' },
                    { id: 'm4', left: 'Puasa Ramadhan', right: 'Wajib bagi baligh, berakal, mampu' }
                  ],
                  explanation: 'Mantap! Kamu paham peran setiap Rukun Islam.'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Berapa golongan yang berhak menerima zakat menurut QS. at-Taubah ayat 60?',
                  options: ['5 golongan', '6 golongan', '8 golongan', '10 golongan'],
                  correctIndex: 2,
                  explanation: 'Ada 8 golongan: fakir, miskin, pengurus zakat (amil), mualaf, membebaskan budak, orang berhutang, fi sabilillah, dan ibnu sabil.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Ibadah haji ke Baitullah hukumnya wajib dilaksanakan .... bagi yang mampu.',
                  options: ['Setiap tahun', 'Dua kali seumur hidup', 'Sekali seumur hidup', 'Setiap bulan Ramadhan'],
                  correctIndex: 2,
                  explanation: 'Haji wajib dilaksanakan sekali seumur hidup bagi muslim yang mampu.'
                }
              ]
            }
          ]
        },
        {
          id: 'k5-u2-adab',
          title: 'Unit 2: Adab Mulia & Menjaga Diri',
          subtitle: 'Hadits 3 (Adab), Hadits 5 (Keutamaan) & Hadits 7 (Takatsuran)',
          color: 'sky',
          lessons: [
            {
              id: 'k5-l3-adab',
              title: 'Level 3: Tetangga, Tamu & Lisan',
              subtitle: 'Hadits 3 & 5 — Abu Hurairah & Abdullah bin Amr',
              xpReward: 50,
              icon: 'book',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Hadits ke-3 • Perawi: Abu Hurairah',
                  title: 'Adab-Adab Islam: Tetangga, Tamu & Lisan',
                  shortText:
                    'Kesempurnaan iman kepada Allah dan hari akhir diwujudkan melalui adab-adab Islam dalam kehidupan bermasyarakat sebagaimana diriwayatkan oleh Abu Hurairah. Dengarkan lafaz haditsnya:',
                  perKataSentences: [
                    {
                      id: 'k5-h3',
                      label: 'Hadits ke-3 • Adab-Adab Islam',
                      arabic:
                        'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ أَنَّ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: «مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الآخِرِ فَلَا يُؤْذِ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ»',
                      audioText:
                        'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ أَنَّ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الآخِرِ فَلَا يُؤْذِ جَارَهُ وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
                      translation:
                        'Dari Abu Hurairah radhiyallahu ‘anhu, sungguh Rasulullah shallallahu ‘alaihi wa sallam bersabda, "Barang siapa beriman kepada Allah dan hari akhir, janganlah dia mengganggu tetangganya. Barang siapa beriman kepada Allah dan hari akhir, hendaklah dia memuliakan tamunya. Barang siapa beriman kepada Allah dan hari akhir, hendaklah dia bertutur kata yang baik atau diam."',
                      footnote: 'HR. al-Bukhari no. 6018 dan Muslim 1/78 no. 47.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'أَبِي هُرَيْرَةَ', tr: 'Abî Hurayrata', id: 'Abu Hurairah (Abdurrahman bin Shakhr ad-Dausi)', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُ', tr: 'radhiyallâhu ‘anhu', id: 'semoga Allah meridhainya', type: 'Doa Sahabat' },
                        { ar: 'أَنَّ رَسُولَ اللهِ', tr: 'anna Rasûlallâhi', id: 'sungguh Rasulullah', type: 'Sanad Hadits' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'قَالَ', punct: ': «', tr: 'qâla', id: 'bersabda', type: 'Fi’il Madhi' },
                        { ar: 'مَنْ كَانَ', tr: 'man kâna', id: 'barang siapa yang', type: 'Frasa Hadits' },
                        { ar: 'يُؤْمِنُ', tr: 'yu’minu', id: 'beriman', type: 'Fi’il Mudhari’' },
                        { ar: 'بِاللهِ', tr: 'billâhi', id: 'kepada Allah', type: 'Jar wa Majrur' },
                        { ar: 'وَالْيَوْمِ الآخِرِ', tr: 'wal-yawmil-âkhiri', id: 'dan hari akhir', type: 'Frasa Hadits' },
                        { ar: 'فَلَا', tr: 'falâ', id: 'janganlah', type: 'Lam Nahiyah' },
                        { ar: 'يُؤْذِ', tr: 'yu’dzi', id: 'dia mengganggu', type: 'Fi’il Mudhari’' },
                        { ar: 'جَارَهُ', punct: '،', tr: 'jârahu', id: 'tetangganya', type: 'Isim' },
                        { ar: 'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الآخِرِ', tr: 'wa man kâna yu’minu billâhi wal-yawmil-âkhiri', id: 'dan barang siapa beriman kepada Allah dan hari akhir', type: 'Frasa Hadits' },
                        { ar: 'فَلْيُكْرِمْ', tr: 'falyukrim', id: 'hendaklah dia memuliakan', type: 'Fi’il Amr' },
                        { ar: 'ضَيْفَهُ', punct: '،', tr: 'dhayfahu', id: 'tamunya', type: 'Isim' },
                        { ar: 'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الآخِرِ', tr: 'wa man kâna yu’minu billâhi wal-yawmil-âkhiri', id: 'dan barang siapa beriman kepada Allah dan hari akhir', type: 'Frasa Hadits' },
                        { ar: 'فَلْيَقُلْ', tr: 'falyaqul', id: 'hendaklah dia bertutur kata', type: 'Fi’il Amr' },
                        { ar: 'خَيْرًا', tr: 'khayran', id: 'yang baik', type: 'Isim' },
                        { ar: 'أَوْ', tr: 'aw', id: 'atau', type: 'Harf ‘Athaf' },
                        { ar: 'لِيَصْمُتْ', punct: '»', tr: 'liyashmut', id: 'hendaklah dia diam', type: 'Fi’il Amr' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Hak Tetangga',
                      text: 'Wajib diperlakukan dengan baik dan tidak diganggu melalui ucapan maupun perbuatan, termasuk jika tetangga tersebut orang kafir (non-muslim).'
                    },
                    {
                      label: 'Hak Tamu',
                      text: 'Memuliakan tamu meliputi ucapan (sambutan kalimat yang baik) dan perbuatan (menghidangkan makanan atau minuman sebagai suguhan).'
                    },
                    {
                      label: 'Menjaga Lisan',
                      text: 'Wajib bertutur kata yang baik atau diam (فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ), dan menghindari ucapan jelek.'
                    }
                  ],
                  highlight: 'Iman kepada Allah & Hari Akhir = jaga tetangga, muliakan tamu, jaga lisan',
                  visual: 'neighbor-map',
                  mascotTip: 'Tetangga non-muslim pun tetap punya hak untuk diperlakukan baik dan tidak diganggu!'
                },
                {
                  id: 's2',
                  kind: 'choice',
                  prompt: 'Tetangga di sebelah rumahmu berbeda agama (non-muslim). Bagaimana sikap kita menurut Hadits ke-3?',
                  options: [
                    'Boleh diganggu karena berbeda agama',
                    'Wajib diperlakukan baik dan tidak diganggu ucapan maupun perbuatan',
                    'Tidak usah disapa sama sekali',
                    'Hanya dibantu jika ia kaya'
                  ],
                  correctIndex: 1,
                  explanation: 'Hak tetangga berlaku untuk semua tetangga, baik muslim maupun kafir!'
                },
                {
                  id: 's3',
                  kind: 'teach',
                  badge: 'Hadits ke-5 • Perawi: Abdullah bin ‘Amr bin al-‘Ash',
                  title: '2 Amalan Terbaik dalam Islam',
                  shortText:
                    'Semangat menumbuhkan rasa cinta dan persaudaraan sesama muslim tampak dalam dua keutamaan Islam yang diriwayatkan oleh Abdullah bin ‘Amr bin al-‘Ash. Dengarkan lafaz hadits dan arti perkatanya:',
                  perKataSentences: [
                    {
                      id: 'k5-h5',
                      label: 'Hadits ke-5 • Amalan Paling Baik',
                      arabic:
                        'عَنْ عَبْدِ اللهِ بْنِ عَمْرٍو رَضِيَ اللهُ عَنْهُمَا، أَنَّ رَجُلًا سَأَلَ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: أَيُّ الإِسْلَامِ خَيْرٌ؟ قَالَ: «تُطْعِمُ الطَّعَامَ، وَتَقْرَأُ السَّلَامَ عَلَى مَنْ عَرَفْتَ وَمَنْ لَمْ تَعْرِفْ»',
                      audioText:
                        'عَنْ عَبْدِ اللهِ بْنِ عَمْرٍو رَضِيَ اللهُ عَنْهُمَا أَنَّ رَجُلًا سَأَلَ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَيُّ الإِسْلَامِ خَيْرٌ قَالَ تُطْعِمُ الطَّعَامَ وَتَقْرَأُ السَّلَامَ عَلَى مَنْ عَرَفْتَ وَمَنْ لَمْ تَعْرِفْ',
                      translation:
                        'Dari Abdullah bin ‘Amr bin al-‘Ash radhiyallahu ‘anhuma, seseorang bertanya kepada Rasulullah shallallahu ‘alaihi wa sallam, "Perbuatan apa yang tergolong paling baik dalam Islam?" Beliau bersabda, "Engkau memberi makan orang lain dan mengucapkan salam kepada orang yang engkau kenal maupun yang tidak engkau kenal."',
                      footnote: 'HR. al-Bukhari 1/9 no. 12 dan Muslim 1/65 no. 63.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'عَبْدِ اللهِ بْنِ عَمْرٍو', tr: '‘Abdillâhi bni ‘Amrin', id: 'Abdullah bin ‘Amr bin al-‘Ash', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُمَا', punct: '،', tr: 'radhiyallâhu ‘anhumâ', id: 'semoga Allah meridhai keduanya', type: 'Doa Sahabat' },
                        { ar: 'أَنَّ', tr: 'anna', id: 'bahwasanya', type: 'Harf Taukid' },
                        { ar: 'رَجُلًا', tr: 'rajulan', id: 'seseorang', type: 'Isim' },
                        { ar: 'سَأَلَ', tr: 'sa’ala', id: 'bertanya kepada', type: 'Fi’il Madhi' },
                        { ar: 'رَسُولَ اللهِ', tr: 'Rasûlallâhi', id: 'Rasulullah', type: 'Idhafah' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', punct: ':', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'أَيُّ', tr: 'ayyu', id: 'amalan apa (dalam)', type: 'Kata Tanya' },
                        { ar: 'الإِسْلَامِ', tr: 'al-islâmi', id: 'Islam', type: 'Isim' },
                        { ar: 'خَيْرٌ', punct: '؟', tr: 'khayrun', id: 'yang tergolong paling utama / baik', type: 'Kosakata Hadits' },
                        { ar: 'قَالَ', punct: ': «', tr: 'qâla', id: 'beliau bersabda', type: 'Fi’il Madhi' },
                        { ar: 'تُطْعِمُ', tr: 'tuth‘imu', id: 'engkau memberi makan', type: 'Fi’il Mudhari’' },
                        { ar: 'الطَّعَامَ', punct: '،', tr: 'ath-tha‘âma', id: 'makanan (kepada orang lain)', type: 'Isim' },
                        { ar: 'وَتَقْرَأُ', tr: 'wa taqra’u', id: 'dan engkau mengucapkan', type: 'Fi’il Mudhari’' },
                        { ar: 'السَّلَامَ', tr: 'as-salâma', id: 'salam (Assalaamu’alaikum)', type: 'Kosakata Hadits' },
                        { ar: 'عَلَى', tr: '‘alâ', id: 'kepada', type: 'Harf Jar' },
                        { ar: 'مَنْ عَرَفْتَ', tr: 'man ‘arafta', id: 'orang yang engkau kenal', type: 'Frasa Hadits' },
                        { ar: 'وَمَنْ لَمْ تَعْرِفْ', punct: '»', tr: 'wa man lam ta‘rif', id: 'maupun yang tidak engkau kenal', type: 'Frasa Hadits' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: '1. Memberi Makan',
                      text: 'Memberi makan atau sedekah kepada orang lain (terutama fakir dan miskin) menumbuhkan sikap tolong-menolong dan rasa saling mencintai.'
                    },
                    {
                      label: '2. Menyebarkan Salam',
                      text: 'Mengucapkan salam kepada orang yang dikenal maupun yang tidak dikenal, baik di pasar, jalan, rumah, kelas, maupun saat masuk dan keluar majelis.'
                    },
                    {
                      label: 'Lafal Salam',
                      text: 'Salam paling sempurna adalah Assalaamu’alaikum warahmatullahi wabarakaatuh, sedangkan Assalaamu’alaikum saja sudah mencukupi.'
                    }
                  ],
                  highlight: 'Salam paling sempurna: السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ (Assalaamu’alaikum warahmatullahi wabarakaatuh)',
                  visual: 'neighbor-map',
                  mascotTip: 'Sebarkan salam ke orang yang kamu kenal maupun yang belum kamu kenal!'
                },
                {
                  id: 's4',
                  kind: 'arrange',
                  prompt: 'Susun lafal ucapan salam yang paling sempurna!',
                  correctTokens: ['Assalaamu’alaikum', 'warahmatullahi', 'wabarakaatuh'],
                  extraTokens: ['ta’ala'],
                  explanation: 'Lafal salam paling sempurna adalah Assalaamu’alaikum warahmatullahi wabarakaatuh.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Cocokkan adab dengan tindakannya yang tepat!',
                  pairs: [
                    { id: 'a1', left: 'Hak Tamu (Ucapan)', right: 'Sambutan kalimat yang baik' },
                    { id: 'a2', left: 'Hak Tamu (Perbuatan)', right: 'Menghidangkan makanan/minuman' },
                    { id: 'a3', left: 'Menjaga Lisan', right: 'Berkata baik atau diam' },
                    { id: 'a4', left: 'Memberi Makan', right: 'Utamanya kepada fakir & miskin' }
                  ],
                  explanation: 'Luar biasa! Kamu sudah menguasai adab bertetangga, bertamu, dan menjaga lisan.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Bagaimanakah cara memuliakan tamu menurut kandungan Hadits ke-3?',
                  options: [
                    'Dengan ucapan (sambutan kalimat yang baik) dan perbuatan (menghidangkan makanan atau minuman)',
                    'Cukup dengan diam tanpa menyapa agar tidak mengganggu',
                    'Meminta tamu membawa makanan sendiri',
                    'Hanya menyambut tamu yang sudah akrab'
                  ],
                  correctIndex: 0,
                  explanation: 'Memuliakan tamu meliputi ucapan (sambutan kalimat yang baik) dan perbuatan (menghidangkan makanan atau minuman).'
                }
              ]
            },
            {
              id: 'k5-l4-qanaah',
              title: 'Level 4: Jauhi Meminta-Minta!',
              subtitle: 'Hadits 7 — Abu Hurairah (Bos Tantangan Unit 2)',
              xpReward: 60,
              icon: 'crown',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Hadits ke-7 • Perawi: Abu Hurairah',
                  title: 'Larangan Meminta-Minta Tanpa Kebutuhan',
                  shortText:
                    'Seorang muslim diajarkan menjaga kehormatan diri. Dalam hadits riwayat Abu Hurairah, orang yang meminta-minta harta orang lain hanya untuk memperbanyak harta (takatsuran) diumpamakan seperti meminta bara api dari neraka. Dengarkan lafaz haditsnya:',
                  perKataSentences: [
                    {
                      id: 'k5-h7',
                      label: 'Hadits ke-7 • Larangan Meminta-Minta',
                      arabic:
                        'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: «مَنْ سَأَلَ النَّاسَ أَمْوَالَهُمْ تَكَثُّرًا، فَإِنَّمَا يَسْأَلُ جَمْرًا فَلْيَسْتَقِلَّ أَوْ لِيَسْتَكْثِرْ»',
                      audioText:
                        'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ مَنْ سَأَلَ النَّاسَ أَمْوَالَهُمْ تَكَثُّرًا فَإِنَّمَا يَسْأَلُ جَمْرًا فَلْيَسْتَقِلَّ أَوْ لِيَسْتَكْثِرْ',
                      translation:
                        'Dari Abu Hurairah radhiyallahu ‘anhu, "Rasulullah shallallahu ‘alaihi wa sallam bersabda, \'Barang siapa yang meminta harta orang lain hanya untuk memperbanyak hartanya, sungguh dia hanyalah meminta bara api dari neraka. Oleh karena itu, silakan ia meminta sedikit atau banyak\'."',
                      footnote: 'HR. Muslim 2/720 no. 105.',
                      words: [
                        { ar: 'عَنْ', tr: '‘an', id: 'dari', type: 'Harf Jar' },
                        { ar: 'أَبِي هُرَيْرَةَ', tr: 'Abî Hurayrata', id: 'Abu Hurairah', type: 'Perawi Hadits' },
                        { ar: 'رَضِيَ اللهُ عَنْهُ', tr: 'radhiyallâhu ‘anhu', id: 'semoga Allah meridhainya', type: 'Doa Sahabat' },
                        { ar: 'قَالَ', punct: ':', tr: 'qâla', id: 'berkata', type: 'Fi’il Madhi' },
                        { ar: 'قَالَ رَسُولُ اللهِ', tr: 'qâla Rasûlullâhi', id: 'Rasulullah bersabda', type: 'Sanad Hadits' },
                        { ar: 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', punct: ': «', tr: 'shallallâhu ‘alayhi wa sallam', id: 'semoga shalawat dan salam tercurah atas beliau', type: 'Shalawat Nabi' },
                        { ar: 'مَنْ', tr: 'man', id: 'barang siapa', type: 'Isim Syarth' },
                        { ar: 'سَأَلَ', tr: 'sa’ala', id: 'meminta-minta harta kepada', type: 'Kosakata Hadits' },
                        { ar: 'النَّاسَ', tr: 'an-nâsa', id: 'orang lain', type: 'Isim' },
                        { ar: 'أَمْوَالَهُمْ', tr: 'amwâlahum', id: 'harta mereka', type: 'Isim' },
                        { ar: 'تَكَثُّرًا', punct: '،', tr: 'takatsuran', id: 'untuk memperbanyak harta', type: 'Kosakata Hadits' },
                        { ar: 'فَإِنَّمَا', tr: 'fa-innamâ', id: 'sungguh dia hanyalah', type: 'Adat Hashr' },
                        { ar: 'يَسْأَلُ', tr: 'yas’alu', id: 'meminta', type: 'Fi’il Mudhari’' },
                        { ar: 'جَمْرًا', tr: 'jamran', id: 'bara api dari neraka', type: 'Kosakata Hadits' },
                        { ar: 'فَلْيَسْتَقِلَّ', tr: 'falyastaqilla', id: 'silakan ia meminta dalam jumlah sedikit', type: 'Kosakata Hadits' },
                        { ar: 'أَوْ', tr: 'aw', id: 'atau', type: 'Harf ‘Athaf' },
                        { ar: 'لِيَسْتَكْثِرْ', punct: '»', tr: 'liyastaktsir', id: 'meminta dalam jumlah banyak', type: 'Kosakata Hadits' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Hukum Takatsuran',
                      text: 'Haram meminta-minta tanpa kebutuhan mendesak. Meminta bantuan hanya diperbolehkan apabila ada kebutuhan mendesak, seperti untuk melunasi hutang.'
                    },
                    {
                      label: 'Sikap Lebih Utama',
                      text: 'Meski membutuhkan, lebih utama tetap menjaga diri, berusaha bekerja mencari rezeki secara halal/syar’i, serta merasa cukup agar Allah mencukupinya.'
                    },
                    {
                      label: '4 Manfaat Menjauhinya',
                      text: 'Membentuk sifat qana’ah, menjaga harga diri, menumbuhkan rasa ridha terhadap takdir/ketetapan Allah, dan mendorong usaha mencari rezeki yang syar’i.'
                    }
                  ],
                  highlight: 'Boleh meminta HANYA saat kebutuhan mendesak (seperti melunasi hutang)',
                  visual: 'qanaah-scale',
                  mascotTip: 'Meninggalkan sikap meminta-minta membentuk qana’ah, menjaga harga diri, dan ridha kepada takdir Allah!'
                },
                {
                  id: 's2',
                  kind: 'choice',
                  prompt: 'Apa istilah untuk perbuatan meminta-minta hanya demi memperbanyak harta?',
                  options: ['Qana’ah', 'Takatsuran', 'Al-Hijrah', 'Tawadhu’'],
                  correctIndex: 1,
                  explanation: 'Takatsuran adalah meminta harta orang lain hanya untuk memperbanyak harta.'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Kapan seseorang diperbolehkan meminta bantuan kepada orang lain?',
                  options: [
                    'Saat ingin membeli mainan baru',
                    'Saat ada kebutuhan mendesak seperti melunasi hutang',
                    'Setiap hari agar tabungan penuh',
                    'Saat malas belajar atau bekerja'
                  ],
                  correctIndex: 1,
                  explanation: 'Meminta hanya dibolehkan jika ada kebutuhan mendesak seperti melunasi hutang.'
                },
                {
                  id: 's4',
                  kind: 'arrange',
                  prompt: 'Pilih 3 manfaat meninggalkan sikap meminta-minta!',
                  correctTokens: ['Membentuk sifat qana’ah', 'Menjaga harga diri', 'Ridha terhadap takdir Allah'],
                  ignoreOrder: true,
                  extraTokens: ['Menjadi sombong'],
                  explanation: 'Menjauhi sikap meminta-minta membentuk sifat qana’ah, menjaga harga diri, dan ridha pada ketetapan Allah.'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Siapakah sahabat yang meriwayatkan Hadits ke-7 tentang larangan meminta-minta (takatsuran)?',
                  options: [
                    'Abdullah bin Umar',
                    'Abu Hurairah',
                    'Umar bin al-Khaththab',
                    'Abdullah bin ‘Amr bin al-‘Ash'
                  ],
                  correctIndex: 1,
                  explanation: 'Hadits ke-7 tentang larangan meminta-minta tanpa kebutuhan diriwayatkan oleh Abu Hurairah.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'sirah-5',
      title: 'Sirah Nabawiyah',
      subtitle: 'Al-Khulafa’ ar-Rasyidun (11 H – 40 H)',
      icon: 'scroll',
      color: 'amber',
      units: [
        {
          id: 'k5-sirah-u1',
          title: 'Unit 1: Awal Khilafah & Garis Waktu (11–40 H)',
          subtitle: 'Sikap umat setelah Nabi wafat, istilah kunci & garis waktu 30 tahun',
          color: 'amber',
          lessons: [
            {
              id: 'k5-s-l1',
              title: 'Level 1: Saat Nabi Wafat & Garis Waktu 30 Tahun',
              subtitle: 'Istilah penting, 2 tugas Nabi & QS. Ali Imran 144',
              xpReward: 40,
              icon: 'star',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Tahun 11 H • Masjid Nabawi',
                  title: 'Sikap Kaum Muslimin Setelah Nabi Wafat',
                  shortText:
                    'Saat Nabi Muhammad wafat, kaum muslimin terkejut dan sebagian mengingkari berita tersebut. Abu Bakar memastikan kewafatan beliau, lalu berkhutbah di masjid dan membacakan QS. Ali ‘Imran ayat 144 agar kaum muslimin tidak berbalik ke belakang (murtad).',
                  points: [
                    {
                      label: 'Khutbah Tegas Abu Bakar',
                      text: '“Siapa yang menyembah Muhammad maka beliau telah wafat, sedangkan siapa yang menyembah Allah maka Allah Maha Hidup dan tidak akan mati.”'
                    },
                    {
                      label: 'Tugas Nabi yang Terhenti',
                      text: 'Menyampaikan risalah Islam sebagai syariat umat — tugas ini terhenti setelah beliau wafat dan tidak ada penerusnya.'
                    },
                    {
                      label: 'Tugas Nabi yang Harus Dilanjutkan',
                      text: 'Menjadi pemimpin umat untuk menyatukan, mengarahkan pada kebaikan, dan menjauhkan dari kejelekan — tugas ini harus ada penggantinya.'
                    }
                  ],
                  highlight: 'Abu Bakar membacakan QS. Ali ‘Imran ayat 144 agar umat tidak murtad',
                  visual: 'khulafa-scroll',
                  mascotTip: 'Ingat dua tugas Nabi sebelum wafat: menyampaikan risalah (terhenti) dan memimpin umat (harus ada pengganti)!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Al-Khulafa’ ar-Rasyidun • 11 H – 40 H',
                  title: 'Istilah Penting & Garis Waktu 30 Tahun',
                  shortText:
                    'Al-Khulafa’ ar-Rasyidun memimpin selama 30 tahun (11 H – 40 H) dengan penuh keikhlasan. Rasulullah memerintahkan umat berpegang pada sunnah beliau dan sunnah al-Khulafa’ ar-Rasyidun al-Mahdiyyin serta menggigitnya dengan gigi geraham (HR. Abu Dawud dan at-Tirmidzi).',
                  points: [
                    {
                      label: 'Khilafah',
                      text: 'Kepemimpinan tertinggi urusan agama dan dunia pengganti kedudukan Nabi dalam memimpin umat.'
                    },
                    {
                      label: 'Ar-Rasyidun',
                      text: 'Jamak dari rasyid, berarti orang yang lurus di atas kebenaran.'
                    },
                    {
                      label: 'H (Hijriah) & Kuniah',
                      text: 'H (Hijriah) adalah tahun yang dihitung sejak hijrahnya Rasul dari Makkah ke Madinah. Kuniah adalah nama berawalan Abu atau Ummu (seperti Abu Bakar dan Ummu Salamah).'
                    },
                    {
                      label: 'Garis Waktu 4 Khalifah (30 Tahun)',
                      text: '1. Abu Bakar (11–13 H, ± 2 tahun) • 2. Umar bin al-Khaththab (13–23 H, 10 tahun lebih beberapa bulan) • 3. Utsman bin Affan (23–35 H, 12 tahun) • 4. Ali bin Abi Thalib (35–40 H, 4 tahun 9 bulan).'
                    }
                  ],
                  highlight: 'Urutan: Abu Bakar (11–13 H) → Umar (13–23 H) → Utsman (23–35 H) → Ali (35–40 H)',
                  visual: 'khulafa-scroll',
                  mascotTip: 'Setiap tahun pergantian khalifah ditandai wafatnya khalifah sebelumnya: 11 H, 13 H, 23 H, 35 H, hingga 40 H!'
                },
                {
                  id: 's3',
                  kind: 'match',
                  prompt: 'Cocokkan istilah penting Sirah dengan artinya!',
                  pairs: [
                    { id: 'si1', left: 'Khilafah', right: 'Kepemimpinan tertinggi pengganti Nabi' },
                    { id: 'si2', left: 'Ar-Rasyidun', right: 'Orang yang lurus di atas kebenaran' },
                    { id: 'si3', left: 'H (Hijriah)', right: 'Dihitung sejak hijrah ke Madinah' },
                    { id: 'si4', left: 'Kuniah', right: 'Nama berawalan Abu atau Ummu' }
                  ],
                  explanation: 'Bagus sekali! Kamu paham 4 istilah kunci Sirah Kelas 5.'
                },
                {
                  id: 's4',
                  kind: 'arrange',
                  prompt: 'Urutkan keempat Al-Khulafa’ ar-Rasyidun dari 11 H sampai 40 H (30 tahun)!',
                  correctTokens: ['Abu Bakar (11-13H)', 'Umar bin al-Khaththab (13-23H)', 'Utsman bin Affan (23-35H)', 'Ali bin Abi Thalib (35-40H)'],
                  extraTokens: ['Muawiyah'],
                  explanation: 'Al-Khulafa’ ar-Rasyidun memimpin selama 30 tahun: Abu Bakar, Umar, Utsman, lalu Ali.'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Ayat apa yang dibacakan Abu Bakar agar kaum muslimin tidak berbalik ke belakang (murtad)?',
                  options: ['QS. al-Hijr ayat 9', 'QS. Ali ‘Imran ayat 144', 'QS. at-Taubah ayat 60', 'QS. asy-Syura ayat 38'],
                  correctIndex: 1,
                  explanation: 'Abu Bakar membacakan QS. Ali ‘Imran ayat 144 untuk meneguhkan keimanan umat.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Dari dua tugas Nabi sebelum wafat, tugas manakah yang HARUS ada penggantinya (khalifah)?',
                  options: [
                    'Menyampaikan risalah Islam sebagai syariat baru',
                    'Menjadi pemimpin umat untuk menyatukan, mengarahkan pada kebaikan, dan menjauhkan dari kejelekan',
                    'Menentukan awal waktu shalat baru',
                    'Menghapuskan sunnah terdahulu'
                  ],
                  correctIndex: 1,
                  explanation: 'Tugas menyampaikan risalah terhenti setelah Nabi wafat, sedangkan tugas memimpin umat harus dilanjutkan oleh pengganti (khilafah).'
                }
              ]
            }
          ]
        },
        {
          id: 'k5-sirah-u2-abubakar',
          title: 'Unit 2: Abu Bakar ash-Shiddiq (11–13 H)',
          subtitle: 'Pasal 1 — Nasab, gelar ash-Shiddiq, perang riddah & pengumpulan Al-Qur’an',
          color: 'amber',
          lessons: [
            {
              id: 'k5-s-l2-abubakar',
              title: 'Level 2: Khalifah Abu Bakar ash-Shiddiq',
              subtitle: 'Pasal 1 (11–13 H)',
              xpReward: 50,
              icon: 'shield',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Pasal 1 • Profil Abu Bakar ash-Shiddiq (11–13 H)',
                  title: 'Nasab, Gelar ash-Shiddiq & Keutamaan Abu Bakar',
                  shortText:
                    'Abu Bakar adalah khalifah pertama setelah Rasulullah wafat. Beliau dikenal sebagai sahabat paling dekat Nabi dan pedagang terkaya di Mekah yang menginfakkan hartanya di jalan Allah.',
                  points: [
                    {
                      label: 'Nama & Kelahiran',
                      text: 'Abdullah bin Abi Quhafah at-Taimi al-Qurasyi, lahir di Makkah 2 tahun lebih beberapa bulan setelah Nabi lahir.'
                    },
                    {
                      label: 'Kuniah & Gelar',
                      text: 'Kuniahnya Abu Bakar; gelarnya ash-Shiddiq karena bersegera membenarkan kerasulan Nabi serta peristiwa Isra’ Mi’raj.'
                    },
                    {
                      label: 'Keutamaan',
                      text: 'Berakhlak mulia, laki-laki dewasa pertama masuk Islam, menemani Nabi berhijrah, dan termasuk 10 sahabat yang dijamin masuk surga.'
                    },
                    {
                      label: 'Memerdekakan Budak',
                      text: 'Hartanya banyak dipakai memerdekakan budak di jalan Allah — termasuk Bilal bin Rabah (muazin Nabi dan orang Habasyah pertama masuk Islam yang diberi kabar gembira surga, HR. al-Bukhari dan Muslim) — serta berinfak hingga wafat.'
                    }
                  ],
                  highlight: 'Nama asli: Abdullah bin Abi Quhafah • Gelar: ash-Shiddiq • Memerdekakan Bilal bin Rabah',
                  visual: 'khalifah-shield',
                  mascotTip: 'Bilal bin Rabah adalah muazin Nabi yang dimerdekakan oleh Abu Bakar!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Pasal 1 • Kekhalifahan Abu Bakar (11–13 H)',
                  title: '4 Tindakan Terpenting, Sifat & Wafat Abu Bakar',
                  shortText:
                    'Setelah musyawarah Muhajirin dan Anshar di balai Bani Sa’idah (sejalan dengan QS. asy-Syura ayat 38), kaum muslimin sepakat memilih Abu Bakar sebagai khalifah.',
                  points: [
                    {
                      label: '1. Pasukan Usamah bin Zaid',
                      text: 'Mengirimkan pasukan Usamah bin Zaid (yang disiapkan Nabi untuk melawan Romawi di Syam) dan kembali ke Madinah dengan kemenangan.'
                    },
                    {
                      label: '2. Memerangi Orang Murtad (Riddah)',
                      text: 'Memerangi orang murtad (keluar dari tatanan umat dan mengingkari aturannya), yang mengaku nabi palsu (Musailamah al-Kadzdzab, al-Aswad al-‘Ansi, Thulaihah al-Asdi), serta penolak zakat setelah diberi tenggang waktu, nasihat, dan dakwah.'
                    },
                    {
                      label: '3. Mengumpulkan Al-Qur’an',
                      text: 'Mengumpulkan al-Qur’an karena banyak penghafal al-Qur’an gugur syahid saat memerangi kaum murtad, sesuai penjagaan Allah dalam QS. al-Hijr ayat 9.'
                    },
                    {
                      label: '4. Merintis Penaklukan Irak & Syam',
                      text: 'Mengirim pasukan perang untuk merintis penaklukan wilayah Irak dan Syam.'
                    },
                    {
                      label: 'Sifat & Wafat',
                      text: 'Berkepribadian teguh, tawadhu’ (rendah hati), pemberani, menyayangi fakir miskin, gemar berinfak, dan dermawan. Wafat tahun 13 H usia 63 tahun setelah sakit, dimakamkan di kamar ‘Aisyah di samping kuburan Nabi.'
                    }
                  ],
                  highlight: 'Nabi palsu: Musailamah al-Kadzdzab, al-Aswad al-‘Ansi, Thulaihah al-Asdi',
                  visual: 'khalifah-shield',
                  mascotTip: 'Abu Bakar juga memperjuangkan zakat karena zakat adalah rukun Islam, hak fakir miskin, dan pendapatan negara untuk solidaritas!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Siapakah nabi palsu yang diperangi Abu Bakar dalam perang riddah (murtad)?',
                  options: ['Fairuz al-Majusi', 'Musailamah al-Kadzdzab', 'Abdurrahman bin Muljam', 'Sa’d bin Abi Waqqash'],
                  correctIndex: 1,
                  explanation: 'Abu Bakar memerangi orang murtad yang mengaku nabi seperti Musailamah al-Kadzdzab, al-Aswad al-‘Ansi, dan Thulaihah al-Asdi, serta penolak zakat.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Mengapa Khalifah Abu Bakar memerintahkan pengumpulan Al-Qur’an?',
                  options: [
                    'Karena banyak penghafal Al-Qur’an gugur syahid saat memerangi kaum murtad',
                    'Karena kertas habis di Madinah',
                    'Karena ingin memindahkan ibu kota ke Kufah',
                    'Karena diminta raja Romawi'
                  ],
                  correctIndex: 0,
                  explanation: 'Banyak penghafal Al-Qur’an gugur syahid dalam perang melawan kaum murtad, sehingga Abu Bakar mengumpulkan Al-Qur’an sesuai penjagaan Allah (QS. al-Hijr: 9).'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan fakta penting tentang Khalifah Abu Bakar ash-Shiddiq dengan jawabannya!',
                  pairs: [
                    { id: 'ab1', left: 'Nama asli Abu Bakar', right: 'Abdullah bin Abi Quhafah' },
                    { id: 'ab2', left: 'Muazin yang dimerdekakan', right: 'Bilal bin Rabah' },
                    { id: 'ab3', left: 'Tempat musyawarah pemilihan', right: 'Balai Bani Sa’idah' },
                    { id: 'ab4', left: 'Pasukan ke Syam lawan Romawi', right: 'Pasukan Usamah bin Zaid' }
                  ],
                  explanation: 'Mantap! Fakta utama kekhalifahan Abu Bakar ash-Shiddiq sudah kamu kuasai.'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Pilih 3 tokoh yang mengaku nabi palsu dan diperangi Abu Bakar dalam perang riddah!',
                  correctTokens: ['Musailamah al-Kadzdzab', 'al-Aswad al-‘Ansi', 'Thulaihah al-Asdi'],
                  ignoreOrder: true,
                  extraTokens: ['Fairuz al-Majusi'],
                  explanation: 'Ketiga nabi palsu itu adalah Musailamah al-Kadzdzab, al-Aswad al-‘Ansi, dan Thulaihah al-Asdi.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Mengapa Abu Bakar mendapatkan gelar ash-Shiddiq?',
                  options: [
                    'Karena beliau berdagang hingga ke Syam',
                    'Karena bersegera membenarkan kerasulan Nabi serta peristiwa Isra’ Mi’raj',
                    'Karena beliau adalah sahabat yang paling muda',
                    'Karena beliau menaklukkan kota Mesir'
                  ],
                  correctIndex: 1,
                  explanation: 'Abu Bakar bergelar ash-Shiddiq karena bersegera membenarkan kerasulan Nabi Muhammad serta peristiwa Isra’ Mi’raj.'
                }
              ]
            }
          ]
        },
        {
          id: 'k5-sirah-u3-umar',
          title: 'Unit 3: Umar bin al-Khaththab (13–23 H)',
          subtitle: 'Pasal 2 — Al-Faruq, Amirul Mukminin, penanggalan Hijriah & 3 kota baru',
          color: 'amber',
          lessons: [
            {
              id: 'k5-s-l3-umar',
              title: 'Level 3: Khalifah Umar bin al-Khaththab',
              subtitle: 'Pasal 2 (13–23 H)',
              xpReward: 50,
              icon: 'shield',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Pasal 2 • Profil & Pengangkatan Umar bin al-Khaththab (13–23 H)',
                  title: 'Sang Al-Faruq & Amirul Mukminin Pertama',
                  shortText:
                    'Menjelang wafat, Abu Bakar bermusyawarah dengan para sahabat saat sakit dan disepakati menunjuk Umar bin al-Khaththab. Umar dibaiat (janji setia taat kepada pemimpin) dan menjadi orang pertama bergelar Amirul Mukminin.',
                  points: [
                    {
                      label: 'Nama & Kelahiran',
                      text: 'Umar bin al-Khaththab bin Nufail al-‘Adawi al-Qurasyi, lahir di Makkah 13 tahun setelah Nabi lahir.'
                    },
                    {
                      label: 'Kuniah & Gelar',
                      text: 'Kuniahnya Abu Hafsh dan gelarnya al-Faruq karena tegas membedakan kebenaran dan kebatilan.'
                    },
                    {
                      label: 'Keislaman & Keutamaan',
                      text: 'Setelah didoakan Nabi, beliau masuk Islam 5 tahun sebelum hijrah ke Madinah sehingga menguatkan pamor Islam, selalu mendampingi Nabi, ikut berperang, diajak bermusyawarah, dan termasuk 10 sahabat yang dijamin masuk surga.'
                    }
                  ],
                  highlight: 'Kuniah: Abu Hafsh • Gelar: al-Faruq • Pertama bergelar Amirul Mukminin',
                  visual: 'khalifah-shield',
                  mascotTip: 'Masuk Islamnya Umar 5 tahun sebelum hijrah sangat menguatkan dakwah dan pamor kaum muslimin!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Pasal 2 • Tindakan Utama, Sifat & Wafat Umar (13–23 H)',
                  title: 'Penaklukan, Penanggalan Hijriah & 3 Kota Baru',
                  shortText:
                    'Selama memerintah 10 tahun lebih beberapa bulan (13–23 H), Khalifah Umar membangun tata pemerintahan Islam yang sangat rapi dan meluaskan wilayah dakwah.',
                  points: [
                    {
                      label: '1. Penaklukan Wilayah Luas',
                      text: 'Menaklukkan Irak, Persia, Syam, dan Mesir.'
                    },
                    {
                      label: '2. Penanggalan & Administrasi',
                      text: 'Menjadi yang pertama membuat penanggalan Hijriah (dimulai dari bulan Muharram), sistem patroli malam, serta dua daftar dalam Islam (daftar pasukan dan daftar kharaj).'
                    },
                    {
                      label: '3. Membangun 3 Kota Penting',
                      text: 'Kufah di Irak (13 H, tepi Sungai Eufrat oleh Sa’d bin Abi Waqqash), Basrah di Irak selatan (14 H oleh ‘Utbah bin Ghazwan), dan Fustat di Mesir (20 H, tepi Sungai Nil oleh ‘Amr bin al-‘Ash, lokasi Masjid ‘Amr bin al-‘Ash).'
                    },
                    {
                      label: 'Sifat Terpuji',
                      text: 'Pemberani, tegas, menyuarakan kebenaran, zuhud (tidak bergantung pada dunia), adil kepada rakyat, dan tawadhu’.'
                    },
                    {
                      label: 'Wafat Syahid (23 H)',
                      text: 'Wafat syahid tahun 23 H setelah ditusuk budak kafir Persia bernama Fairuz (Abu Lu’lu’ah al-Majusi), lalu bersyukur karena pembunuhnya bukan orang yang pernah bersujud kepada Allah. Dimakamkan di kamar ‘Aisyah di samping Nabi dan Abu Bakar.'
                    }
                  ],
                  highlight: 'Kufah (Irak, Eufrat) • Basrah (Irak Selatan) • Fustat (Mesir, tepi Sungai Nil)',
                  visual: 'khalifah-shield',
                  mascotTip: 'Fustat dibangun tahun 20 H di tepi Sungai Nil oleh ‘Amr bin al-‘Ash!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Kota manakah yang dibangun pada tahun 20 H di tepi Sungai Nil oleh ‘Amr bin al-‘Ash pada masa Umar?',
                  options: ['Kufah', 'Basrah', 'Fustat (Mesir)', 'Baghdad'],
                  correctIndex: 2,
                  explanation: 'Kufah & Basrah di Irak, sedangkan Fustat dibangun di Mesir (20 H) di tepi Sungai Nil.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Bulan apakah yang dijadikan awal penanggalan Hijriah oleh Khalifah Umar bin al-Khaththab?',
                  options: ['Ramadhan', 'Muharram', 'Syawal', 'Rabi’ul Awwal'],
                  correctIndex: 1,
                  explanation: 'Umar menjadi orang pertama yang membuat penanggalan Hijriah yang dimulai dari bulan Muharram.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan 3 kota baru masa Khalifah Umar serta gelar beliau dengan keterangannya!',
                  pairs: [
                    { id: 'um1', left: 'Kufah (13 H)', right: 'Irak tepi Eufrat oleh Sa’d bin Abi Waqqash' },
                    { id: 'um2', left: 'Basrah (14 H)', right: 'Irak selatan oleh ‘Utbah bin Ghazwan' },
                    { id: 'um3', left: 'Fustat (20 H)', right: 'Mesir tepi Sungai Nil oleh ‘Amr bin al-‘Ash' },
                    { id: 'um4', left: 'Kuniah & Gelar Umar', right: 'Abu Hafsh & al-Faruq' }
                  ],
                  explanation: 'Keren! Kamu hafal pembangunan kota dan identitas Khalifah Umar dengan tepat.'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Pilih 4 wilayah luas yang berhasil ditaklukkan pada masa Khalifah Umar bin al-Khaththab!',
                  correctTokens: ['Irak', 'Persia', 'Syam', 'Mesir'],
                  ignoreOrder: true,
                  extraTokens: ['Tunisia'],
                  explanation: 'Pada masa Umar, wilayah Islam meluas hingga menaklukkan Irak, Persia, Syam, dan Mesir.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Mengapa Khalifah Umar bin al-Khaththab diberi gelar al-Faruq?',
                  options: [
                    'Karena tegas membedakan kebenaran dan kebatilan',
                    'Karena menikahi dua putri Nabi',
                    'Karena membangun dua masjid suci',
                    'Karena hafal seluruh syair Arab'
                  ],
                  correctIndex: 0,
                  explanation: 'Gelar al-Faruq diberikan karena ketegasan Umar dalam membedakan antara kebenaran dan kebatilan.'
                }
              ]
            }
          ]
        },
        {
          id: 'k5-sirah-u4-utsman',
          title: 'Unit 4: Utsman bin Affan (23–35 H)',
          subtitle: 'Pasal 3 — Dzunnurain, 6 ahli syura, Mushaf Utsmani & perluasan masjid',
          color: 'amber',
          lessons: [
            {
              id: 'k5-s-l4-utsman',
              title: 'Level 4: Khalifah Utsman bin Affan',
              subtitle: 'Pasal 3 (23–35 H)',
              xpReward: 55,
              icon: 'book',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Pasal 3 • Profil Utsman bin Affan (23–35 H)',
                  title: 'Sang Dzunnurain & Ahli Syura',
                  shortText:
                    'Sebelum wafat, Umar berwasiat agar kekhalifahan diserahkan kepada salah satu dari 6 sahabat ahli syura (Utsman, Ali, Thalhah, az-Zubair, Sa’d, dan Abdurrahman bin Auf), lalu keenamnya bermusyawarah dan memilih Utsman.',
                  points: [
                    {
                      label: 'Nasab, Kuniah & Gelar',
                      text: 'Utsman bin Affan bin Abul ‘Ash al-Umawi al-Qurasyi, lahir 5 tahun setelah Nabi lahir. Kuniah Abu ‘Amr, gelar Dzunnurain (Pemilik Dua Cahaya) karena menikahi dua putri Nabi: Ruqayyah, lalu setelah wafatnya menikahi Ummu Kultsum.'
                    },
                    {
                      label: 'Keutamaan',
                      text: 'Termasuk as-Sabiqunal Awwalun, penulis wahyu, 10 sahabat dijamin masuk surga, berhijrah dua kali, berinfak besar (termasuk bekal Jaisyul ‘Usrah pada Perang Tabuk), dan ikut seluruh perang kecuali Perang Badar karena diperintah Nabi merawat Ruqayyah.'
                    }
                  ],
                  highlight: 'Gelar: Dzunnurain (Pemilik Dua Cahaya) • Tidak ikut Badar karena merawat Ruqayyah',
                  visual: 'khulafa-scroll',
                  mascotTip: 'Utsman tidak ikut Perang Badar bukan karena takut, tapi karena diperintah Nabi merawat istrinya Ruqayyah!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Pasal 3 • Jasa Utama, Sifat & Wafat Utsman (23–35 H)',
                  title: 'Mushaf Utsmani & Perluasan Dua Masjid Suci',
                  shortText:
                    'Khalifah Utsman memerintah selama 12 tahun (23–35 H) dan menorehkan jasa besar dalam menyatukan bacaan Al-Qur’an serta memperluas masjid suci.',
                  points: [
                    {
                      label: '1. Penaklukan Wilayah',
                      text: 'Menaklukkan Afrika (Tunisia) dan negeri-negeri Naubah (utara Sudan).'
                    },
                    {
                      label: '2. Menulis Mushaf Utsmani',
                      text: 'Menulis al-Qur’an dalam satu mushaf (Mushaf Utsmani) dan mengirim salinannya ke berbagai negeri untuk mencegah perselisihan bacaan saat wilayah Islam meluas.'
                    },
                    {
                      label: '3. Memperluas Dua Masjid Suci',
                      text: 'Memperluas Masjidil Haram dan Masjid Nabawi karena bertambahnya jamaah shalat.'
                    },
                    {
                      label: 'Sifat & Wafat (35 H)',
                      text: 'Dermawan, lemah lembut dan berperangai halus, sangat pemalu hingga Nabi bersabda malaikat pun malu kepada beliau (HR. Muslim). Wafat syahid di Madinah Nabawiyyah pada tahun 35 H usia 82 tahun setelah memerintah 12 tahun.'
                    }
                  ],
                  highlight: 'Mushaf Utsmani mencegah perselisihan bacaan Al-Qur’an di berbagai negeri',
                  visual: 'khulafa-scroll',
                  mascotTip: 'Malaikat pun malu kepada Utsman karena sifat pemalu dan kehalusan budinya!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Mengapa Utsman bin Affan mendapat gelar Dzunnurain (Pemilik Dua Cahaya)?',
                  options: [
                    'Karena menaklukkan dua kerajaan',
                    'Karena menikahi dua putri Nabi (Ruqayyah lalu Ummu Kultsum)',
                    'Karena menulis dua kalender Islam',
                    'Karena membangun dua kota di Irak'
                  ],
                  correctIndex: 1,
                  explanation: 'Utsman digelari Dzunnurain karena menikahi dua putri Rasulullah: Ruqayyah, dan setelah wafatnya menikahi Ummu Kultsum.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Apa tujuan utama Khalifah Utsman menuliskan Al-Qur’an dalam satu mushaf (Mushaf Utsmani) dan mengirim salinannya?',
                  options: [
                    'Untuk mencegah perselisihan bacaan saat wilayah Islam meluas',
                    'Untuk dijual ke negeri Persia',
                    'Untuk mengganti bahasa Arab',
                    'Karena belum pernah ada hafalan Al-Qur’an'
                  ],
                  correctIndex: 0,
                  explanation: 'Mushaf Utsmani ditulis dan dikirimkan salinannya ke berbagai negeri untuk mencegah perselisihan bacaan Al-Qur’an.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan fakta tentang Khalifah Utsman bin Affan dengan jawabannya!',
                  pairs: [
                    { id: 'ut1', left: 'Kuniah Utsman', right: 'Abu ‘Amr' },
                    { id: 'ut2', left: 'Masa pemerintahan', right: '12 tahun (23–35 H)' },
                    { id: 'ut3', left: 'Wilayah yang ditaklukkan', right: 'Afrika (Tunisia) & utara Sudan' },
                    { id: 'ut4', left: 'Masjid yang diperluas', right: 'Masjidil Haram & Masjid Nabawi' }
                  ],
                  explanation: 'Bagus! Semua jasa dan fakta Utsman bin Affan sudah kamu kuasai.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Mengapa Utsman bin Affan tidak ikut serta dalam Perang Badar?',
                  options: [
                    'Karena sedang berdagang di luar kota',
                    'Karena diperintah Nabi untuk merawat istrinya, Ruqayyah',
                    'Karena bertugas di negeri Naubah',
                    'Karena belum berhijrah ke Madinah'
                  ],
                  correctIndex: 1,
                  explanation: 'Utsman tidak ikut Perang Badar karena diperintah Nabi Muhammad untuk merawat Ruqayyah yang sedang sakit.'
                },
                {
                  id: 's7',
                  kind: 'arrange',
                  prompt: 'Pilih 3 dari 6 sahabat ahli syura yang ditunjuk Umar sebelum wafat!',
                  correctTokens: ['Utsman bin Affan', 'Ali bin Abi Thalib', 'Abdurrahman bin Auf'],
                  ignoreOrder: true,
                  extraTokens: ['Abu Hurairah'],
                  explanation: 'Keenam ahli syura adalah Utsman, Ali, Thalhah, az-Zubair, Sa’d, dan Abdurrahman bin Auf.'
                }
              ]
            }
          ]
        },
        {
          id: 'k5-sirah-u5-ali',
          title: 'Unit 5: Ali bin Abi Thalib (35–40 H)',
          subtitle: 'Pasal 4 — Abul Hasan, ibu kota Kufah, kepolisian & Perang Nahrawan',
          color: 'amber',
          lessons: [
            {
              id: 'k5-s-l5-ali',
              title: 'Level 5: Khalifah Ali bin Abi Thalib',
              subtitle: 'Pasal 4 (35–40 H) & Rangkuman 4 Khalifah',
              xpReward: 60,
              icon: 'crown',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Pasal 4 • Profil & Keutamaan Ali bin Abi Thalib (35–40 H)',
                  title: 'Anak Pertama Masuk Islam & Menantu Nabi',
                  shortText:
                    'Setelah Utsman wafat syahid, kaum muslimin (Muhajirin dan Anshar) bermusyawarah, memilih Ali bin Abi Thalib, dan membaiatnya di Madinah Nabawiyyah.',
                  points: [
                    {
                      label: 'Nasab & Keluarga',
                      text: 'Ali bin Abi Thalib bin Abdul Muththalib al-Hasyimi al-Qurasyi, lahir 30 tahun setelah Nabi lahir, berkuniah Abul Hasan, dan menikah dengan putri Nabi, Fathimah.'
                    },
                    {
                      label: 'Keutamaan',
                      text: 'Dididik di rumah Nabi, anak pertama masuk Islam (belum genap 13 tahun saat Nabi diangkat jadi nabi), menggantikan Nabi tidur di pembaringan pada malam hijrah, termasuk 10 sahabat dijamin surga, penulis wahyu, hakim di Yaman pada masa Nabi, dan ikut semua perang kecuali Perang Tabuk karena disuruh Nabi mengurus keluarga beliau.'
                    },
                    {
                      label: 'Kedudukan Khusus',
                      text: 'Dalam HR. al-Bukhari, kedudukan Ali terhadap Nabi seperti Harun terhadap Musa, namun tidak ada nabi setelah Nabi.'
                    }
                  ],
                  highlight: 'Kuniah: Abul Hasan • Suami Fathimah • Anak pertama masuk Islam',
                  visual: 'khalifah-shield',
                  mascotTip: 'Ali ikut seluruh peperangan bersama Nabi kecuali Perang Tabuk karena menjaga keluarga Nabi!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Pasal 4 • Tindakan Utama, Sifat & Wafat Ali (35–40 H)',
                  title: 'Ibu Kota Kufah, Kepolisian & Perang Nahrawan',
                  shortText:
                    'Khalifah Ali memerintah selama 4 tahun 9 bulan (35–40 H) dengan penuh keberanian, kefasihan lisan, kecerdasan, dan keadilan dalam memutuskan hukum.',
                  points: [
                    {
                      label: '1. Memindahkan Ibu Kota ke Kufah',
                      text: 'Memindahkan ibu kota dari Madinah ke Kufah di Irak karena banyak pendukung beliau di sana dan lebih dekat dengan pemberontak.'
                    },
                    {
                      label: '2. Membentuk Kepolisian',
                      text: 'Membentuk pasukan bersenjata penjaga keamanan dan penangkap pelaku kejahatan atau perusakan, dengan pimpinan bernama kepala kepolisian.'
                    },
                    {
                      label: '3. Memerangi Khawarij',
                      text: 'Memerangi sekte/kelompok Khawarij (pemberontak kepada Ali setelah Perang Shiffin) dalam Perang Nahrawan.'
                    },
                    {
                      label: 'Wafat Syahid (40 H)',
                      text: 'Wafat syahid dibunuh Abdurrahman bin Muljam (seorang Khawarij) pada tahun 40 H usia 63 tahun, dikuburkan di Kufah, dan menandai berakhirnya masa al-Khulafa’ ar-Rasyidun.'
                    }
                  ],
                  highlight: 'Ibu kota pindah ke Kufah • Bentuk kepolisian • Perang Nahrawan lawan Khawarij',
                  visual: 'khalifah-shield',
                  mascotTip: 'Wafatnya Ali tahun 40 H menandai berakhirnya masa al-Khulafa’ ar-Rasyidun (30 tahun)!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Mengapa Ali bin Abi Thalib memindahkan ibu kota dari Madinah ke Kufah di Irak?',
                  options: [
                    'Karena Madinah banjir',
                    'Karena banyak pendukung beliau di sana dan lebih dekat dengan pemberontak',
                    'Karena ingin berdagang ke Cina',
                    'Karena Masjid Nabawi sedang diperluas'
                  ],
                  correctIndex: 1,
                  explanation: 'Ali memindahkan pusat pemerintahan ke Kufah karena banyak pendukung dan lebih dekat dengan wilayah pemberontak.'
                },
                {
                  id: 's4',
                  kind: 'match',
                  prompt: 'Pasangkan keempat khalifah dengan karya/julukan monumentalnya!',
                  pairs: [
                    { id: 'k1', left: 'Abu Bakar', right: 'Mengumpulkan Al-Qur’an & perang riddah' },
                    { id: 'k2', left: 'Umar bin al-Khaththab', right: 'Kalender Hijriah & kota Kufah/Basrah/Fustat' },
                    { id: 'k3', left: 'Utsman bin Affan', right: 'Mushaf Utsmani & perluas 2 Masjid Suci' },
                    { id: 'k4', left: 'Ali bin Abi Thalib', right: 'Membentuk kepolisian & ibu kota Kufah' }
                  ],
                  explanation: 'Sempurna! Semua jasa utama keempat Khalifah sudah kamu kuasai.'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Mengapa Ali bin Abi Thalib tidak ikut serta dalam Perang Tabuk bersama Rasulullah?',
                  options: [
                    'Karena sedang berada di Kufah',
                    'Karena disuruh Nabi mengurus keluarga beliau di Madinah',
                    'Karena belum masuk Islam saat itu',
                    'Karena sedang sakit keras'
                  ],
                  correctIndex: 1,
                  explanation: 'Ali mengikuti seluruh peperangan bersama Nabi kecuali Perang Tabuk karena diperintah mengurus keluarga beliau.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Kelompok pemberontak manakah yang diperangi Khalifah Ali dalam Perang Nahrawan?',
                  options: [
                    'Pengikut Musailamah al-Kadzdzab',
                    'Kelompok Khawarij',
                    'Pasukan Romawi',
                    'Penduduk Syam'
                  ],
                  correctIndex: 1,
                  explanation: 'Ali memerangi kelompok Khawarij (pemberontak setelah Perang Shiffin) dalam Perang Nahrawan.'
                },
                {
                  id: 's7',
                  kind: 'arrange',
                  prompt: 'Pilih 3 tindakan utama Khalifah Ali bin Abi Thalib selama menjabat (35–40 H)!',
                  correctTokens: [
                    'Memindahkan ibu kota ke Kufah',
                    'Membentuk kepolisian',
                    'Memerangi Khawarij di Nahrawan'
                  ],
                  ignoreOrder: true,
                  extraTokens: ['Menulis Mushaf Utsmani'],
                  explanation: 'Tiga tindakan utama Ali bin Abi Thalib adalah memindahkan ibu kota ke Kufah, membentuk kepolisian, dan memerangi Khawarij.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'fiqih-5',
      title: 'Fiqih',
      subtitle: 'Syarat Sah Shalat (9) & Rukun Shalat (14)',
      icon: 'book',
      color: 'sky',
      units: [
        {
          id: 'k5-fiqih-u1',
          title: 'Unit 1: 9 Syarat Sah Shalat',
          subtitle: 'Islam, Berakal, Tamyiz, Hadats, Najis, Aurat, Waktu, Kiblat & Niat',
          color: 'sky',
          lessons: [
            {
              id: 'k5-f-l1',
              title: 'Level 1: Syarat 1–5 (Islam, Tamyiz, Wudhu & Najis)',
              subtitle: '3 golongan diangkat pena, tamyiz 7/10 thn & hukum asal suci',
              xpReward: 45,
              icon: 'star',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Syarat Sah Shalat 1–3 • Islam, Berakal & Tamyiz',
                  title: 'Islam, Berakal Sehat & Fase Tamyiz',
                  shortText:
                    'Sebelum shalat dikerjakan, ada 9 syarat sah yang harus terpenuhi. Tiga syarat pertamanya berkaitan dengan status dan kesadaran orang yang shalat.',
                  points: [
                    {
                      label: '1. Islam',
                      text: 'Syarat mutlak diterimanya amal (kebalikannya adalah kekafiran). Amalan kebaikan orang kafir dibalas di dunia, tetapi di akhirat Allah jadikan sia-sia bagaikan “debu yang beterbangan”.'
                    },
                    {
                      label: '2. Berakal',
                      text: 'Harus memiliki akal yang sehat (kebalikannya gila/hilang akal). Pena pencatat amal diangkat dari 3 golongan: (1) orang tidur hingga bangun, (2) anak kecil hingga baligh, dan (3) orang gila hingga berakal/sadar.'
                    },
                    {
                      label: '3. Tamyiz (7 & 10 Tahun)',
                      text: 'Fase anak sudah mulai bisa membedakan baik dan buruk. Usia 7 tahun anak mulai diperintahkan shalat, dan usia 10 tahun orang tua diperintahkan memukulnya (pukulan pendisiplinan yang tidak melukai) jika meninggalkan shalat (HR. Ahmad & Abu Dawud, hasan shahih).'
                    }
                  ],
                  highlight: 'Perintah shalat: usia 7 tahun • Pendisiplinan, dipukul jika meninggalkan: usia 10 tahun',
                  visual: 'fiqih-shalat',
                  mascotTip: 'Ingat 3 golongan yang diangkat pena pencatat amalnya: orang tidur, anak kecil belum baligh, dan orang gila!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Syarat Sah Shalat 4–5 • Raf’ul Hadats & Suci dari Najis',
                  title: 'Wudhu, Pembatal Wudhu & Hukum Asal Tempat Suci',
                  shortText:
                    'Orang yang hendak shalat wajib menghilangkan hadats kecil dengan wudhu (atau tayammum jika ada udzur) dan membersihkan najis.',
                  points: [
                    {
                      label: '4. Menghilangkan Hadats (Raf’ul Hadats)',
                      text: 'Membasuh muka dari tempat tumbuhnya rambut kepala bagian atas hingga bawah dagu (sudah termasuk berkumur-kumur/madmadah dan menghirup air ke hidung/istinsyaq). Membasuh kedua tangan wajib meliputi hingga ke siku.'
                    },
                    {
                      label: 'Pembatal Wudhu',
                      text: 'Di antaranya: keluarnya sesuatu dari dua jalan (kemaluan), memakan daging unta, serta hilangnya kesadaran baik karena tidur pulas maupun gila.'
                    },
                    {
                      label: '5. Suci dari Najis (3 Hal Utama)',
                      text: 'Wajib membersihkan najis dari: (1) Badan, (2) Pakaian, dan (3) Tempat shalat.'
                    },
                    {
                      label: 'Catatan Fiqih Saat Ragu',
                      text: 'Jika ragu apakah suatu tempat suci atau bernajis, berpegang pada hukum asal: hukum asal suatu tempat atau tanah adalah SUCI, maka shalatnya sah.'
                    }
                  ],
                  highlight: 'Basuh tangan sampai siku • Batal wudhu: keluar dari 2 jalan, makan daging unta, hilang kesadaran',
                  visual: 'fiqih-suci',
                  mascotTip: 'Kalau ragu suatu tempat terkena najis atau tidak, ingat hukum asalnya suci!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Pada usia berapakah anak mulai diperintahkan shalat dan usia berapa dipukul jika meninggalkannya?',
                  options: [
                    '5 tahun dan 7 tahun',
                    '7 tahun dan 10 tahun',
                    '6 tahun dan 9 tahun',
                    '8 tahun dan 12 tahun'
                  ],
                  correctIndex: 1,
                  explanation: 'Anak mulai diperintahkan shalat usia 7 tahun dan didisiplinkan jika meninggalkan shalat pada usia 10 tahun.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Jika seseorang hendak shalat namun ia ragu apakah tempat tersebut suci atau bernajis, bagaimana hukum shalatnya?',
                  options: [
                    'Tidak sah dan wajib pindah',
                    'Sah, karena hukum asal suatu tempat atau tanah adalah suci',
                    'Makruh dan harus diulangi di rumah',
                    'Batal jika tidak dicuci'
                  ],
                  correctIndex: 1,
                  explanation: 'Jika ragu, berpegang pada hukum asal bahwa suatu tempat atau tanah adalah suci, sehingga shalatnya sah.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan istilah bersuci & syarat shalat dengan penjelasannya!',
                  pairs: [
                    { id: 'f1', left: 'Tamyiz', right: 'Bisa membedakan hal baik dan buruk' },
                    { id: 'f2', left: 'Madmadah & Istinsyaq', right: 'Berkumur & menghirup air ke hidung' },
                    { id: 'f3', left: '3 Wajib Suci Najis', right: 'Badan, pakaian, dan tempat shalat' },
                    { id: 'f4', left: 'Pembatal Wudhu', right: 'Keluar dari 2 jalan, daging unta, hilang sadar' }
                  ],
                  explanation: 'Mantap! Syarat sah shalat bagian pertama sudah kamu kuasai.'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Pilih 3 golongan yang diangkat pena pencatat amalnya!',
                  correctTokens: [
                    'Orang tidur hingga bangun',
                    'Anak kecil hingga baligh',
                    'Orang gila hingga sadar'
                  ],
                  ignoreOrder: true,
                  extraTokens: ['Musafir di perjalanan'],
                  explanation: 'Pena pencatat amal diangkat dari 3 golongan: orang tidur hingga bangun, anak kecil hingga baligh, dan orang gila hingga sadar.'
                }
              ]
            },
            {
              id: 'k5-f-l2',
              title: 'Level 2: Syarat 6–9 (Aurat, Waktu, Kiblat & Niat)',
              subtitle: 'Batas aurat, dalil Al-A’raf 31, An-Nisaa 103 & Al-Israa 78',
              xpReward: 45,
              icon: 'shield',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Syarat Sah Shalat 6–9 • Aurat, Waktu, Kiblat & Niat',
                  title: 'Menutup Aurat, Waktu Shalat, Kiblat & Niat',
                  shortText:
                    'Empat syarat sah shalat berikutnya memastikan shalat kita sesuai aturan pakaian, waktu, arah, dan keikhlasan hati.',
                  points: [
                    {
                      label: '6. Menutup Aurat (QS. Al-A’raf: 31)',
                      text: 'Aurat laki-laki: dari pusar sampai dengan lutut. Aurat wanita merdeka: seluruh anggota tubuh kecuali wajah dan kedua telapak tangan. Dalil: “Yaa banii Aadama khudzuu ziinatakum ‘inda kulli masjid...” (pakailah pakaian indah/menutup aurat di setiap masjid).'
                    },
                    {
                      label: '7. Masuk Waktunya Shalat',
                      text: 'Shalat sebelum masuk waktunya tidak sah dan wajib diulangi saat waktu sudah masuk (QS. An-Nisaa: 103). Keistimewaan Shalat Subuh: disaksikan para malaikat (QS. Al-Israa: 78).'
                    },
                    {
                      label: '8. Menghadap Kiblat',
                      text: 'Mengarahkan wajah dan tubuh ke arah Masjidil Haram (Ka’bah) di Makkah.'
                    },
                    {
                      label: '9. Niat di Dalam Hati',
                      text: 'Syarat penyempurna yang letak dan tempatnya semata-mata di dalam hati (tidak dilafadzkan dengan lisan), berdalil HR. Bukhari & Muslim: “Innamal a’maalu bin niyyaat...”.'
                    }
                  ],
                  highlight: 'Shalat Subuh disaksikan malaikat (QS. Al-Israa: 78) • Niat di dalam hati, tidak dilafadzkan',
                  visual: 'fiqih-shalat',
                  mascotTip: 'Perhatikan batas aurat dan ingat bahwa niat letaknya semata-mata di dalam hati!'
                },
                {
                  id: 's2',
                  kind: 'choice',
                  prompt: 'Manakah batas aurat laki-laki dan wanita merdeka yang benar di dalam shalat?',
                  options: [
                    'Laki-laki dari leher ke lutut; wanita seluruh tubuh kecuali rambut',
                    'Laki-laki dari pusar sampai lutut; wanita seluruh tubuh kecuali wajah dan kedua telapak tangan',
                    'Laki-laki dari dada ke mata kaki; wanita hanya wajah',
                    'Keduanya sama-sama dari pusar sampai lutut'
                  ],
                  correctIndex: 1,
                  explanation: 'Aurat laki-laki adalah pusar sampai lutut; aurat wanita merdeka seluruh tubuh kecuali wajah dan kedua telapak tangan.'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Apa keistimewaan khusus Shalat Subuh sebagaimana termaktub dalam Surah Al-Israa ayat 78?',
                  options: [
                    'Boleh dikerjakan sebelum terbit fajar',
                    'Ibadah shalat yang disaksikan oleh para malaikat',
                    'Tidak wajib membaca Al-Fatihah',
                    'Boleh tanpa menghadap kiblat'
                  ],
                  correctIndex: 1,
                  explanation: 'Dalam QS. Al-Israa ayat 78 disebutkan keistimewaan Shalat Subuh yaitu disaksikan oleh para malaikat.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Di manakah letak niat sebagai syarat penyempurna sahnya shalat?',
                  options: [
                    'Dilafadzkan dengan suara keras oleh lisan',
                    'Semata-mata di dalam hati dan tidak dilafadzkan dengan lisan',
                    'Ditulis di kertas sebelum shalat',
                    'Diucapkan setelah salam'
                  ],
                  correctIndex: 1,
                  explanation: 'Niat letak dan tempatnya semata-mata di dalam hati dan tidak dilafadzkan dengan lisan.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan Syarat Sah Shalat 6–9 dengan penjelasannya!',
                  pairs: [
                    { id: 'f6', left: 'Menutup Aurat', right: 'Dalil QS. Al-A’raf ayat 31' },
                    { id: 'f7', left: 'Masuk Waktu Shalat', right: 'Wajib diulang jika sebelum waktunya (QS. An-Nisaa: 103)' },
                    { id: 'f8', left: 'Menghadap Kiblat', right: 'Mengarah ke Ka’bah di Masjidil Haram' },
                    { id: 'f9', left: 'Niat Shalat', right: 'Semata-mata di dalam hati (tidak dilafadzkan)' }
                  ],
                  explanation: 'Luar biasa! Kamu sudah menguasai seluruh 9 Syarat Sah Shalat.'
                }
              ]
            }
          ]
        },
        {
          id: 'k5-fiqih-u2',
          title: 'Unit 2: 14 Rukun Shalat & Bacaan Awal',
          subtitle: 'Daftar 14 rukun, akibat meninggalkan, cara duduk & Istiftah/Isti’adzah/Basmalah',
          color: 'sky',
          lessons: [
            {
              id: 'k5-f-l3',
              title: 'Level 3: 14 Rukun Shalat & Bacaan Pembuka',
              subtitle: 'Sengaja vs lupa, cara duduk, Takbiratul Ihram & makna bacaan',
              xpReward: 55,
              icon: 'crown',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Rukun Shalat (Ada 14 Rukun)',
                  title: 'Daftar 14 Rukun Shalat & Hukum Meninggalkannya',
                  shortText:
                    'Rukun shalat ada 14 dan tidak boleh ditinggalkan baik sengaja maupun tidak sengaja. Jika sengaja ditinggalkan → batal shalatnya. Jika tidak sengaja ditinggalkan → rukunnya harus diganti/diulang dan rakaatnya menjadi batal.',
                  points: [
                    {
                      label: 'Rukun 1–7',
                      text: '(1) Berdiri disertai kemampuan, (2) Takbiratul Ihram, (3) Membaca surah Al-Fatihah, (4) Ruku’, (5) Bangkit dari ruku’ (i’tidal), (6) Sujud di atas 7 anggota badan, (7) Tegak darinya (bangkit dari sujud secara sempurna).'
                    },
                    {
                      label: 'Rukun 8–14',
                      text: '(8) Duduk di antara dua sujud, (9) Thuma’ninah (tenang) di setiap rukun, (10) Tertib (berurutan), (11) Duduk Tasyahhud Akhir, (12) Bacaan Tasyahhud Akhir, (13) Bershalawat atas Nabi, (14) Salam.'
                    }
                  ],
                  highlight: 'Sengaja tinggalkan rukun = batal shalat • Tidak sengaja = wajib ganti/ulang & rakaatnya batal',
                  visual: 'fiqih-shalat',
                  mascotTip: 'Thuma’ninah (tenang sejenak di setiap rukun) dan Tertib (berurutan) juga termasuk rukun shalat!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Rincian Rukun 1 & 2 • Cara Duduk, Takbir & Bacaan Awal',
                  title: 'Berdiri, Takbiratul Ihram, Istiftah, Isti’adzah & Basmalah',
                  shortText:
                    'Berikut rincian penting untuk rukun pertama dan kedua beserta bacaan pembuka shalat:',
                  points: [
                    {
                      label: '1. Berdiri Disertai Kemampuan',
                      text: 'Pada shalat fardhu, jika tidak mampu berdiri diperbolehkan duduk dengan 3 cara: duduk sila, menjulurkan kakinya, atau duduk seperti duduk tasyahhud.'
                    },
                    {
                      label: '2. Takbiratul Ihram',
                      text: 'Berdasarkan hadits: “Pengharamnya adalah takbir, dan penghalalnya adalah salam.” (HR. At-Tirmidzi).'
                    },
                    {
                      label: 'Doa Istiftah (Sunnah)',
                      text: 'Hukumnya sunnah; jika seseorang lupa membacanya maka shalatnya tetap sah.'
                    },
                    {
                      label: 'Makna Isti’adzah (أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ)',
                      text: 'Artinya: “Aku berlindung kepada Allah dari godaan syaitan yang terkutuk.” Maknanya memohon agar dijauhkan dari makhluk yang dijauhkan dari rahmat Allah supaya baik urusan dunia dan agama.'
                    },
                    {
                      label: 'Makna Basmalah (بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ)',
                      text: 'Artinya: “Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang.” Maknanya meminta pertolongan dan keberkahan dari Allah dalam mengerjakan ibadah.'
                    }
                  ],
                  highlight: 'Pengharam shalat = takbir, penghalalnya = salam • Istiftah = sunnah',
                  visual: 'fiqih-shalat',
                  mascotTip: 'Jika lupa membaca doa istiftah, shalat tetap sah karena istiftah hukumnya sunnah!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Berapa jumlah keseluruhan rukun shalat, dan apa akibatnya jika seseorang sengaja meninggalkan salah satunya?',
                  options: [
                    '9 rukun; rakaat saja yang diulang',
                    '14 rukun; shalatnya batal',
                    '12 rukun; shalat tetap sah',
                    '17 rukun; cukup baca istighfar'
                  ],
                  correctIndex: 1,
                  explanation: 'Rukun shalat berjumlah 14; jika sengaja ditinggalkan maka shalatnya batal.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Berdasarkan hadits HR. At-Tirmidzi, pengharam shalat adalah takbir, sedangkan penghalalnya adalah ...',
                  options: ['Ruku’', 'Sujud', 'Salam', 'Membaca Al-Fatihah'],
                  correctIndex: 2,
                  explanation: 'Pengharam shalat adalah takbir (Takbiratul Ihram) dan penghalalnya adalah salam.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan istilah dalam rukun & bacaan awal shalat dengan artinya!',
                  pairs: [
                    { id: 'rk1', left: 'Thuma’ninah', right: 'Sikap tenang sejenak di setiap rukun' },
                    { id: 'rk2', left: 'Doa Istiftah', right: 'Hukumnya sunnah (lupa tetap sah)' },
                    { id: 'rk3', left: 'Isti’adzah', right: 'Berlindung dari godaan syaitan terkutuk' },
                    { id: 'rk4', left: 'Basmalah', right: 'Meminta pertolongan & keberkahan Allah' }
                  ],
                  explanation: 'Luar biasa! Materi Fiqih Kelas 5 sudah tuntas kamu pahami.'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Pilih 3 cara duduk yang diperbolehkan pada shalat fardhu apabila tidak mampu berdiri!',
                  correctTokens: [
                    'Duduk sila',
                    'Menjulurkan kakinya',
                    'Duduk seperti duduk tasyahhud'
                  ],
                  ignoreOrder: true,
                  extraTokens: ['Berdiri miring'],
                  explanation: 'Jika tidak mampu berdiri pada shalat fardhu, diperbolehkan duduk sila, menjulurkan kaki, atau duduk seperti duduk tasyahhud.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'bahasa-arab-5',
      title: 'Bahasa Arab',
      subtitle: 'Zharaf Makan, Huna/Hunaka & Dhamir',
      icon: 'languages',
      color: 'violet',
      units: [
        {
          id: 'k5-ba-u1',
          title: 'Unit 1: Kata Posisi (Zharaf Makan) & Akhiran -i',
          subtitle: 'Bab I — 8 kosakata posisi, kaidah kasrah (-i) & contoh benar vs salah',
          color: 'violet',
          lessons: [
            {
              id: 'k5-ba-l1',
              title: 'Level 1: Kenal 8 Kata Posisi & Aturan Kasrah (-i)',
              subtitle: 'Arti fii, ‘ala, fauqa, tahta, amama, wara’a, janiba, baina',
              xpReward: 45,
              icon: 'star',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Bab I • 8 Kosakata Keterangan Tempat (Zharaf Makan)',
                  title: 'Hafalkan 8 Kata Posisi dengan Mudah!',
                  shortText:
                    'Kata keterangan tempat (Zharaf Makan) menjelaskan posisi sebuah benda. Perhatikan perbedaan antara “di atas menempel” (عَلَى) dan “di atas ada jarak” (فَوْقَ)!',
                  points: [
                    {
                      label: '1. Kelompok Atas, Bawah & Dalam',
                      lines: [
                        { arabic: 'فِي', latin: 'Fii', text: 'Di dalam' },
                        { arabic: 'عَلَى', latin: '‘Ala', text: 'Di atas (menempel pada benda)' },
                        { arabic: 'فَوْقَ', latin: 'Fauqa', text: 'Di atas (ada jarak, misal lampu di atas meja)' },
                        { arabic: 'تَحْتَ', latin: 'Tahta', text: 'Di bawah' }
                      ]
                    },
                    {
                      label: '2. Kelompok Depan, Belakang, Samping & Antara',
                      lines: [
                        { arabic: 'أَمَامَ', latin: 'Amama', text: 'Di depan' },
                        { arabic: 'وَرَاءَ', latin: 'Wara’a', text: 'Di belakang' },
                        { arabic: 'جَانِبَ', latin: 'Janiba', text: 'Di samping' },
                        { arabic: 'بَيْنَ', latin: 'Baina', text: 'Di antara' }
                      ]
                    }
                  ],
                  highlight: 'Bedakan: عَلَى (‘ala) = menempel • فَوْقَ (fauqa) = di atas ada jarak',
                  visual: 'arabic-zharaf',
                  mascotTip: 'Lihat gambar bola di atas: فِي di dalam, عَلَى menempel di atas, فَوْقَ melayang di atas, تَحْتَ di bawah!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Bab I • Kaidah Akhiran Kasrah (-i)',
                  title: 'Setelah Kata Posisi, Harakat Akhir Wajib KASRAH (-i)!',
                  shortText:
                    'Jika sebuah kata benda didahului oleh kata posisi (seperti فِي, عَلَى, تَحْتَ, وَرَاءَ), maka harakat huruf terakhir kata benda tersebut berubah menjadi Kasrah (bunyi “i”).',
                  points: [
                    {
                      label: 'Contoh 1 — Di Atas Meja',
                      lines: [
                        {
                          status: 'correct',
                          arabic: 'عَلَى الْمَكْتَبِ',
                          latin: '‘Alal Maktabi',
                          text: 'Akhiran kasrah “-i” (tepat)'
                        },
                        {
                          status: 'wrong',
                          arabic: 'عَلَى الْمَكْتَبُ',
                          latin: '‘Alal Maktabu',
                          text: 'Akhiran dhammah “-u” (salah)'
                        }
                      ]
                    },
                    {
                      label: 'Contoh 2 — Di Dalam Kelas',
                      lines: [
                        {
                          status: 'correct',
                          arabic: 'فِي الْفَصْلِ',
                          latin: 'Fil Fashli',
                          text: 'Akhiran kasrah “-i” (tepat)'
                        },
                        {
                          status: 'wrong',
                          arabic: 'فِي الْفَصْلَ',
                          latin: 'Fil Fashla',
                          text: 'Akhiran fathah “-a” (salah)'
                        }
                      ]
                    },
                    {
                      label: 'Kosakata Benda Sekitar',
                      lines: [
                        { arabic: 'الْمَكْتَبُ', latin: 'Al-Maktabu', text: 'Meja' },
                        { arabic: 'الْفَصْلُ', latin: 'Al-Fashlu', text: 'Kelas' },
                        { arabic: 'الْبَيْتُ', latin: 'Al-Baitu', text: 'Rumah' },
                        { arabic: 'الْمَسْجِدُ', latin: 'Al-Masjidu', text: 'Masjid' },
                        { arabic: 'الْقَلَمُ', latin: 'Al-Qalamu', text: 'Pulpen' },
                        { arabic: 'الْكِتَابُ', latin: 'Al-Kitaabu', text: 'Buku' }
                      ]
                    }
                  ],
                  highlight: 'Rumus cepat: Kata Posisi + Kata Benda berakhiran KASRAH (-i)',
                  visual: 'arabic-zharaf',
                  mascotTip: 'Setiap melihat kata فِي atau عَلَى atau وَرَاءَ di depan benda, langsung cek huruf terakhir bendanya berbaris kasrah (-i)!'
                },
                {
                  id: 's3',
                  kind: 'match',
                  prompt: 'Pasangkan kata posisi (Zharaf Makan) dengan artinya!',
                  pairs: [
                    { id: 'ba1', left: 'عَلَى (‘Ala)', right: 'Di atas (menempel)' },
                    { id: 'ba2', left: 'فَوْقَ (Fauqa)', right: 'Di atas (ada jarak)' },
                    { id: 'ba3', left: 'وَرَاءَ (Wara’a)', right: 'Di belakang' },
                    { id: 'ba4', left: 'بَيْنَ (Baina)', right: 'Di antara' }
                  ],
                  explanation: 'Bagus sekali! Kamu sudah hafal arti kata posisi dengan tepat.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Manakah penulisan yang BENAR sesuai kaidah setelah kata posisi?',
                  options: [
                    'عَلَى الْمَكْتَبُ (‘Alal Maktabu — akhiran -u)',
                    'عَلَى الْمَكْتَبِ (‘Alal Maktabi — akhiran -i)',
                    'فِي الْفَصْلَ (Fil Fashla — akhiran -a)',
                    'فِي الْفَصْلُ (Fil Fashlu — akhiran -u)'
                  ],
                  correctIndex: 1,
                  explanation: 'Kata benda setelah kata posisi (عَلَى / فِي) wajib berharakat akhir Kasrah (bunyi -i): عَلَى الْمَكْتَبِ.'
                },
                {
                  id: 's5',
                  kind: 'arrange',
                  prompt: 'Susun kata-kata ini menjadi kalimat: “Pulpen itu di atas meja”!',
                  correctTokens: ['الْقَلَمُ', 'عَلَى', 'الْمَكْتَبِ'],
                  extraTokens: ['هُنَاكَ'],
                  explanation: 'Kalimat yang benar adalah الْقَلَمُ عَلَى الْمَكْتَبِ (Al-qalamu ‘alal maktabi).'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Apa arti dari kata posisi جَانِبَ (Janiba) dan تَحْتَ (Tahta) secara berurutan?',
                  options: [
                    'Di depan dan di belakang',
                    'Di samping dan di bawah',
                    'Di dalam dan di antara',
                    'Di atas menempel dan di atas ada jarak'
                  ],
                  correctIndex: 1,
                  explanation: 'جَانِبَ (Janiba) berarti di samping, sedangkan تَحْتَ (Tahta) berarti di bawah.'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Manakah penulisan yang BENAR untuk arti “Di dalam rumah” sesuai kaidah kasrah (-i)?',
                  options: [
                    'فِي الْبَيْتِ (Fil Baiti)',
                    'فِي الْبَيْتُ (Fil Baitu)',
                    'فِي الْبَيْتَ (Fil Baita)',
                    'فِي بَيْتٌ (Fii Baitun)'
                  ],
                  correctIndex: 0,
                  explanation: 'Setelah kata posisi فِي, huruf terakhir kata benda الْمَكْتَبِ/الْبَيْتِ wajib berharakat kasrah (-i): فِي الْبَيْتِ.'
                }
              ]
            },
            {
              id: 'k5-ba-l2',
              title: 'Level 2: Kalimat Posisi, Tanya Jawab & Mudzakkar/Muannats',
              subtitle: 'Latihan baca kalimat posisi & membedakan jenis kata benda',
              xpReward: 50,
              icon: 'book',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Bab I • Penerapan Kalimat & Jenis Kata Benda',
                  title: 'Membaca Kalimat Posisi & Mudzakkar vs Muannats',
                  shortText:
                    'Dalam bacaan Bahasa Arab, kata posisi juga sering dipakai pada kalimat tanya dan keterangan letak. Ketuk kata Arab di bawah untuk melihat arti perkata!',
                  perKataSentences: [
                    {
                      id: 'k5-b1-s1',
                      arabic: 'مَنْ فِي الْمَسْجِدِ؟',
                      translation: 'Siapa yang ada di dalam masjid?',
                      words: [
                        { ar: 'مَنْ', tr: 'man', id: 'siapa', type: 'Kata Tanya' },
                        { ar: 'فِي', tr: 'fî', id: 'di / di dalam', type: 'Zharaf / Harf Jar' },
                        { ar: 'الْمَسْجِدِ', punct: '؟', tr: 'al-masjidi', id: 'masjid (akhiran kasrah -i)', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'k5-b1-s2',
                      arabic: 'هَلْ الأُسْتَاذُ فِي الْفَصْلِ؟',
                      translation: 'Apakah ustadz di dalam kelas?',
                      words: [
                        { ar: 'هَلْ', tr: 'hal', id: 'apakah', type: 'Huruf Istifham' },
                        { ar: 'الأُسْتَاذُ', tr: 'al-ustâdzu', id: 'ustadz / guru', type: 'Isim' },
                        { ar: 'فِي', tr: 'fî', id: 'di / di dalam', type: 'Zharaf / Harf Jar' },
                        { ar: 'الْفَصْلِ', punct: '؟', tr: 'al-fashli', id: 'kelas (akhiran kasrah -i)', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'k5-b1-s3',
                      arabic: 'وَرَاءَ الْبَيْتِ بُسْتَانٌ.',
                      translation: 'Di belakang rumah ada kebun.',
                      words: [
                        { ar: 'وَرَاءَ', tr: 'warâ’a', id: 'di belakang', type: 'Zharaf Makan' },
                        { ar: 'الْبَيْتِ', tr: 'al-bayti', id: 'rumah (akhiran kasrah -i)', type: 'Mudhaf Ilaih' },
                        { ar: 'بُسْتَانٌ', punct: '.', tr: 'bustânun', id: 'kebun', type: 'Isim Mudzakkar' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Contoh Kalimat Tanya & Posisi',
                      lines: [
                        {
                          arabic: 'مَنْ فِي الْمَسْجِدِ؟',
                          latin: 'Man fil masjidi?',
                          text: 'Siapa yang ada di dalam masjid?'
                        },
                        {
                          arabic: 'هَلْ الأُسْتَاذُ فِي الْفَصْلِ؟',
                          latin: 'Halil ustaadzu fil fashli?',
                          text: 'Apakah ustadz di dalam kelas?'
                        },
                        {
                          arabic: 'وَرَاءَ الْبَيْتِ بُسْتَانٌ',
                          latin: 'Wara’al baiti bustaanun',
                          text: 'Di belakang rumah ada kebun'
                        }
                      ]
                    },
                    {
                      label: 'Kosakata Tambahan Penting',
                      lines: [
                        { arabic: 'الْبُسْتَانُ', latin: 'Al-Bustaanu', text: 'Kebun' },
                        { arabic: 'الطَّرِيقُ', latin: 'Ath-Thariiqu', text: 'Jalan' },
                        { arabic: 'الصُّنْدُوقُ', latin: 'Ash-Shunduuqu', text: 'Kotak' },
                        { arabic: 'إِمَامٌ', latin: 'Imaamun', text: 'Imam' },
                        { arabic: 'بِسَاطٌ', latin: 'Bisaathun', text: 'Karpet / tikar' }
                      ]
                    },
                    {
                      label: 'Mudzakkar (Laki-laki) vs Muannats (Perempuan)',
                      text: 'Mudzakkar umumnya TIDAK berakhiran ta marbuthah (ة), sedangkan Muannats umumnya berakhiran ta marbuthah (ة).',
                      lines: [
                        {
                          arabic: 'قَلَمٌ • كِتَابٌ • بَيْتٌ',
                          text: 'Contoh Mudzakkar (tanpa ة): pulpen, buku, rumah'
                        },
                        {
                          arabic: 'مَحْفَظَةٌ • نَافِذَةٌ • كُرَّاسَةٌ',
                          text: 'Contoh Muannats (berakhiran ة): tas, jendela, buku tulis'
                        }
                      ]
                    }
                  ],
                  highlight: 'Ciri mudah Muannats: ada huruf ة (ta marbuthah) di akhir kata!',
                  visual: 'arabic-zharaf',
                  mascotTip: 'Jika ada soal tanya letak atau minta contoh Mudzakkar vs Muannats, ingat ciri ta marbuthah (ة)!'
                },
                {
                  id: 's2',
                  kind: 'choice',
                  prompt: 'Apa arti dari kosakata الْبُسْتَانُ (Al-Bustaanu)?',
                  options: ['Rumah', 'Meja', 'Kebun', 'Kamar'],
                  correctIndex: 2,
                  explanation: 'الْبُسْتَانُ (Al-Bustaanu) artinya kebun.'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Manakah kelompok kata berikut yang termasuk jenis Muannats (berakhiran ة)?',
                  options: [
                    'قَلَمٌ – كِتَابٌ – بَيْتٌ',
                    'مَحْفَظَةٌ – نَافِذَةٌ – كُرَّاسَةٌ',
                    'فَصْلٌ – مَسْجِدٌ – مَكْتَبٌ',
                    'مَيْدَانٌ – سُوْقٌ – بُسْتَانٌ'
                  ],
                  correctIndex: 1,
                  explanation: 'مَحْفَظَةٌ (tas), نَافِذَةٌ (jendela), dan كُرَّاسَةٌ (buku tulis) berakhiran ta marbuthah (ة), sehingga termasuk Muannats.'
                },
                {
                  id: 's4',
                  kind: 'arrange',
                  prompt: 'Susun kata berikut menjadi kalimat tanya: “Apakah ustadz di dalam kelas?”',
                  correctTokens: ['هَلْ', 'الأُسْتَاذُ', 'فِي', 'الْفَصْلِ', '؟'],
                  extraTokens: ['هُنَا'],
                  explanation: 'Susunan kalimat tanya yang tepat: هَلْ الأُسْتَاذُ فِي الْفَصْلِ ؟'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan kosakata tambahan Bab I dengan artinya!',
                  pairs: [
                    { id: 'ba5-1', left: 'الطَّرِيقُ (Ath-Thariiqu)', right: 'Jalan' },
                    { id: 'ba5-2', left: 'الصُّنْدُوقُ (Ash-Shunduuqu)', right: 'Kotak' },
                    { id: 'ba5-3', left: 'إِمَامٌ (Imaamun)', right: 'Imam' },
                    { id: 'ba5-4', left: 'بِسَاطٌ (Bisaathun)', right: 'Karpet / tikar' }
                  ],
                  explanation: 'Hebat! Kamu sudah menguasai kosakata tambahan Bab I.'
                },
                {
                  id: 's6',
                  kind: 'choice',
                  prompt: 'Manakah kelompok kata berikut yang termasuk jenis Mudzakkar (tanpa akhiran ta marbuthah ة)?',
                  options: [
                    'قَلَمٌ – كِتَابٌ – بَيْتٌ',
                    'مَحْفَظَةٌ – نَافِذَةٌ – كُرَّاسَةٌ',
                    'مَحْفَظَةٌ – قَلَمٌ – بَيْتٌ',
                    'كُرَّاسَةٌ – نَافِذَةٌ – كِتَابٌ'
                  ],
                  correctIndex: 0,
                  explanation: 'قَلَمٌ (pulpen), كِتَابٌ (buku), dan بَيْتٌ (rumah) tidak berakhiran ة, sehingga termasuk Mudzakkar.'
                }
              ]
            }
          ]
        },
        {
          id: 'k5-ba-u2',
          title: 'Unit 2: Kata Tunjuk Tempat (Huna & Hunaka)',
          subtitle: 'Bab II — Rumus Pola 1 (tanpa Al, -un) vs Pola 2 (pakai Al, -u)',
          color: 'violet',
          lessons: [
            {
              id: 'k5-ba-l3',
              title: 'Level 3: Rahasia Pola Depan & Belakang (Huna / Hunaka)',
              subtitle: 'Kapan pakai tanwin (-un) dan kapan pakai Alif Lam (Al-...-u)',
              xpReward: 50,
              icon: 'shield',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Bab II • Pola 1: Kata Tunjuk di DEPAN',
                  title: 'Huna (هُنَا) & Hunaka (هُنَاكَ) di Awal Kalimat',
                  shortText:
                    'Huna (هُنَا) berarti “Di sini” dan Hunaka (هُنَاكَ) berarti “Di sana”. Aturan pemakaian Alif Lam (ال) tergantung posisi Huna/Hunaka di kalimat! Ketuk kata Arab di bawah untuk melihat arti perkata.',
                  perKataSentences: [
                    {
                      id: 'k5-b2-s1',
                      arabic: 'هُنَا فَصْلٌ.',
                      translation: 'Di sini (ada) kelas.',
                      words: [
                        { ar: 'هُنَا', tr: 'hunâ', id: 'di sini', type: 'Kata Tunjuk Tempat' },
                        { ar: 'فَصْلٌ', punct: '.', tr: 'fashlun', id: 'kelas (tanpa Al, tanwin -un)', type: 'Isim Nakirah' }
                      ]
                    },
                    {
                      id: 'k5-b2-s2',
                      arabic: 'هُنَاكَ بَيْتٌ.',
                      translation: 'Di sana (ada) rumah.',
                      words: [
                        { ar: 'هُنَاكَ', tr: 'hunâka', id: 'di sana', type: 'Kata Tunjuk Tempat' },
                        { ar: 'بَيْتٌ', punct: '.', tr: 'baytun', id: 'rumah (tanpa Al, tanwin -un)', type: 'Isim Nakirah' }
                      ]
                    },
                    {
                      id: 'k5-b2-s3',
                      arabic: 'هُنَا مَيْدَانٌ.',
                      translation: 'Di sini (ada) lapangan.',
                      words: [
                        { ar: 'هُنَا', tr: 'hunâ', id: 'di sini', type: 'Kata Tunjuk Tempat' },
                        { ar: 'مَيْدَانٌ', punct: '.', tr: 'maydânun', id: 'lapangan (tanpa Al, tanwin -un)', type: 'Isim Nakirah' }
                      ]
                    },
                    {
                      id: 'k5-b2-s4',
                      arabic: 'هُنَاكَ سُوْقٌ.',
                      translation: 'Di sana (ada) pasar.',
                      words: [
                        { ar: 'هُنَاكَ', tr: 'hunâka', id: 'di sana', type: 'Kata Tunjuk Tempat' },
                        { ar: 'سُوْقٌ', punct: '.', tr: 'sûqun', id: 'pasar (tanpa Al, tanwin -un)', type: 'Isim Nakirah' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Rumus Pola 1 (Kata Tunjuk di DEPAN)',
                      text: 'Huna/Hunaka + Benda (-un). Jika Huna atau Hunaka di awal kalimat, kata benda setelahnya TIDAK boleh pakai “Alif Lam (ال)” dan HARUS berakhiran tanwin (-un / benda nakirah).'
                    },
                    {
                      label: 'Perbandingan Benar vs Salah (Pola 1)',
                      lines: [
                        {
                          status: 'correct',
                          arabic: 'هُنَا فَصْلٌ',
                          latin: 'Huna fashlun',
                          text: 'Di sini (ada) kelas — tanpa Al, berakhiran -un'
                        },
                        {
                          status: 'wrong',
                          arabic: 'هُنَا الْفَصْلُ',
                          latin: 'Huna al-fashlu',
                          text: 'Salah karena masih memakai Alif Lam (ال)'
                        }
                      ]
                    },
                    {
                      label: 'Contoh Lain Pola 1',
                      lines: [
                        { arabic: 'هُنَاكَ بَيْتٌ', latin: 'Hunaka baitun', text: 'Di sana ada rumah' },
                        { arabic: 'هُنَا مَيْدَانٌ', latin: 'Huna maidaanun', text: 'Di sini ada lapangan' },
                        { arabic: 'هُنَاكَ سُوْقٌ', latin: 'Hunaka suuqun', text: 'Di sana ada pasar' }
                      ]
                    }
                  ],
                  highlight: 'Di DEPAN → Tanpa “Al”, berakhiran tanwin (-un): هُنَا فَصْلٌ / هُنَاكَ بَيْتٌ',
                  visual: 'arabic-huna',
                  mascotTip: 'Ingat trik mudahnya: kalau هُنَا/هُنَاكَ di DEPAN, kata bendanya polos tanpa “Al” dan bertanwin (-un)!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Bab II • Pola 2: Kata Tunjuk di BELAKANG',
                  title: 'Huna (هُنَا) & Hunaka (هُنَاكَ) di Akhir Kalimat',
                  shortText:
                    'Kebalikan dari Pola 1! Jika Huna atau Hunaka berada di akhir kalimat, kata benda di depannya wajib memakai Alif Lam dan berakhiran dhammah (-u). Ketuk kata Arab di bawah untuk melihat arti perkata.',
                  perKataSentences: [
                    {
                      id: 'k5-b2-s5',
                      arabic: 'الْفَصْلُ هُنَا.',
                      translation: 'Kelas itu di sini.',
                      words: [
                        { ar: 'الْفَصْلُ', tr: 'al-fashlu', id: 'kelas itu (pakai Al, akhiran -u)', type: 'Isim Ma’rifat' },
                        { ar: 'هُنَا', punct: '.', tr: 'hunâ', id: 'di sini', type: 'Kata Tunjuk Tempat' }
                      ]
                    },
                    {
                      id: 'k5-b2-s6',
                      arabic: 'الْبَيْتُ هُنَاكَ.',
                      translation: 'Rumah itu di sana.',
                      words: [
                        { ar: 'الْبَيْتُ', tr: 'al-baytu', id: 'rumah itu (pakai Al, akhiran -u)', type: 'Isim Ma’rifat' },
                        { ar: 'هُنَاكَ', punct: '.', tr: 'hunâka', id: 'di sana', type: 'Kata Tunjuk Tempat' }
                      ]
                    },
                    {
                      id: 'k5-b2-s7',
                      arabic: 'الْمَيْدَانُ هُنَا.',
                      translation: 'Lapangan itu di sini.',
                      words: [
                        { ar: 'الْمَيْدَانُ', tr: 'al-maydânu', id: 'lapangan itu (pakai Al, akhiran -u)', type: 'Isim Ma’rifat' },
                        { ar: 'هُنَا', punct: '.', tr: 'hunâ', id: 'di sini', type: 'Kata Tunjuk Tempat' }
                      ]
                    },
                    {
                      id: 'k5-b2-s8',
                      arabic: 'السُّوْقُ هُنَاكَ.',
                      translation: 'Pasar itu di sana.',
                      words: [
                        { ar: 'السُّوْقُ', tr: 'as-sûqu', id: 'pasar itu (pakai Al, akhiran -u)', type: 'Isim Ma’rifat' },
                        { ar: 'هُنَاكَ', punct: '.', tr: 'hunâka', id: 'di sana', type: 'Kata Tunjuk Tempat' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Rumus Pola 2 (Kata Tunjuk di BELAKANG)',
                      text: 'Al-Benda (-u) + Huna/Hunaka. Kata benda sebelumnya HARUS menggunakan “Al (ال)” dan berakhiran dhammah (-u / benda makrifat).'
                    },
                    {
                      label: 'Perbandingan Benar vs Salah (Pola 2)',
                      lines: [
                        {
                          status: 'correct',
                          arabic: 'الْفَصْلُ هُنَا',
                          latin: 'Al-fashlu huna',
                          text: 'Kelas itu di sini — memakai Al-, akhiran -u'
                        },
                        {
                          status: 'wrong',
                          arabic: 'فَصْلٌ هُنَا',
                          latin: 'Fashlun huna',
                          text: 'Salah karena tidak memakai Alif Lam (ال)'
                        }
                      ]
                    },
                    {
                      label: 'Pasangan Perubahan Pola 1 ↔ Pola 2',
                      lines: [
                        {
                          arabic: 'هُنَا مَيْدَانٌ  ↔  الْمَيْدَانُ هُنَا',
                          text: 'Di sini ada lapangan ↔ Lapangan itu di sini'
                        },
                        {
                          arabic: 'هُنَاكَ سُوْقٌ  ↔  السُّوْقُ هُنَاكَ',
                          text: 'Di sana ada pasar ↔ Pasar itu di sana'
                        },
                        {
                          arabic: 'هُنَا نَافِذَةٌ  ↔  النَّافِذَةُ هُنَا',
                          text: 'Di sini ada jendela ↔ Jendela itu di sini'
                        }
                      ]
                    }
                  ],
                  highlight: 'Di BELAKANG → Pakai “Al-” dan akhiran dhammah (-u): الْفَصْلُ هُنَا',
                  visual: 'arabic-huna',
                  mascotTip: 'Coba hafalkan pasangan ini: هُنَاكَ سُوْقٌ (depan, tanpa Al, -un) ↔ السُّوْقُ هُنَاكَ (belakang, pakai Al, -u)!'
                },
                {
                  id: 's3',
                  kind: 'choice',
                  prompt: 'Manakah kalimat yang BENAR untuk arti “Di sana (ada) rumah” (Kata Tunjuk di depan)?',
                  options: [
                    'الْبَيْتُ هُنَاكَ',
                    'هُنَاكَ بَيْتٌ',
                    'هُنَاكَ الْبَيْتُ',
                    'بَيْتٌ هُنَاكَ'
                  ],
                  correctIndex: 1,
                  explanation: 'Karena kata tunjuknya di depan (di sana ada rumah), maka tanpa Alif Lam dan berakhiran tanwin (-un): هُنَاكَ بَيْتٌ.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Jika kalimat هُنَاكَ سُوْقٌ diubah dengan meletakkan kata هُنَاكَ di belakang, bentuk yang benar adalah ...',
                  options: [
                    'سُوْقٌ هُنَاكَ',
                    'السُّوْقُ هُنَاكَ',
                    'السُّوْقِ هُنَاكَ',
                    'هُنَا السُّوْقُ'
                  ],
                  correctIndex: 1,
                  explanation: 'Saat هُنَاكَ diletakkan di belakang, kata benda di depannya wajib memakai Alif Lam dan berakhiran -u: السُّوْقُ هُنَاكَ.'
                },
                {
                  id: 's5',
                  kind: 'match',
                  prompt: 'Pasangkan kalimat Pola 1 (tanpa Al) dengan bentuk Pola 2 (pakai Al) yang tepat!',
                  pairs: [
                    { id: 'hn1', left: 'هُنَا فَصْلٌ', right: 'الْفَصْلُ هُنَا' },
                    { id: 'hn2', left: 'هُنَا مَيْدَانٌ', right: 'الْمَيْدَانُ هُنَا' },
                    { id: 'hn3', left: 'هُنَاكَ سُوْقٌ', right: 'السُّوْقُ هُنَاكَ' },
                    { id: 'hn4', left: 'هُنَا نَافِذَةٌ', right: 'النَّافِذَةُ هُنَا' }
                  ],
                  explanation: 'Hebat! Kamu sudah menguasai perubahan Pola 1 dan Pola 2 dengan lancar.'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Susun kata berikut menjadi kalimat Pola 1: “Di sini ada kelas.”',
                  correctTokens: ['هُنَا', 'فَصْلٌ'],
                  extraTokens: ['الْفَصْلُ', 'هُنَاكَ'],
                  explanation: 'Pada Pola 1 (kata tunjuk di depan), kata bendanya tanpa Alif Lam dan berakhiran tanwin (-un): هُنَا فَصْلٌ.'
                },
                {
                  id: 's7',
                  kind: 'arrange',
                  prompt: 'Susun kata berikut menjadi kalimat Pola 2: “Rumah itu di sana.”',
                  correctTokens: ['الْبَيْتُ', 'هُنَاكَ'],
                  extraTokens: ['بَيْتٌ', 'هُنَا'],
                  explanation: 'Pada Pola 2 (kata tunjuk di belakang), kata bendanya wajib memakai Alif Lam dan berakhiran dhammah (-u): الْبَيْتُ هُنَاكَ.'
                }
              ]
            }
          ]
        },
        {
          id: 'k5-ba-u3',
          title: 'Unit 3: Kata Ganti Kepemilikan (Dhamir)',
          subtitle: 'Bab III — Akhiran -ii, -uka, -uki, -uhu, -uha, -una & ungkapan punya',
          color: 'violet',
          lessons: [
            {
              id: 'k5-ba-l4',
              title: 'Level 4: Mengubah Kata Benda Jadi Milikku, Milikmu, Miliknya',
              subtitle: 'Rumus 6 Dhamir Kepemilikan & Contoh Bacaan',
              xpReward: 55,
              icon: 'crown',
              steps: [
                {
                  id: 's1',
                  kind: 'teach',
                  badge: 'Bab III • Tabel 6 Kata Ganti Kepemilikan (Dhamir)',
                  title: 'Rumus Akhiran Milik Saya, Kamu, Dia & Kita',
                  shortText:
                    'Untuk menunjukkan kepemilikan pada kata benda (contoh kata dasar كِتَابٌ / Kitabun = buku), cukup ubah bagian akhir katanya sesuai pemiliknya! (Catatan: Lk = Laki-laki, Pr = Perempuan).',
                  points: [
                    {
                      label: 'Daftar 6 Dhamir Kepemilikan (Dasar: كِتَابٌ / Kitabun)',
                      lines: [
                        { arabic: 'كِتَابِيْ', latin: 'Kitabii (-ii)', text: 'Saya (أَنَا) → Bukuku (contoh lain: قَلَمِيْ = pena milik saya)' },
                        { arabic: 'كِتَابُكَ', latin: 'Kitabuka (-uka)', text: 'Kamu Lk (أَنْتَ) → Bukumu Lk (contoh: مَحْفَظَتُكَ = tasmu Lk)' },
                        { arabic: 'كِتَابُكِ', latin: 'Kitabuki (-uki)', text: 'Kamu Pr (أَنْتِ) → Bukumu Pr' },
                        { arabic: 'كِتَابُهُ', latin: 'Kitabuhu (-uhu)', text: 'Dia Lk (هُوَ) → Bukunya Lk' },
                        { arabic: 'كِتَابُهَا', latin: 'Kitabuha (-uha)', text: 'Dia Pr (هِيَ) → Bukunya Pr' },
                        { arabic: 'كِتَابُنَا', latin: 'Kitabuna (-una)', text: 'Kita (نَحْنُ) → Buku kita' }
                      ]
                    }
                  ],
                  highlight: 'Saya (-ii) • Kamu Lk (-uka) • Kamu Pr (-uki) • Dia Lk (-uhu) • Dia Pr (-uha) • Kita (-una)',
                  visual: 'arabic-dhamir',
                  mascotTip: 'Perhatikan harakatnya: ـكَ (-uka) untuk laki-laki, sedangkan ـكِ (-uki) untuk perempuan!'
                },
                {
                  id: 's2',
                  kind: 'teach',
                  badge: 'Bab III • Kosakata Bacaan & Ungkapan Kepunyaan',
                  title: 'Ungkapan “Saya Punya / Dia Punya” dalam Bacaan',
                  shortText:
                    'Selain akhiran pada benda, dalam bacaan juga sering dipakai pola “لِـ + kata ganti” untuk menyebut kepemilikan. Ketuk kata Arab di bawah untuk melihat arti perkata!',
                  perKataSentences: [
                    {
                      id: 'k5-b3-s1',
                      arabic: 'أَنَا تِلْمِيْذٌ لِيْ قَلَمٌ فِي الْجَيْبِ.',
                      translation: 'Aku seorang murid, aku punya pulpen di dalam saku.',
                      words: [
                        { ar: 'أَنَا', tr: 'anâ', id: 'saya', type: 'Dhomir' },
                        { ar: 'تِلْمِيْذٌ', tr: 'tilmîdzun', id: 'murid (laki-laki)', type: 'Isim Mudzakkar' },
                        { ar: 'لِيْ', tr: 'lî', id: 'saya punya', type: 'Kepemilikan' },
                        { ar: 'قَلَمٌ', tr: 'qalamun', id: 'pulpen', type: 'Isim Mudzakkar' },
                        { ar: 'فِي', tr: 'fî', id: 'di dalam', type: 'Harf Jar' },
                        { ar: 'الْجَيْبِ', punct: '.', tr: 'al-jaybi', id: 'kantong / saku', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'k5-b3-s2',
                      arabic: 'خِزَانَتُهَا فِي الْحُجْرَةِ.',
                      translation: 'Lemarinya (perempuan) berada di dalam kamar.',
                      words: [
                        { ar: 'خِزَانَتُهَا', tr: 'khizânatuhâ', id: 'lemarinya (dia perempuan)', type: 'Isim + Dhamir -uha' },
                        { ar: 'فِي', tr: 'fî', id: 'di dalam', type: 'Harf Jar' },
                        { ar: 'الْحُجْرَةِ', punct: '.', tr: 'al-hujrati', id: 'kamar (akhiran kasrah -i)', type: 'Isim Majrur' }
                      ]
                    },
                    {
                      id: 'k5-b3-s3',
                      arabic: 'مَحْفَظَتُكَ عَلَى الْمَكْتَبِ.',
                      translation: 'Tasmu (laki-laki) ada di atas meja.',
                      words: [
                        { ar: 'مَحْفَظَتُكَ', tr: 'mahfazhatuka', id: 'tasmu (kamu laki-laki)', type: 'Isim + Dhamir -uka' },
                        { ar: 'عَلَى', tr: '‘alâ', id: 'di atas (menempel)', type: 'Zharaf / Harf Jar' },
                        { ar: 'الْمَكْتَبِ', punct: '.', tr: 'al-maktabi', id: 'meja (akhiran kasrah -i)', type: 'Isim Majrur' }
                      ]
                    }
                  ],
                  points: [
                    {
                      label: 'Ungkapan “Mempunyai”',
                      lines: [
                        { arabic: 'لِيْ قَلَمٌ', latin: 'Lii qalamun', text: 'Saya punya sebuah pulpen' },
                        { arabic: 'لَهُ دَرَّاجَةٌ', latin: 'Lahu darraajatun', text: 'Dia (Lk) punya sepeda' },
                        { arabic: 'لَهَا خِزَانَةٌ', latin: 'Laha khizaanatun', text: 'Dia (Pr) punya lemari' },
                        { arabic: 'لَكَ مَحْفَظَةٌ', latin: 'Laka mahfazhatun', text: 'Kamu (Lk) punya tas' }
                      ]
                    },
                    {
                      label: 'Kosakata Bacaan Penting',
                      lines: [
                        { arabic: 'الْجَيْبُ', latin: 'Al-Jaibu', text: 'Kantong atau saku' },
                        { arabic: 'الْحُجْرَةُ', latin: 'Al-Hujratu', text: 'Kamar' },
                        { arabic: 'رَبَّةُ الْبَيْتِ', latin: 'Rabbatul baiti', text: 'Ibu rumah tangga' },
                        { arabic: 'فَلَّاحٌ', latin: 'Fallaahun', text: 'Petani' },
                        { arabic: 'خِزَانَةٌ', latin: 'Khizaanatun', text: 'Lemari' }
                      ]
                    }
                  ],
                  highlight: 'لِيْ = saya punya • لَهُ = dia (Lk) punya • لَهَا = dia (Pr) punya',
                  visual: 'arabic-dhamir',
                  mascotTip: 'Jika ada kalimat “خِزَانَتُهَا فِي الْحُجْرَةِ”, artinya lemarinya (Pr) berada di dalam kamar!'
                },
                {
                  id: 's3',
                  kind: 'match',
                  prompt: 'Pasangkan pemilik (Dhamir) dengan hasil perubahan kata كِتَابٌ!',
                  pairs: [
                    { id: 'dm1', left: 'أَنَا (Saya)', right: 'كِتَابِيْ (Bukuku)' },
                    { id: 'dm2', left: 'أَنْتَ (Kamu Lk)', right: 'كِتَابُكَ (Bukumu Lk)' },
                    { id: 'dm3', left: 'أَنْتِ (Kamu Pr)', right: 'كِتَابُكِ (Bukumu Pr)' },
                    { id: 'dm4', left: 'نَحْنُ (Kita)', right: 'كِتَابُنَا (Buku kita)' }
                  ],
                  explanation: 'Sempurna! Semua akhiran dhamir kepemilikan sudah kamu kuasai.'
                },
                {
                  id: 's4',
                  kind: 'choice',
                  prompt: 'Apa hasil penggabungan kata كِتَابٌ + هُوَ (Dia Lk)?',
                  options: ['كِتَابُنَا', 'كِتَابُهُ', 'كِتَابُهَا', 'كِتَابِيْ'],
                  correctIndex: 1,
                  explanation: 'Untuk هُوَ (dia laki-laki), akhirannya adalah ـُهُ (-uhu), sehingga menjadi كِتَابُهُ.'
                },
                {
                  id: 's5',
                  kind: 'choice',
                  prompt: 'Kalimat “مَحْفَظَتُكَ عَلَى الْمَكْتَبِ” (Tasmu di atas meja) ditujukan untuk lawan bicara ...',
                  options: [
                    'Laki-laki (أَنْتَ)',
                    'Perempuan (أَنْتِ)',
                    'Dia laki-laki (هُوَ)',
                    'Kami (نَحْنُ)'
                  ],
                  correctIndex: 0,
                  explanation: 'Akhiran ـُكَ (-uka) berharakat fathah pada huruf kaf menunjukkan kamu laki-laki (أَنْتَ).'
                },
                {
                  id: 's6',
                  kind: 'arrange',
                  prompt: 'Susun kata berikut menjadi ungkapan: “Saya punya sebuah pulpen.”',
                  correctTokens: ['لِيْ', 'قَلَمٌ'],
                  extraTokens: ['لَهُ', 'خِزَانَةٌ'],
                  explanation: 'Ungkapan “Saya punya sebuah pulpen” dalam bahasa Arab adalah لِيْ قَلَمٌ (Lii qalamun).'
                },
                {
                  id: 's7',
                  kind: 'choice',
                  prompt: 'Apa arti dari kosakata الْجَيْبُ (Al-Jaibu) dan الْحُجْرَةُ (Al-Hujratu) secara berurutan?',
                  options: [
                    'Meja dan kursi',
                    'Kantong/saku dan kamar',
                    'Kebun dan jalan',
                    'Lemari dan rumah'
                  ],
                  correctIndex: 1,
                  explanation: 'الْجَيْبُ (Al-Jaibu) artinya kantong atau saku, dan الْحُجْرَةُ (Al-Hujratu) artinya kamar.'
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
