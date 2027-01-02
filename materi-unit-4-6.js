// @ts-nocheck
/* ==========================================================================
   GuóyǔGo — Paket Materi Tambahan: Section 1 (Unit 4–6)
   Simpan di Acode dengan nama persis: materi-unit-4-6.js (sejajar index.html)
   Isi: Unit 4 (Angka/Waktu/NTD), Unit 5 (Kuliner/Boba/Pasar Malam),
        Unit 6 (Arah/MRT/Tempat Umum) — 12 Lesson = 60 Frasa + 30 Kosakata
        + 3 Guidebook + 167 kamus karakter (Pinyin & Bopomofo standar Taiwan).
   ========================================================================== */

(function () {
  "use strict";

  if (typeof window.guoyugoRegisterPack !== "function") {
    return;
  }

  window.guoyugoRegisterPack({
    units: [
      // =====================================================================
      // UNIT 4: ANGKA, WAKTU & HARGA NTD (4 Lesson = 20 Frasa + 10 Kosakata)
      // =====================================================================
      {
        id: "u4",
        sectionId: "sec1",
        order: 4,
        title: "Unit 4: Angka, Waktu & Harga (NTD)",
        subtitle: "Berhitung, menyebut jam, hari, serta tanya harga dan bayar memakai NTD atau EasyCard di Taiwan.",
        color: "violet",
        guidebook: {
          summary: "Di Taiwan, mata uang sehari-hari disebut 塊 (kuài, NT$). Untuk jumlah dua barang atau pukul dua, orang Taiwan memakai 兩 (liǎng), bukan 二 (èr).",
          tips: [
            "Pakai 兩 (liǎng) sebelum kata satuan: 兩個 (dua buah), 兩點 (jam 2), 兩百塊 (200 NTD).",
            "Menyebut hari dalam seminggu memakai 星期 (xīng qí) + angka 1–6; Minggu adalah 星期天 atau 星期日. Di Taiwan, 星期 dibaca xīng qí (nada 2).",
            "Saat belanja di minimarket/toko Taiwan, kasir sering menanyakan 載具 (zài jù) atau memberi struk undian 發票 (fā piào).",
            "Kartu transportasi sekaligus uang elektronik paling populer di Taiwan adalah 悠遊卡 (yōu yóu kǎ / EasyCard)."
          ],
          patterns: [
            {
              traditional: "現在幾點了？",
              pinyin: "xiàn zài jǐ diǎn le",
              zhuyin: "ㄒㄧㄢˋ ㄗㄞˋ ㄐㄧˇ ㄉㄧㄢˇ ㄌㄜ˙",
              meaning: "Sekarang sudah jam berapa?"
            },
            {
              traditional: "請問這個多少錢？",
              pinyin: "qǐng wèn zhè ge duō shǎo qián",
              zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄓㄜˋ ㄍㄜ˙ ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ",
              meaning: "Permisi, yang ini berapa harganya?"
            },
            {
              traditional: "可以刷悠遊卡嗎？",
              pinyin: "kě yǐ shuā yōu yóu kǎ ma",
              zhuyin: "ㄎㄜˇ ㄧˇ ㄕㄨㄚ ㄧㄡ ㄧㄡˊ ㄎㄚˇ ㄇㄚ˙",
              meaning: "Bisa bayar pakai EasyCard?"
            },
            {
              traditional: "總共兩百五十塊",
              pinyin: "zǒng gòng liǎng bǎi wǔ shí kuài",
              zhuyin: "ㄗㄨㄥˇ ㄍㄨㄥˋ ㄌㄧㄤˇ ㄅㄞˇ ㄨˇ ㄕˊ ㄎㄨㄞˋ",
              meaning: "Totalnya 250 NTD"
            }
          ]
        },
        vocab: [
          { id: "v4_1", traditional: "幾點", pinyin: "jǐ diǎn", zhuyin: "ㄐㄧˇ ㄉㄧㄢˇ", meaning: "Jam berapa", note: "點 (diǎn) berarti pukul/jam pada jam dinding." },
          { id: "v4_2", traditional: "現在", pinyin: "xiàn zài", zhuyin: "ㄒㄧㄢˋ ㄗㄞˋ", meaning: "Sekarang", note: "Diletakkan di awal kalimat atau setelah subjek." },
          { id: "v4_3", traditional: "早上", pinyin: "zǎo shàng", zhuyin: "ㄗㄠˇ ㄕㄤˋ", meaning: "Pagi hari", note: "Contoh: 早上八點 (jam 8 pagi)." },
          { id: "v4_4", traditional: "晚上", pinyin: "wǎn shàng", zhuyin: "ㄨㄢˇ ㄕㄤˋ", meaning: "Malam hari", note: "Contoh: 晚上七點 (jam 7 malam)." },
          { id: "v4_5", traditional: "星期", pinyin: "xīng qí", zhuyin: "ㄒㄧㄥ ㄑㄧˊ", meaning: "Hari (Senin–Minggu) / minggu", note: "Di Taiwan, 期 dibaca nada 2 (qí)." },
          { id: "v4_6", traditional: "多少錢", pinyin: "duō shǎo qián", zhuyin: "ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ", meaning: "Berapa harganya?", note: "Wajib hafal saat belanja di Taiwan." },
          { id: "v4_7", traditional: "塊", pinyin: "kuài", zhuyin: "ㄎㄨㄞˋ", meaning: "NTD / Dolar Taiwan (lisan)", note: "Bentuk tertulis resmi: 元 (yuán)." },
          { id: "v4_8", traditional: "便宜", pinyin: "pián yí", zhuyin: "ㄆㄧㄢˊ ㄧˊ", meaning: "Murah", note: "Lawannya: 貴 (guì) = mahal." },
          { id: "v4_9", traditional: "刷卡", pinyin: "shuā kǎ", zhuyin: "ㄕㄨㄚ ㄎㄚˇ", meaning: "Bayar pakai kartu", note: "刷 (shuā) = menggesek / tap kartu." },
          { id: "v4_10", traditional: "悠遊卡", pinyin: "yōu yóu kǎ", zhuyin: "ㄧㄡ ㄧㄡˊ ㄎㄚˇ", meaning: "EasyCard (kartu uang elektronik Taiwan)", note: "Bisa dipakai di MRT, bus, YouBike, dan minimarket." }
        ],
        lessons: [
          {
            id: "u4_l1",
            title: "Angka & Jumlah Barang",
            phrases: [
              { id: "u4_l1_p1", traditional: "我要兩個", pinyin: "wǒ yào liǎng ge", zhuyin: "ㄨㄛˇ ㄧㄠˋ ㄌㄧㄤˇ ㄍㄜ˙", meaning: "Saya mau dua buah", tokens: ["我", "要", "兩個"], note: "Gunakan 兩 (liǎng) sebelum kata satuan 個." },
              { id: "u4_l1_p2", traditional: "給我三個", pinyin: "gěi wǒ sān ge", zhuyin: "ㄍㄟˇ ㄨㄛˇ ㄙㄢ ㄍㄜ˙", meaning: "Beri saya tiga buah", tokens: ["給我", "三個"], note: "給 (gěi) = memberi." },
              { id: "u4_l1_p3", traditional: "這裡有五個人", pinyin: "zhè lǐ yǒu wǔ ge rén", zhuyin: "ㄓㄜˋ ㄌㄧˇ ㄧㄡˇ ㄨˇ ㄍㄜ˙ ㄖㄣˊ", meaning: "Di sini ada lima orang", tokens: ["這裡", "有", "五個", "人"], note: "這裡 (zhè lǐ) = di sini." },
              { id: "u4_l1_p4", traditional: "一共十塊錢", pinyin: "yí gòng shí kuài qián", zhuyin: "ㄧˊ ㄍㄨㄥˋ ㄕˊ ㄎㄨㄞˋ ㄑㄧㄢˊ", meaning: "Total semuanya 10 NTD", tokens: ["一共", "十塊", "錢"], note: "一共 atau 總共 berarti 'total keseluruhannya'." },
              { id: "u4_l1_p5", traditional: "總共兩百五十塊", pinyin: "zǒng gòng liǎng bǎi wǔ shí kuài", zhuyin: "ㄗㄨㄥˇ ㄍㄨㄥˋ ㄌㄧㄤˇ ㄅㄞˇ ㄨˇ ㄕˊ ㄎㄨㄞˋ", meaning: "Totalnya 250 NTD", tokens: ["總共", "兩百", "五十", "塊"], note: "百 (bǎi) = ratus, 十 (shí) = puluh." }
            ]
          },
          {
            id: "u4_l2",
            title: "Menanyakan Jam & Waktu",
            phrases: [
              { id: "u4_l2_p1", traditional: "現在幾點了？", pinyin: "xiàn zài jǐ diǎn le", zhuyin: "ㄒㄧㄢˋ ㄗㄞˋ ㄐㄧˇ ㄉㄧㄢˇ ㄌㄜ˙", meaning: "Sekarang sudah jam berapa?", tokens: ["現在", "幾點", "了"], note: "Pertanyaan paling standar menanyakan waktu." },
              { id: "u4_l2_p2", traditional: "現在下午三點半", pinyin: "xiàn zài xià wǔ sān diǎn bàn", zhuyin: "ㄒㄧㄢˋ ㄗㄞˋ ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄅㄢˋ", meaning: "Sekarang jam setengah empat sore (3:30)", tokens: ["現在", "下午", "三點", "半"], note: "半 (bàn) = setengah (30 menit)." },
              { id: "u4_l2_p3", traditional: "我早上七點起床", pinyin: "wǒ zǎo shàng qī diǎn qǐ chuáng", zhuyin: "ㄨㄛˇ ㄗㄠˇ ㄕㄤˋ ㄑㄧ ㄉㄧㄢˇ ㄑㄧˇ ㄔㄨㄤˊ", meaning: "Saya bangun tidur jam 7 pagi", tokens: ["我", "早上", "七點", "起床"], note: "起床 (qǐ chuáng) = bangun tidur." },
              { id: "u4_l2_p4", traditional: "晚上八點見", pinyin: "wǎn shàng bā diǎn jiàn", zhuyin: "ㄨㄢˇ ㄕㄤˋ ㄅㄚ ㄉㄧㄢˇ ㄐㄧㄢˋ", meaning: "Sampai ketemu jam 8 malam", tokens: ["晚上", "八點", "見"], note: "Waktu + 見 = ketemuan pada jam tersebut." },
              { id: "u4_l2_p5", traditional: "等十分鐘就好", pinyin: "děng shí fēn zhōng jiù hǎo", zhuyin: "ㄉㄥˇ ㄕˊ ㄈㄣ ㄓㄨㄥ ㄐㄧㄡˋ ㄏㄠˇ", meaning: "Tunggu sepuluh menit saja sudah siap", tokens: ["等", "十分鐘", "就好"], note: "分鐘 (fēn zhōng) = durasi menit." }
            ]
          },
          {
            id: "u4_l3",
            title: "Hari & Jadwal Mingguan",
            phrases: [
              { id: "u4_l3_p1", traditional: "今天星期幾？", pinyin: "jīn tiān xīng qí jǐ", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ ㄒㄧㄥ ㄑㄧˊ ㄐㄧˇ", meaning: "Hari ini hari apa?", tokens: ["今天", "星期幾"], note: "Cukup ganti angka di belakang 星期 dengan 幾." },
              { id: "u4_l3_p2", traditional: "今天星期六", pinyin: "jīn tiān xīng qí liù", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ ㄒㄧㄥ ㄑㄧˊ ㄌㄧㄡˋ", meaning: "Hari ini hari Sabtu", tokens: ["今天", "星期六"], note: "星期一 (Senin) sampai 星期六 (Sabtu)." },
              { id: "u4_l3_p3", traditional: "我星期天有空", pinyin: "wǒ xīng qí tiān yǒu kòng", zhuyin: "ㄨㄛˇ ㄒㄧㄥ ㄑㄧˊ ㄊㄧㄢ ㄧㄡˇ ㄎㄨㄥˋ", meaning: "Hari Minggu saya ada waktu luang", tokens: ["我", "星期天", "有空"], note: "星期天 (xīng qí tiān) = hari Minggu." },
              { id: "u4_l3_p4", traditional: "昨天很忙", pinyin: "zuó tiān hěn máng", zhuyin: "ㄗㄨㄛˊ ㄊㄧㄢ ㄏㄣˇ ㄇㄤˊ", meaning: "Kemarin sangat sibuk", tokens: ["昨天", "很", "忙"], note: "昨天 (kemarin), 今天 (hari ini), 明天 (besok)." },
              { id: "u4_l3_p5", traditional: "下個星期再說", pinyin: "xià ge xīng qí zài shuō", zhuyin: "ㄒㄧㄚˋ ㄍㄜ˙ ㄒㄧㄥ ㄑㄧˊ ㄗㄞˋ ㄕㄨㄛ", meaning: "Minggu depan saja kita bahas lagi", tokens: ["下個", "星期", "再說"], note: "下個 (xià ge) = berikutnya / depan." }
            ]
          },
          {
            id: "u4_l4",
            title: "Harga & Pembayaran Taiwan",
            phrases: [
              { id: "u4_l4_p1", traditional: "請問這個多少錢？", pinyin: "qǐng wèn zhè ge duō shǎo qián", zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄓㄜˋ ㄍㄜ˙ ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ", meaning: "Permisi, yang ini berapa harganya?", tokens: ["請問", "這個", "多少錢"], note: "Kalimat sopan wajib saat belanja." },
              { id: "u4_l4_p2", traditional: "這個很便宜", pinyin: "zhè ge hěn pián yí", zhuyin: "ㄓㄜˋ ㄍㄜ˙ ㄏㄣˇ ㄆㄧㄢˊ ㄧˊ", meaning: "Yang ini sangat murah", tokens: ["這個", "很", "便宜"], note: "便宜 (pián yí) = murah." },
              { id: "u4_l4_p3", traditional: "有點太貴了", pinyin: "yǒu diǎn tài guì le", zhuyin: "ㄧㄡˇ ㄉㄧㄢˇ ㄊㄞˋ ㄍㄨㄟˋ ㄌㄜ˙", meaning: "Agak terlalu mahal ya", tokens: ["有點", "太貴", "了"], note: "貴 (guì) = mahal." },
              { id: "u4_l4_p4", traditional: "可以刷悠遊卡嗎？", pinyin: "kě yǐ shuā yōu yóu kǎ ma", zhuyin: "ㄎㄜˇ ㄧˇ ㄕㄨㄚ ㄧㄡ ㄧㄡˊ ㄎㄚˇ ㄇㄚ˙", meaning: "Bisa bayar pakai EasyCard?", tokens: ["可以", "刷", "悠遊卡", "嗎"], note: "Bisa diganti 刷卡 untuk kartu debit/kredit." },
              { id: "u4_l4_p5", traditional: "我付現金", pinyin: "wǒ fù xiàn jīn", zhuyin: "ㄨㄛˇ ㄈㄨˋ ㄒㄧㄢˋ ㄐㄧㄣ", meaning: "Saya bayar tunai", tokens: ["我", "付", "現金"], note: "付 (fù) = membayar, 現金 (xiàn jīn) = uang tunai." }
            ]
          }
        ]
      },

      // =====================================================================
      // UNIT 5: KULINER, BOBA & PASAR MALAM (4 Lesson = 20 Frasa + 10 Kosakata)
      // =====================================================================
      {
        id: "u5",
        sectionId: "sec1",
        order: 5,
        title: "Unit 5: Kuliner, Boba & Pasar Malam",
        subtitle: "Memesan makanan, mengatur level gula & es minuman Taiwan, rasa makanan, dan bungkus/makan di tempat.",
        color: "rose",
        guidebook: {
          summary: "Budaya kuliner Taiwan super khas: saat membeli minuman (手搖飲), kamu hampir selalu ditanya tingkat gula (甜度) dan tingkat es (冰塊), serta apakah makan di tempat (內用) atau dibungkus (外帶).",
          tips: [
            "Level gula Taiwan: 全糖 (penuh), 半糖 (setengah), 微糖 (sedikit gula/30%), 無糖 (tanpa gula).",
            "Level es Taiwan: 正常冰 (normal), 少冰 (sedikit es), 微冰 (sangat sedikit es), 去冰 (tanpa es).",
            "Saat masuk restoran, pelayan sering bertanya: '內用還是外帶？' (Makan di tempat atau bungkus?).",
            "Di minimarket/toko Taiwan, kantong plastik berbayar; jika tidak perlu, jawab 不用袋子，謝謝."
          ],
          patterns: [
            {
              traditional: "我要一杯珍珠奶茶",
              pinyin: "wǒ yào yì bēi zhēn zhū nǎi chá",
              zhuyin: "ㄨㄛˇ ㄧㄠˋ ㄧˋ ㄅㄟ ㄓㄣ ㄓㄨ ㄋㄞˇ ㄔㄚˊ",
              meaning: "Saya mau satu gelas boba milk tea"
            },
            {
              traditional: "微糖去冰，謝謝",
              pinyin: "wéi táng qù bīng xiè xie",
              zhuyin: "ㄨㄟˊ ㄊㄤˊ ㄑㄩˋ ㄅㄧㄥ ㄒㄧㄝˋ ㄒㄧㄝ˙",
              meaning: "Sedikit gula tanpa es, terima kasih"
            },
            {
              traditional: "請問內用還是外帶？",
              pinyin: "qǐng wèn nèi yòng hái shì wài dài",
              zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄋㄟˋ ㄩㄥˋ ㄏㄞˊ ㄕˋ ㄨㄞˋ ㄉㄞˋ",
              meaning: "Permisi, makan di tempat atau bungkus?"
            },
            {
              traditional: "這家的牛肉麵超好吃",
              pinyin: "zhè jiā de niú ròu miàn chāo hǎo chī",
              zhuyin: "ㄓㄜˋ ㄐㄧㄚ ㄉㄜ˙ ㄋㄧㄡˊ ㄖㄡˋ ㄇㄧㄢˋ ㄔㄠ ㄏㄠˇ ㄔ",
              meaning: "Mi daging sapi di kedai ini super enak"
            }
          ]
        },
        vocab: [
          { id: "v5_1", traditional: "點餐", pinyin: "diǎn cān", zhuyin: "ㄉㄧㄢˇ ㄘㄢ", meaning: "Memesan makanan", note: "Contoh: 我想點餐 (Saya mau pesan makanan)." },
          { id: "v5_2", traditional: "菜單", pinyin: "cài dān", zhuyin: "ㄘㄞˋ ㄉㄢ", meaning: "Daftar menu", note: "Di Taiwan banyak kedai pakai kertas menu yang dicentang." },
          { id: "v5_3", traditional: "內用", pinyin: "nèi yòng", zhuyin: "ㄋㄟˋ ㄩㄥˋ", meaning: "Makan di tempat (dine-in)", note: "Khas istilah Taiwan." },
          { id: "v5_4", traditional: "外帶", pinyin: "wài dài", zhuyin: "ㄨㄞˋ ㄉㄞˋ", meaning: "Bungkus / bawa pulang (take-out)", note: "Lawannya 內用." },
          { id: "v5_5", traditional: "珍珠奶茶", pinyin: "zhēn zhū nǎi chá", zhuyin: "ㄓㄣ ㄓㄨ ㄋㄞˇ ㄔㄚˊ", meaning: "Bubble tea / Boba milk tea", note: "Sering disingkat 珍奶 (zhēn nǎi) oleh orang Taiwan." },
          { id: "v5_6", traditional: "微糖", pinyin: "wéi táng", zhuyin: "ㄨㄟˊ ㄊㄤˊ", meaning: "Sedikit gula (~30%)", note: "無糖 (wú táng) = tanpa gula; 半糖 = setengah gula." },
          { id: "v5_7", traditional: "去冰", pinyin: "qù bīng", zhuyin: "ㄑㄩˋ ㄅㄧㄥ", meaning: "Tanpa es", note: "少冰 (shǎo bīng) = sedikit es." },
          { id: "v5_8", traditional: "好吃", pinyin: "hǎo chī", zhuyin: "ㄏㄠˇ ㄔ", meaning: "Enak (untuk makanan)", note: "Untuk minuman pakai 好喝 (hǎo hē)." },
          { id: "v5_9", traditional: "夜市", pinyin: "yè shì", zhuyin: "ㄧㄝˋ ㄕˋ", meaning: "Pasar malam", note: "Ikon kuliner malam di seluruh Taiwan." },
          { id: "v5_10", traditional: "牛肉麵", pinyin: "niú ròu miàn", zhuyin: "ㄋㄧㄡˊ ㄖㄡˋ ㄇㄧㄢˋ", meaning: "Mi daging sapi khas Taiwan", note: "Salah satu hidangan nasional paling terkenal di Taiwan." }
        ],
        lessons: [
          {
            id: "u5_l1",
            title: "Memesan Makanan",
            phrases: [
              { id: "u5_l1_p1", traditional: "我要點餐", pinyin: "wǒ yào diǎn cān", zhuyin: "ㄨㄛˇ ㄧㄠˋ ㄉㄧㄢˇ ㄘㄢ", meaning: "Saya mau memesan makanan", tokens: ["我", "要", "點餐"], note: "Sopan dan langsung dipahami pelayan Taiwan." },
              { id: "u5_l1_p2", traditional: "請問有菜單嗎？", pinyin: "qǐng wèn yǒu cài dān ma", zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄧㄡˇ ㄘㄞˋ ㄉㄢ ㄇㄚ˙", meaning: "Permisi, apakah ada daftar menu?", tokens: ["請問", "有", "菜單", "嗎"], note: "有...嗎 = apakah ada ...?" },
              { id: "u5_l1_p3", traditional: "我要外帶", pinyin: "wǒ yào wài dài", zhuyin: "ㄨㄛˇ ㄧㄠˋ ㄨㄞˋ ㄉㄞˋ", meaning: "Saya mau dibungkus (bawa pulang)", tokens: ["我", "要", "外帶"], note: "Kalau makan di tempat: 我要內用." },
              { id: "u5_l1_p4", traditional: "我們兩位內用", pinyin: "wǒ men liǎng wèi nèi yòng", zhuyin: "ㄨㄛˇ ㄇㄣ˙ ㄌㄧㄤˇ ㄨㄟˋ ㄋㄟˋ ㄩㄥˋ", meaning: "Kami berdua makan di tempat", tokens: ["我們", "兩位", "內用"], note: "位 (wèi) adalah satuan sopan untuk menghitung orang/tamu." },
              { id: "u5_l1_p5", traditional: "請不要加辣", pinyin: "qǐng bú yào jiā là", zhuyin: "ㄑㄧㄥˇ ㄅㄨˊ ㄧㄠˋ ㄐㄧㄚ ㄌㄚˋ", meaning: "Tolong jangan tambah pedas", tokens: ["請", "不要", "加辣"], note: "加 (jiā) = tambah, 辣 (là) = pedas." }
            ]
          },
          {
            id: "u5_l2",
            title: "Pesan Boba & Minuman Taiwan",
            phrases: [
              { id: "u5_l2_p1", traditional: "我要一杯珍珠奶茶", pinyin: "wǒ yào yì bēi zhēn zhū nǎi chá", zhuyin: "ㄨㄛˇ ㄧㄠˋ ㄧˋ ㄅㄟ ㄓㄣ ㄓㄨ ㄋㄞˇ ㄔㄚˊ", meaning: "Saya mau satu gelas boba milk tea", tokens: ["我", "要", "一杯", "珍珠奶茶"], note: "杯 (bēi) = gelas / cup." },
              { id: "u5_l2_p2", traditional: "微糖少冰", pinyin: "wéi táng shǎo bīng", zhuyin: "ㄨㄟˊ ㄊㄤˊ ㄕㄠˇ ㄅㄧㄥ", meaning: "Sedikit gula, sedikit es", tokens: ["微糖", "少冰"], note: "Kombinasi pesanan favorit banyak orang di Taiwan!" },
              { id: "u5_l2_p3", traditional: "無糖去冰，謝謝", pinyin: "wú táng qù bīng xiè xie", zhuyin: "ㄨˊ ㄊㄤˊ ㄑㄩˋ ㄅㄧㄥ ㄒㄧㄝˋ ㄒㄧㄝ˙", meaning: "Tanpa gula tanpa es, terima kasih", tokens: ["無糖", "去冰", "謝謝"], note: "無糖 (wú táng) = 0% gula." },
              { id: "u5_l2_p4", traditional: "我要大杯綠茶", pinyin: "wǒ yào dà bēi lǜ chá", zhuyin: "ㄨㄛˇ ㄧㄠˋ ㄉㄚˋ ㄅㄟ ㄌㄩˋ ㄔㄚˊ", meaning: "Saya mau teh hijau ukuran besar", tokens: ["我", "要", "大杯", "綠茶"], note: "中杯 (sedang), 大杯 (besar)." },
              { id: "u5_l2_p5", traditional: "要冰的還是熱的？", pinyin: "yào bīng de hái shì rè de", zhuyin: "ㄧㄠˋ ㄅㄧㄥ ㄉㄜ˙ ㄏㄞˊ ㄕˋ ㄖㄜˋ ㄉㄜ˙", meaning: "Mau yang dingin atau yang panas?", tokens: ["要", "冰的", "還是", "熱的"], note: "還是 (hái shì) = atau (khusus kalimat tanya)." }
            ]
          },
          {
            id: "u5_l3",
            title: "Rasa & Pasar Malam",
            phrases: [
              { id: "u5_l3_p1", traditional: "這個超好吃", pinyin: "zhè ge chāo hǎo chī", zhuyin: "ㄓㄜˋ ㄍㄜ˙ ㄔㄠ ㄏㄠˇ ㄔ", meaning: "Ini enak banget!", tokens: ["這個", "超", "好吃"], note: "超 (chāo = super) adalah kata penguat favorit anak muda Taiwan." },
              { id: "u5_l3_p2", traditional: "這杯很好喝", pinyin: "zhè bēi hěn hǎo hē", zhuyin: "ㄓㄜˋ ㄅㄟ ㄏㄣˇ ㄏㄠˇ ㄏㄜ", meaning: "Minuman gelas ini sangat enak", tokens: ["這杯", "很", "好喝"], note: "喝 (hē) = minum; 好喝 = enak (untuk minuman/sup)." },
              { id: "u5_l3_p3", traditional: "今晚一起去夜市吧", pinyin: "jīn wǎn yì qǐ qù yè shì ba", zhuyin: "ㄐㄧㄣ ㄨㄢˇ ㄧˋ ㄑㄧˇ ㄑㄩˋ ㄧㄝˋ ㄕˋ ㄅㄚ˙", meaning: "Malam ini ayo pergi ke pasar malam bareng yuk", tokens: ["今晚", "一起", "去", "夜市", "吧"], note: "一起 (yì qǐ) = bersama-sama." },
              { id: "u5_l3_p4", traditional: "你有推薦的嗎？", pinyin: "nǐ yǒu tuī jiàn de ma", zhuyin: "ㄋㄧˇ ㄧㄡˇ ㄊㄨㄟ ㄐㄧㄢˋ ㄉㄜ˙ ㄇㄚ˙", meaning: "Apakah kamu punya rekomendasi?", tokens: ["你", "有", "推薦", "的", "嗎"], note: "推薦 (tuī jiàn) = merekomendasikan." },
              { id: "u5_l3_p5", traditional: "牛肉麵很有名", pinyin: "niú ròu miàn hěn yǒu míng", zhuyin: "ㄋㄧㄡˊ ㄖㄡˋ ㄇㄧㄢˋ ㄏㄣˇ ㄧㄡˇ ㄇㄧㄥˊ", meaning: "Mi daging sapinya sangat terkenal", tokens: ["牛肉麵", "很", "有名"], note: "有名 (yǒu míng) = terkenal." }
            ]
          },
          {
            id: "u5_l4",
            title: "Kebiasaan Makan & Bayar",
            phrases: [
              { id: "u5_l4_p1", traditional: "請問可以買單嗎？", pinyin: "qǐng wèn kě yǐ mǎi dān ma", zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄎㄜˇ ㄧˇ ㄇㄞˇ ㄉㄢ ㄇㄚ˙", meaning: "Permisi, boleh minta tagihan / bayar?", tokens: ["請問", "可以", "買單", "嗎"], note: "Juga sering disebut 結帳 (jié zhàng)." },
              { id: "u5_l4_p2", traditional: "不用袋子，謝謝", pinyin: "bú yòng dài zi xiè xie", zhuyin: "ㄅㄨˊ ㄩㄥˋ ㄉㄞˋ ㄗ˙ ㄒㄧㄝˋ ㄒㄧㄝ˙", meaning: "Tidak usah kantong plastik, terima kasih", tokens: ["不用", "袋子", "謝謝"], note: "Sangat sering dipakai di 7-Eleven & FamilyMart Taiwan." },
              { id: "u5_l4_p3", traditional: "請幫我打包", pinyin: "qǐng bāng wǒ dǎ bāo", zhuyin: "ㄑㄧㄥˇ ㄅㄤ ㄨㄛˇ ㄉㄚˇ ㄅㄠ", meaning: "Tolong bungkuskan sisa makanan saya", tokens: ["請", "幫我", "打包"], note: "打包 (dǎ bāo) = membungkus sisa makanan dari restoran." },
              { id: "u5_l4_p4", traditional: "我不吃豬肉", pinyin: "wǒ bù chī zhū ròu", zhuyin: "ㄨㄛˇ ㄅㄨˋ ㄔ ㄓㄨ ㄖㄡˋ", meaning: "Saya tidak makan daging babi", tokens: ["我", "不吃", "豬肉"], note: "Penting diketahui saat memesan makanan di Taiwan." },
              { id: "u5_l4_p5", traditional: "我喝水就好", pinyin: "wǒ hē shuǐ jiù hǎo", zhuyin: "ㄨㄛˇ ㄏㄜ ㄕㄨㄟˇ ㄐㄧㄡˋ ㄏㄠˇ", meaning: "Saya minum air putih saja sudah cukup", tokens: ["我", "喝水", "就好"], note: "...就好 = ... saja sudah cukup." }
            ]
          }
        ]
      },

      // =====================================================================
      // UNIT 6: ARAH, MRT & TEMPAT UMUM (4 Lesson = 20 Frasa + 10 Kosakata)
      // =====================================================================
      {
        id: "u6",
        sectionId: "sec1",
        order: 6,
        title: "Unit 6: Arah, MRT & Tempat Umum",
        subtitle: "Menanyakan lokasi, petunjuk arah jalan, naik MRT/bus Taiwan, dan memperkirakan jarak tempuh.",
        color: "teal",
        guidebook: {
          summary: "Di Taiwan, kereta bawah tanah disebut 捷運 (jié yùn / MRT), bus kota disebut 公車 (gōng chē), dan minimarket disebut 超商 (chāo shāng) atau 便利商店. Menanyakan arah selalu enak dimulai dengan 不好意思，請問一下.",
          tips: [
            "Istilah khas Taiwan: 捷運 (MRT), 公車 (bus), 洗手間 (toilet — lebih halus daripada 廁所), 超商 (minimarket).",
            "Pola lokasi: [Tempat] + 在哪裡？ (Di mana [Tempat]?), misalnya 捷運站在哪裡？",
            "Untuk naik kendaraan, orang Taiwan paling umum memakai kata kerja 搭 (dā), misalnya 搭捷運, 搭公車.",
            "Petunjuk arah dasar: 往前直走 (jalan lurus ke depan), 左轉 (belok kiri), 右轉 (belok kanan)."
          ],
          patterns: [
            {
              traditional: "請問捷運站在哪裡？",
              pinyin: "qǐng wèn jié yùn zhàn zài nǎ lǐ",
              zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ",
              meaning: "Permisi, di mana stasiun MRT?"
            },
            {
              traditional: "往前直走再左轉",
              pinyin: "wǎng qián zhí zǒu zài zuǒ zhuǎn",
              zhuyin: "ㄨㄤˇ ㄑㄧㄢˊ ㄓˊ ㄗㄡˇ ㄗㄞˋ ㄗㄨㄛˇ ㄓㄨㄢˇ",
              meaning: "Jalan lurus ke depan lalu belok kiri"
            },
            {
              traditional: "走路大概要五分鐘",
              pinyin: "zǒu lù dà gài yào wǔ fēn zhōng",
              zhuyin: "ㄗㄡˇ ㄌㄨˋ ㄉㄚˋ ㄍㄞˋ ㄧㄠˋ ㄨˇ ㄈㄣ ㄓㄨㄥ",
              meaning: "Jalan kaki kira-kira butuh 5 menit"
            },
            {
              traditional: "我要搭捷運回家",
              pinyin: "wǒ yào dā jié yùn huí jiā",
              zhuyin: "ㄨㄛˇ ㄧㄠˋ ㄉㄚ ㄐㄧㄝˊ ㄩㄣˋ ㄏㄨㄟˊ ㄐㄧㄚ",
              meaning: "Saya mau naik MRT pulang ke rumah"
            }
          ]
        },
        vocab: [
          { id: "v6_1", traditional: "哪裡", pinyin: "nǎ lǐ", zhuyin: "ㄋㄚˇ ㄌㄧˇ", meaning: "Di mana / mana", note: "在 + 哪裡 = berada di mana?" },
          { id: "v6_2", traditional: "附近", pinyin: "fù jìn", zhuyin: "ㄈㄨˋ ㄐㄧㄣˋ", meaning: "Di sekitar / dekat sini", note: "Contoh: 這附近 (di sekitar sini)." },
          { id: "v6_3", traditional: "捷運", pinyin: "jié yùn", zhuyin: "ㄐㄧㄝˊ ㄩㄣˋ", meaning: "MRT (kereta perkotaan Taiwan)", note: "Stasiun MRT = 捷運站 (jié yùn zhàn)." },
          { id: "v6_4", traditional: "公車", pinyin: "gōng chē", zhuyin: "ㄍㄨㄥ ㄔㄜ", meaning: "Bus kota", note: "Halte bus = 公車站 (gōng chē zhàn)." },
          { id: "v6_5", traditional: "超商", pinyin: "chāo shāng", zhuyin: "ㄔㄠ ㄕㄤ", meaning: "Minimarket (7-11, FamilyMart, dll.)", note: "Singkatan dari 便利商店 khas Taiwan." },
          { id: "v6_6", traditional: "洗手間", pinyin: "xǐ shǒu jiān", zhuyin: "ㄒㄧˇ ㄕㄡˇ ㄐㄧㄢ", meaning: "Toilet / kamar kecil (sopan)", note: "Lebih halus daripada 廁所 (cè suǒ)." },
          { id: "v6_7", traditional: "直走", pinyin: "zhí zǒu", zhuyin: "ㄓˊ ㄗㄡˇ", meaning: "Jalan lurus", note: "直 (zhí) = lurus." },
          { id: "v6_8", traditional: "左轉", pinyin: "zuǒ zhuǎn", zhuyin: "ㄗㄨㄛˇ ㄓㄨㄢˇ", meaning: "Belok kiri", note: "Lawannya: 右轉 (yòu zhuǎn) = belok kanan." },
          { id: "v6_9", traditional: "對面", pinyin: "duì miàn", zhuyin: "ㄉㄨㄟˋ ㄇㄧㄢˋ", meaning: "Di seberang", note: "Contoh: 學校對面 (di seberang sekolah)." },
          { id: "v6_10", traditional: "出口", pinyin: "chū kǒu", zhuyin: "ㄔㄨ ㄎㄡˇ", meaning: "Pintu keluar (stasiun/gedung)", note: "Penting saat janjian di stasiun MRT Taiwan." }
        ],
        lessons: [
          {
            id: "u6_l1",
            title: "Menanyakan Lokasi",
            phrases: [
              { id: "u6_l1_p1", traditional: "請問洗手間在哪裡？", pinyin: "qǐng wèn xǐ shǒu jiān zài nǎ lǐ", zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄒㄧˇ ㄕㄡˇ ㄐㄧㄢ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ", meaning: "Permisi, di mana toiletnya?", tokens: ["請問", "洗手間", "在", "哪裡"], note: "Kalimat sopan wajib saat berada di mal atau stasiun." },
              { id: "u6_l1_p2", traditional: "附近有超商嗎？", pinyin: "fù jìn yǒu chāo shāng ma", zhuyin: "ㄈㄨˋ ㄐㄧㄣˋ ㄧㄡˇ ㄔㄠ ㄕㄤ ㄇㄚ˙", meaning: "Di sekitar sini apakah ada minimarket?", tokens: ["附近", "有", "超商", "嗎"], note: "Di Taiwan, minimarket buka 24 jam dan serbaguna." },
              { id: "u6_l1_p3", traditional: "捷運站在哪裡？", pinyin: "jié yùn zhàn zài nǎ lǐ", zhuyin: "ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ", meaning: "Stasiun MRT ada di mana?", tokens: ["捷運站", "在", "哪裡"], note: "站 (zhàn) = stasiun atau halte." },
              { id: "u6_l1_p4", traditional: "飯店在學校旁邊", pinyin: "fàn diàn zài xué xiào páng biān", zhuyin: "ㄈㄢˋ ㄉㄧㄢˋ ㄗㄞˋ ㄒㄩㄝˊ ㄒㄧㄠˋ ㄆㄤˊ ㄅㄧㄢ", meaning: "Hotel ada di sebelah sekolah", tokens: ["飯店", "在", "學校", "旁邊"], note: "Di Taiwan, 飯店 (fàn diàn) berarti hotel (bukan restoran)." },
              { id: "u6_l1_p5", traditional: "公車站在對面", pinyin: "gōng chē zhàn zài duì miàn", zhuyin: "ㄍㄨㄥ ㄔㄜ ㄓㄢˋ ㄗㄞˋ ㄉㄨㄟˋ ㄇㄧㄢˋ", meaning: "Halte bus ada di seberang", tokens: ["公車站", "在", "對面"], note: "對面 (duì miàn) = seberang jalan." }
            ]
          },
          {
            id: "u6_l2",
            title: "Petunjuk Arah Jalan",
            phrases: [
              { id: "u6_l2_p1", traditional: "往前直走", pinyin: "wǎng qián zhí zǒu", zhuyin: "ㄨㄤˇ ㄑㄧㄢˊ ㄓˊ ㄗㄡˇ", meaning: "Jalan lurus ke depan", tokens: ["往前", "直走"], note: "往 (wǎng) = menuju ke arah." },
              { id: "u6_l2_p2", traditional: "前面路口左轉", pinyin: "qián miàn lù kǒu zuǒ zhuǎn", zhuyin: "ㄑㄧㄢˊ ㄇㄧㄢˋ ㄌㄨˋ ㄎㄡˇ ㄗㄨㄛˇ ㄓㄨㄢˇ", meaning: "Di persimpangan depan belok kiri", tokens: ["前面", "路口", "左轉"], note: "路口 (lù kǒu) = persimpangan jalan." },
              { id: "u6_l2_p3", traditional: "過馬路再右轉", pinyin: "guò mǎ lù zài yòu zhuǎn", zhuyin: "ㄍㄨㄛˋ ㄇㄚˇ ㄌㄨˋ ㄗㄞˋ ㄧㄡˋ ㄓㄨㄢˇ", meaning: "Seberangi jalan lalu belok kanan", tokens: ["過馬路", "再", "右轉"], note: "過馬路 (guò mǎ lù) = menyeberang jalan." },
              { id: "u6_l2_p4", traditional: "就在你的右邊", pinyin: "jiù zài nǐ de yòu biān", zhuyin: "ㄐㄧㄡˋ ㄗㄞˋ ㄋㄧˇ ㄉㄜ˙ ㄧㄡˋ ㄅㄧㄢ", meaning: "Tepat ada di sebelah kananmu", tokens: ["就", "在", "你的", "右邊"], note: "左邊 (sisi kiri), 右邊 (sisi kanan)." },
              { id: "u6_l2_p5", traditional: "我好像迷路了", pinyin: "wǒ hǎo xiàng mí lù le", zhuyin: "ㄨㄛˇ ㄏㄠˇ ㄒㄧㄤˋ ㄇㄧˊ ㄌㄨˋ ㄌㄜ˙", meaning: "Sepertinya saya tersesat", tokens: ["我", "好像", "迷路", "了"], note: "好像 (hǎo xiàng) = sepertinya / kayaknya." }
            ]
          },
          {
            id: "u6_l3",
            title: "Naik MRT & Transportasi Taiwan",
            phrases: [
              { id: "u6_l3_p1", traditional: "我要搭捷運回家", pinyin: "wǒ yào dā jié yùn huí jiā", zhuyin: "ㄨㄛˇ ㄧㄠˋ ㄉㄚ ㄐㄧㄝˊ ㄩㄣˋ ㄏㄨㄟˊ ㄐㄧㄚ", meaning: "Saya mau naik MRT pulang ke rumah", tokens: ["我", "要", "搭捷運", "回家"], note: "搭 (dā) adalah kata kerja umum untuk naik kendaraan di Taiwan." },
              { id: "u6_l3_p2", traditional: "我們在二號出口見", pinyin: "wǒ men zài èr hào chū kǒu jiàn", zhuyin: "ㄨㄛˇ ㄇㄣ˙ ㄗㄞˋ ㄦˋ ㄏㄠˋ ㄔㄨ ㄎㄡˇ ㄐㄧㄢˋ", meaning: "Kita ketemuan di Pintu Keluar nomor 2", tokens: ["我們", "在", "二號", "出口", "見"], note: "Untuk nomor pintu/jalur pakai 二號 (èr hào), bukan 兩號." },
              { id: "u6_l3_p3", traditional: "請問要在哪一站轉車？", pinyin: "qǐng wèn yào zài nǎ yí zhàn zhuǎn chē", zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄧㄠˋ ㄗㄞˋ ㄋㄚˇ ㄧˊ ㄓㄢˋ ㄓㄨㄢˇ ㄔㄜ", meaning: "Permisi, harus transit di stasiun mana?", tokens: ["請問", "要", "在", "哪一站", "轉車"], note: "轉車 (zhuǎn chē) = pindah jalur / transit." },
              { id: "u6_l3_p4", traditional: "下一站就到了", pinyin: "xià yí zhàn jiù dào le", zhuyin: "ㄒㄧㄚˋ ㄧˊ ㄓㄢˋ ㄐㄧㄡˋ ㄉㄠˋ ㄌㄜ˙", meaning: "Stasiun berikutnya sudah sampai", tokens: ["下一站", "就", "到了"], note: "下一站 (xià yí zhàn) = stasiun/halte berikutnya." },
              { id: "u6_l3_p5", traditional: "搭公車很方便", pinyin: "dā gōng chē hěn fāng biàn", zhuyin: "ㄉㄚ ㄍㄨㄥ ㄔㄜ ㄏㄣˇ ㄈㄤ ㄅㄧㄢˋ", meaning: "Naik bus sangat praktis", tokens: ["搭公車", "很", "方便"], note: "方便 (fāng biàn) = praktis / mudah diakses." }
            ]
          },
          {
            id: "u6_l4",
            title: "Jarak & Waktu Tempuh",
            phrases: [
              { id: "u6_l4_p1", traditional: "離這裡遠嗎？", pinyin: "lí zhè lǐ yuǎn ma", zhuyin: "ㄌㄧˊ ㄓㄜˋ ㄌㄧˇ ㄩㄢˇ ㄇㄚ˙", meaning: "Apakah jauh dari sini?", tokens: ["離", "這裡", "遠", "嗎"], note: "離 (lí) = berjarak dari." },
              { id: "u6_l4_p2", traditional: "很近，不遠", pinyin: "hěn jìn bù yuǎn", zhuyin: "ㄏㄣˇ ㄐㄧㄣˋ ㄅㄨˋ ㄩㄢˇ", meaning: "Sangat dekat, tidak jauh", tokens: ["很近", "不遠"], note: "近 (jìn) = dekat, 遠 (yuǎn) = jauh." },
              { id: "u6_l4_p3", traditional: "走路大概要五分鐘", pinyin: "zǒu lù dà gài yào wǔ fēn zhōng", zhuyin: "ㄗㄡˇ ㄌㄨˋ ㄉㄚˋ ㄍㄞˋ ㄧㄠˋ ㄨˇ ㄈㄣ ㄓㄨㄥ", meaning: "Jalan kaki kira-kira butuh lima menit", tokens: ["走路", "大概", "要", "五分鐘"], note: "大概 (dà gài) = kira-kira." },
              { id: "u6_l4_p4", traditional: "我已經快到了", pinyin: "wǒ yǐ jīng kuài dào le", zhuyin: "ㄨㄛˇ ㄧˇ ㄐㄧㄥ ㄎㄨㄞˋ ㄉㄠˋ ㄌㄜ˙", meaning: "Saya sudah hampir sampai", tokens: ["我", "已經", "快到了"], note: "快...了 = sebentar lagi / hampir ..." },
              { id: "u6_l4_p5", traditional: "這個地方怎麼去？", pinyin: "zhè ge dì fāng zěn me qù", zhuyin: "ㄓㄜˋ ㄍㄜ˙ ㄉㄧˋ ㄈㄤ ㄗㄣˇ ㄇㄜ˙ ㄑㄩˋ", meaning: "Bagaimana cara pergi ke tempat ini?", tokens: ["這個", "地方", "怎麼", "去"], note: "地方 (dì fāng) = tempat." }
            ]
          }
        ]
      }
    ],

    // Kamus bacaan per karakter untuk Unit 4–6
    tokenReadings: {
      "一": { py: "yī", zy: "ㄧ" }, "七": { py: "qī", zy: "ㄑㄧ" }, "三": { py: "sān", zy: "ㄙㄢ" }, "上": { py: "shàng", zy: "ㄕㄤˋ" },
      "下": { py: "xià", zy: "ㄒㄧㄚˋ" }, "不": { py: "bù", zy: "ㄅㄨˋ" }, "了": { py: "le", zy: "ㄌㄜ˙" }, "二": { py: "èr", zy: "ㄦˋ" },
      "五": { py: "wǔ", zy: "ㄨˇ" }, "人": { py: "rén", zy: "ㄖㄣˊ" }, "今": { py: "jīn", zy: "ㄐㄧㄣ" }, "付": { py: "fù", zy: "ㄈㄨˋ" },
      "以": { py: "yǐ", zy: "ㄧˇ" }, "位": { py: "wèi", zy: "ㄨㄟˋ" }, "你": { py: "nǐ", zy: "ㄋㄧˇ" }, "便": { py: "biàn", zy: "ㄅㄧㄢˋ" },
      "個": { py: "ge", zy: "ㄍㄜ˙" }, "們": { py: "men", zy: "ㄇㄣ˙" }, "像": { py: "xiàng", zy: "ㄒㄧㄤˋ" }, "內": { py: "nèi", zy: "ㄋㄟˋ" },
      "兩": { py: "liǎng", zy: "ㄌㄧㄤˇ" }, "八": { py: "bā", zy: "ㄅㄚ" }, "公": { py: "gōng", zy: "ㄍㄨㄥ" }, "六": { py: "liù", zy: "ㄌㄧㄡˋ" },
      "共": { py: "gòng", zy: "ㄍㄨㄥˋ" }, "再": { py: "zài", zy: "ㄗㄞˋ" }, "冰": { py: "bīng", zy: "ㄅㄧㄥ" }, "出": { py: "chū", zy: "ㄔㄨ" },
      "分": { py: "fēn", zy: "ㄈㄣ" }, "到": { py: "dào", zy: "ㄉㄠˋ" }, "刷": { py: "shuā", zy: "ㄕㄨㄚ" }, "前": { py: "qián", zy: "ㄑㄧㄢˊ" },
      "加": { py: "jiā", zy: "ㄐㄧㄚ" }, "包": { py: "bāo", zy: "ㄅㄠ" }, "十": { py: "shí", zy: "ㄕˊ" }, "午": { py: "wǔ", zy: "ㄨˇ" },
      "半": { py: "bàn", zy: "ㄅㄢˋ" }, "卡": { py: "kǎ", zy: "ㄎㄚˇ" }, "去": { py: "qù", zy: "ㄑㄩˋ" }, "口": { py: "kǒu", zy: "ㄎㄡˇ" },
      "可": { py: "kě", zy: "ㄎㄜˇ" }, "右": { py: "yòu", zy: "ㄧㄡˋ" }, "吃": { py: "chī", zy: "ㄔ" }, "名": { py: "míng", zy: "ㄇㄧㄥˊ" },
      "吧": { py: "ba", zy: "ㄅㄚ˙" }, "哪": { py: "nǎ", zy: "ㄋㄚˇ" }, "商": { py: "shāng", zy: "ㄕㄤ" }, "問": { py: "wèn", zy: "ㄨㄣˋ" },
      "喝": { py: "hē", zy: "ㄏㄜ" }, "單": { py: "dān", zy: "ㄉㄢ" }, "嗎": { py: "ma", zy: "ㄇㄚ˙" }, "回": { py: "huí", zy: "ㄏㄨㄟˊ" },
      "在": { py: "zài", zy: "ㄗㄞˋ" }, "地": { py: "dì", zy: "ㄉㄧˋ" }, "塊": { py: "kuài", zy: "ㄎㄨㄞˋ" }, "外": { py: "wài", zy: "ㄨㄞˋ" },
      "多": { py: "duō", zy: "ㄉㄨㄛ" }, "夜": { py: "yè", zy: "ㄧㄝˋ" }, "大": { py: "dà", zy: "ㄉㄚˋ" }, "天": { py: "tiān", zy: "ㄊㄧㄢ" },
      "太": { py: "tài", zy: "ㄊㄞˋ" }, "奶": { py: "nǎi", zy: "ㄋㄞˇ" }, "好": { py: "hǎo", zy: "ㄏㄠˇ" }, "子": { py: "zi", zy: "ㄗ˙" },
      "學": { py: "xué", zy: "ㄒㄩㄝˊ" }, "宜": { py: "yí", zy: "ㄧˊ" }, "家": { py: "jiā", zy: "ㄐㄧㄚ" }, "對": { py: "duì", zy: "ㄉㄨㄟˋ" },
      "少": { py: "shǎo", zy: "ㄕㄠˇ" }, "就": { py: "jiù", zy: "ㄐㄧㄡˋ" }, "左": { py: "zuǒ", zy: "ㄗㄨㄛˇ" }, "已": { py: "yǐ", zy: "ㄧˇ" },
      "市": { py: "shì", zy: "ㄕˋ" }, "帶": { py: "dài", zy: "ㄉㄞˋ" }, "幫": { py: "bāng", zy: "ㄅㄤ" }, "幾": { py: "jǐ", zy: "ㄐㄧˇ" },
      "床": { py: "chuáng", zy: "ㄔㄨㄤˊ" }, "店": { py: "diàn", zy: "ㄉㄧㄢˋ" }, "往": { py: "wǎng", zy: "ㄨㄤˇ" }, "很": { py: "hěn", zy: "ㄏㄣˇ" },
      "微": { py: "wéi", zy: "ㄨㄟˊ" }, "忙": { py: "máng", zy: "ㄇㄤˊ" }, "快": { py: "kuài", zy: "ㄎㄨㄞˋ" }, "怎": { py: "zěn", zy: "ㄗㄣˇ" },
      "悠": { py: "yōu", zy: "ㄧㄡ" }, "我": { py: "wǒ", zy: "ㄨㄛˇ" }, "手": { py: "shǒu", zy: "ㄕㄡˇ" }, "打": { py: "dǎ", zy: "ㄉㄚˇ" },
      "捷": { py: "jié", zy: "ㄐㄧㄝˊ" }, "推": { py: "tuī", zy: "ㄊㄨㄟ" }, "搭": { py: "dā", zy: "ㄉㄚ" }, "方": { py: "fāng", zy: "ㄈㄤ" },
      "旁": { py: "páng", zy: "ㄆㄤˊ" }, "早": { py: "zǎo", zy: "ㄗㄠˇ" }, "星": { py: "xīng", zy: "ㄒㄧㄥ" }, "昨": { py: "zuó", zy: "ㄗㄨㄛˊ" },
      "是": { py: "shì", zy: "ㄕˋ" }, "晚": { py: "wǎn", zy: "ㄨㄢˇ" }, "有": { py: "yǒu", zy: "ㄧㄡˇ" }, "期": { py: "qí", zy: "ㄑㄧˊ" },
      "杯": { py: "bēi", zy: "ㄅㄟ" }, "校": { py: "xiào", zy: "ㄒㄧㄠˋ" }, "概": { py: "gài", zy: "ㄍㄞˋ" }, "水": { py: "shuǐ", zy: "ㄕㄨㄟˇ" },
      "洗": { py: "xǐ", zy: "ㄒㄧˇ" }, "無": { py: "wú", zy: "ㄨˊ" }, "熱": { py: "rè", zy: "ㄖㄜˋ" }, "牛": { py: "niú", zy: "ㄋㄧㄡˊ" },
      "珍": { py: "zhēn", zy: "ㄓㄣ" }, "珠": { py: "zhū", zy: "ㄓㄨ" }, "現": { py: "xiàn", zy: "ㄒㄧㄢˋ" }, "用": { py: "yòng", zy: "ㄩㄥˋ" },
      "百": { py: "bǎi", zy: "ㄅㄞˇ" }, "的": { py: "de", zy: "ㄉㄜ˙" }, "直": { py: "zhí", zy: "ㄓˊ" }, "空": { py: "kòng", zy: "ㄎㄨㄥˋ" },
      "站": { py: "zhàn", zy: "ㄓㄢˋ" }, "等": { py: "děng", zy: "ㄉㄥˇ" }, "糖": { py: "táng", zy: "ㄊㄤˊ" }, "給": { py: "gěi", zy: "ㄍㄟˇ" },
      "經": { py: "jīng", zy: "ㄐㄧㄥ" }, "綠": { py: "lǜ", zy: "ㄌㄩˋ" }, "總": { py: "zǒng", zy: "ㄗㄨㄥˇ" }, "肉": { py: "ròu", zy: "ㄖㄡˋ" },
      "茶": { py: "chá", zy: "ㄔㄚˊ" }, "菜": { py: "cài", zy: "ㄘㄞˋ" }, "薦": { py: "jiàn", zy: "ㄐㄧㄢˋ" }, "號": { py: "hào", zy: "ㄏㄠˋ" },
      "袋": { py: "dài", zy: "ㄉㄞˋ" }, "裡": { py: "lǐ", zy: "ㄌㄧˇ" }, "要": { py: "yào", zy: "ㄧㄠˋ" }, "見": { py: "jiàn", zy: "ㄐㄧㄢˋ" },
      "說": { py: "shuō", zy: "ㄕㄨㄛ" }, "請": { py: "qǐng", zy: "ㄑㄧㄥˇ" }, "謝": { py: "xiè", zy: "ㄒㄧㄝˋ" }, "豬": { py: "zhū", zy: "ㄓㄨ" },
      "貴": { py: "guì", zy: "ㄍㄨㄟˋ" }, "買": { py: "mǎi", zy: "ㄇㄞˇ" }, "走": { py: "zǒu", zy: "ㄗㄡˇ" }, "起": { py: "qǐ", zy: "ㄑㄧˇ" },
      "超": { py: "chāo", zy: "ㄔㄠ" }, "路": { py: "lù", zy: "ㄌㄨˋ" }, "車": { py: "chē", zy: "ㄔㄜ" }, "轉": { py: "zhuǎn", zy: "ㄓㄨㄢˇ" },
      "辣": { py: "là", zy: "ㄌㄚˋ" }, "近": { py: "jìn", zy: "ㄐㄧㄣˋ" }, "迷": { py: "mí", zy: "ㄇㄧˊ" }, "這": { py: "zhè", zy: "ㄓㄜˋ" },
      "遊": { py: "yóu", zy: "ㄧㄡˊ" }, "運": { py: "yùn", zy: "ㄩㄣˋ" }, "過": { py: "guò", zy: "ㄍㄨㄛˋ" }, "遠": { py: "yuǎn", zy: "ㄩㄢˇ" },
      "還": { py: "hái", zy: "ㄏㄞˊ" }, "邊": { py: "biān", zy: "ㄅㄧㄢ" }, "金": { py: "jīn", zy: "ㄐㄧㄣ" }, "錢": { py: "qián", zy: "ㄑㄧㄢˊ" },
      "鐘": { py: "zhōng", zy: "ㄓㄨㄥ" }, "間": { py: "jiān", zy: "ㄐㄧㄢ" }, "附": { py: "fù", zy: "ㄈㄨˋ" }, "離": { py: "lí", zy: "ㄌㄧˊ" },
      "面": { py: "miàn", zy: "ㄇㄧㄢˋ" }, "飯": { py: "fàn", zy: "ㄈㄢˋ" }, "餐": { py: "cān", zy: "ㄘㄢ" }, "馬": { py: "mǎ", zy: "ㄇㄚˇ" },
      "麵": { py: "miàn", zy: "ㄇㄧㄢˋ" }, "麼": { py: "me", zy: "ㄇㄜ˙" }, "點": { py: "diǎn", zy: "ㄉㄧㄢˇ" }
    }
  });
})();
