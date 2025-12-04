import Link from "next/link"
import { ThemeToggle } from "@/components/layout"

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          MagangHub
        </Link>
        <ThemeToggle />
      </div>
    </header>
  )
}

