import React from 'react'
import { Link } from 'react-router-dom'
import { FileText, Mail, ArrowRight } from 'lucide-react'

const LAST_UPDATED = '9 Desember 2026'

export const TermsOfServicePage: React.FC = () => {
  return (
    <section className="min-h-[calc(100vh-160px)] bg-[#0D0D0D] text-[#F5F5F5] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="border-b border-[#242424] pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141414] border border-[#2A2A2A] rounded-sm font-mono text-xs uppercase tracking-widest text-[#E01E37] mb-4">
            <FileText className="w-3.5 h-3.5" />
            <span>Dokumen Legal</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-wide text-white uppercase">
            Syarat &amp; Ketentuan
          </h1>
          <p className="mt-3 text-sm text-[#9E9E9E] font-mono">
            Ketentuan penggunaan platform Reffband (<span className="text-white">reffband.studio</span>) · Terakhir diperbarui: {LAST_UPDATED}
          </p>
        </header>

        {/* Body */}
        <div className="space-y-8 text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              1. Penerimaan Ketentuan
            </h2>
            <p>
              Dengan mengakses, mendaftar, atau menggunakan layanan Reffband (<span className="text-white font-medium">https://reffband.studio</span>), Anda menyatakan telah membaca, memahami, dan menyetujui untuk terikat oleh Syarat &amp; Ketentuan ini serta{' '}
              <Link to="/kebijakan-privasi" className="text-[#E01E37] hover:underline font-medium">
                Kebijakan Privasi
              </Link>{' '}
              kami. Apabila Anda tidak menyetujui ketentuan ini, harap hentikan penggunaan platform.
            </p>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              2. Ruang Lingkup Layanan
            </h2>
            <p>
              Reffband adalah platform direktori dan infrastruktur digital terbuka yang mempertemukan band/musisi independen dengan penyelenggara acara (kafe, venue, kampus, festival, wedding, dan event organizer).
            </p>
            <p>
              Reffband tidak bertindak sebagai agen, promotor, atau perantara pembayaran. Seluruh negosiasi harga, jadwal tampil, technical rider, kontrak kerja sama, dan pembayaran dilakukan secara langsung antara band dan penyelenggara acara di luar platform (misalnya melalui WhatsApp).
            </p>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              3. Akun &amp; Kewajiban Pengguna
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-[#BDBDBD]">
              <li>Anda bertanggung jawab menjaga kerahasiaan email, kata sandi, dan sesi akun Anda.</li>
              <li>Informasi profil band, genre, tarif estimasi, dan nomor kontak yang dicantumkan harus akurat dan tidak menyesatkan.</li>
              <li>Dilarang menggunakan platform untuk penipuan, pelecehan, pengiriman spam massal, pengumpulan data otomatis tanpa izin (scraping berlebihan), atau upaya mengganggu keamanan sistem.</li>
            </ul>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              4. Konten Pengguna &amp; Hak Kekayaan Intelektual
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-[#BDBDBD]">
              <li>
                Band atau pemilik akun mempertahankan hak kepemilikan atas foto, video, rekaman audio, logo, dan deskripsi yang mereka unggah ke Reffband.
              </li>
              <li>
                Dengan mengunggah materi ke platform, Anda menjamin memiliki hak atau izin sah atas materi tersebut (termasuk tidak melanggar hak cipta pihak ketiga) dan memberikan izin non-eksklusif kepada Reffband untuk menampilkan serta mempromosikan profil Anda di katalog situs.
              </li>
              <li>
                Merek, kode sumber, antarmuka, dan elemen desain Reffband dilindungi oleh ketentuan hak cipta yang berlaku.
              </li>
            </ul>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              5. Moderasi &amp; Penangguhan Akun
            </h2>
            <p>
              Reffband menyediakan fitur pelaporan untuk menjaga kualitas komunitas. Kami berhak meninjau laporan, menghapus konten yang melanggar aturan, serta menonaktifkan atau menangguhkan akun yang terbukti melakukan pelanggaran, pemalsuan identitas, atau penyalahgunaan platform tanpa pemberitahuan sebelumnya.
            </p>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              6. Batasan Tanggung Jawab
            </h2>
            <p>
              Layanan disediakan sebagaimana adanya ("as is"). Reffband berupaya menjaga ketersediaan dan akurasi platform, namun tidak menjamin keberhasilan transaksi booking, kehadiran musisi, kualitas penampilan di panggung, maupun sengketa kesepakatan antara band dan penyelenggara acara.
            </p>
          </section>

          <section className="bg-[#121212] border border-[#242424] rounded-sm p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">
              7. Perubahan Ketentuan &amp; Hukum yang Berlaku
            </h2>
            <p>
              Kami dapat memperbarui Syarat &amp; Ketentuan ini sewaktu-waktu sesuai perkembangan fitur dan kebutuhan hukum. Perubahan berlaku sejak dipublikasikan di halaman ini. Ketentuan ini diatur dan ditafsirkan berdasarkan hukum yang berlaku di Republik Indonesia.
            </p>
          </section>

          <section className="bg-[#141414] border border-[#2A2A2A] rounded-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold text-white uppercase">
                Pertanyaan &amp; Pelaporan
              </h2>
              <p className="text-xs sm:text-sm text-[#9E9E9E]">
                Hubungi tim Reffband jika ada pertanyaan terkait Syarat &amp; Ketentuan ini:
              </p>
              <a
                href="mailto:reffband1@gmail.com?subject=Syarat%20%26%20Ketentuan%20-%20Reffband"
                className="inline-flex items-center gap-2 text-sm font-mono text-white hover:text-[#E01E37] transition-colors pt-1"
              >
                <Mail className="w-4 h-4 text-[#E01E37]" />
                <span>reffband1@gmail.com</span>
              </a>
            </div>
            <Link
              to="/kebijakan-privasi"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#1C1C1C] hover:bg-[#262626] border border-[#333333] text-white font-mono text-xs uppercase tracking-wider transition-colors shrink-0"
            >
              <span>Baca Kebijakan Privasi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>
        </div>
      </div>
    </section>
  )
}
