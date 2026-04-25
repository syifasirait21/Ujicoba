import { LKPDData } from './types';

export const LKPD_CONTENT: LKPDData = {
  title: "LKPD Digital: Gaya Archimedes",
  subject: "Fisika",
  topic: "Gaya Archimedes",
  learningModel: "Guided Inquiry",
  steps: [
    {
      id: "orientasi",
      title: "Orientasi Masalah",
      type: "video",
      videoUrl: "https://www.youtube.com/watch?v=iC4Eq0vjA0M0vjA0M",
      content: "Amatilah video berikut tentang fenomena benda terapung, melayang, dan tenggelam. Tuliskan masalah apa yang anda temukan!"
    },
    {
      id: "tujuan",
      title: "Tujuan Pembelajaran",
      type: "text",
      content: "Setelah melakukan penyelidikan ini, anda diharapkan dapat: 1. Menjelaskan konsep gaya Archimedes, 2. Menganalisis faktor-faktor yang mempengaruhi gaya apung, 3. Menyimpulkan kondisi benda terapung, melayang, dan tenggelam."
    },
    {
      id: "organisasi",
      title: "Organisasi Belajar",
      type: "text",
      content: "Berdasarkan video tadi, buatlah hipotesis mengenai hubungan antara gaya (F) yang diberikan pada pegas dengan pertambahan panjang (Δx) pegas tersebut."
    },
    {
      id: "penyelidikan",
      title: "Penyelidikan (Simulasi)",
      type: "phet",
      phetUrl: "https://phet.colorado.edu/sims/html/hookes-law/latest/hookes-law_all.html",
      content: "Gunakan simulasi PhET di bawah ini untuk melakukan percobaan Hukum Hooke. Masukkan data hasil pengamatan anda ke dalam tabel di langkah berikutnya."
    },
    {
      id: "data",
      title: "Tabel Pengamatan",
      type: "table",
      tableData: {
        headers: ["No", "Massa (g)", "Gaya / F (N)", "Panjang Awal / x0 (m)", "Panjang Akhir / x1 (m)", "Δx (m)"],
        rows: 5
      },
      content: "Isilah tabel di bawah ini berdasarkan hasil percobaan simulasi PhET."
    },
    {
      id: "analisis",
      title: "Analisis & Evaluasi",
      type: "text",
      content: "Buatlah grafik hubungan antara gaya (F) dan pertambahan panjang (Δx). Apa kesimpulan yang dapat anda ambil?"
    }
  ],
  quiz: [
    {
      id: 1,
      question: "Jika sebuah pegas ditarik dengan gaya 10 N dan bertambah panjang 2 cm, berapakah konstanta pegasnya?",
      options: ["200 N/m", "500 N/m", "50 N/m", "5 N/m"],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "Satuan SI untuk konstanta pegas adalah...",
      options: ["Newton", "Meter", "N/m", "N.m"],
      correctAnswer: 2
    }
  ],
  reflectionQuestions: [
    "Bagian mana yang paling menarik dalam pembelajaran hari ini?",
    "Apa kesulitan yang anda alami saat menggunakan simulasi PhET?",
    "Bagaimana kerjasama kelompok anda hari ini?"
  ]
};
