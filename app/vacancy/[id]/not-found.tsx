import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Lowongan Tidak Ditemukan</h2>
        <p className="text-muted-foreground mb-4">
          Lowongan yang Anda cari tidak ditemukan atau mungkin sudah tidak tersedia.
        </p>
        <Link href="/">
          <Button variant="outline">Kembali ke Daftar Lowongan</Button>
        </Link>
      </div>
    </div>
  )
}


