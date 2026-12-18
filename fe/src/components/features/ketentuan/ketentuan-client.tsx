import { LegalPageShell } from "@/components/features/public-v2/legal-page-shell";
import { CONTACT_EMAIL } from "@/lib/contact";

const sections = [
  {
    title: "1. Ruang Lingkup",
    content: `PC IPNU IPPNU Kabupaten Magetan mengelola Laci Digital untuk administrasi Pimpinan Cabang (PC) dan Pimpinan Anak Cabang (PAC). Ketentuan ini berlaku bagi pengurus yang menggunakan akun dan peserta yang mengisi presensi kegiatan.

Baca Ketentuan Penggunaan dan Kebijakan Privasi sebelum mendaftar. Dengan mencentang persetujuan pada formulir pendaftaran, Anda menyatakan telah membaca dan menyetujui kedua dokumen tersebut.`,
  },
  {
    title: "2. Pengguna dan Peran",
    content: `Gunakan akun sesuai mandat kepengurusan Anda. Setiap peran memiliki tugas dan batas akses yang berbeda.

• Sekretaris Cabang mengelola administrasi Cabang, akun PAC, Berkas SP, dan agenda kegiatan. Cabang juga memeriksa pengajuan PAC serta mengelola cadangan basis data.
• Sekretaris PAC mengelola administrasi PAC yang diwakilinya, mengirim pengajuan ke Cabang, dan menggunakan Referensi Pengajuan.
• Peserta kegiatan dapat mengisi presensi melalui tautan atau kode QR dari panitia tanpa membuat akun pengurus.`,
  },
  {
    title: "3. Pendaftaran, Verifikasi, dan Aktivasi",
    content: `Pendaftaran melalui halaman Daftar tersedia saat Sekretaris Cabang memiliki akun dan periode kepengurusan yang aktif. Gunakan nama pimpinan yang Anda wakili dan alamat email yang dapat Anda akses.

Laci Digital membuat akun Sekretaris PAC dengan status belum aktif. Untuk memverifikasi email, masukkan kode sekali pakai (OTP) enam digit dalam waktu lima menit. Jika Anda meminta kode baru, gunakan kode terbaru.

Sekretaris Cabang mengatur aktivasi akun melalui Manajemen User. Verifikasi email tidak mengaktifkan akun secara otomatis. Pengurus memerlukan akun aktif dan email terverifikasi untuk menggunakan seluruh menu sesuai perannya.`,
  },
  {
    title: "4. Login dan Keamanan Akun",
    content: `Gunakan kata sandi yang unik dan jaga kerahasiaan kode OTP serta kata sandi sementara. Keluar dari akun setelah menggunakan perangkat bersama.

Formulir masuk memerlukan informasi lokasi dari peramban. Anda dapat masuk dengan email dan kata sandi atau menggunakan akun Google dengan alamat email yang terdaftar pada akun Laci Digital yang aktif.

Jika Anda kehilangan akses atau mencurigai penggunaan akun PAC tanpa izin, segera hubungi Sekretaris Cabang. Cabang dapat menonaktifkan akun atau mengatur ulang kata sandinya. Pengaturan ulang oleh Cabang mengakhiri seluruh sesi akun tersebut.`,
  },
  {
    title: "5. Hak Akses dan Batas Kewenangan",
    content: `Akses data hanya untuk tugas organisasi yang menjadi tanggung jawab Anda. Sekretaris Cabang dapat meninjau data lintas PAC pada menu yang menyediakan akses tersebut. Sekretaris PAC mengelola data internal PAC yang diwakilinya.

Melalui Referensi Pengajuan, Sekretaris PAC dapat membaca rincian pengajuan PAC lain pada periode aktif Cabang, termasuk status dan alasan penolakan jika ada. Hak melihat referensi tidak mencakup hak mengubah pengajuan atau mengunduh lampiran milik PAC lain.

Jangan menyebarkan hasil ekspor, berkas, data kontak, atau cadangan basis data kepada pihak yang tidak berwenang.`,
  },
  {
    title: "6. Data Organisasi dan Periode",
    content: `Periksa periode aktif sebelum menambah data. Di menu Periode, pilih Tampilkan untuk melihat arsip tanpa mengubah periode aktif. Pilih Aktifkan hanya jika Anda memang hendak mengganti periode kepengurusan yang berjalan.

Fitur Salin dari Periode Lain membuat salinan data anggota di periode aktif dan mempertahankan data sumber.

Periode aktif tidak dapat dihapus. Sebelum menghapus periode lain, periksa ringkasan data dan pastikan organisasi tidak lagi memerlukan arsipnya. Penghapusan dapat mencakup data anggota, surat, pengajuan, agenda, presensi, dan catatan aktivitas yang terkait.`,
  },
  {
    title: "7. Berkas dan Konten yang Diunggah",
    content: `Unggah hanya dokumen dan foto yang Anda berhak gunakan untuk administrasi organisasi. Periksa penerima, isi, dan lampiran sebelum mengirim. Ikuti format dan batas ukuran yang tertera pada setiap formulir.

Jika Anda memasukkan data anggota atau peserta, jelaskan tujuan penggunaannya kepada orang yang bersangkutan. Batasi isian pada informasi yang diperlukan. Untuk data anak, pastikan orang tua atau wali telah memberikan persetujuan sebelum data dimasukkan.

Hindari mencantumkan NIK, nomor telepon pribadi, atau informasi rahasia dalam uraian pengajuan dan alasan penolakan yang dapat dibaca PAC lain.`,
  },
  {
    title: "8. Pengajuan, Presensi, dan Notifikasi",
    content: `Sekretaris PAC bertanggung jawab atas kebenaran surat dan lampiran yang diajukan. Sekretaris Cabang memeriksa kesesuaiannya dengan ketentuan administrasi organisasi. Pemeriksaan mencakup kelengkapan unsur surat, kerapian tata letak, serta kesesuaian isi surat dengan tujuan pengajuan.

Saat PAC mengirim pengajuan baru, Laci Digital mengirim email konfirmasi ke akun PAC pengaju dan pemberitahuan ke alamat email yang ditetapkan Cabang untuk menerima pengajuan. Konfirmasi awal menandakan pengajuan sudah tercatat dan menunggu pemeriksaan.

PAC dapat memantau prosesnya di menu Pengajuan Berkas.

• Pending berarti pengajuan masih menunggu keputusan Cabang. PAC dapat memperbaiki pengajuan selama status ini berlaku.
• Diterima berarti Cabang menilai berkas telah memenuhi ketentuan administrasi untuk pengajuan tersebut.
• Ditolak berarti surat atau lampirannya belum memenuhi ketentuan administrasi. Sekretaris Cabang wajib menjelaskan bagian yang perlu diperbaiki dalam Alasan Penolakan.

Setelah Cabang mengambil keputusan, Laci Digital mengirim email hasil pemeriksaan kepada PAC pengaju. Jika pengajuan ditolak, email dan halaman detail memuat alasan penolakan. Perbaiki surat atau lampiran sesuai catatan Cabang, lalu buat pengajuan baru. Jika email belum tiba, periksa status di aplikasi.

Sebelum menerbitkan agenda, periksa judul, waktu, dan lokasi karena informasi tersebut dapat dilihat publik.

Panitia menetapkan jadwal presensi dan membagikan tautan atau kode QR kepada peserta kegiatan. Isi presensi dengan data Anda sendiri selama sesi berlangsung. Simpan tautan hasil presensi untuk keperluan pribadi.`,
  },
  {
    title: "9. Larangan",
    content: `Selama menggunakan Laci Digital, Anda dilarang melakukan tindakan berikut.

• Menggunakan akun orang lain, membagikan kredensial, atau mencoba mengakses data di luar kewenangan Anda.
• Memalsukan dokumen, mengisi presensi atas nama orang lain, atau mengubah catatan tanpa izin.
• Mengunggah program berbahaya, mengganggu layanan, atau menghindari pembatasan akses.
• Menggunakan data anggota, peserta, atau pengurus untuk kepentingan di luar administrasi organisasi tanpa dasar yang sah.`,
  },
  {
    title: "10. Penghapusan dan Backup",
    content: `Periksa kembali pilihan Anda sebelum mengonfirmasi penghapusan. Aplikasi tidak menyediakan tombol untuk memulihkan data yang sudah dihapus. Saat Cabang menghapus akun PAC, basis data juga menghapus catatan yang terhubung dengan akun tersebut melalui relasi penghapusan.

Lampiran tersimpan terpisah dari basis data. Jika Anda perlu memastikan penghapusan berkas tertentu setelah menghapus akun atau periode, hubungi pengelola.

Pengelola menggunakan cadangan basis data untuk pemulihan sistem. Laci Digital mengatur rotasi agar tersisa 10 cadangan terbaru. Cadangan lama masih dapat memuat catatan yang sudah dihapus. Pemulihan basis data tidak serta-merta memulihkan lampiran.`,
  },
  {
    title: "11. Ketersediaan dan Perubahan Layanan",
    content: `Pemeliharaan, gangguan jaringan, atau kendala pada layanan pihak ketiga dapat memengaruhi akses, pengiriman email, dan unggahan. Jika koneksi terputus saat menyimpan, periksa daftar data atau status pengajuan sebelum mengirim ulang.

Pengelola dapat menyesuaikan fitur dan ketentuan penggunaan. Periksa tanggal pembaruan di halaman ini untuk mengetahui kapan ketentuan terakhir berubah.`,
  },
  {
    title: "12. Pelanggaran dan Kontak",
    content: `Sekretaris Cabang dapat menonaktifkan atau menghapus akun PAC yang disalahgunakan. Jika Anda menduga ada pelanggaran atau akses Anda dibatasi karena kekeliruan, hubungi pengelola untuk meminta pemeriksaan.

Kirim email ke ${CONTACT_EMAIL} atau hubungi WhatsApp +62 858-5051-2135. Sertakan nama pimpinan, waktu kejadian, dan uraian singkat. Jangan mengirim kata sandi, kode OTP, atau dokumen pribadi yang tidak diperlukan.`,
  },
];

export default function KetentuanClient({
  isAuthenticated = false,
}: {
  isAuthenticated?: boolean;
}) {
  return (
    <LegalPageShell
      path="/ketentuan-penggunaan"
      description="Ketentuan ini mengatur penggunaan akun, pengelolaan dokumen organisasi, dan tanggung jawab pengurus serta peserta kegiatan di Laci Digital."
      updatedAt="18 Desember 2026"
      sections={sections}
      isAuthenticated={isAuthenticated}
    />
  );
}
