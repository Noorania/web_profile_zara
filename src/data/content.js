import { FiCode, FiDatabase, FiPenTool, FiFileText, FiInstagram, FiLinkedin, FiGithub } from 'react-icons/fi'
import dompetku from '../assets/dompetku.jpeg'
import ruang from '../assets/ruang.png'
import Jrb from '../assets/jrb.png'

// Ganti seluruh isi file ini dengan data Anda.
export const profile = {
  name: 'Az-zahra Nurfadila',
  role: 'Analist & Desainer UI/UX',
  email: 'nurfadilaazzahra315@gmail.com',
  phone: '0895 3756 79715',
  location: 'Indonesia',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Portofolio', href: '#portfolio' },
  { label: 'Kontak', href: '#contact' },
]

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/azhra_noorfa', Icon: FiInstagram },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/az-zahra-nurfadila-puspita-ayu-6345872a6', Icon: FiLinkedin },
  { label: 'GitHub', href: 'https://github.com/Noorania', Icon: FiGithub },
]

export const facts = [
  { value: '20', label: 'proyek selesai' },
]

export const vision = 'Membantu bisnis kecil dan menengah tampil dengan identitas yang jelas, konsisten, dan dipercaya.'
export const missions = [
  'Memahami tujuan klien sebelum membuka aplikasi desain.',
  'Menyerahkan hasil yang rapi, terdokumentasi, dan siap dipakai tim.',
  'Menjaga komunikasi terbuka dari brief sampai peluncuran.',
]

export const services = [
  { title: 'Web Development', text: 'Membangun website modern, responsif, dan fungsional.', Icon: FiCode },
  { title: 'System & Database Analysis', text: 'Menganalisis sistem dan mengelola database secara efisien.', Icon: FiDatabase },
  { title: 'UI/UX Design', text: 'Merancang desain antarmuka dan prototype menggunakan Figma.', Icon: FiPenTool },
  { title: 'Administration & Documentation', text: 'Mengelola data, administrasi, dan dokumentasi sistem.', Icon: FiFileText },
]

export const projects = [
  {
    title: 'Dompetku',
    category: 'Mobile App',
    text: 'Sistem Dompet Digital seperti Dana, Ovo, Gopay.',
    tone: 'a',
    image: dompetku,
    link: 'https://github.com/Noorania/Dompetku_Azzahra_Nurfadila',
    linkType: 'github',
  },
  {
    title: 'JrB Jewelry',
    category: 'Mobile App',
    text: 'Toko online dengan katalog dan alur pemesanan sederhana.',
    tone: 'b',
    image: Jrb,
    link: 'https://www.figma.com/design/ryFniQio20ptmDKcHk78iS/UTS_semester4',
    linkType: 'figma',
  },
  {
    title: 'Ruang Belajar',
    category: 'Desain UI/UX',
    text: 'Rancangan antarmuka aplikasi belajar.',
    tone: 'c',
    image: ruang,
    link: 'https://www.figma.com/design/zMpErAl1GqLoTWRubG00at/ruang-belajar',
    linkType: 'figma',
  },
]