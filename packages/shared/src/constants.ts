import type { DesignStyleRecord } from './types.js';

export const ARABIC_FONTS = [
  'Traditional Arabic',
  'Amiri',
  'Scheherazade New',
  'Noto Naskh Arabic',
  'Noto Sans Arabic',
  'KFGQPC Uthmanic Script'
] as const;

export const LATIN_FONTS = [
  'Times New Roman',
  'Poppins',
  'Montserrat',
  'Lora',
  'Merriweather',
  'Georgia',
  'Roboto',
  'Open Sans',
  'Great Vibes'
] as const;

export const IMAGE_STYLES = [
  'Realistic',
  'Photorealistic',
  'Cinematic',
  '3D render',
  'Digital painting',
  'Watercolor',
  'Minimalist',
  'Flat illustration',
  'Isometric',
  'Vintage',
  'Classical manuscript',
  'Editorial',
  'Scientific illustration'
] as const;

export const ISLAMIC_DISCIPLINES = [
  'Nahwu',
  'Sharaf',
  'Balaghah',
  'Fikih',
  'Ushul Fikih',
  'Hadis',
  'Musthalah Hadis',
  'Tafsir',
  "Ulumul Qur'an",
  'Arudh',
  'Qawafi',
  'Ilmu Falak',
  'Tarikh Islam',
  'Kajian Kitab Kuning'
] as const;

export const BILINGUAL_TEMPLATES = [
  { id: 'stacked', label: 'Arab di atas, terjemahan di bawah' },
  { id: 'side-by-side', label: 'Arab di kanan, Indonesia di kiri' },
  { id: 'paragraph', label: 'Arab dan terjemahan per paragraf' },
  { id: 'line', label: 'Arab dan terjemahan per baris' },
  { id: 'word', label: 'Arab dan terjemahan per kata' }
] as const;

