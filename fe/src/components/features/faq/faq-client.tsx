import { Mail } from "lucide-react";

import { FAQQuestions } from "@/components/features/faq/faq-questions";
import { InformationPage } from "@/components/features/public-v2/information-page";
import { CONTACT_EMAIL } from "@/lib/contact";

const faqs = [
  {
    kategori: "Umum",
    items: [
      {
        q: "Apa saja yang bisa saya lakukan di Laci Digital?",
        a: "Pengurus PC IPNU IPPNU Kabupaten Magetan dan PAC menggunakan Laci Digital untuk mengelola data anggota, arsip surat, dokumen kepengurusan, pengajuan, agenda, dan presensi. Menu yang tersedia mengikuti peran akun Anda.",
      },
      {
        q: "Apakah peserta kegiatan harus membuat akun?",
        a: "Tidak. Buka tautan presensi atau pindai kode QR dari panitia. Isi data Anda selama sesi berlangsung. Setelah berhasil, simpan hasil presensi untuk keperluan pribadi. Tautan hasil memuat kode akses yang berlaku 30 menit.",
      },
      {
        q: "Bisakah saya menggunakan Laci Digital dari ponsel?",
        a: "Bisa. Buka Laci Digital melalui peramban ponsel. Jika Anda masuk sebagai pengurus, aktifkan layanan lokasi di perangkat dan izinkan peramban mengaksesnya. Untuk presensi, Anda cukup membuka tautan dari panitia.",
      },
    ],
  },
  {
    kategori: "Akun & Registrasi",
    items: [
      {
        q: "Bagaimana cara mendaftarkan akun PAC?",
        a: "Pilih Daftar, lalu isi nama pimpinan, email aktif, kata sandi, dan konfirmasinya. Baca dan setujui Ketentuan Penggunaan serta Kebijakan Privasi. Setelah memilih Daftar Sekarang, masukkan kode OTP enam digit dari email. Hubungi Sekretaris Cabang untuk aktivasi akun.",
      },
      {
        q: "Mengapa pendaftaran belum tersedia?",
        a: "Halaman Daftar memerlukan akun Sekretaris Cabang yang aktif dan periode kepengurusan Cabang yang aktif. Jika pendaftaran belum tersedia, hubungi Sekretaris Cabang untuk memeriksa keduanya.",
      },
      {
        q: "Saya sudah memverifikasi email. Mengapa saya belum bisa masuk?",
        a: "Verifikasi email memastikan Anda dapat mengakses alamat tersebut. Sekretaris Cabang tetap perlu mengaktifkan akun PAC melalui Manajemen User. Jika muncul pemberitahuan bahwa akun belum aktif, hubungi Cabang dan sebutkan nama PAC serta email pendaftaran.",
      },
      {
        q: "Apakah saya bisa langsung masuk dengan Google?",
        a: "Pilih Masuk dengan Google dan gunakan alamat email yang sama dengan akun Laci Digital yang sudah aktif. Jika alamat tersebut belum terdaftar, buat akun PAC melalui halaman Daftar terlebih dahulu.",
      },
      {
        q: "Mengapa halaman masuk meminta izin lokasi?",
        a: "Laci Digital menggunakan lokasi untuk membantu menelusuri aktivitas akun. Jika formulir meminta izin, aktifkan lokasi perangkat, izinkan akses untuk situs ini di peramban, lalu muat ulang halaman. Peramban menyimpan informasi lokasi hingga 24 jam sejak pembaruan terakhir.",
      },
      {
        q: "Saya lupa kata sandi akun PAC. Apa yang harus saya lakukan?",
        a: "Hubungi Sekretaris Cabang. Di Manajemen User, Cabang dapat membuka detail akun PAC dan memilih Reset Password. Tindakan ini mengakhiri seluruh sesi akun Anda. Setelah masuk dengan kata sandi sementara, segera ganti kata sandi di Pengaturan Profil.",
      },
    ],
  },
  {
    kategori: "Fitur Dashboard",
    items: [
      {
        q: "Mengapa menu saya berbeda dari menu pengurus lain?",
        a: "Sekretaris PAC memiliki menu Referensi Pengajuan. Sekretaris Cabang memiliki Berkas SP, Agenda Kegiatan, Manajemen User, Log Email, dan Backup Database. Jika hanya Dashboard dan Profil yang dapat dibuka, periksa status verifikasi email di Profil.",
      },
      {
        q: "Mengapa data periode sebelumnya tidak terlihat?",
        a: "Buka menu Periode dan pilih Tampilkan pada periode yang Anda cari. Untuk menyalin anggota ke periode aktif, buka Data Anggota, pilih Salin dari Periode Lain, lalu pilih periode asal dan centang anggota yang diperlukan. Data sumber tetap tersimpan.",
      },
      {
        q: "Bagaimana cara mengajukan surat dari PAC ke Cabang?",
        a: "Pastikan PAC dan Cabang memiliki periode aktif. Buka Pengajuan Berkas, lalu pilih Buat Pengajuan. Isi nomor surat, penerima, tanggal, dan keperluan. Tambahkan deskripsi jika perlu, lalu unggah lampiran maksimal 2 MB. Selama statusnya Pending, Anda masih bisa mengedit pengajuan.",
      },
      {
        q: "Apa yang perlu saya periksa sebelum mengirim surat?",
        a: "Gunakan Format Surat Baru di bagian Dokumen & Resources pada beranda sebagai acuan. Periksa kerapian tata letak, nomor dan tanggal surat, penerima, serta kelengkapan lampiran. Pastikan maksud surat jelas dan isi surat sesuai dengan keperluan yang Anda tulis di formulir.",
      },
      {
        q: "Siapa yang menerima email saat PAC mengajukan surat?",
        a: "Saat PAC mengirim pengajuan baru, Laci Digital mengirim konfirmasi ke email PAC pengaju dan pemberitahuan ke email admin Cabang. Email pertama berjudul “Pengajuan Berhasil Dikirim”. Pada tahap ini, status pengajuan masih Menunggu Verifikasi (Pending).\n\nSetelah Cabang mengambil keputusan, PAC mendapat email kedua dengan status Diterima atau Ditolak. Jika ditolak, email juga memuat alasan penolakan. Bila email belum masuk, periksa folder Spam dan status di menu Pengajuan Berkas.",
      },
      {
        q: "Apa arti status Ditolak dan bagaimana cara memperbaikinya?",
        a: "Status Ditolak berarti Sekretaris Cabang menilai surat atau lampiran belum memenuhi ketentuan administrasi. Misalnya, tata letak surat kurang rapi, bagian surat belum lengkap, atau isi surat belum sesuai dengan tujuan pengajuan.\n\nBaca Alasan Penolakan di email hasil pemeriksaan atau di detail Pengajuan Berkas. Perbaiki bagian yang disebutkan Cabang. Pengajuan yang sudah ditolak tidak dapat diedit. Pilih Buat Pengajuan untuk mengirim versi yang sudah diperbaiki.",
      },
      {
        q: "Dokumen mana yang wajib memiliki lampiran?",
        a: "Saat membuat data baru, lampiran wajib untuk Pengajuan Berkas, Berkas Pimpinan, dan Berkas SP. Pada Arsip Surat, Anda dapat menyimpan informasi surat masuk atau keluar tanpa mengunggah lampiran.",
      },
      {
        q: "Bagaimana cara mengekspor data anggota?",
        a: "Buka Data Anggota, periksa periode, lalu gunakan pencarian atau filter yang tersedia. Pilih Export untuk mengunduh data yang sesuai dalam format Excel. Periksa isi berkas sebelum membagikannya kepada pengurus yang berwenang.",
      },
      {
        q: "Siapa yang dapat membuat agenda dan presensi?",
        a: "Sekretaris Cabang mengelola Agenda Kegiatan. Sekretaris Cabang dan Sekretaris PAC dapat membuat presensi di menu Presensi. Buka detail presensi untuk membagikan tautan atau kode QR kepada peserta dan memeriksa daftar kehadiran.",
      },
      {
        q: "Di mana saya bisa memeriksa aktivitas akun dan pengiriman email?",
        a: "Buka Riwayat Aktivitas untuk melihat tindakan yang tercatat pada periode aktif. Sekretaris Cabang juga dapat memeriksa aktivitas lintas akun dan membuka Log Email untuk menelusuri status pengiriman pesan.",
      },
    ],
  },
  {
    kategori: "Keamanan & Privasi",
    items: [
      {
        q: "Apa yang dapat dilihat PAC lain tentang pengajuan saya?",
        a: "Referensi Pengajuan menampilkan pengajuan lintas PAC pada periode aktif Cabang dengan status Pending, Diterima, atau Ditolak. Rincian mencakup nama dan email pengaju, informasi surat, deskripsi, serta alasan penolakan jika ada. PAC lain tidak dapat mengunduh lampiran Anda dari menu ini.",
      },
      {
        q: "Apa yang harus saya lakukan jika ada aktivitas yang tidak saya kenali?",
        a: "Catat waktu dan tindakan yang terlihat di Riwayat Aktivitas. Jika masih dapat masuk, ganti kata sandi di Profil. Segera hubungi Sekretaris Cabang agar akses akun PAC dapat diperiksa dan sesi lama dapat diakhiri melalui Reset Password.",
      },
      {
        q: "Bagaimana cara memperbaiki data pribadi yang keliru?",
        a: "Untuk data akun, buka Profil. Jika alamat email berubah, verifikasi kembali email baru. Untuk data anggota, hubungi pengurus yang mencatatnya. Untuk data presensi, hubungi panitia dengan menyebutkan nama dan tanggal kegiatan.",
      },
      {
        q: "Apakah data yang sudah dihapus bisa dikembalikan?",
        a: "Aplikasi tidak menyediakan tombol untuk membatalkan penghapusan. Jika Anda salah menghapus data, segera laporkan nama menu, periode, dan waktu kejadian kepada Cabang. Cabang dapat memeriksa cadangan yang tersedia di Backup Database. Pemulihan bergantung pada isi cadangan dan ketersediaan lampiran di penyimpanan terpisah.",
      },
    ],
  },
  {
    kategori: "Bantuan Teknis",
    items: [
      {
        q: "Kode OTP belum masuk atau sudah kedaluwarsa. Bagaimana solusinya?",
        a: "Periksa kembali alamat email serta folder Spam dan Promosi. Setelah hitung mundur selesai, pilih Kirim ulang kode verifikasi. Gunakan kode terbaru dalam waktu lima menit. Kode sebelumnya tidak berlaku lagi setelah sistem membuat kode baru.",
      },
      {
        q: "Mengapa berkas saya gagal diunggah?",
        a: "Batas ukuran per berkas adalah 5 MB untuk Berkas Pimpinan dan 2 MB untuk Arsip Surat, Pengajuan Berkas, serta Berkas SP.\n\nKeempat formulir menerima PDF, Word (DOC atau DOCX), dan PowerPoint (PPT atau PPTX). Arsip Surat, Pengajuan Berkas, dan Berkas Pimpinan juga menerima gambar JPG, PNG, atau WebP. Batas ukuran foto anggota adalah 2 MB.",
      },
      {
        q: "Mengapa saya tidak bisa mengisi presensi?",
        a: "Pastikan tautan sesuai dengan kegiatan dan periksa tanggal serta jam presensi dalam WIB. Jika sesi tertutup, konfirmasikan jadwal kepada panitia. Jika email atau nomor ponsel sudah tercatat untuk kegiatan itu, minta panitia memeriksa daftar peserta sebelum mencoba lagi.",
      },
      {
        q: "Bagaimana cara melaporkan kendala kepada pengelola?",
        a: `Gunakan menu Laporkan Bug di dashboard, kirim email ke ${CONTACT_EMAIL}, atau hubungi WhatsApp +62 858-5051-2135. Sertakan nama menu, waktu kejadian, langkah yang Anda lakukan, dan pesan yang muncul. Samarkan data pribadi pada tangkapan layar. Jangan kirim kata sandi atau OTP.`,
      },
    ],
  },
];

export default function FAQClient({
  isAuthenticated = false,
}: {
  isAuthenticated?: boolean;
}) {
  return (
    <InformationPage
      title="Pertanyaan yang sering diajukan"
      description="Panduan untuk pengurus Cabang, pengurus PAC, dan peserta kegiatan, mulai dari pendaftaran akun hingga pengisian presensi."
      isAuthenticated={isAuthenticated}
      sections={faqs.map(({ kategori, items }) => ({
        title: kategori,
        content: <FAQQuestions items={items} />,
      }))}
    >
      <section className="pt-6 sm:pt-7">
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
          Masih memerlukan bantuan?
        </h2>
        <p className="mt-3 text-[15px] leading-[1.7] text-slate-700">
          Ceritakan kendala Anda dan sebutkan kapan masalah terjadi. Jika Anda
          menyertakan tangkapan layar, samarkan data pribadi terlebih dahulu.
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0a8744] px-5 text-sm font-semibold text-white hover:bg-[#087038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a8744]"
        >
          <Mail aria-hidden="true" className="size-4" />
          Kirim email
        </a>
      </section>
    </InformationPage>
  );
}
