import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { parseProgramStudi } from "@/lib/api"
import { type Vacancy } from "@/lib/types"
import { MapPin, Users } from "lucide-react"

interface VacancyCardProps {
  vacancy?: Vacancy
  skeleton?: boolean
}

export function VacancyCard({ vacancy, skeleton }: VacancyCardProps) {
  if (skeleton || !vacancy) {
    return (
      <Card>
        <Skeleton className="h-32 w-full rounded-t-lg" />
        <CardHeader>
          <div className="flex items-start gap-3">
            <Skeleton className="h-12 w-12 rounded-lg" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-10 w-full mt-4" />
          </div>
        </CardContent>
      </Card>
    )
  }

  const programs = parseProgramStudi(vacancy.program_studi)
  const jenjang = JSON.parse(vacancy.jenjang || "[]")

  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
      <CardHeader>
        <div className="flex items-start gap-3">
          {vacancy.perusahaan.logo && (
            <div className="relative w-12 h-12 shrink-0 rounded-lg overflow-hidden border">
              <Image
                src={vacancy.perusahaan.logo}
                alt={`Logo ${vacancy.perusahaan.nama_perusahaan}`}
                fill
                className="object-contain p-1 bg-background"
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <CardTitle className="line-clamp-2 text-lg">{vacancy.posisi}</CardTitle>
            <CardDescription className="mt-1 line-clamp-1">
              {vacancy.perusahaan.nama_perusahaan}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" />
            <span className="line-clamp-1">
              {vacancy.perusahaan.nama_kabupaten}, {vacancy.perusahaan.nama_provinsi}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Kuota:</span> {vacancy.jumlah_kuota}
            </div>
            <span className="text-muted-foreground">|</span>
            <span>
              <span className="font-medium">Terdaftar:</span> {vacancy.jumlah_terdaftar}
            </span>
          </div>
          <div>
            <span className="font-medium text-xs text-muted-foreground">Program Studi:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {programs.slice(0, 3).map((p) => (
                <span
                  key={p.id}
                  className="inline-block bg-secondary text-secondary-foreground text-xs px-2 py-0.5 rounded"
                >
                  {p.title}
                </span>
              ))}
              {programs.length > 3 && (
                <span className="text-xs text-muted-foreground">
                  +{programs.length - 3} lainnya
                </span>
              )}
            </div>
          </div>
          <div>
            <span className="font-medium text-xs text-muted-foreground">Jenjang:</span>{" "}
            <span className="text-xs">{jenjang.join(", ")}</span>
          </div>
        </div>
        <div className="mt-4">
          <Link href={`/vacancy/${vacancy.id_posisi}`}>
            <Button className="w-full">Lihat Detail</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

// Export skeleton as alias for backward compatibility
export function VacancyCardSkeleton() {
  return <VacancyCard skeleton />
}

