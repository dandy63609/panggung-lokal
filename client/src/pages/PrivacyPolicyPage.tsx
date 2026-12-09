import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, Mail, ArrowRight } from 'lucide-react'

const LAST_UPDATED = '9 Desember 2026'

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <section className="min-h-[calc(100vh-160px)] bg-[#0D0D0D] text-[#F5F5F5] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="border-b border-[#242424] pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141414] border border-[#2A2A2A] rounded-sm font-mono text-xs uppercase tracking-widest text-[#E01E37] mb-4">
            <Shield className="w-3.5 h-3.5" />
            <span>Dokumen Legal</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-wide text-white uppercase">
            Kebijakan Privasi
          </h1>
          <p className="mt-3 text-sm text-[#9E9E9E] font-mono">
            Berlaku untuk layanan Reffband (<span className="text-white">reffband.studio</span>) · Terakhir diperbarui: {LAST_UPDATED}
          </p>
        </header>

        {/* Body */}
        <div className="space-y-8 text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              1. Pendahuluan
            </h2>
            <p>
              Reffband (juga dikenal sebagai Panggung Lokal) berkomitmen melindungi privasi pengguna, baik musisi/band maupun penyelenggara acara yang mengakses platform di{' '}
              <span className="text-white font-medium">https://reffband.studio</span>. Kebijakan Privasi ini menjelaskan data apa saja yang kami kumpulkan, bagaimana kami menggunakannya, serta hak Anda atas data tersebut.
            </p>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              2. Data yang Kami Kumpulkan
            </h2>
            <ul className="list-disc pl-5 space-y-2.5 text-[#BDBDBD]">
              <li>
                <strong className="text-white">Data Akun &amp; Autentikasi:</strong> alamat email, kata sandi yang di-hash menggunakan bcrypt, tipe akun (band atau penyelenggara acara), serta stempel waktu aktivitas masuk.
              </li>
              <li>
                <strong className="text-white">Login Pihak Ketiga (Google Sign-In):</strong> apabila Anda memilih masuk atau mendaftar menggunakan Google, kami menerima alamat email dan informasi profil dasar yang Anda setujui melalui layar izin Google OAuth untuk membuat atau menautkan akun Anda.
              </li>
              <li>
                <strong className="text-white">Data Profil Band &amp; Portofolio:</strong> nama band, genre musik, kota/wilayah domisili, biografi, estimasi tarif tampil, nomor WhatsApp/kontak, tautan media sosial (Instagram, YouTube, Spotify, TikTok, Facebook), daftar kebutuhan technical rider, serta berkas foto, video, dan sampel audio yang Anda unggah.
              </li>
              <li>
                <strong className="text-white">Data Interaksi &amp; Moderasi:</strong> catatan tayangan profil atau postingan, klik tombol kontak WhatsApp, notifikasi platform, serta laporan pelanggaran yang dikirimkan pengguna.
              </li>
              <li>
                <strong className="text-white">Cookie &amp; Penyimpanan Browser:</strong> cookie sesi autentikasi dan penyimpanan lokal browser untuk menjaga sesi login Anda tetap aman.
              </li>
            </ul>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              3. Tujuan Penggunaan Data
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-[#BDBDBD]">
              <li>Menampilkan profil, portofolio, sampel audio, dan technical rider band di katalog Reffband.</li>
              <li>Memfasilitasi penyelenggara acara untuk menghubungi band secara langsung melalui WhatsApp tanpa perantara.</li>
              <li>Mengelola autentikasi, pemulihan kata sandi, dan pencegahan penyalahgunaan atau spam melalui pembatasan laju permintaan (rate limiting).</li>
              <li>Menampilkan statistik performa profil dan postingan kepada pemilik akun band terkait.</li>
              <li>Menindaklanjuti laporan moderasi serta pengaduan pengguna.</li>
            </ul>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              4. Penyimpanan &amp; Pembagian Data
            </h2>
            <p>
              Kami tidak menjual atau menyewakan data pribadi Anda kepada pihak ketiga. Informasi profil publik band ditampilkan kepada pengunjung dan penyelenggara acara agar proses pencarian serta booking dapat berlangsung.
            </p>
            <p>
              Untuk menjalankan layanan, Reffband menggunakan penyedia infrastruktur tepercaya termasuk layanan basis data dan penyimpanan media (Supabase) serta penyedia hosting aplikasi. Apabila Anda menggunakan pemutar audio/video sematan (seperti YouTube atau Spotify) atau login Google, interaksi dengan layanan tersebut juga tunduk pada kebijakan privasi masing-masing penyedia.
            </p>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              5. Keamanan &amp; Retensi Data
            </h2>
            <p>
              Kami menerapkan praktik keamanan standar industri seperti enkripsi HTTPS, hashing kata sandi, validasi URL media, serta proteksi token autentikasi. Data disimpan selama akun Anda aktif atau selama diperlukan untuk operasional layanan, keamanan, dan penyelesaian laporan.
            </p>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              6. Hak Pengguna &amp; Penghapusan Data
            </h2>
            <p>
              Pemilik akun band dapat memperbarui atau menghapus informasi profil, postingan, dan berkas media kapan saja melalui Dashboard Band. Untuk permintaan akses, koreksi, atau penghapusan akun beserta data terkait secara permanen, hubungi tim kami melalui email di bawah ini.
            </p>
          </section>

          <section className="bg-[#141414] border border-[#2A2A2A] rounded-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold text-white uppercase">
                Kontak Privasi Reffband
              </h2>
              <p className="text-xs sm:text-sm text-[#9E9E9E]">
                Pertanyaan mengenai privasi atau permintaan penghapusan data dapat dikirim ke:
              </p>
              <a
                href="mailto:reffband1@gmail.com?subject=Pertanyaan%20Privasi%20-%20Reffband"
                className="inline-flex items-center gap-2 text-sm font-mono text-white hover:text-[#E01E37] transition-colors pt-1"
              >
                <Mail className="w-4 h-4 text-[#E01E37]" />
                <span>reffband1@gmail.com</span>
              </a>
            </div>
            <Link
              to="/syarat-ketentuan"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#1C1C1C] hover:bg-[#262626] border border-[#333333] text-white font-mono text-xs uppercase tracking-wider transition-colors shrink-0"
            >
              <span>Baca Syarat &amp; Ketentuan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>
        </div>
      </div>
    </section>
  )
}
