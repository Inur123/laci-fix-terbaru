import type { Metadata } from "next";
import KetentuanClient from "@/components/features/ketentuan/ketentuan-client";
import { auth } from "@/auth";
import { publicFont } from "@/lib/public-font";

export const metadata: Metadata = {
  title: "Ketentuan Penggunaan",
  description:
    "Ketentuan penggunaan akun Laci Digital, hak akses Cabang dan PAC, pengelolaan dokumen, serta tanggung jawab pengurus dan peserta kegiatan.",
};

export default async function KetentuanPage() {
  const session = await auth();
  return (
    <div className={publicFont.className}>
      <KetentuanClient isAuthenticated={Boolean(session?.user)} />
    </div>
  );
}
