"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, X } from "lucide-react"
import { type Province, type Vacancy } from "@/lib/types"
import { fetchVacancies } from "@/lib/api"
import { VacancyGrid } from "@/components/vacancy"
import { Pagination } from "@/components/layout"

interface FilterBarProps {
  provinces: Province[]
  allProgramStudi: Array<{ id: string; title: string }>
  initialVacancies: Vacancy[]
  initialTotal: number
  initialLastPage: number
  initialPage: number
}

export function FilterBar({
  provinces,
  allProgramStudi,
  initialVacancies,
  initialTotal,
  initialLastPage,
  initialPage,
}: FilterBarProps) {
  const [localSearchQuery, setLocalSearchQuery] = useState("")
  const [selectedProgramStudi, setSelectedProgramStudi] = useState("")
  const [selectedProvince, setSelectedProvince] = useState("")
  const [vacancies, setVacancies] = useState<Vacancy[]>(initialVacancies)
  const [total, setTotal] = useState(initialTotal)
  const [lastPage, setLastPage] = useState(initialLastPage)
  const [currentPage, setCurrentPage] = useState(initialPage)
  const [loading, setLoading] = useState(false)
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  const handleSearch = useCallback(async () => {
    setLoading(true)
    try {
      const keyword = selectedProgramStudi || localSearchQuery.trim() || undefined
      const kodeProvinsi = selectedProvince || undefined

      const response = await fetchVacancies({
        page: currentPage,
        limit: 20,
        per_page: 20,
        order_by: "jumlah_terdaftar",
        order_direction: "ASC",
        keyword,
        kode_provinsi: kodeProvinsi,
      })

      setVacancies(response.data)
      setTotal(response.meta.pagination.total)
      setLastPage(response.meta.pagination.last_page)
    } catch (error) {
      console.error("Error fetching vacancies:", error)
    } finally {
      setLoading(false)
    }
  }, [localSearchQuery, selectedProgramStudi, selectedProvince, currentPage])

  useEffect(() => {
    setIsInitialLoad(false)
  }, [])

  useEffect(() => {
    if (isInitialLoad) return

    const timer = setTimeout(() => {
      handleSearch()
    }, 500)

    return () => clearTimeout(timer)
  }, [handleSearch, isInitialLoad])

  const handleProgramStudiChange = (value: string) => {
    if (value) {
      const selectedProgram = allProgramStudi.find((p) => p.id === value)
      if (selectedProgram) {
        setSelectedProgramStudi(selectedProgram.title)
      }
    } else {
      setSelectedProgramStudi("")
    }
    setCurrentPage(1)
  }

  const handleProvinceChange = (value: string) => {
    setSelectedProvince(value)
    setCurrentPage(1)
  }

  const handleClearFilter = () => {
    setLocalSearchQuery("")
    setSelectedProgramStudi("")
    setSelectedProvince("")
    setCurrentPage(1)
  }

  const handleClearSearch = () => {
    setLocalSearchQuery("")
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const hasFilters = selectedProgramStudi || selectedProvince || localSearchQuery

  return (
    <>
      <div className="mb-8 space-y-4">
        {/* Search Field */}
        <div>
          <label htmlFor="search-jurusan" className="block text-sm font-medium mb-2">
            Cari Jurusan / Program Studi
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              id="search-jurusan"
              type="text"
              placeholder="Ketik untuk mencari jurusan..."
              value={localSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
              className="pl-10 pr-10"
            />
            {localSearchQuery && (
              <button
                onClick={handleClearSearch}
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Hapus pencarian"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex gap-4 items-end flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label htmlFor="program-studi" className="block text-sm font-medium mb-2">
              Pilih Program Studi
            </label>
            <Select
              value={allProgramStudi.find((p) => p.title === selectedProgramStudi)?.id || ""}
              onValueChange={handleProgramStudiChange}
              searchable
            >
              <SelectTrigger id="program-studi" className="w-full">
                <SelectValue placeholder="Semua Program Studi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Semua Program Studi</SelectItem>
                {allProgramStudi.map((program) => (
                  <SelectItem key={program.id} value={program.id}>
                    {program.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label htmlFor="province" className="block text-sm font-medium mb-2">
              Filter Provinsi
            </label>
            <Select
              value={selectedProvince}
              onValueChange={handleProvinceChange}
              searchable
            >
              <SelectTrigger id="province" className="w-full">
                <SelectValue placeholder="Semua Provinsi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Semua Provinsi</SelectItem>
                {provinces.map((province) => (
                  <SelectItem key={province.id_propinsi} value={province.kode_propinsi}>
                    {province.nama_propinsi}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {hasFilters && (
            <div className="flex items-end">
              <Button variant="outline" onClick={handleClearFilter} type="button">
                Hapus Filter
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="mb-4 text-sm text-muted-foreground">
        Menampilkan {vacancies.length} dari {total} lowongan
      </div>

      <VacancyGrid vacancies={vacancies} loading={loading} />

      <Pagination
        currentPage={currentPage}
        lastPage={lastPage}
        onPageChange={handlePageChange}
      />
    </>
  )
}
