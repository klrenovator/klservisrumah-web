import type { MessageDictionary } from "../../../i18n";

export const airconToolsMsDict: MessageDictionary = {
  "common": {
    "duration": "Disahkan selepas penilaian tapak",
    "package": "Servis Aircond",
    "relatedService": "Servis Aircond",
    "relatedServiceDesc": "Lihat halaman servis aircond penuh",
    "relatedPrice": "Panduan Harga Aircond",
    "relatedPriceDesc": "Semak senarai harga 2026",
    "assumption": "Anggaran sahaja — sebut harga akhir menyusul selepas pemeriksaan di tapak.",
    "access": {
      "easy": "Akses mudah",
      "difficult": "Akses sukar"
    }
  },
  "install": {
    "meta": { "name": "Kalkulator Kos Pemasangan Aircond" },
    "unit": {
      "wall1": "Unit Dinding 1.0–1.5 HP",
      "wall2": "Unit Dinding 2.0–2.5 HP",
      "wall25": "Unit Dinding 2.0–2.5 HP",
      "wall3": "Unit Dinding 3.0–3.5 HP",
      "cassette": "Kaset Siling 1.0–1.5 HP"
    },
    "steps": {
      "unit": { "title": "Unit apa yang anda pasang?", "subtitle": "Pilih jenis dan kuasa kuda" },
      "extra": { "title": "Skop pemasangan", "subtitle": "Sahkan bekalan unit dan kuantiti bahan secara bertulis" }
    },
    "fields": {
      "unit": "Jenis unit",
      "copper": "Bahan bercaj berasingan (jika diperlukan)",
      "access": "Akses"
    },
    "breakdown": {
      "base": "Asas pemasangan",
      "baseNote": "Bekalan unit dan kuantiti bahan termasuk tidak dinyatakan; sahkan secara bertulis",
      "copper": "Tembaga tambahan",
      "copperNote": "kadar bahan berasingan; skop dan kuantiti perlu disahkan",
      "copperNone": "Tiada tembaga tambahan"
    },
    "result": { "service": "Pemasangan Aircond" }
  },
  "gas": {
    "meta": { "name": "Kalkulator Kos Top-Up Gas Aircond" },
    "steps": {
      "gas": { "title": "Bahan pendingin apa?", "subtitle": "Semak plat nama pada unit luar" },
      "amount": { "title": "Masukkan PSI yang diukur", "subtitle": "Gunakan bacaan tapak selepas pengesanan kebocoran; biarkan sifar sehingga disahkan" }
    },
    "fields": {
      "gas": "Jenis bahan pendingin",
      "psi": "PSI diperlukan",
      "leak": "Yuran pengesanan kebocoran"
    },
    "types": {
      "r22": "R22",
      "r410a": "R410A",
      "r32": "R32"
    },
    "leak": {
      "yes": "Ya",
      "no": "Tidak"
    },
    "breakdown": {
      "gas": "Top-up gas",
      "leak": "Pemeriksaan kebocoran",
      "leakNone": "Tidak disertakan",
      "leakNote": "RM 120 setiap kerja, dipaparkan berasingan daripada caj bahan pendingin"
    },
    "result": { "service": "Top-Up Gas Aircond" }
  },
  "size": {
    "meta": { "name": "Kalkulator Saiz Aircond" },
    "steps": {
      "room": { "title": "Tentang bilik", "subtitle": "Keluasan, siling dan pendedahan matahari" }
    },
    "fields": {
      "area": "Keluasan bilik",
      "ceiling": "Ketinggian siling",
      "exposure": "Pendedahan matahari"
    },
    "ceiling": {
      "standard": "Standard (9–10 kaki)",
      "high": "Tinggi / double-volume"
    },
    "exposure": {
      "low": "Rendah (teduh)",
      "high": "Tinggi (menghadap barat / panas)"
    },
    "breakdown": {
      "area": "Keluasan bilik",
      "btu": "Anggaran beban penyejukan",
      "hp": "Jalur indikatif: {hp} — bukan pemilihan akhir",
      "quote": "Melebihi jalur kapasiti unit dinding yang diterbitkan; penilaian tapak diperlukan.",
      "method": "Ini pengiraan ilustrasi beban penyejukan daripada input anda, bukan pengiraan beban haba rasmi atau cadangan kapasiti unit. Binaan, tingkap, orientasi, pengudaraan, peralatan dalaman dan keadaan penggunaan boleh mengubah keperluan. Minta juruteknik menilai bilik sebelum memilih unit."
    },
    "result": { "service": "Aircond" }
  },
  "btu": {
    "meta": { "name": "Kalkulator BTU Aircond" },
    "steps": {
      "dims": { "title": "Dimensi bilik", "subtitle": "Panjang, lebar dan penghuni" }
    },
    "fields": {
      "length": "Panjang",
      "width": "Lebar",
      "occupancy": "Bilangan orang dalam bilik"
    },
    "people": "orang",
    "breakdown": {
      "area": "Keluasan lantai",
      "occupancy": "Penghuni",
      "btu": "Anggaran beban penyejukan"
    },
    "result": { "service": "Aircond" }
  },
  "elec": {
    "meta": { "name": "Kalkulator Kos Elektrik Aircond" },
    "steps": {
      "usage": { "title": "Penggunaan", "subtitle": "Kuasa kuda dan jam harian" }
    },
    "fields": {
      "hp": "Kuasa kuda",
      "inputKw": "Kuasa input pada label unit",
      "hours": "Jam sehari",
      "tariff": "Tarif elektrik"
    },
    "breakdown": {
      "usage": "Penggunaan harian",
      "monthly": "Anggaran kos bulanan",
      "note": "pada RM {tariff}/kWj — anggaran sahaja"
    },
    "result": { "service": "Aircond" }
  },
  "save": {
    "meta": { "name": "Kalkulator Penjimatan Aircond Inverter" },
    "steps": {
      "usage": { "title": "Penggunaan", "subtitle": "Kuasa kuda dan jam harian" }
    },
    "fields": {
      "hp": "Kuasa kuda",
      "inputKw": "Kuasa input pada label unit",
      "hours": "Jam sehari",
      "tariff": "Tarif elektrik"
    },
    "breakdown": {
      "saving": "Andaian penjimatan inverter",
      "pct": "Andaian ilustrasi 35% — bukan jaminan",
      "monthly": "Anggaran penjimatan bulanan",
      "note": "pada RM {tariff}/kWj — anggaran sahaja"
    },
    "result": { "service": "Aircond" }
  },
  "pick": {
    "meta": { "name": "Servis Aircond Mana Yang Saya Perlukan?" },
    "steps": {
      "symptoms": { "title": "Apa yang anda lihat?", "subtitle": "Pilih semua yang berkaitan" }
    },
    "fields": { "symptoms": "Gejala" },
    "symptoms": {
      "not-cold": "Tidak sejuk / udara panas",
      "leaking": "Air bocor",
      "noise": "Berbunyi bising",
      "smell": "Berbau busuk",
      "weak": "Aliran udara lemah",
      "not-on": "Tidak boleh dihidupkan",
      "ice": "Ais terbentuk"
    },
    "breakdown": {
      "symptoms": "Gejala",
      "service": "Servis disyorkan",
      "inspection": "Diagnosis / pemeriksaan sebelum rawatan"
    },
    "findings": { "detail": "Gejala tidak mengesahkan kebocoran bahan pendingin atau kerosakan tertentu. Periksa dan diagnosis dahulu; gas dicaj mengikut PSI yang diukur selepas pemeriksaan kebocoran." }
  }
};
