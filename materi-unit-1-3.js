// @ts-nocheck
/* ==========================================================================
   GuóyǔGo — Paket Materi Inti: Struktur Section 1–4 + Unit 1–3 Diperkaya
   Simpan di Acode dengan nama persis: materi-unit-1-3.js (sejajar index.html)
   Isi: 4 Section, 3 Unit (12 Lesson = 66 Frasa + 30 Kosakata Inti + 3 Guidebook)
        serta kamus bacaan 156 karakter (Pinyin + Bopomofo standar Taiwan).
   ========================================================================== */

(function () {
  "use strict";

  if (typeof window.guoyugoRegisterPack !== "function") {
    return;
  }

  window.guoyugoRegisterPack({
    sections: [
      {
        id: "sec1",
        order: 1,
        title: "Section 1: Fondasi Taiwan",
        subtitle: "Sapaan hangat, percakapan harian, aktivitas, dan kalimat penyelamat khas Taiwan.",
        difficulty: 1,
        lockAids: false,
        minAccuracy: 80,
        minBopomofoPct: 60,
        examPassPct: 80,
        plannedUnits: 10
      },
      {
        id: "sec2",
        order: 2,
        title: "Section 2: Interaksi & Sosial",
        subtitle: "Menceritakan rencana, belanja, hobi, dan chat santai ala Taiwan. Pinyin & Bopomofo dikunci adaptif di awal unit.",
        difficulty: 2,
        lockAids: true,
        minAccuracy: 80,
        minBopomofoPct: 75,
        examPassPct: 80,
        plannedUnits: 10
      },
      {
        id: "sec3",
        order: 3,
        title: "Section 3: Alur Cerita & Nuansa",
        subtitle: "Kalimat majemuk, memberi alasan & pendapat, situasi darurat, dan ragam sopan vs akrab.",
        difficulty: 3,
        lockAids: true,
        minAccuracy: 85,
        minBopomofoPct: 85,
        examPassPct: 85,
        plannedUnits: 8
      },
      {
        id: "sec4",
        order: 4,
        title: "Section 4: Kelancaran Alami",
        subtitle: "Ungkapan populer Taiwan, dialog cepat tanpa bantuan bacaan, dan pemahaman nuansa lokal.",
        difficulty: 4,
        lockAids: true,
        minAccuracy: 85,
        minBopomofoPct: 90,
        examPassPct: 85,
        plannedUnits: 8
      }
    ],

    units: [
      // =====================================================================
      // UNIT 1: SAPAAN & PERKENALAN TAIWAN (4 Lesson = 22 Frasa + 10 Kosakata)
      // =====================================================================
      {
        id: "u1",
        sectionId: "sec1",
        order: 1,
        title: "Unit 1: Sapaan & Perkenalan Taiwan",
        subtitle: "Sapaan harian, terima kasih ala Taiwan, perkenalan diri, dan ungkapan hangat ke keluarga.",
        color: "emerald",
        guidebook: {
          summary: "Di Taiwan, percakapan harian cenderung hangat dan santai. Saat orang berterima kasih, orang Taiwan paling sering membalas '不會' (bú huì) selain '不客氣'.",
          tips: [
            "Gunakan 早安 (pagi), 午安 (siang), dan 晚安 (malam / ucapan selamat tidur).",
            "Balasan 'sama-sama' paling alami di Taiwan adalah 不會 (bú huì) atau 不會啦 (bú huì la).",
            "不好意思 (bù hǎo yì si) serbaguna: bisa untuk 'permisi', 'maaf ringan', atau membuka pertanyaan.",
            "Partikel akhir seperti 喔 (o) dan 啦 (la) membuat kalimat terdengar ramah dan akrab."
          ],
          patterns: [
            {
              traditional: "早安，最近好嗎？",
              pinyin: "zǎo ān zuì jìn hǎo ma",
              zhuyin: "ㄗㄠˇ ㄢ ㄗㄨㄟˋ ㄐㄧㄣˋ ㄏㄠˇ ㄇㄚ˙",
              meaning: "Selamat pagi, akhir-akhir ini apa kabar?"
            },
            {
              traditional: "不會，不客氣",
              pinyin: "bú huì bú kè qì",
              zhuyin: "ㄅㄨˊ ㄏㄨㄟˋ ㄅㄨˊ ㄎㄜˋ ㄑㄧˋ",
              meaning: "Sama-sama, jangan sungkan"
            },
            {
              traditional: "不好意思，借過一下",
              pinyin: "bù hǎo yì si jiè guò yí xià",
              zhuyin: "ㄅㄨˋ ㄏㄠˇ ㄧˋ ㄙ˙ ㄐㄧㄝˋ ㄍㄨㄛˋ ㄧˊ ㄒㄧㄚˋ",
              meaning: "Permisi, numpang lewat sebentar"
            },
            {
              traditional: "我正在學台灣中文",
              pinyin: "wǒ zhèng zài xué tái wān zhōng wén",
              zhuyin: "ㄨㄛˇ ㄓㄥˋ ㄗㄞˋ ㄒㄩㄝˊ ㄊㄞˊ ㄨㄢ ㄓㄨㄥ ㄨㄣˊ",
              meaning: "Saya sedang belajar Mandarin Taiwan"
            }
          ]
        },
        vocab: [
          { id: "v1_1", traditional: "你好", pinyin: "nǐ hǎo", zhuyin: "ㄋㄧˇ ㄏㄠˇ", meaning: "Halo", note: "Sapaan standar untuk semua situasi." },
          { id: "v1_2", traditional: "早安", pinyin: "zǎo ān", zhuyin: "ㄗㄠˇ ㄢ", meaning: "Selamat pagi", note: "Bisa disingkat 早 (zǎo) untuk teman dekat." },
          { id: "v1_3", traditional: "晚安", pinyin: "wǎn ān", zhuyin: "ㄨㄢˇ ㄢ", meaning: "Selamat malam / selamat tidur", note: "Dipakai saat berpisah malam hari atau hendak tidur." },
          { id: "v1_4", traditional: "謝謝", pinyin: "xiè xie", zhuyin: "ㄒㄧㄝˋ ㄒㄧㄝ˙", meaning: "Terima kasih", note: "Karakter kedua dibaca ringan." },
          { id: "v1_5", traditional: "不會", pinyin: "bú huì", zhuyin: "ㄅㄨˊ ㄏㄨㄟˋ", meaning: "Sama-sama / tidak masalah", note: "Ungkapan paling khas Taiwan untuk membalas 謝謝." },
          { id: "v1_6", traditional: "對不起", pinyin: "duì bù qǐ", zhuyin: "ㄉㄨㄟˋ ㄅㄨˋ ㄑㄧˇ", meaning: "Maaf (sungguh-sungguh)", note: "Untuk permintaan maaf yang cukup serius." },
          { id: "v1_7", traditional: "沒關係", pinyin: "méi guān xì", zhuyin: "ㄇㄟˊ ㄍㄨㄢ ㄒㄧˋ", meaning: "Tidak apa-apa", note: "Balasan alami untuk 對不起 atau 不好意思." },
          { id: "v1_8", traditional: "再見", pinyin: "zài jiàn", zhuyin: "ㄗㄞˋ ㄐㄧㄢˋ", meaning: "Sampai jumpa", note: "Versi santai di Taiwan sering memakai 拜拜 (bāi bāi)." },
          { id: "v1_9", traditional: "台灣", pinyin: "tái wān", zhuyin: "ㄊㄞˊ ㄨㄢ", meaning: "Taiwan", note: "Juga sering ditulis 臺灣 pada dokumen resmi." },
          { id: "v1_10", traditional: "朋友", pinyin: "péng yǒu", zhuyin: "ㄆㄥˊ ㄧㄡˇ", meaning: "Teman", note: "Contoh: 好朋友 (hǎo péng yǒu) = sahabat." }
        ],
        lessons: [
          {
            id: "u1_l1",
            title: "Sapaan Harian Taiwan",
            phrases: [
              { id: "u1_l1_p1", traditional: "你好", pinyin: "nǐ hǎo", zhuyin: "ㄋㄧˇ ㄏㄠˇ", meaning: "Halo", tokens: ["你", "好"], note: "Sapaan paling dasar yang sopan dan ramah." },
              { id: "u1_l1_p2", traditional: "早安", pinyin: "zǎo ān", zhuyin: "ㄗㄠˇ ㄢ", meaning: "Selamat pagi", tokens: ["早", "安"], note: "Umum diucapkan di chat pagi maupun tatap muka di Taiwan." },
              { id: "u1_l1_p3", traditional: "午安", pinyin: "wǔ ān", zhuyin: "ㄨˇ ㄢ", meaning: "Selamat siang", tokens: ["午", "安"], note: "Dipakai sekitar tengah hari hingga sore awal." },
              { id: "u1_l1_p4", traditional: "晚安", pinyin: "wǎn ān", zhuyin: "ㄨㄢˇ ㄢ", meaning: "Selamat malam / selamat tidur", tokens: ["晚", "安"], note: "Sering dipakai di akhir obrolan malam." },
              { id: "u1_l1_p5", traditional: "嗨，最近好嗎？", pinyin: "hāi zuì jìn hǎo ma", zhuyin: "ㄏㄞ ㄗㄨㄟˋ ㄐㄧㄣˋ ㄏㄠˇ ㄇㄚ˙", meaning: "Hai, akhir-akhir ini apa kabar?", tokens: ["嗨", "最近", "好", "嗎"], note: "嗨 (hāi) sangat sering dipakai anak muda Taiwan." },
              { id: "u1_l1_p6", traditional: "拜拜，明天見", pinyin: "bāi bāi míng tiān jiàn", zhuyin: "ㄅㄞ ㄅㄞ ㄇㄧㄥˊ ㄊㄧㄢ ㄐㄧㄢˋ", meaning: "Dadah, sampai jumpa besok", tokens: ["拜拜", "明天", "見"], note: "拜拜 adalah cara berpamitan santai paling umum di Taiwan." }
            ]
          },
          {
            id: "u1_l2",
            title: "Terima Kasih & Permisi",
            phrases: [
              { id: "u1_l2_p1", traditional: "謝謝你", pinyin: "xiè xie nǐ", zhuyin: "ㄒㄧㄝˋ ㄒㄧㄝ˙ ㄋㄧˇ", meaning: "Terima kasih (padamu)", tokens: ["謝謝", "你"], note: "Menambah 你 membuatnya terasa lebih personal." },
              { id: "u1_l2_p2", traditional: "不會，不客氣", pinyin: "bú huì bú kè qì", zhuyin: "ㄅㄨˊ ㄏㄨㄟˋ ㄅㄨˊ ㄎㄜˋ ㄑㄧˋ", meaning: "Sama-sama, jangan sungkan", tokens: ["不會", "不客氣"], note: "Kombinasi balasan ramah khas Taiwan." },
              { id: "u1_l2_p3", traditional: "真的很謝謝你", pinyin: "zhēn de hěn xiè xie nǐ", zhuyin: "ㄓㄣ ㄉㄜ˙ ㄏㄣˇ ㄒㄧㄝˋ ㄒㄧㄝ˙ ㄋㄧˇ", meaning: "Sungguh sangat terima kasih padamu", tokens: ["真的", "很", "謝謝", "你"], note: "Dipakai saat seseorang banyak membantumu." },
              { id: "u1_l2_p4", traditional: "對不起", pinyin: "duì bù qǐ", zhuyin: "ㄉㄨㄟˋ ㄅㄨˋ ㄑㄧˇ", meaning: "Maaf", tokens: ["對", "不起"], note: "Permintaan maaf yang lebih dalam daripada 不好意思." },
              { id: "u1_l2_p5", traditional: "沒關係", pinyin: "méi guān xì", zhuyin: "ㄇㄟˊ ㄍㄨㄢ ㄒㄧˋ", meaning: "Tidak apa-apa", tokens: ["沒", "關係"], note: "Menenangkan lawan bicara bahwa tidak ada masalah." },
              { id: "u1_l2_p6", traditional: "不好意思，借過一下", pinyin: "bù hǎo yì si jiè guò yí xià", zhuyin: "ㄅㄨˋ ㄏㄠˇ ㄧˋ ㄙ˙ ㄐㄧㄝˋ ㄍㄨㄛˋ ㄧˊ ㄒㄧㄚˋ", meaning: "Permisi, numpang lewat sebentar", tokens: ["不好意思", "借過", "一下"], note: "Wajib hafal saat naik MRT atau jalan di pasar malam Taiwan!" }
            ]
          },
          {
            id: "u1_l3",
            title: "Perkenalan Diri",
            phrases: [
              { id: "u1_l3_p1", traditional: "你叫什麼名字？", pinyin: "nǐ jiào shén me míng zì", zhuyin: "ㄋㄧˇ ㄐㄧㄠˋ ㄕㄣˊ ㄇㄜ˙ ㄇㄧㄥˊ ㄗˋ", meaning: "Siapa namamu?", tokens: ["你", "叫", "什麼", "名字"], note: "Struktur tanya nama standar." },
              { id: "u1_l3_p2", traditional: "很高興認識你", pinyin: "hěn gāo xìng rèn shì nǐ", zhuyin: "ㄏㄣˇ ㄍㄠ ㄒㄧㄥˋ ㄖㄣˋ ㄕˋ ㄋㄧˇ", meaning: "Senang berkenalan denganmu", tokens: ["很", "高興", "認識", "你"], note: "Di Taiwan, 認識 dibaca rèn shì (nada 4)." },
              { id: "u1_l3_p3", traditional: "我是印尼人", pinyin: "wǒ shì yìn ní rén", zhuyin: "ㄨㄛˇ ㄕˋ ㄧㄣˋ ㄋㄧˊ ㄖㄣˊ", meaning: "Saya orang Indonesia", tokens: ["我", "是", "印尼", "人"], note: "印尼 (yìn ní) = Indonesia." },
              { id: "u1_l3_p4", traditional: "我正在學台灣中文", pinyin: "wǒ zhèng zài xué tái wān zhōng wén", zhuyin: "ㄨㄛˇ ㄓㄥˋ ㄗㄞˋ ㄒㄩㄝˊ ㄊㄞˊ ㄨㄢ ㄓㄨㄥ ㄨㄣˊ", meaning: "Saya sedang belajar Mandarin Taiwan", tokens: ["我", "正在", "學", "台灣", "中文"], note: "正在 (zhèng zài) menyatakan aktivitas yang sedang berlangsung." },
              { id: "u1_l3_p5", traditional: "請多多指教", pinyin: "qǐng duō duō zhǐ jiào", zhuyin: "ㄑㄧㄥˇ ㄉㄨㄛ ㄉㄨㄛ ㄓˇ ㄐㄧㄠˋ", meaning: "Mohon bimbingannya", tokens: ["請", "多多", "指教"], note: "Sopan dan sangat disukai saat berkenalan dengan orang baru." }
            ]
          },
          {
            id: "u1_l4",
            title: "Sapaan Akrab & Keluarga",
            phrases: [
              { id: "u1_l4_p1", traditional: "姐姐早安", pinyin: "jiě jie zǎo ān", zhuyin: "ㄐㄧㄝˇ ㄐㄧㄝ˙ ㄗㄠˇ ㄢ", meaning: "Selamat pagi, Kak (perempuan)", tokens: ["姐姐", "早安"], note: "Hangat dan akrab untuk menyapa kakak perempuan di Taiwan." },
              { id: "u1_l4_p2", traditional: "大家早安", pinyin: "dà jiā zǎo ān", zhuyin: "ㄉㄚˋ ㄐㄧㄚ ㄗㄠˇ ㄢ", meaning: "Selamat pagi semuanya", tokens: ["大家", "早安"], note: "Cocok untuk grup chat keluarga atau teman." },
              { id: "u1_l4_p3", traditional: "辛苦了", pinyin: "xīn kǔ le", zhuyin: "ㄒㄧㄣ ㄎㄨˇ ㄌㄜ˙", meaning: "Terima kasih atas kerja kerasnya", tokens: ["辛苦", "了"], note: "Ungkapan empati khas saat seseorang selesai bekerja/beraktivitas." },
              { id: "u1_l4_p4", traditional: "路上小心", pinyin: "lù shàng xiǎo xīn", zhuyin: "ㄌㄨˋ ㄕㄤˋ ㄒㄧㄠˇ ㄒㄧㄣ", meaning: "Hati-hati di jalan", tokens: ["路上", "小心"], note: "Diucapkan saat keluarga atau teman akan berangkat atau pulang." },
              { id: "u1_l4_p5", traditional: "早點睡喔", pinyin: "zǎo diǎn shuì o", zhuyin: "ㄗㄠˇ ㄉㄧㄢˇ ㄕㄨㄟˋ ㄛ", meaning: "Tidur lebih awal ya", tokens: ["早點", "睡", "喔"], note: "Partikel 喔 (o) membuat pengingat terdengar lembut." }
            ]
          }
        ]
      },

      // =====================================================================
      // UNIT 2: KABAR, PERASAAN & AKTIVITAS (4 Lesson = 22 Frasa + 10 Kosakata)
      // =====================================================================
      {
        id: "u2",
        sectionId: "sec1",
        order: 2,
        title: "Unit 2: Kabar, Perasaan & Aktivitas",
        subtitle: "Menanyakan kabar, sudah makan, kondisi lelah/senang, kerja/sekolah, dan obrolan chat.",
        color: "sky",
        guidebook: {
          summary: "Orang Taiwan sering menunjukkan perhatian lewat pertanyaan sederhana seperti '你吃飯了嗎？' (Sudah makan?) atau mengingatkan '記得多休息' (Ingat banyak istirahat).",
          tips: [
            "Kata sifat dalam kalimat positif biasanya didahului 很 (hěn), misalnya 我很忙 (bukan '我是忙').",
            "有點 (yǒu diǎn) berarti 'agak / sedikit', biasanya untuk hal yang kurang nyaman (有點累 = agak capek).",
            "正在 (zhèng zài) atau 在 (zài) + kata kerja berarti 'sedang melakukan sesuatu'.",
            "Dalam chat santai ke teman/keluarga, 你在幹嘛？ adalah padanan alami dari 'Lagi ngapain?'."
          ],
          patterns: [
            {
              traditional: "你吃飯了嗎？",
              pinyin: "nǐ chī fàn le ma",
              zhuyin: "ㄋㄧˇ ㄔ ㄈㄢˋ ㄌㄜ˙ ㄇㄚ˙",
              meaning: "Apakah kamu sudah makan?"
            },
            {
              traditional: "我已經吃飽了",
              pinyin: "wǒ yǐ jīng chī bǎo le",
              zhuyin: "ㄨㄛˇ ㄧˇ ㄐㄧㄥ ㄔ ㄅㄠˇ ㄌㄜ˙",
              meaning: "Saya sudah kenyang"
            },
            {
              traditional: "我今天有點累",
              pinyin: "wǒ jīn tiān yǒu diǎn lèi",
              zhuyin: "ㄨㄛˇ ㄐㄧㄣ ㄊㄧㄢ ㄧㄡˇ ㄉㄧㄢˇ ㄌㄟˋ",
              meaning: "Hari ini saya agak capek"
            },
            {
              traditional: "你在幹嘛？",
              pinyin: "nǐ zài gàn ma",
              zhuyin: "ㄋㄧˇ ㄗㄞˋ ㄍㄢˋ ㄇㄚ˙",
              meaning: "Kamu lagi ngapain?"
            }
          ]
        },
        vocab: [
          { id: "v2_1", traditional: "吃飯", pinyin: "chī fàn", zhuyin: "ㄔ ㄈㄢˋ", meaning: "Makan (nasi / makan berat)", note: "Kata kerja paling sering muncul dalam obrolan harian." },
          { id: "v2_2", traditional: "吃飽", pinyin: "chī bǎo", zhuyin: "ㄔ ㄅㄠˇ", meaning: "Sudah kenyang", note: "飽 (bǎo) = kenyang." },
          { id: "v2_3", traditional: "忙", pinyin: "máng", zhuyin: "ㄇㄤˊ", meaning: "Sibuk", note: "Contoh: 最近很忙 (akhir-akhir ini sangat sibuk)." },
          { id: "v2_4", traditional: "累", pinyin: "lèi", zhuyin: "ㄌㄟˋ", meaning: "Lelah / capek", note: "Contoh: 很累 (sangat capek), 有點累 (agak capek)." },
          { id: "v2_5", traditional: "開心", pinyin: "kāi xīn", zhuyin: "ㄎㄞ ㄒㄧㄣ", meaning: "Senang / gembira", note: "Lebih santai dan sehari-hari daripada 高興." },
          { id: "v2_6", traditional: "休息", pinyin: "xiū xí", zhuyin: "ㄒㄧㄡ ㄒㄧˊ", meaning: "Beristirahat", note: "Di Taiwan, 息 dibaca nada 2 (xí)." },
          { id: "v2_7", traditional: "上班", pinyin: "shàng bān", zhuyin: "ㄕㄤˋ ㄅㄢ", meaning: "Berangkat / sedang kerja", note: "Lawannya: 下班 (xià bān) = pulang kerja." },
          { id: "v2_8", traditional: "上課", pinyin: "shàng kè", zhuyin: "ㄕㄤˋ ㄎㄜˋ", meaning: "Masuk kelas / sekolah", note: "Lawannya: 下課 (xià kè) = selesai kelas." },
          { id: "v2_9", traditional: "今天", pinyin: "jīn tiān", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ", meaning: "Hari ini", note: "Selalu diletakkan sebelum kata kerja." },
          { id: "v2_10", traditional: "明天", pinyin: "míng tiān", zhuyin: "ㄇㄧㄥˊ ㄊㄧㄢ", meaning: "Besok", note: "Contoh: 明天見 (sampai jumpa besok)." }
        ],
        lessons: [
          {
            id: "u2_l1",
            title: "Kabar & Sudah Makan",
            phrases: [
              { id: "u2_l1_p1", traditional: "你最近過得好嗎？", pinyin: "nǐ zuì jìn guò de hǎo ma", zhuyin: "ㄋㄧˇ ㄗㄨㄟˋ ㄐㄧㄣˋ ㄍㄨㄛˋ ㄉㄜ˙ ㄏㄠˇ ㄇㄚ˙", meaning: "Akhir-akhir ini bagaimana kabarmu?", tokens: ["你", "最近", "過得", "好", "嗎"], note: "過得好 (guò de hǎo) = menjalani hari dengan baik." },
              { id: "u2_l1_p2", traditional: "我還不錯", pinyin: "wǒ hái bú cuò", zhuyin: "ㄨㄛˇ ㄏㄞˊ ㄅㄨˊ ㄘㄨㄛˋ", meaning: "Saya lumayan baik", tokens: ["我", "還", "不錯"], note: "Jawaban alami yang tidak terlalu berlebihan." },
              { id: "u2_l1_p3", traditional: "你吃飯了嗎？", pinyin: "nǐ chī fàn le ma", zhuyin: "ㄋㄧˇ ㄔ ㄈㄢˋ ㄌㄜ˙ ㄇㄚ˙", meaning: "Apakah kamu sudah makan?", tokens: ["你", "吃飯", "了", "嗎"], note: "Bentuk perhatian paling umum di Taiwan." },
              { id: "u2_l1_p4", traditional: "我已經吃飽了", pinyin: "wǒ yǐ jīng chī bǎo le", zhuyin: "ㄨㄛˇ ㄧˇ ㄐㄧㄥ ㄔ ㄅㄠˇ ㄌㄜ˙", meaning: "Saya sudah makan kenyang", tokens: ["我", "已經", "吃飽", "了"], note: "已經 (yǐ jīng) = sudah." },
              { id: "u2_l1_p5", traditional: "我還沒吃飯", pinyin: "wǒ hái méi chī fàn", zhuyin: "ㄨㄛˇ ㄏㄞˊ ㄇㄟˊ ㄔ ㄈㄢˋ", meaning: "Saya belum makan", tokens: ["我", "還沒", "吃飯"], note: "還沒 (hái méi) = belum (jangan tambah 了 di akhir)." },
              { id: "u2_l1_p6", traditional: "今天過得怎麼樣？", pinyin: "jīn tiān guò de zěn me yàng", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ ㄍㄨㄛˋ ㄉㄜ˙ ㄗㄣˇ ㄇㄜ˙ ㄧㄤˋ", meaning: "Bagaimana harimu hari ini?", tokens: ["今天", "過得", "怎麼樣"], note: "怎麼樣 (zěn me yàng) = bagaimana." }
            ]
          },
          {
            id: "u2_l2",
            title: "Perasaan & Kondisi",
            phrases: [
              { id: "u2_l2_p1", traditional: "我今天很忙", pinyin: "wǒ jīn tiān hěn máng", zhuyin: "ㄨㄛˇ ㄐㄧㄣ ㄊㄧㄢ ㄏㄣˇ ㄇㄤˊ", meaning: "Hari ini saya sangat sibuk", tokens: ["我", "今天", "很", "忙"], note: "Urutan waktu: Subjek + Waktu + Keterangan." },
              { id: "u2_l2_p2", traditional: "我有點累了", pinyin: "wǒ yǒu diǎn lèi le", zhuyin: "ㄨㄛˇ ㄧㄡˇ ㄉㄧㄢˇ ㄌㄟˋ ㄌㄜ˙", meaning: "Saya sudah agak capek", tokens: ["我", "有點", "累", "了"], note: "了 di akhir menandakan perubahan kondisi (jadi capek)." },
              { id: "u2_l2_p3", traditional: "今天非常開心", pinyin: "jīn tiān fēi cháng kāi xīn", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ ㄈㄟ ㄔㄤˊ ㄎㄞ ㄒㄧㄣ", meaning: "Hari ini sangat senang sekali", tokens: ["今天", "非常", "開心"], note: "非常 (fēi cháng) lebih kuat daripada 很." },
              { id: "u2_l2_p4", traditional: "不要太累喔", pinyin: "bú yào tài lèi o", zhuyin: "ㄅㄨˊ ㄧㄠˋ ㄊㄞˋ ㄌㄟˋ ㄛ", meaning: "Jangan terlalu capek ya", tokens: ["不要", "太", "累", "喔"], note: "不要 (bú yào) = jangan." },
              { id: "u2_l2_p5", traditional: "記得多休息", pinyin: "jì de duō xiū xí", zhuyin: "ㄐㄧˋ ㄉㄜ˙ ㄉㄨㄛ ㄒㄧㄡ ㄒㄧˊ", meaning: "Ingat banyak istirahat", tokens: ["記得", "多", "休息"], note: "多 + kata kerja berarti 'lebih banyak melakukan...'." },
              { id: "u2_l2_p6", traditional: "我現在比較好了", pinyin: "wǒ xiàn zài bǐ jiào hǎo le", zhuyin: "ㄨㄛˇ ㄒㄧㄢˋ ㄗㄞˋ ㄅㄧˇ ㄐㄧㄠˋ ㄏㄠˇ ㄌㄜ˙", meaning: "Sekarang saya sudah lebih baikan", tokens: ["我", "現在", "比較", "好", "了"], note: "比較 (bǐ jiào) = lebih / lumayan." }
            ]
          },
          {
            id: "u2_l3",
            title: "Kerja, Magang & Sekolah",
            phrases: [
              { id: "u2_l3_p1", traditional: "我要去上課了", pinyin: "wǒ yào qù shàng kè le", zhuyin: "ㄨㄛˇ ㄧㄠˋ ㄑㄩˋ ㄕㄤˋ ㄎㄜˋ ㄌㄜ˙", meaning: "Saya mau berangkat sekolah/kelas dulu", tokens: ["我", "要", "去", "上課", "了"], note: "要...了 menyatakan hal yang segera dilakukan." },
              { id: "u2_l3_p2", traditional: "我正在上班", pinyin: "wǒ zhèng zài shàng bān", zhuyin: "ㄨㄛˇ ㄓㄥˋ ㄗㄞˋ ㄕㄤˋ ㄅㄢ", meaning: "Saya sedang bekerja", tokens: ["我", "正在", "上班"], note: "Cocok untuk membalas chat saat jam kerja." },
              { id: "u2_l3_p3", traditional: "我剛下班回家", pinyin: "wǒ gāng xià bān huí jiā", zhuyin: "ㄨㄛˇ ㄍㄤ ㄒㄧㄚˋ ㄅㄢ ㄏㄨㄟˊ ㄐㄧㄚ", meaning: "Saya baru saja pulang kerja ke rumah", tokens: ["我", "剛", "下班", "回家"], note: "剛 (gāng) = baru saja." },
              { id: "u2_l3_p4", traditional: "今天工作很多", pinyin: "jīn tiān gōng zuò hěn duō", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ ㄍㄨㄥ ㄗㄨㄛˋ ㄏㄣˇ ㄉㄨㄛ", meaning: "Hari ini pekerjaannya banyak sekali", tokens: ["今天", "工作", "很多"], note: "工作 (gōng zuò) bisa berarti pekerjaan atau bekerja." },
              { id: "u2_l3_p5", traditional: "週末你想做什麼？", pinyin: "zhōu mò nǐ xiǎng zuò shén me", zhuyin: "ㄓㄡ ㄇㄛˋ ㄋㄧˇ ㄒㄧㄤˇ ㄗㄨㄛˋ ㄕㄣˊ ㄇㄜ˙", meaning: "Akhir pekan ini kamu ingin melakukan apa?", tokens: ["週末", "你", "想", "做", "什麼"], note: "想 (xiǎng) = ingin / berencana." }
            ]
          },
          {
            id: "u2_l4",
            title: "Obrolan Chat Santai",
            phrases: [
              { id: "u2_l4_p1", traditional: "你在幹嘛？", pinyin: "nǐ zài gàn ma", zhuyin: "ㄋㄧˇ ㄗㄞˋ ㄍㄢˋ ㄇㄚ˙", meaning: "Kamu lagi ngapain?", tokens: ["你", "在", "幹嘛"], note: "Sangat kasual untuk teman akrab atau saudara." },
              { id: "u2_l4_p2", traditional: "我在玩遊戲", pinyin: "wǒ zài wán yóu xì", zhuyin: "ㄨㄛˇ ㄗㄞˋ ㄨㄢˊ ㄧㄡˊ ㄒㄧˋ", meaning: "Saya lagi main game", tokens: ["我", "在", "玩", "遊戲"], note: "玩 (wán) = bermain, 遊戲 (yóu xì) = game." },
              { id: "u2_l4_p3", traditional: "我在練習中文", pinyin: "wǒ zài liàn xí zhōng wén", zhuyin: "ㄨㄛˇ ㄗㄞˋ ㄌㄧㄢˋ ㄒㄧˊ ㄓㄨㄥ ㄨㄣˊ", meaning: "Saya sedang latihan bahasa Mandarin", tokens: ["我", "在", "練習", "中文"], note: "練習 (liàn xí) = berlatih." },
              { id: "u2_l4_p4", traditional: "等一下再聊喔", pinyin: "děng yí xià zài liáo o", zhuyin: "ㄉㄥˇ ㄧˊ ㄒㄧㄚˋ ㄗㄞˋ ㄌㄧㄠˊ ㄛ", meaning: "Nanti kita ngobrol lagi ya", tokens: ["等一下", "再", "聊", "喔"], note: "聊 (liáo) singkatan santai dari 聊天 (ngobrol)." },
              { id: "u2_l4_p5", traditional: "有空再聯絡", pinyin: "yǒu kòng zài lián luò", zhuyin: "ㄧㄡˇ ㄎㄨㄥˋ ㄗㄞˋ ㄌㄧㄢˊ ㄌㄨㄛˋ", meaning: "Kalau ada waktu luang nanti kontak lagi", tokens: ["有空", "再", "聯絡"], note: "有空 (yǒu kòng) = punya waktu senggang." }
            ]
          }
        ]
      },

      // =====================================================================
      // UNIT 3: RESPONS CEPAT & BANTUAN (4 Lesson = 22 Frasa + 10 Kosakata)
      // =====================================================================
      {
        id: "u3",
        sectionId: "sec1",
        order: 3,
        title: "Unit 3: Respons Cepat & Bantuan",
        subtitle: "Setuju/menolak halus, minta diulang saat tidak paham, minta tolong, dan reaksi khas Taiwan.",
        color: "amber",
        guidebook: {
          summary: "Unit ini membekalimu kalimat penyelamat saat berbicara langsung dengan orang Taiwan: dari meminta mereka bicara lebih pelan sampai membalas dengan reaksi yang natural.",
          tips: [
            "都可以 (dōu kě yǐ) berarti 'semuanya boleh / terserah kamu' — sangat sering dipakai saat memilih makan atau jadwal.",
            "Saat tidak menangkap maksud lawan bicara, katakan 可以再說一次嗎？ atau 請說慢一點.",
            "真的假的？ (zhēn de jiǎ de?) = 'Beneran nih?! / Seriusan?' — reaksi kaget khas Taiwan sehari-hari.",
            "麻煩你了 (má fán nǐ le) = 'Merepotkanmu ya' — cara sopan berterima kasih saat meminta bantuan."
          ],
          patterns: [
            {
              traditional: "好啊，沒問題",
              pinyin: "hǎo a méi wèn tí",
              zhuyin: "ㄏㄠˇ ㄚ˙ ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ",
              meaning: "Oke dong, tidak masalah"
            },
            {
              traditional: "可以再說一次嗎？",
              pinyin: "kě yǐ zài shuō yí cì ma",
              zhuyin: "ㄎㄜˇ ㄧˇ ㄗㄞˋ ㄕㄨㄛ ㄧˊ ㄘˋ ㄇㄚ˙",
              meaning: "Boleh diucapkan sekali lagi?"
            },
            {
              traditional: "你可以幫我嗎？",
              pinyin: "nǐ kě yǐ bāng wǒ ma",
              zhuyin: "ㄋㄧˇ ㄎㄜˇ ㄧˇ ㄅㄤ ㄨㄛˇ ㄇㄚ˙",
              meaning: "Bisakah kamu membantuku?"
            },
            {
              traditional: "真的假的？",
              pinyin: "zhēn de jiǎ de",
              zhuyin: "ㄓㄣ ㄉㄜ˙ ㄐㄧㄚˇ ㄉㄜ˙",
              meaning: "Beneran nih? / Seriusan?"
            }
          ]
        },
        vocab: [
          { id: "v3_1", traditional: "知道", pinyin: "zhī dào", zhuyin: "ㄓ ㄉㄠˋ", meaning: "Tahu / mengerti info", note: "Lawannya: 不知道 (tidak tahu)." },
          { id: "v3_2", traditional: "懂", pinyin: "dǒng", zhuyin: "ㄉㄨㄥˇ", meaning: "Paham (makna/bahasa)", note: "Contoh: 聽懂了 (paham saat mendengar)." },
          { id: "v3_3", traditional: "可以", pinyin: "kě yǐ", zhuyin: "ㄎㄜˇ ㄧˇ", meaning: "Bisa / boleh", note: "Untuk izin maupun kemampuan umum." },
          { id: "v3_4", traditional: "幫忙", pinyin: "bāng máng", zhuyin: "ㄅㄤ ㄇㄤˊ", meaning: "Membantu", note: "Kalau ada objek orang, pakai 幫 + orang (幫我)." },
          { id: "v3_5", traditional: "等一下", pinyin: "děng yí xià", zhuyin: "ㄉㄥˇ ㄧˊ ㄒㄧㄚˋ", meaning: "Tunggu sebentar / nanti", note: "Bisa berarti 'tunggu' atau 'sebentar lagi'." },
          { id: "v3_6", traditional: "沒問題", pinyin: "méi wèn tí", zhuyin: "ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ", meaning: "Tidak masalah / beres", note: "問題 (wèn tí) = masalah atau pertanyaan." },
          { id: "v3_7", traditional: "真的", pinyin: "zhēn de", zhuyin: "ㄓㄣ ㄉㄜ˙", meaning: "Sungguh / beneran", note: "Bisa dipakai sendiri: 真的嗎？ (Benarkah?)." },
          { id: "v3_8", traditional: "慢慢", pinyin: "màn màn", zhuyin: "ㄇㄢˋ ㄇㄢˋ", meaning: "Pelan-pelan", note: "Contoh: 慢慢來 (pelan-pelan saja, jangan buru-buru)." },
          { id: "v3_9", traditional: "意思", pinyin: "yì si", zhuyin: "ㄧˋ ㄙ˙", meaning: "Arti / maksud", note: "Dipakai saat menanyakan arti kata baru." },
          { id: "v3_10", traditional: "麻煩", pinyin: "má fán", zhuyin: "ㄇㄚˊ ㄈㄢˊ", meaning: "Merepotkan / repot", note: "麻煩你 = tolong ya (bentuk sopan)." }
        ],
        lessons: [
          {
            id: "u3_l1",
            title: "Setuju & Menolak Halus",
            phrases: [
              { id: "u3_l1_p1", traditional: "好啊，沒問題", pinyin: "hǎo a méi wèn tí", zhuyin: "ㄏㄠˇ ㄚ˙ ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ", meaning: "Oke dong, tidak masalah", tokens: ["好啊", "沒問題"], note: "Partikel 啊 (a) membuat persetujuan terdengar antusias." },
              { id: "u3_l1_p2", traditional: "都可以", pinyin: "dōu kě yǐ", zhuyin: "ㄉㄡ ㄎㄜˇ ㄧˇ", meaning: "Semuanya boleh / terserah", tokens: ["都", "可以"], note: "Sangat sering dipakai di Taiwan saat diskusi rencana." },
              { id: "u3_l1_p3", traditional: "我覺得不錯", pinyin: "wǒ jué de bú cuò", zhuyin: "ㄨㄛˇ ㄐㄩㄝˊ ㄉㄜ˙ ㄅㄨˊ ㄘㄨㄛˋ", meaning: "Menurutku lumayan bagus", tokens: ["我", "覺得", "不錯"], note: "覺得 (jué de) = merasa / menurutku." },
              { id: "u3_l1_p4", traditional: "沒事，別擔心", pinyin: "méi shì bié dān xīn", zhuyin: "ㄇㄟˊ ㄕˋ ㄅㄧㄝˊ ㄉㄢ ㄒㄧㄣ", meaning: "Tidak ada apa-apa, jangan khawatir", tokens: ["沒事", "別", "擔心"], note: "別 (bié) = jangan (lebih ringkas dari 不要)." },
              { id: "u3_l1_p5", traditional: "不用了，謝謝", pinyin: "bú yòng le xiè xie", zhuyin: "ㄅㄨˊ ㄩㄥˋ ㄌㄜ˙ ㄒㄧㄝˋ ㄒㄧㄝ˙", meaning: "Tidak usah, terima kasih", tokens: ["不用", "了", "謝謝"], note: "Penolakan sopan, misalnya saat ditawari kantong plastik di toko." },
              { id: "u3_l1_p6", traditional: "我先想想看", pinyin: "wǒ xiān xiǎng xiǎng kàn", zhuyin: "ㄨㄛˇ ㄒㄧㄢ ㄒㄧㄤˇ ㄒㄧㄤˇ ㄎㄢˋ", meaning: "Saya pikir-pikir dulu ya", tokens: ["我", "先", "想想看"], note: "Pengulangan kata kerja + 看 memberi kesan 'coba dulu'." }
            ]
          },
          {
            id: "u3_l2",
            title: "Paham & Minta Diulang",
            phrases: [
              { id: "u3_l2_p1", traditional: "我知道了", pinyin: "wǒ zhī dào le", zhuyin: "ㄨㄛˇ ㄓ ㄉㄠˋ ㄌㄜ˙", meaning: "Saya sudah tahu / mengerti", tokens: ["我", "知道", "了"], note: "Balasan singkat saat menerima pesan atau informasi." },
              { id: "u3_l2_p2", traditional: "我不太懂", pinyin: "wǒ bú tài dǒng", zhuyin: "ㄨㄛˇ ㄅㄨˊ ㄊㄞˋ ㄉㄨㄥˇ", meaning: "Saya kurang paham", tokens: ["我", "不太", "懂"], note: "不太 (bú tài) memperhalus kalimat daripada langsung bilang 不懂." },
              { id: "u3_l2_p3", traditional: "可以再說一次嗎？", pinyin: "kě yǐ zài shuō yí cì ma", zhuyin: "ㄎㄜˇ ㄧˇ ㄗㄞˋ ㄕㄨㄛ ㄧˊ ㄘˋ ㄇㄚ˙", meaning: "Boleh diucapkan sekali lagi?", tokens: ["可以", "再說", "一次", "嗎"], note: "一次 (yí cì) = satu kali." },
              { id: "u3_l2_p4", traditional: "請說慢一點", pinyin: "qǐng shuō màn yì diǎn", zhuyin: "ㄑㄧㄥˇ ㄕㄨㄛ ㄇㄢˋ ㄧˋ ㄉㄧㄢˇ", meaning: "Tolong bicara sedikit lebih pelan", tokens: ["請", "說", "慢一點"], note: "Kata sifat + 一點 = sedikit lebih ..." },
              { id: "u3_l2_p5", traditional: "這個字是什麼意思？", pinyin: "zhè ge zì shì shén me yì si", zhuyin: "ㄓㄜˋ ㄍㄜ˙ ㄗˋ ㄕˋ ㄕㄣˊ ㄇㄜ˙ ㄧˋ ㄙ˙", meaning: "Karakter/kata ini artinya apa?", tokens: ["這個", "字", "是", "什麼", "意思"], note: "Sangat berguna saat belajar kosakata baru dari chat." },
              { id: "u3_l2_p6", traditional: "中文怎麼說？", pinyin: "zhōng wén zěn me shuō", zhuyin: "ㄓㄨㄥ ㄨㄣˊ ㄗㄣˇ ㄇㄜ˙ ㄕㄨㄛ", meaning: "Bahasa Mandarinnya bagaimana mengatakannya?", tokens: ["中文", "怎麼", "說"], note: "怎麼 (zěn me) + kata kerja = bagaimana cara ..." }
            ]
          },
          {
            id: "u3_l3",
            title: "Minta Tolong & Waktu",
            phrases: [
              { id: "u3_l3_p1", traditional: "請問一下", pinyin: "qǐng wèn yí xià", zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄧˊ ㄒㄧㄚˋ", meaning: "Permisi, mau tanya sebentar", tokens: ["請問", "一下"], note: "Pembuka pertanyaan paling sopan di Taiwan." },
              { id: "u3_l3_p2", traditional: "你可以幫我嗎？", pinyin: "nǐ kě yǐ bāng wǒ ma", zhuyin: "ㄋㄧˇ ㄎㄜˇ ㄧˇ ㄅㄤ ㄨㄛˇ ㄇㄚ˙", meaning: "Bisakah kamu membantuku?", tokens: ["你", "可以", "幫我", "嗎"], note: "Kalimat minta tolong yang sopan dan jelas." },
              { id: "u3_l3_p3", traditional: "麻煩你了", pinyin: "má fán nǐ le", zhuyin: "ㄇㄚˊ ㄈㄢˊ ㄋㄧˇ ㄌㄜ˙", meaning: "Merepotkanmu ya / terima kasih sebelumnya", tokens: ["麻煩", "你", "了"], note: "Sangat sering dipakai di kantor, toko, maupun keluarga." },
              { id: "u3_l3_p4", traditional: "等我一下喔", pinyin: "děng wǒ yí xià o", zhuyin: "ㄉㄥˇ ㄨㄛˇ ㄧˊ ㄒㄧㄚˋ ㄛ", meaning: "Tunggu aku sebentar ya", tokens: ["等我", "一下", "喔"], note: "Objek orang diletakkan di antara 等 dan 一下." },
              { id: "u3_l3_p5", traditional: "我馬上就好", pinyin: "wǒ mǎ shàng jiù hǎo", zhuyin: "ㄨㄛˇ ㄇㄚˇ ㄕㄤˋ ㄐㄧㄡˋ ㄏㄠˇ", meaning: "Saya sebentar lagi selesai / langsung siap", tokens: ["我", "馬上", "就好"], note: "馬上 (mǎ shàng) = segera / langsung." }
            ]
          },
          {
            id: "u3_l4",
            title: "Reaksi Alami Khas Taiwan",
            phrases: [
              { id: "u3_l4_p1", traditional: "真的假的？", pinyin: "zhēn de jiǎ de", zhuyin: "ㄓㄣ ㄉㄜ˙ ㄐㄧㄚˇ ㄉㄜ˙", meaning: "Beneran nih? / Masa sih?", tokens: ["真的", "假的"], note: "Ungkapan kaget paling ikonik dalam percakapan Taiwan!" },
              { id: "u3_l4_p2", traditional: "太棒了", pinyin: "tài bàng le", zhuyin: "ㄊㄞˋ ㄅㄤˋ ㄌㄜ˙", meaning: "Keren banget! / Mantap!", tokens: ["太", "棒", "了"], note: "Pola 太 + kata sifat + 了 = sangat ... sekali!" },
              { id: "u3_l4_p3", traditional: "沒辦法啦", pinyin: "méi bàn fǎ la", zhuyin: "ㄇㄟˊ ㄅㄢˋ ㄈㄚˇ ㄌㄚ˙", meaning: "Ya mau bagaimana lagi", tokens: ["沒辦法", "啦"], note: "Dipakai saat pasrah pada keadaan (hujan, macet, dll.)." },
              { id: "u3_l4_p4", traditional: "差不多吧", pinyin: "chà bù duō ba", zhuyin: "ㄔㄚˋ ㄅㄨˋ ㄉㄨㄛ ㄅㄚ˙", meaning: "Kurang lebih segitu deh", tokens: ["差不多", "吧"], note: "吧 (ba) di akhir memberi nuansa perkiraan santai." },
              { id: "u3_l4_p5", traditional: "沒關係，慢慢來", pinyin: "méi guān xì màn màn lái", zhuyin: "ㄇㄟˊ ㄍㄨㄢ ㄒㄧˋ ㄇㄢˋ ㄇㄢˋ ㄌㄞˊ", meaning: "Tidak apa-apa, pelan-pelan saja", tokens: ["沒關係", "慢慢", "來"], note: "Kalimat penyemangat favorit di Taiwan." }
            ]
          }
        ]
      }
    ],

    // Kamus bacaan per karakter (untuk chip susun kalimat & fallback)
    tokenReadings: {
      "一": { py: "yī", zy: "ㄧ" }, "上": { py: "shàng", zy: "ㄕㄤˋ" }, "下": { py: "xià", zy: "ㄒㄧㄚˋ" }, "不": { py: "bù", zy: "ㄅㄨˋ" },
      "中": { py: "zhōng", zy: "ㄓㄨㄥ" }, "了": { py: "le", zy: "ㄌㄜ˙" }, "事": { py: "shì", zy: "ㄕˋ" }, "人": { py: "rén", zy: "ㄖㄣˊ" },
      "什": { py: "shén", zy: "ㄕㄣˊ" }, "今": { py: "jīn", zy: "ㄐㄧㄣ" }, "以": { py: "yǐ", zy: "ㄧˇ" }, "休": { py: "xiū", zy: "ㄒㄧㄡ" },
      "作": { py: "zuò", zy: "ㄗㄨㄛˋ" }, "你": { py: "nǐ", zy: "ㄋㄧˇ" }, "來": { py: "lái", zy: "ㄌㄞˊ" }, "係": { py: "xì", zy: "ㄒㄧˋ" },
      "個": { py: "ge", zy: "ㄍㄜ˙" }, "借": { py: "jiè", zy: "ㄐㄧㄝˋ" }, "假": { py: "jiǎ", zy: "ㄐㄧㄚˇ" }, "做": { py: "zuò", zy: "ㄗㄨㄛˋ" },
      "先": { py: "xiān", zy: "ㄒㄧㄢ" }, "再": { py: "zài", zy: "ㄗㄞˋ" }, "別": { py: "bié", zy: "ㄅㄧㄝˊ" }, "剛": { py: "gāng", zy: "ㄍㄤ" },
      "午": { py: "wǔ", zy: "ㄨˇ" }, "印": { py: "yìn", zy: "ㄧㄣˋ" }, "去": { py: "qù", zy: "ㄑㄩˋ" }, "友": { py: "yǒu", zy: "ㄧㄡˇ" },
      "叫": { py: "jiào", zy: "ㄐㄧㄠˋ" }, "可": { py: "kě", zy: "ㄎㄜˇ" }, "台": { py: "tái", zy: "ㄊㄞˊ" }, "吃": { py: "chī", zy: "ㄔ" },
      "名": { py: "míng", zy: "ㄇㄧㄥˊ" }, "吧": { py: "ba", zy: "ㄅㄚ˙" }, "啊": { py: "a", zy: "ㄚ˙" }, "問": { py: "wèn", zy: "ㄨㄣˋ" },
      "啦": { py: "la", zy: "ㄌㄚ˙" }, "喔": { py: "o", zy: "ㄛ" }, "嗎": { py: "ma", zy: "ㄇㄚ˙" }, "嗨": { py: "hāi", zy: "ㄏㄞ" },
      "嘛": { py: "ma", zy: "ㄇㄚ˙" }, "回": { py: "huí", zy: "ㄏㄨㄟˊ" }, "在": { py: "zài", zy: "ㄗㄞˋ" }, "多": { py: "duō", zy: "ㄉㄨㄛ" },
      "大": { py: "dà", zy: "ㄉㄚˋ" }, "天": { py: "tiān", zy: "ㄊㄧㄢ" }, "太": { py: "tài", zy: "ㄊㄞˋ" }, "好": { py: "hǎo", zy: "ㄏㄠˇ" },
      "姐": { py: "jiě", zy: "ㄐㄧㄝˇ" }, "字": { py: "zì", zy: "ㄗˋ" }, "學": { py: "xué", zy: "ㄒㄩㄝˊ" }, "安": { py: "ān", zy: "ㄢ" },
      "客": { py: "kè", zy: "ㄎㄜˋ" }, "家": { py: "jiā", zy: "ㄐㄧㄚ" }, "對": { py: "duì", zy: "ㄉㄨㄟˋ" }, "小": { py: "xiǎo", zy: "ㄒㄧㄠˇ" },
      "就": { py: "jiù", zy: "ㄐㄧㄡˋ" }, "尼": { py: "ní", zy: "ㄋㄧˊ" }, "工": { py: "gōng", zy: "ㄍㄨㄥ" }, "差": { py: "chà", zy: "ㄔㄚˋ" },
      "已": { py: "yǐ", zy: "ㄧˇ" }, "常": { py: "cháng", zy: "ㄔㄤˊ" }, "幫": { py: "bāng", zy: "ㄅㄤ" }, "幹": { py: "gàn", zy: "ㄍㄢˋ" },
      "很": { py: "hěn", zy: "ㄏㄣˇ" }, "得": { py: "de", zy: "ㄉㄜ˙" }, "心": { py: "xīn", zy: "ㄒㄧㄣ" }, "忙": { py: "máng", zy: "ㄇㄤˊ" },
      "怎": { py: "zěn", zy: "ㄗㄣˇ" }, "思": { py: "si", zy: "ㄙ˙" }, "息": { py: "xí", zy: "ㄒㄧˊ" }, "想": { py: "xiǎng", zy: "ㄒㄧㄤˇ" },
      "意": { py: "yì", zy: "ㄧˋ" }, "慢": { py: "màn", zy: "ㄇㄢˋ" }, "懂": { py: "dǒng", zy: "ㄉㄨㄥˇ" }, "我": { py: "wǒ", zy: "ㄨㄛˇ" },
      "戲": { py: "xì", zy: "ㄒㄧˋ" }, "拜": { py: "bāi", zy: "ㄅㄞ" }, "指": { py: "zhǐ", zy: "ㄓˇ" }, "擔": { py: "dān", zy: "ㄉㄢ" },
      "教": { py: "jiào", zy: "ㄐㄧㄠˋ" }, "文": { py: "wén", zy: "ㄨㄣˊ" }, "早": { py: "zǎo", zy: "ㄗㄠˇ" }, "明": { py: "míng", zy: "ㄇㄧㄥˊ" },
      "是": { py: "shì", zy: "ㄕˋ" }, "晚": { py: "wǎn", zy: "ㄨㄢˇ" }, "最": { py: "zuì", zy: "ㄗㄨㄟˋ" }, "會": { py: "huì", zy: "ㄏㄨㄟˋ" },
      "有": { py: "yǒu", zy: "ㄧㄡˇ" }, "朋": { py: "péng", zy: "ㄆㄥˊ" }, "末": { py: "mò", zy: "ㄇㄛˋ" }, "棒": { py: "bàng", zy: "ㄅㄤˋ" },
      "樣": { py: "yàng", zy: "ㄧㄤˋ" }, "次": { py: "cì", zy: "ㄘˋ" }, "正": { py: "zhèng", zy: "ㄓㄥˋ" }, "比": { py: "bǐ", zy: "ㄅㄧˇ" },
      "氣": { py: "qì", zy: "ㄑㄧˋ" }, "沒": { py: "méi", zy: "ㄇㄟˊ" }, "法": { py: "fǎ", zy: "ㄈㄚˇ" }, "灣": { py: "wān", zy: "ㄨㄢ" },
      "煩": { py: "fán", zy: "ㄈㄢˊ" }, "玩": { py: "wán", zy: "ㄨㄢˊ" }, "班": { py: "bān", zy: "ㄅㄢ" }, "現": { py: "xiàn", zy: "ㄒㄧㄢˋ" },
      "用": { py: "yòng", zy: "ㄩㄥˋ" }, "的": { py: "de", zy: "ㄉㄜ˙" }, "看": { py: "kàn", zy: "ㄎㄢˋ" }, "真": { py: "zhēn", zy: "ㄓㄣ" },
      "睡": { py: "shuì", zy: "ㄕㄨㄟˋ" }, "知": { py: "zhī", zy: "ㄓ" }, "空": { py: "kòng", zy: "ㄎㄨㄥˋ" }, "等": { py: "děng", zy: "ㄉㄥˇ" },
      "累": { py: "lèi", zy: "ㄌㄟˋ" }, "絡": { py: "luò", zy: "ㄌㄨㄛˋ" }, "經": { py: "jīng", zy: "ㄐㄧㄥ" }, "練": { py: "liàn", zy: "ㄌㄧㄢˋ" },
      "習": { py: "xí", zy: "ㄒㄧˊ" }, "聊": { py: "liáo", zy: "ㄌㄧㄠˊ" }, "聯": { py: "lián", zy: "ㄌㄧㄢˊ" }, "興": { py: "xìng", zy: "ㄒㄧㄥˋ" },
      "苦": { py: "kǔ", zy: "ㄎㄨˇ" }, "要": { py: "yào", zy: "ㄧㄠˋ" }, "見": { py: "jiàn", zy: "ㄐㄧㄢˋ" }, "覺": { py: "jué", zy: "ㄐㄩㄝˊ" },
      "記": { py: "jì", zy: "ㄐㄧˋ" }, "認": { py: "rèn", zy: "ㄖㄣˋ" }, "說": { py: "shuō", zy: "ㄕㄨㄛ" }, "課": { py: "kè", zy: "ㄎㄜˋ" },
      "請": { py: "qǐng", zy: "ㄑㄧㄥˇ" }, "謝": { py: "xiè", zy: "ㄒㄧㄝˋ" }, "識": { py: "shì", zy: "ㄕˋ" }, "起": { py: "qǐ", zy: "ㄑㄧˇ" },
      "路": { py: "lù", zy: "ㄌㄨˋ" }, "較": { py: "jiào", zy: "ㄐㄧㄠˋ" }, "辛": { py: "xīn", zy: "ㄒㄧㄣ" }, "辦": { py: "bàn", zy: "ㄅㄢˋ" },
      "近": { py: "jìn", zy: "ㄐㄧㄣˋ" }, "這": { py: "zhè", zy: "ㄓㄜˋ" }, "週": { py: "zhōu", zy: "ㄓㄡ" }, "遊": { py: "yóu", zy: "ㄧㄡˊ" },
      "過": { py: "guò", zy: "ㄍㄨㄛˋ" }, "道": { py: "dào", zy: "ㄉㄠˋ" }, "還": { py: "hái", zy: "ㄏㄞˊ" }, "都": { py: "dōu", zy: "ㄉㄡ" },
      "錯": { py: "cuò", zy: "ㄘㄨㄛˋ" }, "開": { py: "kāi", zy: "ㄎㄞ" }, "關": { py: "guān", zy: "ㄍㄨㄢ" }, "非": { py: "fēi", zy: "ㄈㄟ" },
      "題": { py: "tí", zy: "ㄊㄧˊ" }, "飯": { py: "fàn", zy: "ㄈㄢˋ" }, "飽": { py: "bǎo", zy: "ㄅㄠˇ" }, "馬": { py: "mǎ", zy: "ㄇㄚˇ" },
      "高": { py: "gāo", zy: "ㄍㄠ" }, "麻": { py: "má", zy: "ㄇㄚˊ" }, "麼": { py: "me", zy: "ㄇㄜ˙" }, "點": { py: "diǎn", zy: "ㄉㄧㄢˇ" }
    }
  });
})();
