import { ProvinceData, MonthlyRainfall, CropConfig } from "./types";

export const MONTHLY_RAINFALL: MonthlyRainfall[] = [
  { month: "Jan", rainfall: 320, season: "hujan" },
  { month: "Feb", rainfall: 295, season: "hujan" },
  { month: "Mar", rainfall: 250, season: "hujan" },
  { month: "Apr", rainfall: 220, season: "pancaroba" },
  { month: "May", rainfall: 180, season: "pancaroba" },
  { month: "Jun", rainfall: 145, season: "kemarau" },
  { month: "Jul", rainfall: 80, season: "kemarau" },
  { month: "Aug", rainfall: 65, season: "kemarau" },
  { month: "Sep", rainfall: 125, season: "kemarau" },
  { month: "Oct", rainfall: 190, season: "pancaroba" },
  { month: "Nov", rainfall: 260, season: "hujan" },
  { month: "Dec", rainfall: 310, season: "hujan" },
];

export const PROVINCES: ProvinceData[] = [
  // SUMATERA
  {
    id: "aceh",
    name: "Aceh",
    island: "Sumatera",
    rainfall: 3100,
    rainyDays: 190,
    capital: "Banda Aceh",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 7.0, y: 22.0 },
    peakRainyMonths: ["Oktober", "November", "Desember"],
    description: "Provinsi ujung utara Sumatera dengan curah hujan tinggi sepanjang tahun, didorong oleh topografi pegunungan Bukit Barisan."
  },
  {
    id: "sumut",
    name: "Sumatera Utara",
    island: "Sumatera",
    rainfall: 2850,
    rainyDays: 170,
    capital: "Medan",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 10.0, y: 27.5 },
    peakRainyMonths: ["September", "Oktober", "November"],
    description: "Dataran tinggi dan pegunungan subur dengan pola curah hujan monsoon yang teratur, sangat cocok untuk komoditas perkebunan."
  },
  {
    id: "sumbar",
    name: "Sumatera Barat",
    island: "Sumatera",
    rainfall: 3800,
    rainyDays: 215,
    capital: "Padang",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 13.5, y: 35.5 },
    peakRainyMonths: ["Oktober", "November", "Desember"],
    description: "Dataran tinggi dan lereng pegunungan menghasilkan curah hujan sangat tinggi sepanjang tahun, salah satu yang tertinggi di Indonesia."
  },
  {
    id: "riau",
    name: "Riau",
    island: "Sumatera",
    rainfall: 2600,
    rainyDays: 160,
    capital: "Pekanbaru",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 17.5, y: 33.5 },
    peakRainyMonths: ["Oktober", "November", "Desember"],
    description: "Wilayah dataran rendah dengan curah hujan tinggi dan musiman, didominasi area gambut dan hutan rawa."
  },
  {
    id: "jambi",
    name: "Jambi",
    island: "Sumatera",
    rainfall: 2900,
    rainyDays: 175,
    capital: "Jambi",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 21.0, y: 40.5 },
    peakRainyMonths: ["November", "Desember", "Januari"],
    description: "Lahan gambut dan hutan tropis menyumbang curah hujan tinggi di bagian tengah Sumatera Barat hingga Timur."
  },
  {
    id: "sumsel",
    name: "Sumatera Selatan",
    island: "Sumatera",
    rainfall: 2750,
    rainyDays: 165,
    capital: "Palembang",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 24.0, y: 46.5 },
    peakRainyMonths: ["Desember", "Januari", "Maret"],
    description: "Daerah aliran sungai luas dengan curah hujan sedang-tinggi, bervariasi dari rawa pantai hingga pegunungan."
  },
  {
    id: "bengkulu",
    name: "Bengkulu",
    island: "Sumatera",
    rainfall: 3200,
    rainyDays: 185,
    capital: "Bengkulu",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 18.5, y: 46.5 },
    peakRainyMonths: ["November", "Desember", "Januari"],
    description: "Wilayah pesisir yang menghadap Samudra Hindia dengan curah hujan tinggi sepanjang tahun akibat efek orografis pegunungan."
  },
  {
    id: "lampung",
    name: "Lampung",
    island: "Sumatera",
    rainfall: 2400,
    rainyDays: 155,
    capital: "Bandar Lampung",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 26.5, y: 53.5 },
    peakRainyMonths: ["Desember", "Januari", "Februari"],
    description: "Ujung selatan Sumatera dengan tipe iklim sedang-tinggi yang dipengaruhi oleh angin muson barat dan timur."
  },
  {
    id: "babel",
    name: "Bangka Belitung",
    island: "Sumatera",
    rainfall: 2200,
    rainyDays: 140,
    capital: "Pangkalpinang",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 30.5, y: 42.5 },
    peakRainyMonths: ["Desember", "Januari", "Maret"],
    description: "Kepulauan dengan iklim tropis basah yang dipengaruhi oleh angin monsun laut dan kondisi maritim kepulauan timah."
  },
  {
    id: "kepri",
    name: "Kepulauan Riau",
    island: "Sumatera",
    rainfall: 2100,
    rainyDays: 135,
    capital: "Tanjungpinang",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 28.5, y: 25.5 },
    peakRainyMonths: ["November", "Desember", "Januari"],
    description: "Kelompok pulau strategis di Selat Malaka dengan iklim maritim ekuator basah yang moderat sepanjang tahun."
  },

  // JAWA
  {
    id: "dki",
    name: "DKI Jakarta",
    island: "Jawa",
    rainfall: 1800,
    rainyDays: 120,
    capital: "Jakarta",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 31.0, y: 73.0 },
    peakRainyMonths: ["Januari", "Februari"],
    description: "Pesisir utara Jawa dengan curah hujan sedang dan musim kering yang jelas, rawan banjir rob saat puncak pasang laut."
  },
  {
    id: "jabar",
    name: "Jawa Barat",
    island: "Jawa",
    rainfall: 2800,
    rainyDays: 165,
    capital: "Bandung",
    climateType: "Af / Am (Variatif)",
    coords: { x: 33.0, y: 75.5 },
    peakRainyMonths: ["November", "Januari", "Februari"],
    description: "Wilayah pegunungan subur dengan curah hujan tinggi yang mengalir ke daerah aliran sungai besar di utara."
  },
  {
    id: "banten",
    name: "Banten",
    island: "Jawa",
    rainfall: 2200,
    rainyDays: 145,
    capital: "Serang",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 28.0, y: 74.0 },
    peakRainyMonths: ["Januari", "Desember"],
    description: "Pesisir Selat Sunda dengan curah hujan musiman sedang-tinggi, didominasi angin Monsun Asia yang membawa uap air."
  },
  {
    id: "jateng",
    name: "Jawa Tengah",
    island: "Jawa",
    rainfall: 2200,
    rainyDays: 150,
    capital: "Semarang",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 38.5, y: 75.5 },
    peakRainyMonths: ["Desember", "Januari", "Februari"],
    description: "Curah hujan bervariasi berdasarkan orografi pegunungan Slamet, Merapi, dan dataran rendah pesisir utara."
  },
  {
    id: "diy",
    name: "DI Yogyakarta",
    island: "Jawa",
    rainfall: 2000,
    rainyDays: 130,
    capital: "Yogyakarta",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 39.5, y: 77.0 },
    peakRainyMonths: ["Januari", "Februari", "Maret"],
    description: "Lereng selatan Gunung Merapi hingga Samudra Hindia dengan musim hujan yang padat dan musim kemarau kering yang signifikan."
  },
  {
    id: "jatim",
    name: "Jawa Timur",
    island: "Jawa",
    rainfall: 2100,
    rainyDays: 140,
    capital: "Surabaya",
    climateType: "Aw (Sabana Tropis)",
    coords: { x: 44.5, y: 75.5 },
    peakRainyMonths: ["Januari", "Februari"],
    description: "Variasi curah hujan timur yang cenderung lebih kering dengan daerah sabana atau hutan musim di karesidenan timur."
  },

  // BALI & NUSA TENGGARA
  {
    id: "bali",
    name: "Bali",
    island: "Kepulauan Nusa Tenggara",
    rainfall: 1800,
    rainyDays: 125,
    capital: "Denpasar",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 49.5, y: 76.5 },
    peakRainyMonths: ["Desember", "Januari", "Februari"],
    description: "Pulau dewata dengan jajaran gunung berapi di tengah yang membagi pulau menjadi pesisir utara kering dan pesisir selatan basah."
  },
  {
    id: "ntb",
    name: "Nusa Tenggara Barat",
    island: "Kepulauan Nusa Tenggara",
    rainfall: 1600,
    rainyDays: 110,
    capital: "Mataram",
    climateType: "Aw (Sabana Tropis)",
    coords: { x: 52.5, y: 76.5 },
    peakRainyMonths: ["Desember", "Januari"],
    description: "Daerah dengan tingkat penguapan tinggi, musim kemarau panjang, cocok untuk budidaya tembakau dan lumbung jagung."
  },
  {
    id: "ntt",
    name: "Nusa Tenggara Timur",
    island: "Kepulauan Nusa Tenggara",
    rainfall: 1400,
    rainyDays: 95,
    capital: "Kupang",
    climateType: "Aw (Sabana Tropis)",
    coords: { x: 58.5, y: 78.5 },
    peakRainyMonths: ["Januari", "Februari"],
    description: "Wilayah paling kering di Indonesia dengan lanskap padang rumput sabana luas akibat pengaruh bayang-bayang hujan benua Australia."
  },

  // KALIMANTAN
  {
    id: "kalbar",
    name: "Kalimantan Barat",
    island: "Kalimantan",
    rainfall: 3500,
    rainyDays: 195,
    capital: "Pontianak",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 37.0, y: 43.0 },
    peakRainyMonths: ["Oktober", "November", "Desember"],
    description: "Dilewati garis khatulistiwa dengan kelembaban ekstrim dan curah hujan sangat tinggi merata sepanjang tahun."
  },
  {
    id: "kalteng",
    name: "Kalimantan Tengah",
    island: "Kalimantan",
    rainfall: 3100,
    rainyDays: 175,
    capital: "Palangkaraya",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 41.5, y: 47.5 },
    peakRainyMonths: ["November", "Desember", "Maret"],
    description: "Hutan hujan tropis basah dan lahan gambut penyerap air yang luas, mendukung sirkulasi air tanah masif."
  },
  {
    id: "kalsel",
    name: "Kalimantan Selatan",
    island: "Kalimantan",
    rainfall: 2800,
    rainyDays: 160,
    capital: "Banjarmasin",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 45.0, y: 52.5 },
    peakRainyMonths: ["Desember", "Januari", "Februari"],
    description: "Daratan rendah rawa pasang surut dan pegunungan Meratus menghasilkan gradasi intensitas hujan musiman."
  },
  {
    id: "kaltim",
    name: "Kalimantan Timur",
    island: "Kalimantan",
    rainfall: 2400,
    rainyDays: 150,
    capital: "Samarinda",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 46.5, y: 40.5 },
    peakRainyMonths: ["Desember", "April", "Mei"],
    description: "Wilayah berbukit dengan curah hujan basah sepanjang tahun, dipengaruhi udara pesisir Selat Makassar."
  },
  {
    id: "kalara",
    name: "Kalimantan Utara",
    island: "Kalimantan",
    rainfall: 3200,
    rainyDays: 180,
    capital: "Tanjung Selor",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 44.5, y: 31.5 },
    peakRainyMonths: ["Oktober", "November", "Desember"],
    description: "Hutan rimba perbatasan laut yang kaya uap air dengan curah hujan tinggi, didorong oleh sirkulasi angin lokal."
  },

  // SULAWESI
  {
    id: "sulut",
    name: "Sulawesi Utara",
    island: "Sulawesi",
    rainfall: 2700,
    rainyDays: 155,
    capital: "Manado",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 59.5, y: 34.0 },
    peakRainyMonths: ["Desember", "Januari", "Mei"],
    description: "Semenanjung vulkanik aktif dengan curah hujan basah yang melimpah dan angin laut kencang pasifik barat."
  },
  {
    id: "sulteng",
    name: "Sulawesi Tengah",
    island: "Sulawesi",
    rainfall: 2200,
    rainyDays: 140,
    capital: "Palu",
    climateType: "Aw / As (Sebagian Sangat Kering)",
    coords: { x: 54.0, y: 43.5 },
    peakRainyMonths: ["Mei", "Juni", "Juli"],
    description: "Lembah Palu dikelilingi pegunungan tinggi sehingga memiliki bayang-bayang hujan terkuat di Indonesia, berkabut namun sangat kering."
  },
  {
    id: "sulsel",
    name: "Sulawesi Selatan",
    island: "Sulawesi",
    rainfall: 2900,
    rainyDays: 165,
    capital: "Makassar",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 51.5, y: 52.5 },
    peakRainyMonths: ["Januari", "Februari", "Desember"],
    description: "Pusat monsun barat dengan curah hujan pesisir barat sangat lebat saat musim angin muson barat daya."
  },
  {
    id: "sultra",
    name: "Sulawesi Tenggara",
    island: "Sulawesi",
    rainfall: 2400,
    rainyDays: 145,
    capital: "Kendari",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 56.5, y: 49.5 },
    peakRainyMonths: ["Juni", "Juli"],
    description: "Daratan bergelombang dengan teluk besar, puncak hujan terjadi tidak biasa karena dipengaruhi sirkulasi laut banda."
  },
  {
    id: "gorontalo",
    name: "Gorontalo",
    island: "Sulawesi",
    rainfall: 2100,
    rainyDays: 130,
    capital: "Gorontalo",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 55.5, y: 36.5 },
    peakRainyMonths: ["November", "Desember"],
    description: "Wilayah pesisir utara dan selatan teluk Tomini dengan curah hujan sedang dan kelembaban tinggi."
  },
  {
    id: "sulbar",
    name: "Sulawesi Barat",
    island: "Sulawesi",
    rainfall: 2800,
    rainyDays: 155,
    capital: "Mamuju",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 51.5, y: 46.5 },
    peakRainyMonths: ["Desember", "Januari"],
    description: "Lereng perbukitan menghadap Selat Makassar yang menghasilkan kelembapan lokal tinggi dan memicu hujan monsun lebat."
  },

  // MALUKU & PAPUA
  {
    id: "maluku",
    name: "Maluku",
    island: "Kepulauan Maluku & Papua",
    rainfall: 3100,
    rainyDays: 180,
    capital: "Ambon",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 66.5, y: 44.5 },
    peakRainyMonths: ["Mei", "Juni", "Juli"],
    description: "Iklim seram/ambon dengan puncak musim hujan terbalik di bulan Juni-Juli akibat angin pasat timur tenggara."
  },
  {
    id: "malut",
    name: "Maluku Utara",
    island: "Kepulauan Maluku & Papua",
    rainfall: 2400,
    rainyDays: 145,
    capital: "Sofifi",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 65.5, y: 30.5 },
    peakRainyMonths: ["Desember", "Januari", "Juni"],
    description: "Kepulauan vulkanik kecil dengan pengaruh angin monsun yang bergantian secara merata sepanjang musim."
  },
  {
    id: "papua_barat",
    name: "Papua Barat",
    island: "Kepulauan Maluku & Papua",
    rainfall: 3200,
    rainyDays: 185,
    capital: "Manokwari",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 74.5, y: 44.5 },
    peakRainyMonths: ["Maret", "April", "Mei"],
    description: "Kepulauan karang (Raja Ampat) dan hutan lebat Kepala Burung Papua dengan curah hujan tinggi yang dipengaruhi arus pasifik."
  },
  {
    id: "papua",
    name: "Papua",
    island: "Kepulauan Maluku & Papua",
    rainfall: 3900,
    rainyDays: 210,
    capital: "Jayapura",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 89.0, y: 50.0 },
    peakRainyMonths: ["Desember", "Januari", "Februari"],
    description: "Kawasan mega-biodiversitas dengan jajaran pegunungan tengah spektakuler yang menahan uap air awan tropis."
  },
  {
    id: "papua_tengah",
    name: "Papua Tengah",
    island: "Kepulauan Maluku & Papua",
    rainfall: 3800,
    rainyDays: 205,
    capital: "Nabire",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 78.5, y: 48.5 },
    peakRainyMonths: ["Januari", "Desember"],
    description: "Wilayah pesisir utara dan lereng pegunungan Lorentz dengan hujan ekstrem, memiliki formasi salju abadi di puncak Jaya."
  },
  {
    id: "papua_pegunungan",
    name: "Papua Pegunungan",
    island: "Kepulauan Maluku & Papua",
    rainfall: 4000,
    rainyDays: 220,
    capital: "Wamena",
    climateType: "Cf (Pegunungan Basah)",
    coords: { x: 86.5, y: 53.0 },
    peakRainyMonths: ["Maret", "April", "Agustus"],
    description: "Lembah tinggi Jayawijaya dikitari awan hujan konvektif yang tebal, menjadikannya daerah dengan hari hujan tertinggi."
  },
  {
    id: "papua_barat_daya",
    name: "Papua Barat Daya",
    island: "Kepulauan Maluku & Papua",
    rainfall: 3300,
    rainyDays: 190,
    capital: "Sorong",
    climateType: "Af (Hutan Hujan Tropis)",
    coords: { x: 72.0, y: 41.5 },
    peakRainyMonths: ["Juni", "Juli", "Agustus"],
    description: "Wilayah kepala burung barat Papua dengan dominansi iklim ekuatorial basah, serta curah hujan tinggi karena pengaruh Samudra Pasifik."
  },
  {
    id: "papua_selatan",
    name: "Papua Selatan",
    island: "Kepulauan Maluku & Papua",
    rainfall: 2500,
    rainyDays: 130,
    capital: "Merauke",
    climateType: "Am (Monsun Tropis)",
    coords: { x: 88.5, y: 59.5 },
    peakRainyMonths: ["Januari", "Februari", "Maret"],
    description: "Wilayah dataran rendah bagian selatan Papua dengan musim basah dan kering yang kentara serta lansekap sabana monsunal luas."
  }
];

