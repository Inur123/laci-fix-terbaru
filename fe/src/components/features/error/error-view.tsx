import Link from "next/link";
import {
  CircleAlert,
  FileQuestionMark,
  House,
  LogIn,
  OctagonAlert,
  RefreshCw,
  ServerOff,
  ShieldBan,
  TriangleAlert,
  WifiOff,
  Wrench,
} from "lucide-react";

const views = {
  400: {
    icon: CircleAlert,
    color: "text-amber-600",
    button: "bg-amber-800 hover:bg-amber-900",
    title: "Permintaan Tidak Valid",
    description: "Periksa kembali alamat halaman atau data yang Anda masukkan.",
  },
  401: {
    icon: LogIn,
    color: "text-blue-600",
    button: "bg-blue-700 hover:bg-blue-800",
    title: "Sesi Tidak Aktif",
    description: "Masuk ke akun Laci Digital untuk melanjutkan.",
  },
  403: {
    icon: ShieldBan,
    color: "text-red-600",
    button: "bg-slate-800 hover:bg-slate-900",
    title: "Akses Ditolak",
    description: "Akun Anda tidak memiliki izin untuk membuka halaman ini. Hubungi admin jika Anda memerlukan akses.",
  },
  404: {
    icon: FileQuestionMark,
    color: "text-green-600",
    button: "bg-green-700 hover:bg-green-800",
    title: "Halaman Tidak Ditemukan",
    description: "Periksa kembali alamat yang Anda buka. Halaman ini mungkin sudah dipindahkan atau dihapus.",
  },
  500: {
    icon: TriangleAlert,
    color: "text-orange-600",
    button: "bg-orange-700 hover:bg-orange-800",
    title: "Terjadi Kesalahan",
    description: "Kami mengalami kendala saat memuat halaman ini. Silakan coba lagi.",
  },
  503: {
    icon: ServerOff,
    color: "text-orange-600",
    button: "bg-orange-700 hover:bg-orange-800",
    title: "Layanan Tidak Tersedia",
    description: "Laci Digital sementara tidak dapat diakses. Silakan coba lagi dalam beberapa menit.",
  },
  offline: {
    icon: WifiOff,
    color: "text-slate-500",
    button: "bg-slate-700 hover:bg-slate-800",
    title: "Koneksi Terputus",
    description: "Periksa koneksi internet Anda, lalu coba muat kembali halaman ini.",
  },
  maintenance: {
    icon: Wrench,
    color: "text-green-600",
    button: "bg-green-700 hover:bg-green-800",
    title: "Pemeliharaan Sistem",
    description: "Laci Digital sedang dalam pemeliharaan. Silakan kembali beberapa saat lagi.",
  },
  global: {
    icon: OctagonAlert,
    color: "text-red-600",
    button: "bg-red-700 hover:bg-red-800",
    title: "Aplikasi Gagal Dimuat",
    description: "Laci Digital tidak dapat dibuka saat ini. Muat ulang aplikasi untuk mencoba kembali.",
  },
};

type ErrorViewProps = {
  kind: keyof typeof views;
  digest?: string;
  onRetry?: () => void;
};

export function ErrorView({ kind, digest, onRetry }: ErrorViewProps) {
  const { icon: Icon, color, button, title, description } = views[kind];
  const status = kind === "global" ? 500 : kind === "maintenance" ? 503 : kind;
  const actionClass = `mt-7 short-screen:mt-3 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-800 ${button}`;

  return (
    <div className="flex min-h-screen min-h-dvh flex-col items-center bg-gray-50 px-5 text-center text-gray-800">
      <main className="flex w-full max-w-md flex-1 flex-col items-center justify-center py-10 short-screen:py-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-300">
        <Icon aria-hidden="true" className={`size-12 sm:size-14 short-screen:size-10 ${color}`} strokeWidth={1.8} />
        <h1 className="mt-6 text-xl font-semibold text-balance short-screen:mt-3">{title}</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-balance text-gray-600 sm:text-base short-screen:mt-2">
          {description}
        </p>
        <code className="mt-5 max-w-full rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs tracking-wider text-slate-600 short-screen:mt-3">
          {status === "offline" ? "OFFLINE" : `ERROR ${status}`}
          {digest && <span className="wrap-anywhere"> · ID {digest}</span>}
        </code>
        {kind === 401 ? (
          <Link href="/login" className={actionClass}>Masuk Sekarang</Link>
        ) : onRetry ? (
          <button type="button" className={actionClass} onClick={onRetry}>
            <RefreshCw size={17} aria-hidden="true" />
            {kind === "global" ? "Muat Ulang Aplikasi" : "Coba Lagi"}
          </button>
        ) : (
          <Link href="/" className={actionClass}>
            <House size={17} aria-hidden="true" />
            Kembali ke Beranda
          </Link>
        )}
      </main>
      <footer className="pb-[max(1.25rem,env(safe-area-inset-bottom))] text-xs leading-relaxed text-gray-500 sm:text-sm">
        © {new Date().getFullYear()} Laci Digital
        <span className="hidden sm:inline"> - </span>
        <span className="block sm:inline">PC IPNU IPPNU MAGETAN</span>
      </footer>
    </div>
  );
}
