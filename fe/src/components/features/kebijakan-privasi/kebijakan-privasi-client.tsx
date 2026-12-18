import { LegalPageShell } from "@/components/features/public-v2/legal-page-shell";
import { CONTACT_EMAIL } from "@/lib/contact";

const sections = [
  {
    title: "1. Tentang Kebijakan Ini",
    content: `PC IPNU IPPNU Kabupaten Magetan mengelola Laci Digital. Kami menggunakan data pribadi untuk menjalankan administrasi Cabang dan Pimpinan Anak Cabang (PAC).

Kebijakan ini mencakup pengurus Cabang dan PAC, anggota yang datanya dicatat oleh pengurus, serta peserta yang mengisi presensi. Anda tetap dapat mengajukan pertanyaan tentang data Anda meskipun tidak memiliki akun.`,
  },
  {
    title: "2. Data Akun",
    content: `Saat Anda mendaftar, kami menggunakan nama pimpinan, alamat email, dan kata sandi untuk membuat akun. Sistem menyimpan kata sandi dalam bentuk hash. Data akun juga mencakup peran, status aktivasi, verifikasi email, periode aktif, dan foto profil jika tersedia.

Jika Anda memilih Masuk dengan Google, Laci Digital mencocokkan email terverifikasi dari Google dengan akun yang sudah terdaftar. Sistem dapat menggunakan foto dari Google jika profil Anda belum memiliki foto. Login Google tidak membuat akun Laci Digital baru.`,
  },
  {
    title: "3. Data Administrasi Organisasi",
    content: `Pengurus dapat mencatat informasi berikut sesuai kebutuhan administrasi.

• Data anggota meliputi nama, NIK, NIA, nomor RFID, foto, tempat dan tanggal lahir, jenis kelamin, alamat, email, dan nomor telepon.
• Data kepengurusan dan pendidikan dapat mencakup jabatan, pekerjaan, instansi, minat, riwayat pendidikan, serta riwayat perkaderan.
• Arsip dan pengajuan dapat memuat nomor surat, pengirim, penerima, tanggal, keperluan, deskripsi, lampiran, status, dan alasan penolakan.
• Data kegiatan mencakup judul, waktu, lokasi, dan informasi penyelenggara.

Dokumen yang Anda unggah dapat memuat data orang lain. Periksa isi berkas dan gunakan hanya informasi yang diperlukan untuk tujuan administrasi tersebut.`,
  },
  {
    title: "4. Data Presensi",
    content: `Saat Anda mengisi presensi, kami menggunakan nama lengkap, email, nomor telepon, organisasi, dan waktu pengisian untuk mencatat kehadiran. Sesuai pilihan pada formulir, kami juga dapat menerima informasi tingkat organisasi, asal pimpinan, jabatan, atau instansi.

Sistem mengenkripsi nama, email, dan nomor telepon peserta. Untuk mendeteksi pengisian ganda pada kegiatan yang sama, sistem juga menyimpan nilai hash email dan nomor telepon.

Tautan hasil presensi memuat kode akses yang berlaku 30 menit. Orang yang memiliki tautan lengkap dapat melihat rincian hasil selama kode masih berlaku. Jangan membagikan tautan tersebut.`,
  },
  {
    title: "5. Data Keamanan dan Aktivitas",
    content: `Saat halaman masuk dibuka, peramban dapat meminta atau memperbarui koordinat perangkat, termasuk sebelum Anda mengirim formulir. Laci Digital menggunakan koordinat untuk mencari nama wilayah. Jika informasi lokasi yang diperlukan belum tersedia, formulir masuk meminta Anda mengizinkan akses lokasi.

Untuk memeriksa aktivitas akun, sistem dapat mencatat alamat IP, informasi peramban dan perangkat, waktu, tindakan, menu, serta alamat ringkas jika tersedia. Riwayat aktivitas terkait dengan periode kepengurusan.

Catatan pengiriman email dapat memuat alamat penerima, subjek, jenis pesan, waktu, status pengiriman, dan keterangan jika pengiriman gagal.`,
  },
  {
    title: "6. Cara Data Diperoleh",
    content: `Kami menerima data dari formulir yang Anda isi, berkas yang Anda unggah, perangkat yang Anda gunakan, dan akun Google jika Anda memilih metode masuk tersebut. Pengurus juga dapat memasukkan data anggota dan dokumen organisasi atas nama pimpinan yang diwakilinya.

Pengurus yang mencatat data orang lain harus memiliki kewenangan dan menjelaskan tujuan penggunaan data kepada mereka. Untuk data pribadi anak, orang tua atau wali harus memberikan persetujuan sebelum pengurus memasukkan data atau anak mengisi presensi. Hubungi panitia jika persetujuan tersebut belum tersedia.`,
  },
  {
    title: "7. Tujuan Pemrosesan",
    content: `Kami menggunakan data akun untuk memeriksa identitas, menentukan menu yang dapat diakses, dan mengirim kode verifikasi. Data anggota dan dokumen mendukung pengelolaan arsip, pemeriksaan pengajuan, penyusunan laporan, dan pergantian periode kepengurusan.

Untuk setiap pengajuan baru, kami menggunakan nama PAC, nomor surat, dan tanggal pengajuan untuk mengirim konfirmasi ke email PAC pengaju serta pemberitahuan ke email admin Cabang yang telah ditetapkan. Kedua pesan memuat tautan ke halaman detail pengajuan.

Setelah Cabang memeriksa pengajuan, kami mengirim hasilnya ke email PAC pengaju. Jika Cabang menolak pengajuan, kami menyimpan alasan penolakan dan menyertakannya dalam email agar pengaju mengetahui bagian yang perlu diperbaiki.

Panitia menggunakan data presensi untuk mencatat kehadiran. Pengelola menggunakan catatan aktivitas dan pengiriman email untuk menelusuri masalah, menangani dugaan penyalahgunaan, dan menjaga kelangsungan layanan.

Jika pemrosesan bergantung pada persetujuan Anda, Anda dapat menarik persetujuan tersebut dengan menghubungi pengelola. Penarikan izin lokasi melalui peramban dapat memengaruhi proses masuk berikutnya.`,
  },
  {
    title: "8. Penyedia Layanan",
    content: `Beberapa fitur melibatkan penyedia layanan di luar Laci Digital.

• Google menyediakan pilihan masuk dengan akun Google dan pemeriksaan reCAPTCHA pada formulir tertentu.
• BigDataCloud dan, jika diperlukan, OpenStreetMap Nominatim menerima koordinat untuk mencari nama wilayah.
• Penyedia hosting menjalankan aplikasi dan basis data. Cloudflare R2 menyimpan berkas unggahan serta cadangan basis data.
• Penyedia email memproses alamat penerima dan isi pesan untuk mengirim kode verifikasi serta pemberitahuan.
• Kalender meminta informasi hari libur dari layanan Tanggal Merah berdasarkan tahun.

Saat Anda membuka tautan ke layanan lain, seperti Google Drive, Google Maps, atau WhatsApp, layanan tersebut menerapkan kebijakan privasinya sendiri.`,
  },
  {
    title: "9. Cookie dan Penyimpanan Browser",
    content: `Laci Digital menggunakan cookie sesi agar Anda tetap masuk serta cookie sementara untuk memeriksa proses masuk dengan Google. Peramban juga dapat menyimpan pilihan periode, preferensi tampilan, dan waktu tunggu pengiriman ulang OTP.

Cookie koordinat dan alamat lokasi berlaku hingga 24 jam sejak masing-masing disimpan atau diperbarui. Batas ini berlaku untuk cookie di perangkat. Riwayat aktivitas yang sudah tersimpan di server memiliki masa simpan tersendiri.

Anda dapat menghapus cookie melalui pengaturan peramban. Setelah itu, Anda mungkin perlu masuk kembali, memilih ulang periode, atau mengizinkan akses lokasi.`,
  },
  {
    title: "10. Keamanan Data",
    content: `Laci Digital menyimpan kata sandi dalam bentuk hash bcrypt. Sistem juga menyimpan hash untuk token sesi dan OTP baru. Kami mengenkripsi data tertentu, termasuk NIK dan nomor telepon anggota, berkas yang baru diunggah, serta cadangan basis data baru.

Peran akun dan kepemilikan data membatasi akses ke fitur. Setelah Anda mengunduh dokumen atau mengekspor data, simpan salinan tersebut di perangkat yang terlindungi dan bagikan hanya kepada penerima yang berwenang.`,
  },
  {
    title: "11. Akses dan Pengungkapan",
    content: `Sekretaris PAC mengelola data internal PAC yang diwakilinya. Sekretaris Cabang dapat meninjau data lintas PAC melalui fitur pengelolaan akun, pemantauan anggota, pemeriksaan pengajuan, dan riwayat aktivitas.

• Referensi Pengajuan menampilkan pengajuan lintas PAC pada periode aktif Cabang. Rincian dapat mencakup nama dan email pengaju, nomor surat, keperluan, deskripsi, status, serta alasan penolakan. PAC lain tidak mendapat akses ke lampiran melalui menu ini.
• Panitia pemilik presensi dan Sekretaris Cabang dapat melihat rincian peserta sesuai hak aksesnya.
• Informasi publik mencakup nama PAC dan jumlah anggota, serta judul, waktu, lokasi, dan nama akun pembuat agenda. Hindari mencantumkan informasi pribadi dalam judul atau lokasi kegiatan.

Laci Digital juga menyediakan akses bagi sistem lain melalui kunci integrasi. Data yang dapat dibaca melalui integrasi ini mencakup data anggota, nama dan email akun, periode, arsip, pengajuan, dan agenda. Pengelola hanya boleh memberikan akses sesuai kewenangan organisasi.`,
  },
  {
    title: "12. Penyimpanan dan Penghapusan",
    content: `Masa simpan bergantung pada jenis data dan tindakan pengurus. Kode OTP berlaku lima menit. Keluar dari akun mengakhiri sesi yang sedang digunakan. Saat Cabang mengatur ulang kata sandi PAC, sistem mengakhiri seluruh sesi akun tersebut.

Pergantian periode aktif tidak otomatis menghapus arsip periode sebelumnya. Data anggota, arsip, presensi, dan riwayat terkait dapat tetap tersimpan sampai pengurus menghapus catatan, periode, atau akun yang terhubung. Catatan pengiriman email tersimpan terpisah.

Berkas unggahan berada di penyimpanan terpisah. Penghapusan akun atau periode dari basis data tidak menjamin semua salinan berkas ikut terhapus. Anda dapat meminta pengelola memeriksa berkas tertentu.

Setiap kali membuat cadangan baru, sistem mencoba menghapus cadangan terlama jika jumlahnya melebihi 10. Karena itu, masa simpan cadangan bergantung pada frekuensi pencadangan. Data yang sudah dihapus dari sistem aktif dapat tetap ada dalam cadangan lama hingga salinan itu dihapus.`,
  },
  {
    title: "13. Pilihan dan Hak Anda",
    content: `Anda dapat memperbarui profil melalui akun Anda. Untuk data anggota atau presensi, Anda juga dapat menghubungi pengurus atau panitia yang mencatatnya.

Anda dapat meminta penjelasan, akses atau salinan data, perbaikan, pembatasan atau penghentian pemrosesan, dan penghapusan data sesuai ketentuan yang berlaku. Jika Anda mewakili anak, sampaikan hubungan Anda dengan anak tersebut.

Kirim permintaan melalui kontak di bawah. Sebutkan jenis data, nama PAC atau kegiatan, dan tindakan yang Anda minta. Pengelola dapat meminta informasi tambahan untuk memeriksa identitas dan kewenangan Anda sebelum memberikan akses atau menindaklanjuti permintaan.`,
  },
  {
    title: "14. Perubahan dan Kontak",
    content: `Kami mencantumkan tanggal pembaruan terakhir di bagian atas halaman ini agar Anda dapat memeriksa perubahan kebijakan.

Untuk permintaan terkait data pribadi atau laporan dugaan penyalahgunaan, hubungi pengelola Laci Digital PC IPNU IPPNU Kabupaten Magetan melalui email ${CONTACT_EMAIL} atau WhatsApp +62 858-5051-2135.

Jangan sertakan kata sandi, kode OTP, foto identitas, atau daftar anggota lengkap dalam pesan awal.`,
  },
];

export default function KebijakanPrivasiClient({
  isAuthenticated = false,
}: {
  isAuthenticated?: boolean;
}) {
  return (
    <LegalPageShell
      path="/kebijakan-privasi"
      description="Pelajari data yang kami gunakan, siapa yang dapat melihatnya, serta cara meminta salinan, perbaikan, atau penghapusan data Anda."
      updatedAt="18 Desember 2026"
      sections={sections}
      isAuthenticated={isAuthenticated}
    />
  );
}
