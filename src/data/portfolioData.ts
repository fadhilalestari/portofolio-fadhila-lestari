export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface EducationEntry {
  period: string;
  institution: string;
  program: string;
  level: string;
  status: string;
}

export interface SkillDetail {
  title: string;
  category: string;
  description: string;
  progress: number;
}

export const PROFILE = {
  initials: '/FL',
  name: 'Fadhila Lestari',
  tagline: '"Mahasiswa Sistem Informasi yang tertarik pada sistem informasi kesehatan."',
  badge: 'Mahasiswa S1 Sistem Informasi',
  email: 'lestarifadila13@gmail.com',
  phoneDisplay: '0831-6501-4750',
  phoneRaw: '083165014750',
  instagramHandle: '@fadhilalestari_',
  instagramUrl: 'https://instagram.com/fadhilalestari_',
  location: 'Cilacap, Jawa Tengah',
  motto: '"Ragu itu manusiawi, menyerah itu pilihan."',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Beranda', href: '#home' },
  { id: 'about', label: 'Tentang', href: '#about' },
  { id: 'education', label: 'Pendidikan', href: '#education' },
  { id: 'experience', label: 'Pengalaman', href: '#experience' },
  { id: 'skills', label: 'Keahlian', href: '#skills' },
  { id: 'contact', label: 'Kontak', href: '#contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    label: 'Latar Belakang',
    value: 'SMK Farmasi Majenang',
    icon: 'heart' as const,
  },
  {
    label: 'Pengalaman Nyata',
    value: '5 Bulan PKL Puskesmas',
    icon: 'activity' as const,
  },
  {
    label: 'Cita-Cita Karir',
    value: 'SIMRS Rumah Sakit',
    icon: 'database' as const,
  },
];

export const EDUCATION_LIST: EducationEntry[] = [
  {
    period: 'Okt 2026 – Sekarang',
    institution: 'Universitas Komputama',
    program: 'S1 Sistem Informasi',
    level: 'Perguruan Tinggi',
    status: 'Sedang Berjalan',
  },
  {
    period: '2023 – 2026',
    institution: 'SMK Farmasi Majenang',
    program: 'Jurusan Farmasi',
    level: 'Pendidikan Menengah Kejuruan',
    status: 'Lulus',
  },
];

export const PKL_TASKS = [
  'Membantu pekerjaan di ruang farmasi',
  'Menyiapkan obat sesuai resep dokter dan tenaga medis',
  'Menata dan mengecek stok obat secara teratur',
  'Mencatat pengeluaran obat harian dan mutasi farmasi',
  'Mengenal langsung penggunaan sistem digital e-Puskesmas',
];

export const SKILL_DETAILS: SkillDetail[] = [
  {
    title: 'Pelayanan Farmasi Dasar',
    category: 'Kefarmasian',
    description:
      'Penyiapan obat sesuai resep dokter, penataan etiket, pengecekan ketersediaan stok, dan pencatatan mutasi obat.',
    progress: 90,
  },
  {
    title: 'Dasar-Dasar Sistem Informasi',
    category: 'Teknologi Informasi',
    description:
      'Sedang mendalami struktur basis data, analisis alur proses informasi, logika algoritma, dan arsitektur web modern.',
    progress: 75,
  },
  {
    title: 'Pengenalan Sistem e-Puskesmas',
    category: 'Sistem Informasi Kesehatan',
    description:
      'Pemahaman alur pencatatan pengeluaran obat dan data layanan pasien secara terdigitalisasi di puskesmas.',
    progress: 85,
  },
  {
    title: 'Manajemen & Pengarsipan Resep',
    category: 'Kefarmasian',
    description:
      'Ketelitian dalam memverifikasi resep, menjaga ketersediaan depo obat, dan pelaporan stok obat berkala.',
    progress: 88,
  },
];