export const CROPS: CropConfig[] = [
  {
    id: "padi",
    name: "Padi Sawah",
    waterDemand: "Sangat Tinggi",
    minRainfallMm: 200,
    maxRainfallMm: 350,
    description: "Sangat tergantung pada air tergenang untuk fase vegetatif pertumbuhannya.",
    recommendation: "Paling baik ditanam saat memasuki puncak musim hujan (Januari - Maret atau November - Desember) agar pasokan irigasi alami tercukupi."
  },
  {
    id: "jagung",
    name: "Jagung",
    waterDemand: "Sedang",
    minRainfallMm: 100,
    maxRainfallMm: 200,
    description: "Memerlukan kelembapan yang cukup selama pembungaan, tetapi peka terhadap genangan air berlebih.",
    recommendation: "Cocok ditanam pasca puncak musim hujan (transisi/pancaroba seperti April - Mei) untuk memanfaatkan sisa sirkulasi kelembaban tanah."
  },
  {
    id: "cabai",
    name: "Cabai Merah",
    waterDemand: "Sedang",
    minRainfallMm: 80,
    maxRainfallMm: 150,
    description: "Curah hujan terlalu tinggi memicu pembusukan akar dan rontok bunga, sementara kekeringan ekstrem menghambat buah.",
    recommendation: "Sangat ideal dibudidaya mulai awal musim kemarau (Juni - Agustus) dengan kontrol manual irigasi tetes."
  },
  {
    id: "tomat",
    name: "Tomat",
    waterDemand: "Sedang",
    minRainfallMm: 80,
    maxRainfallMm: 140,
    description: "Suhu lembap ekstrim akibat hujan tiada henti memicu infeksi Phytophthora (busuk daun).",
    recommendation: "Sebaiknya ditanam pada musim pancaroba ke kemarau (Mei - Juli) untuk mengurangi kelembapan patogen jamur."
  },
  {
    id: "sayuran",
    name: "Sayuran Daun (Bayam/Sawi)",
    waterDemand: "Tinggi",
    minRainfallMm: 150,
    maxRainfallMm: 250,
    description: "Membutuhkan kontinuitas air tinggi namun tanah harus memiliki sistem drainase porus agar tidak tergenang berlumpur.",
    recommendation: "Bisa ditanam hampir sepanjang tahun, terutama pada transisi Oktober - November saat hujan tidak terlalu lebat merusak daun."
  },
  {
    id: "kopi",
    name: "Kopi (Arabika/Robusta)",
    waterDemand: "Tinggi",
    minRainfallMm: 150,
    maxRainfallMm: 300,
    description: "Membutuhkan musim kering singkat (2-3 bulan) untuk memicu pembungaan serentak sebelum panen.",
    recommendation: "Ditanam sebagai tanaman menahun. Perawatan khusus pangkas tajuk sangat penting sebelum puncak musim kemarau Juli - Agustus."
  }
];
