import { VacancyCard } from "@/components/vacancy"
import { type Vacancy } from "@/lib/types"

interface VacancyGridProps {
  vacancies: Vacancy[]
  loading?: boolean
}

export function VacancyGrid({ vacancies, loading }: VacancyGridProps) {
  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <VacancyCard key={index} skeleton />
        ))}
      </div>
    )
  }

  if (vacancies.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Tidak ada lowongan yang ditemukan.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {vacancies.map((vacancy) => (
        <VacancyCard key={vacancy.id_posisi} vacancy={vacancy} />
      ))}
    </div>
  )
}

