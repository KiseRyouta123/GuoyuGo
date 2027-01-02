// @ts-nocheck
/* ==========================================================================
   GuóyǔGo — Data Lengkap Bopomofo / Zhuyin (bopomofo-data.js)
   Simpan di Acode dengan nama persis: bopomofo-data.js (sejajar index.html)
   Berisi: 37 Simbol Zhuyin Inti, 5 Nada Taiwan, 24 Kombinasi Suku Kata,
           Tips Keyboard HP Taiwan, dan Koordinat Jalur Goresan (0–100).
   ========================================================================== */

(function () {
  "use strict";

  window.GUOYUGO_BOPOMOFO = {
    tips: [
      {
        title: "1. Struktur 1 Suku Kata Bopomofo",
        body: "Maksimal 3 simbol + 1 tanda nada: [Konsonan Awal] + [Penghubung ㄧ/ㄨ/ㄩ] + [Vokal Akhir] + [Nada]. Contoh: 台灣 = ㄊㄞˊ ㄨㄢ (tái wān), 好 = ㄏㄠˇ (hǎo)."
      },
      {
        title: "2. Aturan Nada 1 di Keyboard HP Taiwan",
        body: "Nada 1 (datar tinggi) tidak memakai simbol tertulis. Di keyboard Bopomofo HP (Gboard / Apple), ketuk tombol SPASI setelah mengetik huruf Zhuyin untuk memilih Nada 1."
      },
      {
        title: "3. Posisi Tombol Nada di Keyboard Bopomofo",
        body: "Nada 2 (ˊ) = tombol 6, Nada 3 (ˇ) = tombol 3, Nada 4 (ˋ) = tombol 4, Nada Ringan (˙) = tombol 7. Saat mengetik kata yang umum (mis. 謝謝), kadang cukup ketik konsonannya saja (ㄒㄒ) lalu pilih prediksi."
      },
      {
        title: "4. Cara Bedakan ㄐㄑㄒ vs ㄓㄔㄕ vs ㄗㄘㄙ",
        body: "ㄐㄑㄒ lidah rata di belakang gigi bawah (selalu diikuti ㄧ atau ㄩ). ㄓㄔㄕ ujung lidah sedikit melengkung ke atas. ㄗㄘㄙ ujung lidah datar menyentuh belakang gigi depan—di Taiwan sehari-hari, ㄓㄔㄕ sering terdengar sedikit lebih lembut mendekati ㄗㄘㄙ."
      },
      {
        title: "5. Aturan ㄩ (ü) yang Lebih Mudah dari Pinyin",
        body: "Di Pinyin, ü ditulis u setelah j/q/x (ju, qu, xu) sehingga sering bikin bingung. Di Bopomofo, bunyi ü SELALU ditulis ㄩ (ㄐㄩ, ㄑㄩ, ㄒㄩ, ㄋㄩ, ㄌㄩ), jadi tidak akan pernah tertukar dengan ㄨ (u)."
      },
      {
        title: "6. Cara Menggunakan Latihan Menulis 3 Tahap",
        body: "Tahap 1: tebalkan penuh mengikuti titik bernomor. Tahap 2: hanya titik awal (bayangan muncul otomatis jika salah 2×). Tahap 3: tulis dari ingatan. Tarik garis dari titik bernomor sesuai arah panah."
      }
    ],

    groups: [
      // =====================================================================
      // SUB-TAB 1: ZHUYIN — 37 SIMBOL INTI (isCore: true)
      // =====================================================================
      {
        id: "g_labials",
        tab: "zhuyin",
        title: "Konsonan Bibir (ㄅ ㄆ ㄇ ㄈ)",
        subtitle: "Bunyi yang dihasilkan dengan merapatkan bibir atau gigi atas dan bibir bawah.",
        cols: 4,
        items: [
          {
            id: "zh_b",
            symbol: "ㄅ",
            pinyin: "b",
            isCore: true,
            speakText: "波",
            soundHint: "Seperti 'p' lembut tanpa hembusan udara (antara b dan p, mirip 'b' di 'bapak' tanpa getaran kuat).",
            keyboardTip: "Pojok kiri atas keyboard Bopomofo (tombol 1).",
            example: { traditional: "爸爸", pinyin: "bà ba", zhuyin: "ㄅㄚˋ ㄅㄚ˙", meaning: "Ayah" },
            strokes: [
              [[26, 26], [74, 26], [70, 62], [62, 82], [48, 74]]
            ]
          },
          {
            id: "zh_p",
            symbol: "ㄆ",
            pinyin: "p",
            isCore: true,
            speakText: "坡",
            soundHint: "Seperti 'p' dengan hembusan udara kuat dari bibir ('ph').",
            keyboardTip: "Kolom paling kiri baris kedua (tombol Q).",
            example: { traditional: "朋友", pinyin: "péng yǒu", zhuyin: "ㄆㄥˊ ㄧㄡˇ", meaning: "Teman" },
            strokes: [
              [[34, 16], [22, 42]],
              [[22, 40], [76, 40], [52, 66], [20, 84]],
              [[28, 52], [54, 68], [80, 84]]
            ]
          },
          {
            id: "zh_m",
            symbol: "ㄇ",
            pinyin: "m",
            isCore: true,
            speakText: "摸",
            soundHint: "Sama persis seperti huruf 'm' dalam bahasa Indonesia.",
            keyboardTip: "Kolom paling kiri baris ketiga (tombol A).",
            example: { traditional: "媽媽", pinyin: "mā ma", zhuyin: "ㄇㄚ ㄇㄚ˙", meaning: "Ibu" },
            strokes: [
              [[24, 24], [24, 82]],
              [[24, 24], [76, 24], [76, 82]]
            ]
          },
          {
            id: "zh_f",
            symbol: "ㄈ",
            pinyin: "f",
            isCore: true,
            speakText: "佛",
            soundHint: "Sama seperti 'f' pada kata 'foto'. Gigi atas menyentuh bibir bawah.",
            keyboardTip: "Kolom paling kiri baris bawah (tombol Z).",
            example: { traditional: "方便", pinyin: "fāng biàn", zhuyin: "ㄈㄤ ㄅㄧㄢˋ", meaning: "Praktis / nyaman" },
            strokes: [
              [[24, 24], [78, 24]],
              [[26, 24], [26, 78], [78, 78]]
            ]
          }
        ]
      },

      {
        id: "g_alveolars",
        tab: "zhuyin",
        title: "Konsonan Ujung Lidah (ㄉ ㄊ ㄋ ㄌ)",
        subtitle: "Ujung lidah menyentuh gusi di belakang gigi atas.",
        cols: 4,
        items: [
          {
            id: "zh_d",
            symbol: "ㄉ",
            pinyin: "d",
            isCore: true,
            speakText: "得",
            soundHint: "Seperti 't' lembut tanpa hembusan udara (antara d dan t).",
            keyboardTip: "Baris angka kolom kedua (tombol 2).",
            example: { traditional: "對不起", pinyin: "duì bù qǐ", zhuyin: "ㄉㄨㄟˋ ㄅㄨˋ ㄑㄧˇ", meaning: "Maaf" },
            strokes: [
              [[24, 26], [76, 26], [72, 64], [62, 82], [48, 74]],
              [[50, 26], [40, 58], [22, 82]]
            ]
          },
          {
            id: "zh_t",
            symbol: "ㄊ",
            pinyin: "t",
            isCore: true,
            speakText: "特",
            soundHint: "Seperti 't' dengan hembusan udara kuat ('th').",
            keyboardTip: "Baris kedua kolom kedua (tombol W).",
            example: { traditional: "台灣", pinyin: "tái wān", zhuyin: "ㄊㄞˊ ㄨㄢ", meaning: "Taiwan" },
            strokes: [
              [[18, 40], [82, 40]],
              [[56, 16], [44, 48], [26, 78], [74, 70]],
              [[66, 56], [82, 82]]
            ]
          },
          {
            id: "zh_n",
            symbol: "ㄋ",
            pinyin: "n",
            isCore: true,
            speakText: "呢",
            soundHint: "Sama persis seperti huruf 'n' dalam bahasa Indonesia.",
            keyboardTip: "Baris ketiga kolom kedua (tombol S).",
            example: { traditional: "你好", pinyin: "nǐ hǎo", zhuyin: "ㄋㄧˇ ㄏㄠˇ", meaning: "Halo" },
            strokes: [
              [[26, 22], [72, 22], [48, 48], [74, 48], [68, 74], [58, 84], [44, 76]]
            ]
          },
          {
            id: "zh_l",
            symbol: "ㄌ",
            pinyin: "l",
            isCore: true,
            speakText: "勒",
            soundHint: "Sama persis seperti huruf 'l' dalam bahasa Indonesia.",
            keyboardTip: "Baris bawah kolom kedua (tombol X).",
            example: { traditional: "老師", pinyin: "lǎo shī", zhuyin: "ㄌㄠˇ ㄕ", meaning: "Guru" },
            strokes: [
              [[24, 34], [76, 34], [72, 66], [62, 82], [48, 74]],
              [[52, 16], [44, 54], [22, 82]]
            ]
          }
        ]
      },

      {
        id: "g_velars",
        tab: "zhuyin",
        title: "Konsonan Pangkal Lidah (ㄍ ㄎ ㄏ)",
        subtitle: "Bunyi keluar dari bagian belakang rongga mulut / tenggorokan.",
        cols: 3,
        items: [
          {
            id: "zh_g",
            symbol: "ㄍ",
            pinyin: "g",
            isCore: true,
            speakText: "哥",
            soundHint: "Seperti 'k' lembut tanpa hembusan udara (mirip 'g' pada 'gula').",
            keyboardTip: "Baris kedua kolom ketiga (tombol E).",
            example: { traditional: "哥哥", pinyin: "gē ge", zhuyin: "ㄍㄜ ㄍㄜ˙", meaning: "Kakak laki-laki" },
            strokes: [
              [[44, 18], [24, 50], [44, 82]],
              [[74, 18], [54, 50], [74, 82]]
            ]
          },
          {
            id: "zh_k",
            symbol: "ㄎ",
            pinyin: "k",
            isCore: true,
            speakText: "科",
            soundHint: "Seperti 'k' dengan hembusan udara kuat ('kh').",
            keyboardTip: "Baris ketiga kolom ketiga (tombol D).",
            example: { traditional: "可以", pinyin: "kě yǐ", zhuyin: "ㄎㄜˇ ㄧˇ", meaning: "Boleh / bisa" },
            strokes: [
              [[20, 24], [80, 24]],
              [[46, 24], [38, 48], [72, 48], [66, 74], [56, 84], [42, 76]]
            ]
          },
          {
            id: "zh_h",
            symbol: "ㄏ",
            pinyin: "h",
            isCore: true,
            speakText: "喝",
            soundHint: "Seperti 'h' agak dalam di tenggorokan, sedikit lebih tegas dari 'h' Indonesia.",
            keyboardTip: "Baris bawah kolom ketiga (tombol C).",
            example: { traditional: "好吃", pinyin: "hǎo chī", zhuyin: "ㄏㄠˇ ㄔ", meaning: "Enak" },
            strokes: [
              [[26, 24], [78, 24]],
              [[30, 24], [28, 56], [18, 82]]
            ]
          }
        ]
      },

      {
        id: "g_palatals",
        tab: "zhuyin",
        title: "Konsonan Palatal (ㄐ ㄑ ㄒ)",
        subtitle: "Bibir sedikit tersenyum; hanya bergabung dengan ㄧ atau ㄩ.",
        cols: 3,
        items: [
          {
            id: "zh_j",
            symbol: "ㄐ",
            pinyin: "j",
            isCore: true,
            speakText: "基",
            soundHint: "Seperti 'c' lembut tanpa hembusan udara dengan bibir ditarik tersenyum (dekat 'j' di 'jika').",
            keyboardTip: "Baris kedua kolom keempat (tombol R).",
            example: { traditional: "姐姐", pinyin: "jiě jie", zhuyin: "ㄐㄧㄝˇ ㄐㄧㄝ˙", meaning: "Kakak perempuan (Cece)" },
            strokes: [
              [[28, 24], [28, 60], [66, 54]],
              [[66, 18], [66, 84]]
            ]
          },
          {
            id: "zh_q",
            symbol: "ㄑ",
            pinyin: "q",
            isCore: true,
            speakText: "欺",
            soundHint: "Seperti 'c' dengan hembusan udara kuat dan bibir tersenyum ('ch' ringan).",
            keyboardTip: "Baris ketiga kolom keempat (tombol F).",
            example: { traditional: "請問", pinyin: "qǐng wèn", zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ", meaning: "Permisi mau tanya" },
            strokes: [
              [[64, 18], [34, 50], [66, 82]]
            ]
          },
          {
            id: "zh_x",
            symbol: "ㄒ",
            pinyin: "x",
            isCore: true,
            speakText: "希",
            soundHint: "Seperti 'sy' tipis dengan bibir datar tersenyum (lidah di belakang gigi bawah).",
            keyboardTip: "Baris bawah kolom keempat (tombol V).",
            example: { traditional: "謝謝", pinyin: "xiè xie", zhuyin: "ㄒㄧㄝˋ ㄒㄧㄝ˙", meaning: "Terima kasih" },
            strokes: [
              [[18, 26], [82, 26]],
              [[50, 26], [50, 82]]
            ]
          }
        ]
      },

      {
        id: "g_retroflex",
        tab: "zhuyin",
        title: "Konsonan Lidah Lengkung (ㄓ ㄔ ㄕ ㄖ)",
        subtitle: "Ujung lidah sedikit melengkung ke langit-langit. Di Taiwan biasanya diucapkan cukup santai.",
        cols: 4,
        items: [
          {
            id: "zh_zh",
            symbol: "ㄓ",
            pinyin: "zh",
            isCore: true,
            speakText: "知",
            soundHint: "Seperti 'c/j' dengan ujung lidah sedikit ditekuk ke atas, tanpa hembusan kuat.",
            keyboardTip: "Baris angka kolom kelima (tombol 5).",
            example: { traditional: "知道", pinyin: "zhī dào", zhuyin: "ㄓ ㄉㄠˋ", meaning: "Tahu" },
            strokes: [
              [[24, 24], [24, 56], [76, 56]],
              [[76, 24], [76, 56]],
              [[50, 16], [50, 82]],
              [[16, 82], [84, 82]]
            ]
          },
          {
            id: "zh_ch",
            symbol: "ㄔ",
            pinyin: "ch",
            isCore: true,
            speakText: "吃",
            soundHint: "Seperti 'c' dengan ujung lidah melengkung dan hembusan udara kuat.",
            keyboardTip: "Baris kedua kolom kelima (tombol T).",
            example: { traditional: "吃飯", pinyin: "chī fàn", zhuyin: "ㄔ ㄈㄢˋ", meaning: "Makan nasi" },
            strokes: [
              [[66, 18], [34, 42]],
              [[70, 38], [26, 66]],
              [[52, 50], [52, 84]]
            ]
          },
          {
            id: "zh_sh",
            symbol: "ㄕ",
            pinyin: "sh",
            isCore: true,
            speakText: "詩",
            soundHint: "Seperti 'sy' tebal dengan lidah agak ke belakang (seperti 'sh' Inggris).",
            keyboardTip: "Baris ketiga kolom kelima (tombol G).",
            example: { traditional: "什麼", pinyin: "shén me", zhuyin: "ㄕㄣˊ ㄇㄜ˙", meaning: "Apa" },
            strokes: [
              [[28, 22], [76, 22], [76, 44]],
              [[28, 44], [76, 44]],
              [[30, 22], [28, 58], [18, 84]]
            ]
          },
          {
            id: "zh_r",
            symbol: "ㄖ",
            pinyin: "r",
            isCore: true,
            speakText: "日",
            soundHint: "Antara 'r' Inggris (tanpa getar) dan 'z' lembut. Tidak bergetar seperti 'r' Indonesia.",
            keyboardTip: "Baris bawah kolom kelima (tombol B).",
            example: { traditional: "熱", pinyin: "rè", zhuyin: "ㄖㄜˋ", meaning: "Panas" },
            strokes: [
              [[28, 20], [28, 80]],
              [[28, 20], [72, 20], [72, 80]],
              [[28, 50], [72, 50]],
              [[28, 80], [72, 80]]
            ]
          }
        ]
      },

      {
        id: "g_sibilants",
        tab: "zhuyin",
        title: "Konsonan Gigi Datar (ㄗ ㄘ ㄙ)",
        subtitle: "Ujung lidah lurus tepat di belakang gigi depan yang rapat.",
        cols: 3,
        items: [
          {
            id: "zh_z",
            symbol: "ㄗ",
            pinyin: "z",
            isCore: true,
            speakText: "資",
            soundHint: "Seperti 'dz' atau 'ts' sangat lembut tanpa hembusan kuat.",
            keyboardTip: "Baris kedua kolom keenam (tombol Y).",
            example: { traditional: "早安", pinyin: "zǎo ān", zhuyin: "ㄗㄠˇ ㄢ", meaning: "Selamat pagi" },
            strokes: [
              [[28, 22], [74, 22], [72, 56], [64, 64], [52, 58]],
              [[32, 22], [32, 84]]
            ]
          },
          {
            id: "zh_c",
            symbol: "ㄘ",
            pinyin: "c",
            isCore: true,
            speakText: "雌",
            soundHint: "Seperti 'ts' tajam dengan hembusan udara kuat (mirip 'ts' di 'tsunami').",
            keyboardTip: "Baris ketiga kolom keenam (tombol H).",
            example: { traditional: "差不多", pinyin: "chà bù duō", zhuyin: "ㄔㄚˋ ㄅㄨˋ ㄉㄨㄛ", meaning: "Kurang lebih" },
            strokes: [
              [[20, 44], [80, 34]],
              [[46, 16], [46, 72], [56, 80], [78, 80], [80, 68]]
            ]
          },
          {
            id: "zh_s",
            symbol: "ㄙ",
            pinyin: "s",
            isCore: true,
            speakText: "思",
            soundHint: "Sama seperti huruf 's' tajam dalam bahasa Indonesia.",
            keyboardTip: "Baris bawah kolom keenam (tombol N).",
            example: { traditional: "四", pinyin: "sì", zhuyin: "ㄙˋ", meaning: "Empat" },
            strokes: [
              [[52, 20], [24, 74], [74, 68]],
              [[64, 52], [80, 80]]
            ]
          }
        ]
      },

      {
        id: "g_medials",
        tab: "zhuyin",
        title: "Vokal Penghubung / Medial (ㄧ ㄨ ㄩ)",
        subtitle: "Bisa berdiri sendiri sebagai vokal atau menjadi jembatan ke vokal lain.",
        cols: 3,
        items: [
          {
            id: "zh_i",
            symbol: "ㄧ",
            pinyin: "i / y",
            isCore: true,
            speakText: "衣",
            soundHint: "Seperti 'i' pada kata 'ibu'. Jika di awal suku kata, di Pinyin ditulis 'y' atau 'yi'.",
            keyboardTip: "Baris kedua sebelah kanan (tombol U).",
            example: { traditional: "一下", pinyin: "yī xià", zhuyin: "ㄧˊ ㄒㄧㄚˋ", meaning: "Sebentar" },
            strokes: [
              [[18, 50], [82, 50]]
            ]
          },
          {
            id: "zh_u",
            symbol: "ㄨ",
            pinyin: "u / w",
            isCore: true,
            speakText: "烏",
            soundHint: "Seperti 'u' pada kata 'untuk'. Jika di awal suku kata, di Pinyin ditulis 'w' atau 'wu'.",
            keyboardTip: "Baris ketiga sebelah kanan (tombol J).",
            example: { traditional: "我", pinyin: "wǒ", zhuyin: "ㄨㄛˇ", meaning: "Saya / aku" },
            strokes: [
              [[72, 22], [48, 54], [24, 82]],
              [[28, 26], [52, 56], [78, 82]]
            ]
          },
          {
            id: "zh_yu",
            symbol: "ㄩ",
            pinyin: "ü / yu",
            isCore: true,
            speakText: "迂",
            soundHint: "Moncongkan bibir membentuk huruf 'u', tapi ucapkan huruf 'i' di dalam mulut.",
            keyboardTip: "Baris bawah sebelah kanan (tombol M).",
            example: { traditional: "下雨", pinyin: "xià yǔ", zhuyin: "ㄒㄧㄚˋ ㄩˇ", meaning: "Turun hujan" },
            strokes: [
              [[24, 24], [24, 76], [76, 76]],
              [[76, 24], [76, 78]]
            ]
          }
        ]
      },

      {
        id: "g_finals_simple",
        tab: "zhuyin",
        title: "Vokal Tunggal (ㄚ ㄛ ㄜ ㄝ)",
        subtitle: "Bunyi vokal dasar untuk membentuk akhiran suku kata.",
        cols: 4,
        items: [
          {
            id: "zh_a",
            symbol: "ㄚ",
            pinyin: "a",
            isCore: true,
            speakText: "阿",
            soundHint: "Seperti 'a' terbuka jelas pada kata 'apa'.",
            keyboardTip: "Baris angka kanan (tombol 8).",
            example: { traditional: "大家", pinyin: "dà jiā", zhuyin: "ㄉㄚˋ ㄐㄧㄚ", meaning: "Semuanya" },
            strokes: [
              [[28, 22], [46, 44]],
              [[72, 22], [54, 44]],
              [[50, 44], [50, 84]]
            ]
          },
          {
            id: "zh_o",
            symbol: "ㄛ",
            pinyin: "o",
            isCore: true,
            speakText: "喔",
            soundHint: "Seperti 'o' bulat (agak mendekati 'uo' ringan setelah ㄅㄆㄇㄈ).",
            keyboardTip: "Baris kedua kanan (tombol I).",
            example: { traditional: "喔", pinyin: "o", zhuyin: "ㄛ", meaning: "Oh (respon santai)" },
            strokes: [
              [[18, 22], [82, 22]],
              [[52, 22], [52, 44], [30, 56], [26, 70], [38, 82], [66, 82], [78, 66]]
            ]
          },
          {
            id: "zh_e",
            symbol: "ㄜ",
            pinyin: "e",
            isCore: true,
            speakText: "鵝",
            soundHint: "Seperti 'e' pepet pada kata 'kelapa' tapi ditarik sedikit lebih ke belakang tenggorokan.",
            keyboardTip: "Baris ketiga kanan (tombol K).",
            example: { traditional: "喝茶", pinyin: "hē chá", zhuyin: "ㄏㄜ ㄔㄚˊ", meaning: "Minum teh" },
            strokes: [
              [[18, 34], [82, 34]],
              [[52, 16], [52, 50], [30, 60], [26, 72], [38, 84], [66, 84], [78, 68]]
            ]
          },
          {
            id: "zh_eh",
            symbol: "ㄝ",
            pinyin: "ê / ie",
            isCore: true,
            speakText: "耶",
            soundHint: "Seperti 'e' terbuka pada kata 'enak' atau 'sate'. Sering bergabung dengan ㄧ atau ㄩ (ㄧㄝ, ㄩㄝ).",
            keyboardTip: "Baris bawah kanan (tombol koma ',').",
            example: { traditional: "謝謝", pinyin: "xiè xie", zhuyin: "ㄒㄧㄝˋ ㄒㄧㄝ˙", meaning: "Terima kasih" },
            strokes: [
              [[18, 42], [84, 42]],
              [[64, 18], [64, 68]],
              [[32, 18], [32, 82], [80, 82]]
            ]
          }
        ]
      },

      {
        id: "g_finals_comp",
        tab: "zhuyin",
        title: "Vokal Majemuk / Diftong (ㄞ ㄟ ㄠ ㄡ)",
        subtitle: "Dua bunyi vokal yang meluncur halus dalam satu tarikan napas.",
        cols: 4,
        items: [
          {
            id: "zh_ai",
            symbol: "ㄞ",
            pinyin: "ai",
            isCore: true,
            speakText: "哀",
            soundHint: "Seperti 'ai' pada kata 'pantai' atau 'ramai'.",
            keyboardTip: "Baris angka kanan (tombol 9).",
            example: { traditional: "再見", pinyin: "zài jiàn", zhuyin: "ㄗㄞˋ ㄐㄧㄢˋ", meaning: "Sampai jumpa" },
            strokes: [
              [[18, 20], [82, 20]],
              [[30, 20], [28, 52], [76, 52], [70, 84]],
              [[54, 24], [52, 54], [28, 84]]
            ]
          },
          {
            id: "zh_ei",
            symbol: "ㄟ",
            pinyin: "ei",
            isCore: true,
            speakText: "欸",
            soundHint: "Seperti 'ei' pada kata 'hei' atau 'mei'.",
            keyboardTip: "Baris kedua kanan (tombol O).",
            example: { traditional: "沒關係", pinyin: "méi guān xì", zhuyin: "ㄇㄟˊ ㄍㄨㄢ ㄒㄧˋ", meaning: "Tidak apa-apa" },
            strokes: [
              [[20, 26], [48, 24], [60, 52], [78, 82]]
            ]
          },
          {
            id: "zh_ao",
            symbol: "ㄠ",
            pinyin: "ao",
            isCore: true,
            speakText: "熬",
            soundHint: "Seperti 'au' pada kata 'kalau' dengan ujung mulut membulat ke 'o'.",
            keyboardTip: "Baris ketiga kanan (tombol L).",
            example: { traditional: "早安", pinyin: "zǎo ān", zhuyin: "ㄗㄠˇ ㄢ", meaning: "Selamat pagi" },
            strokes: [
              [[44, 16], [22, 46], [58, 44]],
              [[68, 26], [24, 78], [74, 74]],
              [[66, 58], [82, 84]]
            ]
          },
          {
            id: "zh_ou",
            symbol: "ㄡ",
            pinyin: "ou",
            isCore: true,
            speakText: "歐",
            soundHint: "Seperti 'o' yang meluncur halus ke 'u' ('ou').",
            keyboardTip: "Baris bawah kanan (tombol titik '.').",
            example: { traditional: "都可以", pinyin: "dōu kě yǐ", zhuyin: "ㄉㄡ ㄎㄜˇ ㄧˇ", meaning: "Semuanya boleh / terserah" },
            strokes: [
              [[22, 24], [74, 24], [52, 58], [20, 84]],
              [[26, 40], [54, 64], [80, 84]]
            ]
          }
        ]
      },

      {
        id: "g_finals_nasal",
        tab: "zhuyin",
        title: "Vokal Sengau & Khusus (ㄢ ㄣ ㄤ ㄥ ㄦ)",
        subtitle: "Akhiran -n, -ng, dan bunyi khusus er.",
        cols: 5,
        items: [
          {
            id: "zh_an",
            symbol: "ㄢ",
            pinyin: "an",
            isCore: true,
            speakText: "安",
            soundHint: "Seperti 'an' pada kata 'makan'.",
            keyboardTip: "Baris angka paling kanan (tombol 0).",
            example: { traditional: "晚安", pinyin: "wǎn ān", zhuyin: "ㄨㄢˇ ㄢ", meaning: "Selamat malam" },
            strokes: [
              [[20, 22], [76, 22], [60, 50]],
              [[34, 22], [26, 50], [78, 50], [74, 78], [58, 84]]
            ]
          },
          {
            id: "zh_en",
            symbol: "ㄣ",
            pinyin: "en",
            isCore: true,
            speakText: "恩",
            soundHint: "Seperti 'en' pada kata 'kental' atau 'benar'.",
            keyboardTip: "Baris kedua paling kanan (tombol P).",
            example: { traditional: "很好", pinyin: "hěn hǎo", zhuyin: "ㄏㄣˇ ㄏㄠˇ", meaning: "Sangat baik" },
            strokes: [
              [[32, 18], [20, 48], [80, 48], [66, 84]]
            ]
          },
          {
            id: "zh_ang",
            symbol: "ㄤ",
            pinyin: "ang",
            isCore: true,
            speakText: "昂",
            soundHint: "Seperti 'ang' pada kata 'siang' atau 'pulang'.",
            keyboardTip: "Baris ketiga paling kanan (tombol ';').",
            example: { traditional: "幫忙", pinyin: "bāng máng", zhuyin: "ㄅㄤ ㄇㄤˊ", meaning: "Membantu" },
            strokes: [
              [[18, 36], [82, 36]],
              [[50, 16], [46, 54], [22, 84]],
              [[54, 42], [54, 76], [64, 82], [82, 82]]
            ]
          },
          {
            id: "zh_eng",
            symbol: "ㄥ",
            pinyin: "eng",
            isCore: true,
            speakText: "嗯",
            soundHint: "Seperti 'eng' pada kata 'dengan' (di Taiwan sering terdengar agak dekat dengan ㄣ saat cepat).",
            keyboardTip: "Baris bawah paling kanan (tombol '/').",
            example: { traditional: "等一下", pinyin: "děng yī xià", zhuyin: "ㄉㄥˇ ㄧˊ ㄒㄧㄚˋ", meaning: "Tunggu sebentar" },
            strokes: [
              [[56, 18], [20, 80], [82, 80]]
            ]
          },
          {
            id: "zh_er",
            symbol: "ㄦ",
            pinyin: "er",
            isCore: true,
            speakText: "兒",
            soundHint: "Ucapkan 'e' sambil sedikit menggulung lidah ke belakang. Di Taiwan dipakai di kata tertentu seperti 二 (èr).",
            keyboardTip: "Baris angka paling ujung kanan (tombol '-').",
            example: { traditional: "而且", pinyin: "ér qiě", zhuyin: "ㄦˊ ㄑㄧㄝˇ", meaning: "Lagipula / selain itu" },
            strokes: [
              [[36, 18], [34, 60], [22, 84]],
              [[58, 18], [58, 76], [68, 82], [84, 82]]
            ]
          }
        ]
      },

      // =====================================================================
      // SUB-TAB 2: NADA MANDARIN TAIWAN (5 NADA + LATIHAN TULIS KONTUR)
      // =====================================================================
      {
        id: "g_tones",
        tab: "tones",
        title: "5 Nada Mandarin Taiwan (聲調)",
        subtitle: "Ketuk kartu untuk mendengar contoh nada pada bunyi 'ma' dan berlatih menarik bentuk nadanya.",
        cols: 5,
        items: [
          {
            id: "tone_1",
            symbol: "ˉ",
            pinyin: "Nada 1",
            isCore: false,
            speakText: "媽",
            soundHint: "Tinggi dan datar (5→5). Tidak ditulis di samping huruf Bopomofo.",
            keyboardTip: "Tekan SPASI setelah huruf Zhuyin.",
            example: { traditional: "媽", pinyin: "mā", zhuyin: "ㄇㄚ", meaning: "Ibu (Nada 1 — datar tinggi)" },
            strokes: [
              [[20, 42], [80, 42]]
            ]
          },
          {
            id: "tone_2",
            symbol: "ˊ",
            pinyin: "Nada 2",
            isCore: false,
            speakText: "麻",
            soundHint: "Naik dari tengah ke atas (3→5), seperti nada orang bertanya 'Hah?'.",
            keyboardTip: "Tombol ˊ (posisi tombol 6 di keyboard Zhuyin).",
            example: { traditional: "麻", pinyin: "má", zhuyin: "ㄇㄚˊ", meaning: "Rami / kesemutan (Nada 2 — naik)" },
            strokes: [
              [[30, 74], [72, 26]]
            ]
          },
          {
            id: "tone_3",
            symbol: "ˇ",
            pinyin: "Nada 3",
            isCore: false,
            speakText: "馬",
            soundHint: "Rendah turun lalu sedikit naik (2→1→4). Dalam percakapan Taiwan cepat biasanya cukup direndahkan (half-3rd tone).",
            keyboardTip: "Tombol ˇ (posisi tombol 3 di keyboard Zhuyin).",
            example: { traditional: "馬", pinyin: "mǎ", zhuyin: "ㄇㄚˇ", meaning: "Kuda (Nada 3 — rendah melengkung)" },
            strokes: [
              [[24, 34], [50, 74], [78, 34]]
            ]
          },
          {
            id: "tone_4",
            symbol: "ˋ",
            pinyin: "Nada 4",
            isCore: false,
            speakText: "罵",
            soundHint: "Turun tegas dan pendek dari atas ke bawah (5→1), seperti mengatakan 'Tidak!' dengan tegas.",
            keyboardTip: "Tombol ˋ (posisi tombol 4 di keyboard Zhuyin).",
            example: { traditional: "罵", pinyin: "mà", zhuyin: "ㄇㄚˋ", meaning: "Memarahi (Nada 4 — turun tajam)" },
            strokes: [
              [[30, 26], [72, 74]]
            ]
          },
          {
            id: "tone_5",
            symbol: "˙",
            pinyin: "Ringan",
            isCore: false,
            speakText: "嗎",
            soundHint: "Sangat pendek, ringan, tanpa tekanan. Dalam penulisan Zhuyin vertikal/baku, titik ini ditaruh di atas/depan huruf.",
            keyboardTip: "Tombol ˙ (posisi tombol 7 di keyboard Zhuyin).",
            example: { traditional: "嗎", pinyin: "ma", zhuyin: "ㄇㄚ˙", meaning: "Partikel tanya 'apakah' (Nada ringan)" },
            strokes: [
              [[44, 46], [56, 56]]
            ]
          }
        ]
      },

      // =====================================================================
      // SUB-TAB 3: KOMBINASI SUKU KATA POPULER (PADANAN COMBO DUOLINGO)
      // =====================================================================
      {
        id: "g_combo_i",
        tab: "combo",
        title: "Kombinasi dengan ㄧ (i)",
        subtitle: "Gabungan konsonan + ㄧ + vokal yang sangat sering muncul di percakapan harian.",
        cols: 3,
        items: [
          {
            id: "cb_ji",
            symbol: "ㄐㄧ",
            pinyin: "ji",
            isCore: false,
            speakText: "機",
            soundHint: "Dibaca 'ci' lembut dengan bibir datar.",
            keyboardTip: "Ketik ㄐ lalu ㄧ + nada.",
            example: { traditional: "手機", pinyin: "shǒu jī", zhuyin: "ㄕㄡˇ ㄐㄧ", meaning: "HP / ponsel" }
          },
          {
            id: "cb_qi",
            symbol: "ㄑㄧ",
            pinyin: "qi",
            isCore: false,
            speakText: "七",
            soundHint: "Dibaca 'chi' dengan hembusan udara jelas.",
            keyboardTip: "Ketik ㄑ lalu ㄧ + nada.",
            example: { traditional: "一起", pinyin: "yī qǐ", zhuyin: "ㄧˋ ㄑㄧˇ", meaning: "Bersama-sama" }
          },
          {
            id: "cb_xi",
            symbol: "ㄒㄧ",
            pinyin: "xi",
            isCore: false,
            speakText: "西",
            soundHint: "Dibaca 'syi' tipis dan rapi.",
            keyboardTip: "Ketik ㄒ lalu ㄧ + nada.",
            example: { traditional: "東西", pinyin: "dōng xī", zhuyin: "ㄉㄨㄥ ㄒㄧ", meaning: "Barang / sesuatu" }
          },
          {
            id: "cb_jia",
            symbol: "ㄐㄧㄚ",
            pinyin: "jia",
            isCore: false,
            speakText: "家",
            soundHint: "Gabungan ㄐ + ㄧ + ㄚ → 'cia' halus.",
            keyboardTip: "Ketik ㄐ ㄧ ㄚ + spasi (Nada 1).",
            example: { traditional: "回家", pinyin: "huí jiā", zhuyin: "ㄏㄨㄟˊ ㄐㄧㄚ", meaning: "Pulang ke rumah" }
          },
          {
            id: "cb_xiao",
            symbol: "ㄒㄧㄠ",
            pinyin: "xiao",
            isCore: false,
            speakText: "小",
            soundHint: "Gabungan ㄒ + ㄧ + ㄠ → 'syau'.",
            keyboardTip: "Ketik ㄒ ㄧ ㄠ + nada.",
            example: { traditional: "小心", pinyin: "xiǎo xīn", zhuyin: "ㄒㄧㄠˇ ㄒㄧㄣ", meaning: "Hati-hati" }
          },
          {
            id: "cb_dian",
            symbol: "ㄉㄧㄢ",
            pinyin: "dian",
            isCore: false,
            speakText: "點",
            soundHint: "Di bunyi ㄧㄢ, 'a' terdengar agak seperti 'e' ('tien').",
            keyboardTip: "Ketik ㄉ ㄧ ㄢ + nada.",
            example: { traditional: "幾點", pinyin: "jǐ diǎn", zhuyin: "ㄐㄧˇ ㄉㄧㄢˇ", meaning: "Jam berapa" }
          },
          {
            id: "cb_tian",
            symbol: "ㄊㄧㄢ",
            pinyin: "tian",
            isCore: false,
            speakText: "天",
            soundHint: "Seperti 'thien' dengan hembusan udara pada ㄊ.",
            keyboardTip: "Ketik ㄊ ㄧ ㄢ + spasi.",
            example: { traditional: "今天", pinyin: "jīn tiān", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ", meaning: "Hari ini" }
          },
          {
            id: "cb_xie",
            symbol: "ㄒㄧㄝ",
            pinyin: "xie",
            isCore: false,
            speakText: "謝",
            soundHint: "Gabungan ㄒ + ㄧ + ㄝ → 'sye'.",
            keyboardTip: "Ketik ㄒ ㄧ ㄝ + ˋ.",
            example: { traditional: "謝謝", pinyin: "xiè xie", zhuyin: "ㄒㄧㄝˋ ㄒㄧㄝ˙", meaning: "Terima kasih" }
          },
          {
            id: "cb_liang",
            symbol: "ㄌㄧㄤ",
            pinyin: "liang",
            isCore: false,
            speakText: "兩",
            soundHint: "Gabungan ㄌ + ㄧ + ㄤ → 'liang'.",
            keyboardTip: "Ketik ㄌ ㄧ ㄤ + ˇ.",
            example: { traditional: "兩個", pinyin: "liǎng gè", zhuyin: "ㄌㄧㄤˇ ㄍㄜ˙", meaning: "Dua buah" }
          }
        ]
      },

      {
        id: "g_combo_u",
        tab: "combo",
        title: "Kombinasi dengan ㄨ (u)",
        subtitle: "Suku kata berbunyi bulat 'u/w' yang sering muncul saat ngobrol dan memesan makanan.",
        cols: 3,
        items: [
          {
            id: "cb_wo",
            symbol: "ㄨㄛ",
            pinyin: "wo",
            isCore: false,
            speakText: "我",
            soundHint: "Gabungan ㄨ + ㄛ → 'wo'.",
            keyboardTip: "Ketik ㄨ ㄛ + ˇ untuk 我.",
            example: { traditional: "我們", pinyin: "wǒ men", zhuyin: "ㄨㄛˇ ㄇㄣ˙", meaning: "Kami / kita" }
          },
          {
            id: "cb_duo",
            symbol: "ㄉㄨㄛ",
            pinyin: "duo",
            isCore: false,
            speakText: "多",
            soundHint: "Gabungan ㄉ + ㄨ + ㄛ → 'tuo' lembut.",
            keyboardTip: "Ketik ㄉ ㄨ ㄛ + spasi.",
            example: { traditional: "多少錢", pinyin: "duō shǎo qián", zhuyin: "ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ", meaning: "Berapa harganya?" }
          },
          {
            id: "cb_shuo",
            symbol: "ㄕㄨㄛ",
            pinyin: "shuo",
            isCore: false,
            speakText: "說",
            soundHint: "Gabungan ㄕ + ㄨ + ㄛ → 'syuo'.",
            keyboardTip: "Ketik ㄕ ㄨ ㄛ + spasi.",
            example: { traditional: "說話", pinyin: "shuō huà", zhuyin: "ㄕㄨㄛ ㄏㄨㄚˋ", meaning: "Berbicara" }
          },
          {
            id: "cb_kuai",
            symbol: "ㄎㄨㄞ",
            pinyin: "kuai",
            isCore: false,
            speakText: "快",
            soundHint: "Gabungan ㄎ + ㄨ + ㄞ → 'khuai'.",
            keyboardTip: "Ketik ㄎ ㄨ ㄞ + ˋ.",
            example: { traditional: "快點", pinyin: "kuài diǎn", zhuyin: "ㄎㄨㄞˋ ㄉㄧㄢˇ", meaning: "Cepat sedikit" }
          },
          {
            id: "cb_hui",
            symbol: "ㄏㄨㄟ",
            pinyin: "hui",
            isCore: false,
            speakText: "會",
            soundHint: "Gabungan ㄏ + ㄨ + ㄟ → 'huei'.",
            keyboardTip: "Ketik ㄏ ㄨ ㄟ + nada.",
            example: { traditional: "不會", pinyin: "bù huì", zhuyin: "ㄅㄨˊ ㄏㄨㄟˋ", meaning: "Tidak akan / sama-sama (khas Taiwan!)" }
          },
          {
            id: "cb_dui",
            symbol: "ㄉㄨㄟ",
            pinyin: "dui",
            isCore: false,
            speakText: "對",
            soundHint: "Gabungan ㄉ + ㄨ + ㄟ → 'tuei' lembut.",
            keyboardTip: "Ketik ㄉ ㄨ ㄟ + ˋ.",
            example: { traditional: "對啊", pinyin: "duì a", zhuyin: "ㄉㄨㄟˋ ㄚ˙", meaning: "Iya betul!" }
          },
          {
            id: "cb_huan",
            symbol: "ㄏㄨㄢ",
            pinyin: "huan",
            isCore: false,
            speakText: "歡",
            soundHint: "Gabungan ㄏ + ㄨ + ㄢ → 'huan'.",
            keyboardTip: "Ketik ㄏ ㄨ ㄢ + nada.",
            example: { traditional: "喜歡", pinyin: "xǐ huān", zhuyin: "ㄒㄧˇ ㄏㄨㄢ", meaning: "Suka" }
          },
          {
            id: "cb_zhong",
            symbol: "ㄓㄨㄥ",
            pinyin: "zhong",
            isCore: false,
            speakText: "中",
            soundHint: "Di Bopomofo, akhiran Pinyin '-ong' ditulis sebagai ㄨㄥ.",
            keyboardTip: "Ketik ㄓ ㄨ ㄥ + spasi.",
            example: { traditional: "中文", pinyin: "zhōng wén", zhuyin: "ㄓㄨㄥ ㄨㄣˊ", meaning: "Bahasa Mandarin" }
          },
          {
            id: "cb_guan",
            symbol: "ㄍㄨㄢ",
            pinyin: "guan",
            isCore: false,
            speakText: "關",
            soundHint: "Gabungan ㄍ + ㄨ + ㄢ → 'kuan' lembut.",
            keyboardTip: "Ketik ㄍ ㄨ ㄢ + spasi.",
            example: { traditional: "沒關係", pinyin: "méi guān xì", zhuyin: "ㄇㄟˊ ㄍㄨㄢ ㄒㄧˋ", meaning: "Tidak apa-apa" }
          }
        ]
      },

      {
        id: "g_combo_yu",
        tab: "combo",
        title: "Kombinasi dengan ㄩ (ü)",
        subtitle: "Ingat: bibir selalu membulat kecil seperti 'u' sambil menyebut 'i'.",
        cols: 3,
        items: [
          {
            id: "cb_qu",
            symbol: "ㄑㄩ",
            pinyin: "qu",
            isCore: false,
            speakText: "去",
            soundHint: "Bukan 'chu' biasa — bibir membulat kecil di akhir ('chyü').",
            keyboardTip: "Ketik ㄑ ㄩ + ˋ untuk 去.",
            example: { traditional: "出去", pinyin: "chū qù", zhuyin: "ㄔㄨ ㄑㄩˋ", meaning: "Pergi keluar" }
          },
          {
            id: "cb_jue",
            symbol: "ㄐㄩㄝ",
            pinyin: "jue",
            isCore: false,
            speakText: "覺",
            soundHint: "Gabungan ㄐ + ㄩ + ㄝ → 'cyüe'.",
            keyboardTip: "Ketik ㄐ ㄩ ㄝ + ˊ.",
            example: { traditional: "覺得", pinyin: "jué de", zhuyin: "ㄐㄩㄝˊ ㄉㄜ˙", meaning: "Merasa / menurutku" }
          },
          {
            id: "cb_xue",
            symbol: "ㄒㄩㄝ",
            pinyin: "xue",
            isCore: false,
            speakText: "學",
            soundHint: "Gabungan ㄒ + ㄩ + ㄝ → 'syüe'.",
            keyboardTip: "Ketik ㄒ ㄩ ㄝ + ˊ.",
            example: { traditional: "學習", pinyin: "xué xí", zhuyin: "ㄒㄩㄝˊ ㄒㄧˊ", meaning: "Belajar" }
          },
          {
            id: "cb_yue",
            symbol: "ㄩㄝ",
            pinyin: "yue",
            isCore: false,
            speakText: "月",
            soundHint: "Gabungan ㄩ + ㄝ → 'yüe'.",
            keyboardTip: "Ketik ㄩ ㄝ + ˋ untuk 月.",
            example: { traditional: "下個月", pinyin: "xià gè yuè", zhuyin: "ㄒㄧㄚˋ ㄍㄜ˙ ㄩㄝˋ", meaning: "Bulan depan" }
          },
          {
            id: "cb_lu",
            symbol: "ㄌㄩ",
            pinyin: "lü",
            isCore: false,
            speakText: "綠",
            soundHint: "Beda dengan ㄌㄨ (lu) — ㄌㄩ dibaca dengan bibir membulat kecil ('lyü').",
            keyboardTip: "Ketik ㄌ ㄩ + ˋ untuk 綠.",
            example: { traditional: "綠茶", pinyin: "lǜ chá", zhuyin: "ㄌㄩˋ ㄔㄚˊ", meaning: "Teh hijau" }
          },
          {
            id: "cb_yuan",
            symbol: "ㄩㄢ",
            pinyin: "yuan",
            isCore: false,
            speakText: "遠",
            soundHint: "Gabungan ㄩ + ㄢ → 'yüen'.",
            keyboardTip: "Ketik ㄩ ㄢ + ˇ.",
            example: { traditional: "很遠", pinyin: "hěn yuǎn", zhuyin: "ㄏㄣˇ ㄩㄢˇ", meaning: "Sangat jauh" }
          }
        ]
      }
    ]
  };
})();
