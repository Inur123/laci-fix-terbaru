import type { Metadata } from "next";
import KebijakanPrivasiClient from "@/components/features/kebijakan-privasi/kebijakan-privasi-client";
import { auth } from "@/auth";
import { publicFont } from "@/lib/public-font";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Cara Laci Digital menggunakan dan menyimpan data pengurus, anggota, dan peserta kegiatan, serta cara meminta akses, koreksi, atau penghapusan data.",
};

export default async function KebijakanPrivasiPage() {
  const session = await auth();
  return (
    <div className={publicFont.className}>
      <KebijakanPrivasiClient isAuthenticated={Boolean(session?.user)} />
    </div>
  );
}
