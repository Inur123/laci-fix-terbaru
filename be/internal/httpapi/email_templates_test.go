package httpapi

import (
	"strings"
	"testing"
	"time"
)

func TestEmailTemplatesEscapeUserData(t *testing.T) {
	name := `<script>alert("x")</script>`
	data := pengajuanEmailData{
		PACName:   name,
		Number:    name,
		Date:      "23/10/2026",
		DetailURL: "javascript:alert(1)",
		Status:    "DITOLAK",
		Reason:    name,
	}
	for _, body := range []string{
		verificationEmailHTML(name, "123456"),
		verifiedSuccessEmailHTML(name, false),
		verifiedSuccessEmailHTML(name, true),
		pengajuanCreatedUserEmailHTML(data),
		pengajuanCreatedAdminEmailHTML(data),
		pengajuanStatusEmailHTML(data),
	} {
		if body == "" || !strings.Contains(body, "Laci Digital") {
			t.Fatal("email template was not rendered")
		}
		if strings.Contains(body, name) || strings.Contains(body, `href="javascript:`) {
			t.Fatal("email template contains unescaped user input")
		}
		if !strings.Contains(body, `href="mailto:kontak@pelajarnumagetan.or.id"`) {
			t.Fatal("missing support contact")
		}
		if strings.Count(body, "<img ") != 1 || !strings.Contains(body, `src="https://laci.pelajarnumagetan.or.id/images/logo-laci-email.png"`) {
			t.Fatal("the Laci email logo must load from its public PNG URL")
		}
	}
}

func TestVerificationEmailMatchesOTPValidity(t *testing.T) {
	body := verificationEmailHTML("Rekan", "012345")
	if !strings.Contains(body, "5 menit") || strings.Contains(body, "10 menit") {
		t.Fatal("email expiration differs from OTP database validity")
	}
	if strings.Count(body, "012345") != 1 {
		t.Fatal("OTP must appear once and keep its leading zero")
	}
	if strings.Contains(body, "mendaftar") || !strings.Contains(body, "Kode Verifikasi Email Anda") {
		t.Fatal("verification also applies to existing users")
	}
}

func TestVerifiedEmailMatchesActivation(t *testing.T) {
	for _, active := range []bool{true, false} {
		body := verifiedSuccessEmailHTML("PAC Contoh", active)
		if !strings.Contains(body, "Alamat Email Berhasil Diverifikasi") || strings.Contains(body, "aktivasi") == active {
			t.Errorf("incorrect activation instructions for active=%v", active)
		}
	}
}

func TestPengajuanConfirmationAndDecisionHeadings(t *testing.T) {
	api := &API{}
	api.cfg.FrontendURL = "https://example.org"
	createdAt := time.Date(2026, time.December, 18, 0, 0, 0, 0, time.UTC)
	for _, tc := range []struct {
		kind, heading, label, action string
	}{
		{"PAC", "Pengajuan Berhasil Dikirim", "Menunggu Verifikasi", "Lihat Pengajuan"},
		{"CABANG", "Pengajuan Surat Baru dari PAC", "Menunggu Verifikasi", "Tinjau Pengajuan"},
		{"DITERIMA", "Pengajuan Surat Diterima", "Diterima", "Lihat Pengajuan"},
		{"DITOLAK", "Pengajuan Surat Ditolak", "Ditolak", "Lihat Pengajuan"},
	} {
		t.Run(tc.kind, func(t *testing.T) {
			data := api.newPengajuanEmailData("id", "PAC Contoh", "017/PAC/XII/2026", createdAt)
			data.Reason = "Perbaiki nomor dan tanggal surat."
			var body, title string
			switch tc.kind {
			case "PAC":
				body, title = pengajuanCreatedUserEmailHTML(data), pengajuanCreatedUserTitle
			case "CABANG":
				body, title = pengajuanCreatedAdminEmailHTML(data), pengajuanCreatedAdminTitle
			default:
				data.Status = tc.kind
				body, title = pengajuanStatusEmailHTML(data), data.statusTitle()
			}
			if data.subject(title) != tc.heading+" - "+data.Number+" - "+data.PACName {
				t.Error("unexpected submission subject")
			}
			for _, want := range []string{
				">" + tc.heading + "</h1>", ">" + tc.label + "</span>", ">" + tc.action + "</a>",
				data.Number, "18 Des 2026", `href="https://example.org/dashboard/pengajuan-berkas/id"`,
			} {
				if !strings.Contains(body, want) {
					t.Errorf("missing %q", want)
				}
			}
			if strings.Count(body, data.PACName) != 1 || strings.Contains(body, data.Reason) != (tc.kind == "DITOLAK") {
				t.Error("incorrect submitter or rejection details")
			}
		})
	}
}
