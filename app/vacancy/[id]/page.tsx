import { Suspense } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { fetchVacancyById } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { VacancyDetail, VacancyDetailSkeleton } from "@/components/vacancy"
import { LoadingBar } from "@/components/layout"
import { ArrowLeft } from "lucide-react"

interface VacancyDetailPageProps {
  params: Promise<{ id: string }>
}

function Loading() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <LoadingBar />
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4" disabled>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Daftar Lowongan
          </Button>
        </Link>
      </div>
      <VacancyDetailSkeleton />
    </div>
  )
}

export default async function VacancyDetailPage({ params }: VacancyDetailPageProps) {
  const { id } = await params
  
  return (
    <>
      <LoadingBar />
      <Suspense fallback={<Loading />}>
        <VacancyDetailContent id={id} />
      </Suspense>
    </>
  )
}

async function VacancyDetailContent({ id }: { id: string }) {
  const vacancy = await fetchVacancyById(id)

  if (!vacancy) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Daftar Lowongan
          </Button>
        </Link>
      </div>

      <VacancyDetail vacancy={vacancy} />
    </div>
  )
}
