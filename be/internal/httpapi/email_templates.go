package httpapi

import (
	"bytes"
	_ "embed"
	"html/template"
	"time"
)

const (
	verificationTitle          = "Kode Verifikasi Email Anda"
	verifiedTitle              = "Alamat Email Berhasil Diverifikasi"
	pengajuanCreatedUserTitle  = "Pengajuan Berhasil Dikirim"
	pengajuanCreatedAdminTitle = "Pengajuan Surat Baru dari PAC"
	pengajuanAcceptedTitle     = "Pengajuan Surat Diterima"
	pengajuanRejectedTitle     = "Pengajuan Surat Ditolak"
)

//go:embed email.html
var emailLayout string

var emailTemplate = template.Must(template.New("email").Parse(emailLayout))

type emailView struct {
	Title, Preheader, Intro, Note         string
	Name, OTP                             string
	Submission                            *pengajuanEmailData
	Status, StatusColor, StatusBackground string
	Reason, Action                        string
	Year                                  int
}

func renderEmail(view emailView) string {
	view.Year = time.Now().Year()
	var result bytes.Buffer
	if err := emailTemplate.Execute(&result, view); err != nil {
		return ""
	}
	return result.String()
}

func verificationEmailHTML(name, otp string) string {
	return renderEmail(emailView{
		Title:     verificationTitle,
		Preheader: "Kode ini berlaku selama 5 menit. Gunakan kode terbaru yang Anda terima.",
		Name:      name,
		Intro:     "Masukkan kode berikut di halaman verifikasi Laci Digital untuk mengonfirmasi alamat email Anda.",
		OTP:       otp,
		Note:      "Jangan bagikan kode ini kepada siapa pun, termasuk pengurus. Jika Anda tidak meminta kode, abaikan email ini.",
	})
}

func verifiedSuccessEmailHTML(name string, active bool) string {
	view := emailView{
		Title:     verifiedTitle,
		Preheader: "Anda dapat menggunakan alamat email ini untuk masuk ke Laci Digital.",
		Name:      name,
		Intro:     "Akun Anda sudah aktif. Anda dapat menggunakan alamat email ini untuk masuk ke Laci Digital.",
		Note:      "Jika Anda tidak melakukan verifikasi ini, segera hubungi pengelola Laci Digital.",
	}
	if !active {
		view.Preheader = "Hubungi Sekretaris Cabang untuk aktivasi akun Anda."
		view.Intro = "Sekretaris Cabang masih perlu mengaktifkan akun Anda sebelum Anda dapat masuk ke Laci Digital."
		view.Note = "Untuk meminta aktivasi, hubungi Sekretaris Cabang. Sertakan nama PAC dan alamat email yang Anda daftarkan."
	}
	return renderEmail(view)
}

type pengajuanEmailData struct {
	ID, PACName, Number, Date, DetailURL, Status, Reason string
}

func (data pengajuanEmailData) Rows() []struct{ Label, Value string } {
	return []struct{ Label, Value string }{
		{"PAC pengaju", data.PACName},
		{"Nomor surat", data.Number},
		{"Tanggal pengajuan", data.Date},
	}
}

func pengajuanEmailDate(t time.Time) string {
	return t.Format("2") + " " + indonesianMonthShort(t.Month()) + " " + t.Format("2006")
}

func (data pengajuanEmailData) subject(title string) string {
	return title + " - " + data.Number + " - " + data.PACName
}

func pengajuanCreatedUserEmailHTML(data pengajuanEmailData) string {
	return renderEmail(emailView{
		Title:            pengajuanCreatedUserTitle,
		Preheader:        "Surat Anda sudah tercatat dan menunggu pemeriksaan Sekretaris Cabang.",
		Intro:            "Laci Digital telah mencatat pengajuan Anda. Sekretaris Cabang akan memeriksa surat dan lampirannya.",
		Submission:       &data,
		Status:           "Menunggu Verifikasi",
		StatusColor:      "#92400e",
		StatusBackground: "#fff2d9",
		Note:             "Anda masih dapat mengedit pengajuan selama menunggu verifikasi. Kami akan mengirimkan hasil pemeriksaan melalui email.",
		Action:           "Lihat Pengajuan",
	})
}

func pengajuanCreatedAdminEmailHTML(data pengajuanEmailData) string {
	return renderEmail(emailView{
		Title:            pengajuanCreatedAdminTitle,
		Preheader:        "Ada surat baru yang perlu diperiksa oleh Sekretaris Cabang.",
		Intro:            "Periksa kelengkapan surat dan lampiran, kerapian tata letak, serta kesesuaian isi surat dengan tujuan pengajuan.",
		Submission:       &data,
		Status:           "Menunggu Verifikasi",
		StatusColor:      "#1e4e9b",
		StatusBackground: "#eaf2ff",
		Note:             "Jika pengajuan ditolak, tuliskan bagian yang perlu diperbaiki. PAC akan menerima alasan penolakan melalui email.",
		Action:           "Tinjau Pengajuan",
	})
}

func (data pengajuanEmailData) statusTitle() string {
	switch data.Status {
	case "DITERIMA":
		return pengajuanAcceptedTitle
	case "DITOLAK":
		return pengajuanRejectedTitle
	default:
		return pengajuanCreatedUserTitle
	}
}

func pengajuanStatusEmailHTML(data pengajuanEmailData) string {
	view := emailView{
		Title:      data.statusTitle(),
		Submission: &data,
		Action:     "Lihat Pengajuan",
	}
	switch data.Status {
	case "DITERIMA":
		view.Preheader = "Surat Anda telah memenuhi ketentuan administrasi Cabang."
		view.Intro = "Sekretaris Cabang telah memeriksa dan menerima pengajuan Anda. Surat dan lampirannya telah memenuhi ketentuan administrasi."
		view.Status = "Diterima"
		view.StatusColor, view.StatusBackground = "#07633b", "#e2f6ea"
	case "DITOLAK":
		view.Preheader = "Periksa catatan Sekretaris Cabang sebelum mengajukan kembali."
		view.Intro = "Sekretaris Cabang telah memeriksa pengajuan Anda. Surat atau lampirannya belum memenuhi ketentuan administrasi."
		view.Status = "Ditolak"
		view.StatusColor, view.StatusBackground = "#a52828", "#ffeded"
		view.Reason = data.Reason
		view.Note = "Perbaiki berkas sesuai catatan Cabang. Untuk mengirim versi terbaru, buka menu Pengajuan Berkas dan pilih Buat Pengajuan."
	default:
		return pengajuanCreatedUserEmailHTML(data)
	}
	return renderEmail(view)
}
