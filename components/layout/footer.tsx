export function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center space-y-3">
          <div className="text-sm text-muted-foreground">
            © satriabmnyu - 2025
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <p>
              Website ini mendapatkan data dari data maganghub yang opensource yang dibuat ulang dengan tujuan untuk meningkatkan pengalaman pengguna dan fungsionalitas. 
              Jika Anda adalah pemilik resmi dari MagangHub dan merasa bahwa website ini melanggar hak cipta atau Anda tidak menyetujui 
              pengembangan ulang ini, saya dengan hormat meminta Anda untuk menghubungi saya melalui instagram di{" "}
              <a 
                href="https://www.instagram.com/satriabmnyu/" 
                className="text-primary hover:underline font-medium"
              >
                satriabmnyu
              </a>
              . Saya akan dengan senang hati membahas kekhawatiran Anda dan, jika diperlukan, akan segera menghapus atau memodifikasi 
              konten yang dimaksud sesuai dengan permintaan Anda.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

