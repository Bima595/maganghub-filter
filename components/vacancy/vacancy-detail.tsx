import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { parseProgramStudi, parseJenjang } from "@/lib/api"
import { type Vacancy } from "@/lib/types"
import { Building2, MapPin, Calendar, Users, GraduationCap, Award } from "lucide-react"

interface VacancyDetailProps {
  vacancy?: Vacancy
  skeleton?: boolean
}

export function VacancyDetail({ vacancy, skeleton }: VacancyDetailProps) {
  if (skeleton || !vacancy) {
    return (
      <div className="space-y-6">
        {/* Banner Skeleton */}
        <Skeleton className="w-full h-64 md:h-80 rounded-lg" />

        {/* Main Card Skeleton */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <Skeleton className="w-24 h-24 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-5 w-1/2" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Company Information */}
              <div>
                <Skeleton className="h-6 w-48 mb-3" />
                <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>

              {/* Vacancy Information */}
              <div>
                <Skeleton className="h-6 w-48 mb-3" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                  <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </div>
              </div>

              {/* Program Studi */}
              <div>
                <Skeleton className="h-6 w-48 mb-3" />
                <div className="flex flex-wrap gap-2">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-8 w-32" />
                  <Skeleton className="h-8 w-28" />
                  <Skeleton className="h-8 w-20" />
                </div>
              </div>

              {/* Jenjang */}
              <div>
                <Skeleton className="h-6 w-48 mb-3" />
                <div className="flex flex-wrap gap-2">
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-8 w-24" />
                </div>
              </div>

              {/* Deskripsi */}
              <div>
                <Skeleton className="h-6 w-48 mb-3" />
                <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>

              {/* Jadwal */}
              <div>
                <Skeleton className="h-6 w-48 mb-3" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                  <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }
  const programs = parseProgramStudi(vacancy.program_studi)
  const jenjang = parseJenjang(vacancy.jenjang)

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString("id-ID", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    } catch {
      return dateString
    }
  }

  return (
    <div className="space-y-6">
      {/* Company Banner */}
      {vacancy.perusahaan.banner && (
        <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden">
          <Image
            src={vacancy.perusahaan.banner}
            alt={`Banner ${vacancy.perusahaan.nama_perusahaan}`}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Main Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
            {vacancy.perusahaan.logo && (
              <div className="relative w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-lg overflow-hidden border">
                <Image
                  src={vacancy.perusahaan.logo}
                  alt={`Logo ${vacancy.perusahaan.nama_perusahaan}`}
                  fill
                  className="object-contain p-2 bg-background"
                />
              </div>
            )}
            <div className="flex-1">
              <CardTitle className="text-2xl md:text-3xl mb-2">{vacancy.posisi}</CardTitle>
              <CardDescription className="text-base md:text-lg flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                {vacancy.perusahaan.nama_perusahaan}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Company Information */}
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Informasi Perusahaan
              </h3>
              <div className="space-y-2 text-sm bg-muted/50 p-4 rounded-lg">
                <p>
                  <span className="font-medium">Alamat:</span> {vacancy.perusahaan.alamat}
                </p>
                <p>
                  <span className="font-medium">Kota/Kabupaten:</span>{" "}
                  {vacancy.perusahaan.nama_kabupaten}
                </p>
                <p>
                  <span className="font-medium">Provinsi:</span>{" "}
                  {vacancy.perusahaan.nama_provinsi}
                </p>
              </div>
            </div>

            {/* Vacancy Information */}
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Award className="h-5 w-5" />
                Informasi Lowongan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-sm bg-muted/50 p-4 rounded-lg">
                  <p>
                    <span className="font-medium">Status:</span>{" "}
                    <span className="inline-block px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded text-xs">
                      {vacancy.ref_status_posisi.nama_status_posisi}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span className="font-medium">Kuota:</span> {vacancy.jumlah_kuota}
                  </p>
                  <p>
                    <span className="font-medium">Terdaftar:</span> {vacancy.jumlah_terdaftar}
                  </p>
                  {vacancy.penempatan && (
                    <p>
                      <span className="font-medium">Penempatan:</span> {vacancy.penempatan}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Program Studi */}
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Program Studi yang Dibutuhkan
              </h3>
              <div className="flex flex-wrap gap-2">
                {programs.map((program) => (
                  <span
                    key={program.id}
                    className="inline-block bg-primary text-primary-foreground text-sm px-3 py-1.5 rounded-md font-medium"
                  >
                    {program.title}
                  </span>
                ))}
              </div>
            </div>

            {/* Jenjang Pendidikan */}
            <div>
              <h3 className="font-semibold text-lg mb-3">Jenjang Pendidikan</h3>
              <div className="flex flex-wrap gap-2">
                {jenjang.map((j, index) => (
                  <span
                    key={index}
                    className="inline-block bg-secondary text-secondary-foreground text-sm px-3 py-1.5 rounded-md font-medium"
                  >
                    {j}
                  </span>
                ))}
              </div>
            </div>

            {/* Usia */}
            {vacancy.usia_minimal || vacancy.usia_maksimal ? (
              <div>
                <h3 className="font-semibold text-lg mb-3">Persyaratan Usia</h3>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm">
                    {vacancy.usia_minimal && vacancy.usia_maksimal
                      ? `Usia ${vacancy.usia_minimal} - ${vacancy.usia_maksimal} tahun`
                      : vacancy.usia_minimal
                      ? `Minimal ${vacancy.usia_minimal} tahun`
                      : `Maksimal ${vacancy.usia_maksimal} tahun`}
                  </p>
                </div>
              </div>
            ) : null}

            {/* Deskripsi Posisi */}
            <div>
              <h3 className="font-semibold text-lg mb-3">Deskripsi Posisi</h3>
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {vacancy.deskripsi_posisi}
                </p>
              </div>
            </div>

            {/* Syarat Khusus */}
            {vacancy.syarat_khusus && (
              <div>
                <h3 className="font-semibold text-lg mb-3">Syarat Khusus</h3>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">
                    {vacancy.syarat_khusus}
                  </p>
                </div>
              </div>
            )}

            {/* Jadwal Program */}
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Jadwal Program
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-sm bg-muted/50 p-4 rounded-lg">
                  <p>
                    <span className="font-medium">Angkatan:</span> {vacancy.jadwal.angkatan}
                  </p>
                  <p>
                    <span className="font-medium">Tahun:</span> {vacancy.jadwal.tahun}
                  </p>
                  <p>
                    <span className="font-medium">Tanggal Mulai:</span>{" "}
                    {formatDate(vacancy.jadwal.tanggal_mulai)}
                  </p>
                  <p>
                    <span className="font-medium">Tanggal Selesai:</span>{" "}
                    {formatDate(vacancy.jadwal.tanggal_selesai)}
                  </p>
                </div>
                <div className="space-y-2 text-sm bg-muted/50 p-4 rounded-lg">
                  <p>
                    <span className="font-medium">Batas Pendaftaran:</span>{" "}
                    {formatDate(vacancy.jadwal.tanggal_batas_pendaftaran)}
                  </p>
                  <p>
                    <span className="font-medium">Periode Pendaftaran:</span>{" "}
                    {formatDate(vacancy.jadwal.tanggal_pendaftaran_awal)} -{" "}
                    {formatDate(vacancy.jadwal.tanggal_pendaftaran_akhir)}
                  </p>
                  <p>
                    <span className="font-medium">Periode Seleksi:</span>{" "}
                    {formatDate(vacancy.jadwal.tanggal_seleksi_mulai)} -{" "}
                    {formatDate(vacancy.jadwal.tanggal_seleksi_akhir)}
                  </p>
                  <p>
                    <span className="font-medium">Pengumuman:</span>{" "}
                    {formatDate(vacancy.jadwal.tanggal_pengumuman_mulai)} -{" "}
                    {formatDate(vacancy.jadwal.tanggal_pengumuman_akhir)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Export skeleton as alias for backward compatibility
export function VacancyDetailSkeleton() {
  return <VacancyDetail skeleton />
}