export const BUILTIN_DESIGN_STYLES: DesignStyleRecord[] = [
  {
    id: 'islamic-classical',
    name: 'Islamic Classical',
    description: 'Nuansa manuskrip klasik dengan garis halus, proporsi seimbang, dan wibawa akademik.',
    palette: ['#0F3D2E', '#1E5B45', '#C9A44C', '#F7F3E9'],
    typography: 'Amiri / Scheherazade New + Lora',
    composition: 'Bingkai simetris tipis dengan fokus teks utama.',
    ornament: 'Geometris Islami minimal di sudut.',
    visualCharacter: 'Khidmat, klasik, rapi.',
    recommendedUse: 'Kajian kitab kuning, buku fikih, modul turats.',
    isCustom: false
  },
  {
    id: 'pesantren-modern',
    name: 'Pesantren Modern',
    description: 'Perpaduan identitas pesantren dengan tata letak modern yang bersih dan mudah dipindai.',
    palette: ['#0D3B32', '#2E7D5B', '#D4AF37', '#FFFFFF'],
    typography: 'Noto Naskh Arabic + Poppins',
    composition: 'Kartu terstruktur dengan kontras tinggi.',
    ornament: 'Garis tipis dan ikon fungsional sederhana.',
    visualCharacter: 'Hangat, edukatif, segar.',
    recommendedUse: 'Video pembelajaran santri, infografis fikih, silabus.',
    isCustom: false
  },
  {
    id: 'academic-modern',
    name: 'Academic Modern',
    description: 'Gaya jurnal dan universitas modern yang mengutamakan keterbacaan data dan hierarki.',
    palette: ['#13293D', '#247BA0', '#E8F1F2', '#1B2430'],
    typography: 'Noto Sans Arabic + Inter / Roboto',
    composition: 'Grid dua kolom dengan spasi lapang.',
    ornament: 'Minimal, fokus tipografi dan tabel.',
    visualCharacter: 'Objektif, tajam, sistematis.',
    recommendedUse: 'Makalah, literature review, presentasi seminar.',
    isCustom: false
  },
  {
    id: 'scientific-editorial',
    name: 'Scientific Editorial',
    description: 'Tata letak editorial ilmiah seperti majalah riset dan ensiklopedia modern.',
    palette: ['#1A2634', '#2C6E63', '#D4A853', '#F9F8F4'],
    typography: 'Amiri + Merriweather',
    composition: 'Header tebal, lead paragraph, diagram jelas.',
    ornament: 'Garis pemisah presisi.',
    visualCharacter: 'Kredibel, bersih, berwibawa.',
    recommendedUse: 'Infografis ilmiah, buku referensi, laporan riset.',
    isCustom: false
  },
  {
    id: 'luxury-minimalist',
    name: 'Luxury Minimalist',
    description: 'Kombinasi hijau zamrud gelap dan emas sampanye dengan ruang kosong luas.',
    palette: ['#0B1F19', '#16382E', '#D5B977', '#F4F1EA'],
    typography: 'Amiri + Georgia',
    composition: 'Fokus tunggal, proporsi editorial.',
    ornament: 'Aksen emas tipis.',
    visualCharacter: 'Elegan, eksklusif, tenang.',
    recommendedUse: 'Sampul buku, poster seminar utama, presentasi kunci.',
    isCustom: false
  },
  {
    id: 'corporate-professional',
    name: 'Corporate Professional',
    description: 'Rapi dan fungsional untuk komunikasi institusi dan pelatihan formal.',
    palette: ['#1E2A3A', '#355C7D', '#C5A059', '#F8FAFC'],
    typography: 'Noto Sans Arabic + Open Sans',
    composition: 'Blok modular dan tabel perbandingan.',
    ornament: 'Ikon garis seragam.',
    visualCharacter: 'Tegas, modern, terpercaya.',
    recommendedUse: 'Pelatihan, pitch deck, proposal lembaga.',
    isCustom: false
  },
  {
    id: 'vintage',
    name: 'Vintage',
    description: 'Estetika arsip klasik dengan warna kertas hangat dan kontras lembut.',
    palette: ['#3B2F2F', '#7A5C3E', '#C8A96B', '#F3EAD8'],
    typography: 'Traditional Arabic + Times New Roman',
    composition: 'Margin lebar dan tipografi serif.',
    ornament: 'Garis tepi klasik sederhana.',
    visualCharacter: 'Nostalgia, historis, hangat.',
    recommendedUse: 'Dokumenter sejarah, tarikh Islam, arsip.',
    isCustom: false
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Mengurangi distraksi visual agar substansi teks menjadi pusat perhatian.',
    palette: ['#181A1B', '#4B5563', '#0F766E', '#FFFFFF'],
    typography: 'Noto Naskh Arabic + Roboto',
    composition: 'Banyak ruang kosong, grid presisi.',
    ornament: 'Tanpa ornamen tambahan.',
    visualCharacter: 'Sederhana, cepat dipindai, fungsional.',
    recommendedUse: 'Lembar kerja, flashcard, catatan belajar.',
    isCustom: false
  },
  {
    id: 'futuristic',
    name: 'Futuristic',
    description: 'Modern berteknologi dengan aksen kontras terukur dan garis tajam.',
    palette: ['#0B132B', '#1C2541', '#2EC4B6', '#E0FBFC'],
    typography: 'Noto Sans Arabic + Montserrat',
    composition: 'Kartu melayang ringan dan hierarki geometris.',
    ornament: 'Garis grid halus.',
    visualCharacter: 'Inovatif, dinamis, modern.',
    recommendedUse: 'Konten teknologi pendidikan, AI studio, sains modern.',
    isCustom: false
  },
  {
    id: 'cinematic',
    name: 'Cinematic',
    description: 'Dramatis dengan kedalaman cahaya dan rasio layar lebar.',
    palette: ['#0D1317', '#1B3A4B', '#C9A227', '#ECEFF1'],
    typography: 'Amiri + Montserrat',
    composition: 'Rule of thirds, kontras cahaya-bayangan.',
    ornament: 'Minimal, fokus atmosfer.',
    visualCharacter: 'Emosional, mendalam, visual kuat.',
    recommendedUse: 'Video dokumenter, storytelling, thumbnail video.',
    isCustom: false
  },
  {
    id: 'documentary',
    name: 'Documentary',
    description: 'Jujur, natural, dan fokus pada penyampaian fakta visual.',
    palette: ['#1F2421', '#495057', '#B58336', '#F4F3EF'],
    typography: 'Noto Naskh Arabic + Open Sans',
    composition: 'Framing realistis dengan teks pendukung jelas.',
    ornament: 'Lower-third bersih.',
    visualCharacter: 'Autentik, informatif, netral.',
    recommendedUse: 'Video sejarah, edukasi masyarakat, dokumenter.',
    isCustom: false
  },
  {
    id: 'notebook-style',
    name: 'Notebook Style',
    description: 'Ramah pembaca seperti catatan belajar yang terstruktur rapi.',
    palette: ['#2B3A42', '#3F7D58', '#E09F3E', '#FDFBF7'],
    typography: 'Scheherazade New + Lora',
    composition: 'Daftar bernomor, kotak catatan, highlight.',
    ornament: 'Aksen garis tepi halus.',
    visualCharacter: 'Akrab, terarah, mudah diikuti.',
    recommendedUse: 'Modul siswa, ringkasan nahwu/sharaf, latihan.',
    isCustom: false
  },
  {
    id: '3d-educational',
    name: '3D Educational',
    description: 'Visual 3D bersih dengan pencahayaan lembut untuk memperjelas konsep.',
    palette: ['#12263A', '#1B998B', '#F4C95D', '#F7F9FB'],
    typography: 'Noto Sans Arabic + Poppins',
    composition: 'Objek utama isometrik di tengah.',
    ornament: 'Label penunjuk rapi.',
    visualCharacter: 'Interaktif, modern, ramah pemula.',
    recommendedUse: 'Penjelasan konsep sains, astronomi/falak, video animasi.',
    isCustom: false
  },
  {
    id: 'magazine-editorial',
    name: 'Magazine Editorial',
    description: 'Ritme visual majalah dengan judul besar dan kutipan terfokus.',
    palette: ['#191E24', '#0F4C3A', '#C8A951', '#FAF8F5'],
    typography: 'Amiri + Georgia',
    composition: 'Asimetris seimbang dengan pull-quote.',
    ornament: 'Garis halus pembatas kolom.',
    visualCharacter: 'Berkelas, naratif, menarik.',
    recommendedUse: 'Esai, profil tokoh, artikel panjang.',
    isCustom: false
  },
  {
    id: 'traditional-manuscript',
    name: 'Traditional Manuscript',
    description: 'Terinspirasi tata letak kitab klasik dengan matan dan syarah terpisah jelas.',
    palette: ['#2B2118', '#5C4033', '#A67C37', '#F5EFE0'],
    typography: 'KFGQPC Uthmanic Script / Traditional Arabic + Times New Roman',
    composition: 'Matan utama jelas, catatan pinggir/terjemah terpisah.',
    ornament: 'Pembatas teks klasik sederhana.',
    visualCharacter: 'Autentik, klasik, akademis.',
    recommendedUse: 'Kajian kitab kuning, tahqiq teks, perbandingan ibarat.',
    isCustom: false
  }
];

export const SCIENTIFIC_STANDARDS_BLOCK = `STANDAR ILMIAH WAJIB:
- Jangan mengarang sumber, nama penulis, judul buku, nomor halaman, atau kutipan.
- Pisahkan dengan tegas antara fakta, pendapat, dan hipotesis.
- Tandai secara eksplisit bagian yang belum terverifikasi dengan label [PERLU VERIFIKASI].
- Utamakan sumber primer apabila tersedia.
- Jangan mengklaim referensi telah diperiksa apabila belum benar-benar diperiksa.`;

export const ISLAMIC_STANDARDS_BLOCK = `STANDAR KEILMUAN ISLAM WAJIB:
- Jangan mengarang ibarat kitab, pendapat ulama, dalil, atau nomor halaman.
- Pisahkan dengan tegas antara teks asli Arab (berharakat bila diminta), terjemahan, dan penjelasan.
- Apabila sumber primer belum tersedia dari pengguna, minta pengguna memasukkannya atau tandai [PERLU VERIFIKASI SUMBER].
- Sertakan catatan perbandingan pendapat hanya apabila sumbernya disebutkan secara jelas.`;
