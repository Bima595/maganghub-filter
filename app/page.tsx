import { Suspense } from "react"
import { fetchVacancies, fetchProvinces, parseProgramStudi } from "@/lib/api"
import { FilterBar } from "@/components/filter-bar"
import { FilterBarSkeleton } from "@/components/skeletons"

interface HomePageProps {
  searchParams: Promise<{
    page?: string
  }>
}

async function getUniqueProgramStudi() {
  const firstPage = await fetchVacancies({ page: 1, limit: 100, per_page: 100 })
  const totalPages = firstPage.meta.pagination.last_page

  const maxPages = Math.min(totalPages, 50) // Limit to 50 pages max
  const pagePromises = Array.from({ length: maxPages }, (_, i) =>
    fetchVacancies({ page: i + 1, limit: 100, per_page: 100 })
  )

  const pages = await Promise.all(pagePromises)

  const programStudiSet = new Set<string>()
  pages.forEach((response: Awaited<ReturnType<typeof fetchVacancies>>) => {
    response.data.forEach((vacancy: Awaited<ReturnType<typeof fetchVacancies>>['data'][number]) => {
      const programs = parseProgramStudi(vacancy.program_studi)
      programs.forEach((p) => {
        programStudiSet.add(JSON.stringify({ id: p.id, title: p.title }))
      })
    })
  })

  const uniqueProgramStudi = Array.from(programStudiSet).map((str) => JSON.parse(str))
  uniqueProgramStudi.sort((a, b) => a.title.localeCompare(b.title))
  return uniqueProgramStudi
}

export default async function Home({ searchParams }: HomePageProps) {
  const params = await searchParams
  const page = parseInt(params.page || "1")

  const [vacanciesResponse, provincesResponse, allProgramStudi] = await Promise.all([
    fetchVacancies({
      page,
      limit: 20,
      per_page: 20,
      order_by: "jumlah_terdaftar",
      order_direction: "ASC",
    }),
    fetchProvinces(),
    getUniqueProgramStudi(),
  ])

  const filteredVacancies = vacanciesResponse.data

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Lowongan Magang</h1>

      <Suspense fallback={<FilterBarSkeleton />}>
        <FilterBar
          provinces={provincesResponse.data}
          allProgramStudi={allProgramStudi}
          initialVacancies={filteredVacancies}
          initialTotal={vacanciesResponse.meta.pagination.total}
          initialLastPage={vacanciesResponse.meta.pagination.last_page}
          initialPage={page}
        />
      </Suspense>
    </div>
  )
}
